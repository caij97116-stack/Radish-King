/**
 * 读者反响 · 生图（提示词组装 / 结果解析 / 单张生成）
 *
 * 拆分说明：只负责生图相关：把一条内容组装成最终 prompt、从接口返回里挖出图片、发起单张生图请求。
 * 不生成论坛帖、不直接操作面板 DOM。
 */

import { str, IMAGE_STYLES, IMAGE_QUALITY, PLATFORM_IMAGE_MOOD, DEFAULT_IMAGE_TEMPLATE } from './constants.js';
import { loadImageKey, settings } from './runtime.js';

// 把一条内容的英文画面标签套进提示词模板 → 最终 prompt（不含负面词）
export function buildImagePrompt(imagePrompt, cfg, platform) {
  const c = cfg || settings.imageGen || {};
  const style = IMAGE_STYLES[c.style] || IMAGE_STYLES.cel;
  const quality = IMAGE_QUALITY[(c.modelTemplate === 'pony') ? 'pony' : 'general'] || IMAGE_QUALITY.general;
  const mood = PLATFORM_IMAGE_MOOD[platform] || '';
  const tpl = c.template || DEFAULT_IMAGE_TEMPLATE;
  const body = tpl
    .replace(/\{style\}/g, style.tags)
    .replace(/\{prompt\}/g, str(imagePrompt))
    .replace(/\{extra\}/g, str(c.extraTags))
    .replace(/\{suffix\}/g, style.suffix)
    .replace(/\s*,\s*(?=,|$)/g, '')   // 去掉空项留下的多余逗号
    .replace(/^\s*,\s*|\s*,\s*$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return [quality, body, mood].filter(Boolean).join(', ');
}

// 从生图接口返回里尽力挖出图片：兼容 b64_json / url / b64 / images[] / output[]，以及 data 是对象的情况。
// 不同 OpenAI 兼容中转站的返回字段不一样，这里尽量多认几种，避免「请求已扣费、却解析不出图」。
export function pickImageSrc(j) {
  if (!j || typeof j !== 'object') return '';
  const toData = b => {
    if (!b) return '';
    const s = String(b).trim();
    if (!s) return '';
    if (/^data:image\//i.test(s)) return s;
    if (/^https?:\/\//i.test(s)) return s;
    if (/^\/9j\//.test(s)) return 'data:image/jpeg;base64,' + s;   // JPEG base64 通常以 /9j/ 开头
    return 'data:image/png;base64,' + s;
  };
  function grab(o) {
    if (!o) return '';
    if (typeof o === 'string') return toData(o);
    if (typeof o !== 'object') return '';
    if (o.b64_json) return toData(o.b64_json);
    if (o.b64) return toData(o.b64);
    if (o.base64) return toData(o.base64);
    if (o.url) return String(o.url);
    if (o.image_url) return String(o.image_url);
    if (o.image) return typeof o.image === 'string' ? toData(o.image) : grab(o.image);
    return '';
  }
  function scan(v) {
    if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { const s = grab(v[i]); if (s) return s; } }
    else if (typeof v === 'string') { const s = toData(v); if (s) return s; }
    else { const s = grab(v); if (s) return s; }
    return '';
  }
  let s = scan(j.data);
  if (s) return s;
  s = scan(j.images);
  if (s) return s;
  s = scan(j.output);
  if (s) return s;
  s = scan(j.result);
  if (s) return s;
  s = scan(j.urls);
  if (s) return s;
  return grab(j);
}

// 单张生图（批量 / 按需共用）：POST {baseUrl}/images/generations。成功返回图片地址（data URL 或 http url），失败抛错。
export async function generateOneImage(item, cfg, platform) {
  const base = str(cfg.baseUrl, '').trim().replace(/\/+$/, '');
  if (!base) throw new Error('还没有填写接口地址（Base URL）');
  const apiKey = loadImageKey();
  const prompt = buildImagePrompt(item.imagePrompt, cfg, platform);
  item.imagePromptUsed = prompt;   // 失败也保留最终 prompt，便于排查
  const body = { model: str(cfg.model, '') || 'gpt-image-1', prompt: prompt, n: 1, size: cfg.size || '1024x1024' };
  const neg = str(cfg.negative, '');
  if (neg) body.negative_prompt = neg;   // v2.8.0：负面提示词生效（中转 / SD 类接口支持；OpenAI 官方会忽略该字段）
  const res = await fetch(base + '/images/generations', {
    method: 'POST',
    headers: Object.assign({ 'Content-Type': 'application/json' }, apiKey ? { Authorization: 'Bearer ' + apiKey } : {}),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    let msg = '';
    try { const j = await res.json(); msg = (j && j.error && (j.error.message || j.error)) || ''; } catch (e) { /* ignore */ }
    throw new Error('HTTP ' + res.status + '（生图：' + base + '/images/generations）' + (msg ? '：' + String(msg).slice(0, 120) : '') + '｜prompt: ' + prompt.slice(0, 100));
  }
  const j = await res.json();
  const src = pickImageSrc(j);
  if (!src) {
    let raw = '';
    try { raw = JSON.stringify(j).slice(0, 200); } catch (e) { /* ignore */ }
    throw new Error('接口没有返回可识别的图片数据' + (raw ? '（响应：' + raw + '）' : '') + '｜prompt: ' + prompt.slice(0, 100));
  }
  item.imageData = src;
  item.imageAt = Date.now();
  return src;
}
