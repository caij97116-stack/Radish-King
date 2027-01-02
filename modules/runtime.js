/**
 * 读者反响 · 运行时上下文与设置读写
 *
 * 拆分说明：集中放「酒馆上下文读取 / 通知 / localStorage 密钥 / extensionSettings 设置读写」，
 * 供 index.js / llm.js / image.js 共用。`settings` 以 ES 模块活绑定的方式导出，跨模块共享同一份对象。
 */

import {
  MODULE_NAME, DEFAULT_SETTINGS, PACES, MANGA_STYLES, MANGA_PALETTES, GENERATION_LEVELS,
  IMAGE_STYLES, DEFAULT_IMAGE_TEMPLATE, IMAGE_KEY_LS, LLM_KEY_LS,
  normPlatformLang, normImageGenCount, str, num, clamp,
} from './constants.js';

// ============================================================
// 酒馆上下文
// ============================================================
export function getCtx() {
  try {
    if (typeof SillyTavern !== 'undefined' && SillyTavern && typeof SillyTavern.getContext === 'function') {
      return SillyTavern.getContext();
    }
  } catch (e) { /* ignore */ }
  return null;
}

export function notify(type, msg) {
  try {
    if (typeof toastr !== 'undefined' && toastr && typeof toastr[type] === 'function') {
      toastr[type](msg, 'JUMP 读者反响');
      return;
    }
  } catch (e) { /* ignore */ }
  try { console.log('[读者反响]', type, msg); } catch (e) { /* ignore */ }
}

export function vp() {
  return { w: window.innerWidth || 0, h: window.innerHeight || 0 };
}

export function cardName() {
  try {
    const ctx = getCtx();
    if (ctx && ctx.name2) return String(ctx.name2);
  } catch (e) { /* ignore */ }
  return '';
}

export function getChatArray() {
  const ctx = getCtx();
  return ctx && Array.isArray(ctx.chat) ? ctx.chat : [];
}

export function getLastId() {
  const list = getChatArray();
  return Math.max(0, list.length - 1);
}

// 生图 API 密钥单独存浏览器 localStorage，不写进 extensionSettings / 聊天数据 / 导出
export function loadImageKey() {
  try { return localStorage.getItem(IMAGE_KEY_LS) || ''; } catch (e) { return ''; }
}
export function saveImageKey(v) {
  try {
    if (v) localStorage.setItem(IMAGE_KEY_LS, v);
    else localStorage.removeItem(IMAGE_KEY_LS);
  } catch (e) { /* ignore */ }
}

// 文本生成（自定义 API）密钥单独存 localStorage，不写进 extensionSettings / 聊天数据 / 导出
export function loadLlmKey() {
  try { return localStorage.getItem(LLM_KEY_LS) || ''; } catch (e) { return ''; }
}
export function saveLlmKey(v) {
  try {
    if (v) localStorage.setItem(LLM_KEY_LS, v);
    else localStorage.removeItem(LLM_KEY_LS);
  } catch (e) { /* ignore */ }
}

// ============================================================
// 设置（extensionSettings）
// ============================================================

// 旧版酒馆助手把脚本变量存在它自己的存储里；首次运行时做一次有限深度的查找并迁移
function findLegacySettings(root) {
  const seen = new Set();
  function walk(obj, depth) {
    if (!obj || typeof obj !== 'object' || depth > 4 || seen.has(obj)) return null;
    seen.add(obj);
    if (obj.jump_reader_settings && typeof obj.jump_reader_settings === 'object') {
      return obj.jump_reader_settings;
    }
    for (const k of Object.keys(obj)) {
      const v = obj[k];
      if (v && typeof v === 'object') {
        const found = walk(v, depth + 1);
        if (found) return found;
      }
    }
    return null;
  }
  try { return walk(root, 0); } catch (e) { return null; }
}

// 把 defaults 里的嵌套对象（platforms / imageGen）逐键补进 target；已有值保留
function mergeNestedDefaults(target, defaults) {
  Object.keys(defaults).forEach(k => {
    const dv = defaults[k];
    if (dv && typeof dv === 'object' && !Array.isArray(dv)) {
      const cur = (target[k] && typeof target[k] === 'object' && !Array.isArray(target[k])) ? target[k] : {};
      target[k] = Object.assign({}, dv, cur);
    } else if (target[k] === undefined) {
      target[k] = dv;
    }
  });
  return target;
}

export function loadSettings() {
  const out = Object.assign({}, DEFAULT_SETTINGS, { platforms: Object.assign({}, DEFAULT_SETTINGS.platforms), imageGen: Object.assign({}, DEFAULT_SETTINGS.imageGen), platformLang: Object.assign({}, DEFAULT_SETTINGS.platformLang), llm: Object.assign({}, DEFAULT_SETTINGS.llm), manga: Object.assign({}, DEFAULT_SETTINGS.manga) });
  try {
    const ctx = getCtx();
    const store = ctx && ctx.extensionSettings;
    if (store) {
      const saved = store[MODULE_NAME];
      if (saved && typeof saved === 'object') {
        Object.keys(DEFAULT_SETTINGS).forEach(k => {
          if (saved[k] !== undefined) out[k] = saved[k];
        });
      } else {
        const legacy = findLegacySettings(store);
        if (legacy) {
          Object.keys(DEFAULT_SETTINGS).forEach(k => {
            if (legacy[k] !== undefined) out[k] = legacy[k];
          });
          // 迁移结果直接写回扩展设置，之后就不再重复扫描
          store[MODULE_NAME] = Object.assign({}, out);
          if (typeof ctx.saveSettingsDebounced === 'function') ctx.saveSettingsDebounced();
          console.log('[读者反响] 已从旧版脚本变量迁移设置');
        }
      }
    }
  } catch (e) { /* ignore */ }
  if (!PACES[out.pace]) out.pace = 'standard';
  out.hiatusChance = clamp(out.hiatusChance, 0, 40);
  out.maxContextChars = clamp(out.maxContextChars, 600, 6000);
  // 嵌套设置补默认值 + 校正
  mergeNestedDefaults(out, { platforms: DEFAULT_SETTINGS.platforms, imageGen: DEFAULT_SETTINGS.imageGen, platformLang: DEFAULT_SETTINGS.platformLang, llm: DEFAULT_SETTINGS.llm, manga: DEFAULT_SETTINGS.manga });
  // 萝卜王固定启用
  out.platforms.radish = true;
  // v2.7.0：其他平台语言（默认全中文）+ 生图数量设置
  out.platformLang = Object.assign({}, DEFAULT_SETTINGS.platformLang, out.platformLang);
  Object.keys(DEFAULT_SETTINGS.platformLang).forEach(k => { out.platformLang[k] = normPlatformLang(out.platformLang[k]); });
  normImageGenCount(out.imageGen);
  out.llm.source = out.llm.source === 'custom' ? 'custom' : 'tavern';
  // v2.11.0：漫画板块设置归一化
  if (!MANGA_STYLES[out.manga.style]) out.manga.style = 'shoujoRetro';
  if (!MANGA_PALETTES[out.manga.palette]) out.manga.palette = 'full';
  out.manga.timing = out.manga.timing === 'manual' ? 'manual' : 'follow';
  out.manga.customStyle = str(out.manga.customStyle, '');
  out.manga.negative = str(out.manga.negative, '');
  out.manga.pages = clamp(Math.round(num(out.manga.pages, 4)) || 4, 1, 10);
  if (!GENERATION_LEVELS[out.generationLevel]) out.generationLevel = 'standard';
  if (!IMAGE_STYLES[out.imageGen.style]) out.imageGen.style = 'cel';
  if (!out.imageGen.template) out.imageGen.template = DEFAULT_IMAGE_TEMPLATE;
  out.imageGen.modelTemplate = out.imageGen.modelTemplate === 'pony' ? 'pony' : 'general';
  out.crossLinks = !!out.crossLinks;
  out.showTranslationDefault = !!out.showTranslationDefault;
  out.imageGen.enabled = !!out.imageGen.enabled;
  // 旧版本设置缺少新键时，把补全后的设置写回一次，方便后续代码直接读 extensionSettings
  try {
    const ctx = getCtx();
    const store = ctx && ctx.extensionSettings;
    const saved = store && store[MODULE_NAME];
    if (saved && typeof saved === 'object' &&
      (saved.platforms === undefined || saved.imageGen === undefined || saved.generationLevel === undefined || saved.platformLang === undefined || saved.llm === undefined)) {
      store[MODULE_NAME] = Object.assign({}, out);
      if (typeof ctx.saveSettingsDebounced === 'function') ctx.saveSettingsDebounced();
    }
  } catch (e) { /* ignore */ }
  return out;
}

// 嵌套键读写：'imageGen.baseUrl' → settings.imageGen.baseUrl
export function setByPath(obj, path, val) {
  const parts = String(path).split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = val;
}

export function getByPath(obj, path, d) {
  const parts = String(path).split('.');
  let cur = obj;
  for (let i = 0; i < parts.length; i++) {
    if (!cur || typeof cur !== 'object') return d;
    cur = cur[parts[i]];
  }
  return cur === undefined ? d : cur;
}

export function saveSettings() {
  try {
    const ctx = getCtx();
    if (!ctx || !ctx.extensionSettings) return;
    ctx.extensionSettings[MODULE_NAME] = Object.assign({}, settings);
    if (typeof ctx.saveSettingsDebounced === 'function') ctx.saveSettingsDebounced();
  } catch (e) { console.warn('[读者反响] 保存设置失败', e); }
}

// 运行时设置（模块级，跨模块共享；index.js 通过 import 拿到同一份活绑定）
export let settings = loadSettings();

// boot / 切换聊天时重新读取设置（ES 活绑定会让所有 import 方看到新对象）
export function reloadSettings() {
  settings = loadSettings();
  return settings;
}
