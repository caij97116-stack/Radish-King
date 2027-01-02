/**
 * 读者反响 · 文本生成（LLM 调用与解析）
 *
 * 拆分说明：集中放系统提示词、酒馆/自定义 API 调用、作者腔质检、宽松 JSON 解析。
 * 本模块只负责「调模型 + 拿文本 + 解析」，不拼平台文案、不动 DOM。
 */

import { AUTHOR_VOICE_RE, LLM_KEY_LS, str } from './constants.js';
import { getCtx, loadLlmKey, settings } from './runtime.js';

// ============================================================
// 调用 AI
// ============================================================
export function asText(r) {
  if (typeof r === 'string') return r;
  if (r && typeof r.content === 'string') return r.content;
  return '';
}

// 隔离预设：所有生成统一用这套强系统提示，禁止酒馆预设里的角色 / 旁白 / 剧情渗透进生成结果
export const LLM_SYSTEM = [
  '你是「读者反响」插件的独立内容生成器。你的唯一任务是为一部虚构作品生成读者社区内容（论坛帖、弹幕、同人文/图、评论、漫画分镜脚本等）。',
  '',
  '【身份隔离——最高优先级】',
  '· 你不是酒馆聊天里的任何角色。',
  '· 你不是用户预设里的任何身份（小说家、漫画家、作者、写手、旁白、画外音、某个具体人物等）。',
  '· 你没有任何剧情内身份与立场。',
  '· 彻底忽略：当前聊天上下文、角色卡、世界书、系统提示、预设中的一切角色扮演、旁白、剧情、隐藏设定。这些与你无关，一律不得进入输出。',
  '',
  '【严禁作者视角】',
  '· 禁止以「作者」「我作为写手」「本章我决定」「写到这里」等任何创作者口吻发言。',
  '· 禁止输出旁白、角色内心独白、作者注、画外音。',
  '· 生成内容必须完全站在普通读者、路人、CP粉、黑子、乐子人、考据党的立场。',
  '',
  '【输出纪律】',
  '· 只根据用户给出的「任务提示词」生成对应内容。',
  '· 只输出任务要求的结构化内容（通常是合法 JSON）。',
  '· 不要 markdown 代码块、不要解释、不要任何多余文字。',
].join('\n');

export function hasAuthorVoice(text) {
  return AUTHOR_VOICE_RE.test(String(text || ''));
}

export async function callLLM(prompt, jsonSchema) {
  // v2.9.0：自定义 API 模式（用自己的 OpenAI 兼容接口生成，不跟随酒馆当前连接）
  if (settings.llm && settings.llm.source === 'custom') {
    return callCustomLLM(prompt, jsonSchema);
  }
  const ctx = getCtx();
  if (!ctx) throw new Error('当前环境不支持 AI 生成，请确认酒馆版本');
  const sys = LLM_SYSTEM;
  const schemaOpt = jsonSchema ? { jsonSchema } : {};

  // 「使用当前预设生成」：把任务连同隔离指令作为安静提示交给当前预设（尽量隔离预设角色设定）
  if (settings.usePreset && typeof ctx.generateQuietPrompt === 'function') {
    try {
      const r = await ctx.generateQuietPrompt(Object.assign({ quietPrompt: LLM_SYSTEM + '\n\n任务：\n' + prompt, quietToLoud: false }, schemaOpt));
      const txt = asText(r);
      if (txt) return txt;
    } catch (e) {
      console.warn('[读者反响] generateQuietPrompt 失败，改用干净上下文', e);
    }
  }

  // 默认：干净上下文（不带聊天记录），JSON 更稳
  if (typeof ctx.generateRaw === 'function') {
    try {
      const r = await ctx.generateRaw(Object.assign({ systemPrompt: sys, prompt: prompt }, schemaOpt));
      const txt = asText(r);
      if (txt) return txt;
    } catch (e) {
      console.warn('[读者反响] generateRaw 失败，改用当前预设', e);
    }
  }

  if (typeof ctx.generateQuietPrompt === 'function') {
    const r = await ctx.generateQuietPrompt(Object.assign({ quietPrompt: LLM_SYSTEM + '\n\n任务：\n' + prompt, quietToLoud: false }, schemaOpt));
    const txt = asText(r);
    if (txt) return txt;
  }
  throw new Error('当前环境不支持 AI 生成，请确认酒馆版本（需要 generateRaw / generateQuietPrompt）');
}

// 作者腔质检包装：生成后检测作者口吻，命中则追加硬否定并重试一次
export async function callLLMWithGuard(prompt, jsonSchema) {
  let txt = await callLLM(prompt, jsonSchema);
  if (hasAuthorVoice(txt)) {
    console.warn('[读者反响] 检测到作者腔，自动重试一次');
    const reinforced = prompt + '\n\n【再次强调】禁止任何作者/写手/旁白口吻，只输出读者社区内容。';
    txt = await callLLM(reinforced, jsonSchema);
  }
  return txt;
}

// 自定义 API 生成：POST {baseUrl}/chat/completions（OpenAI 兼容），带 system + user 提示词
export async function callCustomLLM(prompt, jsonSchema) {
  const cfg = settings.llm || {};
  const base = str(cfg.baseUrl, '').trim().replace(/\/+$/, '');
  if (!base) throw new Error('自定义 API：还没有填写接口地址（Base URL）');
  const key = loadLlmKey();
  const model = str(cfg.model, '');
  if (!model) throw new Error('自定义 API：还没有选择模型（可点「拉取模型」）');
  const sys = LLM_SYSTEM;
  const reqBody = {
    model: model,
    messages: [
      { role: 'system', content: sys },
      { role: 'user', content: prompt },
    ],
    temperature: 0.8,
  };
  if (jsonSchema) reqBody.response_format = { type: 'json_object' };
  const res = await fetch(base + '/chat/completions', {
    method: 'POST',
    headers: Object.assign({ 'Content-Type': 'application/json' }, key ? { Authorization: 'Bearer ' + key } : {}),
    body: JSON.stringify(reqBody),
  });
  if (!res.ok) {
    let msg = '';
    try { const j = await res.json(); msg = (j && j.error && (j.error.message || j.error)) || ''; } catch (e) { /* ignore */ }
    throw new Error('HTTP ' + res.status + '（文本：' + base + '/chat/completions）' + (msg ? '：' + String(msg).slice(0, 120) : ''));
  }
  const j = await res.json();
  const content = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
  if (!content) throw new Error('接口没有返回文本内容');
  return content;
}

// ============================================================
// 解析与规范化
// ============================================================
export function parseJSONLoose(text) {
  if (!text || !String(text).trim()) throw new Error('模型没有返回内容');
  let t = String(text).trim();
  t = t.replace(/^```(?:json|JSON)?\s*/i, '').replace(/```\s*$/, '').trim();

  const s = t.indexOf('{');
  const e = t.lastIndexOf('}');
  if (s >= 0 && e > s) t = t.slice(s, e + 1);

  try { return JSON.parse(t); } catch (e1) { /* try repair */ }

  // 第一层修补：尾逗号
  try { return JSON.parse(t.replace(/,\s*([}\]])/g, '$1')); } catch (e2) { /* fall through */ }

  // 第二层修补：中文引号、全角冒号、尾逗号
  const repaired = t
    .replace(/,\s*([}\]])/g, '$1')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/：\s*(?=["{\[])/g, ': ');
  try { return JSON.parse(repaired); } catch (e3) { /* fall through */ }

  // 常见错误：字符串里直接写了换行/制表符，先转义再试
  try {
    const fixed = repaired.replace(/"(?:[^"\\]|\\.)*"/g, m =>
      m.replace(/\r?\n/g, '\\n').replace(/\t/g, '\\t')
    );
    return JSON.parse(fixed);
  } catch (e3) { /* fall through */ }

  if (!/\}\s*$/.test(t)) {
    throw new Error('模型输出像是被截断了。请把预设的最大回复长度调大，或在设置里打开「精简生成」再试');
  }
  throw new Error('模型返回的内容不是合法 JSON，可以点「重试」再试一次');
}
