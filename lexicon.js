/**
 * 读者反响 · 网络用语 / 梗 / 串子参考数据库（汇总入口）
 *
 * 用途：
 *   给 AI 生成各平台内容（论坛帖、弹幕、LOFTER、AO3、Pixiv、X）时当参考词库，
 *   也给以后接手项目的 AI 当「平台语气」说明。纯数据模块，不依赖酒馆 API。
 *
 * 拆分说明：
 *   语料库已按平台物理拆分到 lexicon/ 目录——
 *     core.js   ：共享结构（meta / nuances / trollLogic / platformVoice / avoid）+ e() 构造器
 *     shared.js ：通用词条（platforms=["all"]，radish / lofter / x 通用）
 *     radish.js / lofter.js / ao3.js / pixiv.js / x.js ：各平台词条
 *   本文件负责把上面这些汇总成 LEXICON，并对外提供 promptLexicon / lexiconStats。
 *
 * 重要约定（沿用旧版）：
 *   1. 这是「参考库」不是「清单」——每话随机取少量（默认 ≤5 个），不要堆梗。
 *   2. tone: 'safe' 放心用；'edgy' 少量用；'avoid' 只作说明，永不写进生成内容。
 *   3. 唯一的硬规则是「信息边界」：读者只能讨论正文已公开的内容。
 *   4. platforms 里 'all' 表示中文为主的平台（radish / lofter / x）通用。
 */

import {
  meta, nuances, trollLogic, platformVoice, avoid, ALL,
} from './lexicon/core.js';
import shared from './lexicon/shared.js';
import radish from './lexicon/radish.js';
import lofter from './lexicon/lofter.js';
import ao3 from './lexicon/ao3.js';
import pixiv from './lexicon/pixiv.js';
import x from './lexicon/x.js';

const CATS = ['netSlang', 'forumCulture', 'fanCircle', 'fandom', 'homophones', 'abstract'];
const PARTS = [shared, radish, lofter, ao3, pixiv, x];

export const LEXICON = Object.assign(
  { meta, nuances, trollLogic, platformVoice, avoid },
  CATS.reduce((acc, k) => {
    acc[k] = [].concat(...PARTS.map(o => o[k] || []));
    return acc;
  }, {})
);

/**
 * 从参考库里按平台挑几条 safe / edgy 词条，拼成给提示词用的文本片段。
 * @param {string} platformId  'radish' | 'lofter' | 'ao3' | 'pixiv' | 'x'
 * @param {object} [opts]     { n=6, rng=Math.random, includeEdgy=true }
 * @returns {string}  形如「- 破防：心态崩了（例：「…」）\n…」；没有可用词条时返回 ''
 */
export function promptLexicon(platformId, opts) {
  const o = opts || {};
  const n = Math.max(1, Math.min(20, o.n || 6));
  const rng = typeof o.rng === 'function' ? o.rng : Math.random;
  const includeEdgy = o.includeEdgy !== false;
  const pool = [];

  function ok(item) {
    if (!item || item.tone === 'avoid') return false;
    if (item.tone === 'edgy' && !includeEdgy) return false;
    const ps = item.platforms || ALL;
    // 'all' = 中文为主的平台通用（radish / lofter / x）；AO3（英文）、Pixiv（日文）只用明确列出的词条
    if (ps.indexOf('all') >= 0) return ['radish', 'lofter', 'x'].indexOf(platformId) >= 0;
    return ps.indexOf(platformId) >= 0;
  }
  function add(list) {
    (list || []).forEach(it => { if (ok(it)) pool.push(it); });
  }

  add(LEXICON.netSlang);
  add(LEXICON.forumCulture);
  add(LEXICON.fanCircle);
  add(LEXICON.fandom);
  add(LEXICON.homophones);
  add(LEXICON.abstract);
  if (LEXICON.trollLogic) {
    (LEXICON.trollLogic.phrases || []).forEach(p => {
      if (p.tone !== 'avoid' && (!includeEdgy ? p.tone !== 'edgy' : true)) {
        const item = { term: p.text, meaning: p.meaning, usage: '', tone: p.tone || 'safe', platforms: ['radish', 'x'] };
        if (ok(item)) pool.push(item);
      }
    });
  }

  // 去重（按 term）后随机抽样
  const seen = new Set();
  const uniq = [];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
  }
  for (const it of pool) {
    const k = it.term;
    if (seen.has(k)) continue;
    seen.add(k);
    uniq.push(it);
    if (uniq.length >= n) break;
  }
  return uniq.map(it => '- ' + it.term + '：' + it.meaning + (it.usage ? '（例：' + it.usage + '）' : '')).join('\n');
}

export function lexiconStats() {
  const out = { netSlang: 0, forumCulture: 0, fanCircle: 0, fandom: 0, homophones: 0, abstract: 0, trollPhrases: 0, avoid: LEXICON.avoid.length };
  ['netSlang', 'forumCulture', 'fanCircle', 'fandom', 'homophones', 'abstract'].forEach(k => {
    out[k] = LEXICON[k].length;
  });
  out.trollPhrases = (LEXICON.trollLogic.phrases || []).length;
  return out;
}

export default LEXICON;
