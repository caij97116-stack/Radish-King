/**
 * 读者反响 · 常量与纯工具函数（零依赖、零副作用，可被所有模块安全引用）
 *
 * 拆分说明：本文件只放「常量」和「纯函数」（不读酒馆上下文、不碰 DOM、不发请求），
 * 供 index.js / runtime.js / llm.js / image.js 共用，避免循环依赖。
 */

export const VERSION = '2.15.0';
export const MODULE_NAME = 'reader_hub';
export const CHAT_KEY = 'jump_reader_hub';        // v2.0.0 的聊天数据键（只读兼容 / 迁移来源）
export const CHAT_KEY_V2 = 'radish_hub';          // v2.1.2 起的新键：萝卜王数据模型 v2
export const SETUP_MODAL_ID = 'jump-reader-modal'; // 设定向导复用同一个弹窗容器（样式 / 手机适配直接沿用）
export const PANEL_ID = 'jump-reader-hub-v2';
export const MODAL_ID = 'jump-reader-modal';
export const ENTRY_BAR_ID = 'jr-entry-bar';
export const POS_KEY = 'jump_reader_pos';
export const MAX_CHAPTERS = 20;

export const BOARDS = ['综合', '战力', '考据', '同人', '黑泥', '匿名'];
export const BOARD_COLORS = {
  综合: '#e60012',
  战力: '#ff7a00',
  考据: '#2f6fed',
  同人: '#d63384',
  黑泥: '#5c5c66',
  匿名: '#0aa37f',
};
export const TONES = ['hot', 'funny', 'cute', 'cry', 'normal'];
export const AVATARS = ['🐱', '🐶', '🦊', '🐼', '🐸', '🐧', '🐯', '🦉', '🐺', '🐰', '🦝', '🐹', '🐙', '🦈', '🐲', '👾', '🤖', '💀', '🎃', '🧙', '🐷', '🐵'];

export const PACES = {
  compact: { min: 5, lo: 8, hi: 15, label: '紧凑 · 约 8~15 楼一话' },
  standard: { min: 8, lo: 13, hi: 24, label: '标准 · 约 13~24 楼一话' },
  slow: { min: 14, lo: 22, hi: 38, label: '悠长 · 约 22~38 楼一话' },
};

export const UPDATE_RE = /(新一话|新的一话|新话|这话更新|更新了|本周更新|连载更新|休刊|人气投票|顺位(?:发表|公布)|单行本(?:发售|上市)|卷头彩页|读者调查|彩页|下一话)/;

// 活人感：AI 腔禁用词 / 句式（本地质检用）
export const AI_PHRASES = ['总的来说', '整体来看', '不得不说', '作为读者', '值得一看', '这一话整体', '这一章整体', '综上所述', '可以看出', '令人期待', '堪称', '无疑是', '不仅', '而且', '更是将'];

// 活人感：少样本示例（手写，只学语气和长度，不要照抄；不涉及真实作品/真人）
export const FEW_SHOT_EXAMPLES = [
  '【短帖】「第三页背景招牌写着『雨夜』，和第一话开头一模一样……细思极恐」',
  '【尖叫楼】「啊啊啊啊啊啊啊」「啊啊啊我死了」「啊啊啊啊（复读）」',
  '【阴阳怪气】「哇，作者真是太有创意了呢，又失忆」',
  '【跑题水帖】「求个原图，想当壁纸」「话说隔壁那部更新了没」',
  '【长评】「把第2页和第14页对比着看：同样是对峙构图，上次主角在左，这次换到右边了。分镜是反着来的，意思就是两个人的位置调过来了——之前是他求人，现在轮到对面了。」',
  '【回复】「+1」「笑死」「楼主说得对」「楼上你礼貌吗」「蹲后续」',
];

export const BUSY_TEXTS = [
  '编辑部正在排版…',
  '印刷机正在轰鸣…',
  '读者们正在赶来…',
  '论坛服务器正在冒烟…',
  '责编正在写寄语…',
];

// ============================================================
// 作品类型注册表（首次设定向导选一次，之后分区 / 术语 / 提示词都按它来）
//   unit 一话单位；unitBig 页签叫法；reader 读者称呼；danmaku 弹幕叫法；
//   hiatus 停更叫法；boards 论坛 6 个分区（第一个是默认分区）
// ============================================================
export const WORK_TYPES = {
  comic: {
    label: '漫画', unit: '话', unitBig: '本话', reader: '读者', danmaku: '段评', hiatus: '休刊',
    boards: ['综合', '战力', '考据', '同人', '黑泥', '匿名'],
    tags: ['热血', '少年', '冒险', '奇幻', '穿越', '转生', '系统', '异能', '战斗', '智斗', '悬疑', '恐怖', '搞笑', '日常', '恋爱', '后宫', 'BL', 'GL', '群像', '运动', '机甲', '治愈', '致郁', '反派', '学院', '修仙', '武侠'],
  },
  novel: {
    label: '小说', unit: '章', unitBig: '本章', reader: '书粉', danmaku: '章评', hiatus: '断更',
    boards: ['综合书评', '角色讨论', '细节考据', '同人创作', '排雷吐槽', '匿名树洞'],
    tags: ['玄幻', '仙侠', '都市', '言情', '历史', '科幻', '悬疑', '无限流', '快穿', '系统', '重生', '种田', '宫斗', '网游', '轻小说', '克苏鲁', '规则怪谈', '甜宠', '虐恋', '群像'],
  },
  short_drama: {
    label: '短剧', unit: '集', unitBig: '本集', reader: '剧粉', danmaku: '弹幕', hiatus: '停更',
    boards: ['剧情讨论', '角色讨论', '名场面', '同人二创', '吐槽避雷', '匿名树洞'],
    tags: ['霸总', '逆袭', '重生', '穿越', '复仇', '甜宠', '虐恋', '战神', '神医', '赘婿', '豪门', '古装', '年代', '悬疑', '家庭', '打脸', '马甲', '追妻'],
  },
  anime: {
    label: '动画', unit: '集', unitBig: '本集', reader: '观众', danmaku: '弹幕', hiatus: '停播',
    boards: ['综合', '战力', '考据', '同人', '黑泥', '匿名'],
    tags: ['热血', '机战', '异世界', '日常', '恋爱', '运动', '奇幻', '悬疑', '治愈', '致郁', '音乐', '偶像'],
  },
  game: {
    label: '游戏', unit: '章', unitBig: '本章', reader: '玩家', danmaku: '弹幕', hiatus: '停更维护',
    boards: ['综合', '强度榜', '剧情考据', '同人创作', '黑泥', '匿名'],
    tags: ['RPG', '开放世界', '抽卡', '竞技', '恐怖', '解谜', '模拟经营', '乙女', '独立游戏', '剧情向'],
  },
  mixed: {
    label: '混合', unit: '话', unitBig: '本话', reader: '读者', danmaku: '弹幕', hiatus: '停更',
    boards: ['综合', '战力', '考据', '同人', '黑泥', '匿名'],
    tags: ['热血', '穿越', '系统', '群像', '恋爱', '悬疑', '奇幻', '日常', '战斗', '搞笑'],
  },
};

export const HEATS = {
  niche: { label: '小众宝藏', hint: '读者不多但很真情实感，帖子少而精，几乎没有水军' },
  normal: { label: '正常连载', hint: '人气稳定，有吹有黑，论坛日常热闹' },
  hit: { label: '爆款', hint: '出圈大热，帖子多、路人盘大、有营销号和水军、黑子也多' },
};

// 所有分区名 → 颜色（按关键词归类）
export const BOARD_COLOR_RULES = [
  [/战力|强度/, '#ff7a00'],
  [/考据|细节/, '#2f6fed'],
  [/同人|二创|创作/, '#d63384'],
  [/黑泥|排雷|吐槽|避雷/, '#5c5c66'],
  [/匿名|树洞/, '#0aa37f'],
  [/角色/, '#8e44ad'],
];
export function boardColor(name) {
  const s = String(name || '');
  if (BOARD_COLORS[s]) return BOARD_COLORS[s];
  for (const [re, color] of BOARD_COLOR_RULES) if (re.test(s)) return color;
  return '#e60012';
}

// ============================================================
// 平台注册表（元数据）
//   默认只启用 radish（萝卜王，固定启用）；其他平台默认关闭，在「平台管理页」里开启。
//   status: 'ready' 已可用 / 'soon' 界面已就绪、生成功能后续版本接入
//   后续接生成时：每个平台的 prompt / normalize / render 按设计方案第 6 节接口扩展，不在核心里写 if (id === 'xxx')
// ============================================================
export const PLATFORMS = [
  {
    id: 'radish', name: '萝卜王', color: '#ff6a00', locked: true, defaultEnabled: true, status: 'ready',
    intro: '综合内容平台社区：论坛、作品主页、王冠战榜',
    langNote: '中文为主，可夹英文 / 日文',
    tokenHint: '约 2.5~4k tokens/话',
  },
  {
    id: 'manga', name: '漫画', color: '#c98a1b', defaultEnabled: false, status: 'ready', noLang: true,
    intro: '漫画生图：把本话剧情浓缩成分镜漫画页',
    langNote: '—',
    tokenHint: '按页数生图（可选）',
  },
  {
    id: 'lofter', name: 'LOFTER', color: '#00b96b', defaultEnabled: false, status: 'ready',
    intro: '同人创作社区：同人文、同人图',
    langNote: '中文为主，可夹英文 / 日文',
    tokenHint: '约 1~2k tokens/话（含译文）',
  },
  {
    id: 'ao3', name: 'AO3', color: '#990000', defaultEnabled: false, status: 'ready',
    intro: '同人小说档案馆：标签体系、kudos',
    langNote: 'English 为主，同步生成中文译文',
    tokenHint: '约 1.5~2.5k tokens/话（含译文）',
  },
  {
    id: 'pixiv', name: 'Pixiv', color: '#0096fa', defaultEnabled: false, status: 'ready',
    intro: '插画 / 漫画 / 小说投稿站',
    langNote: '日本語为主，同步生成中文译文',
    tokenHint: '约 1.5~2.5k tokens/话（含译文）',
  },
  {
    id: 'x', name: 'X', color: '#111111', defaultEnabled: false, status: 'ready',
    intro: '短推文、转发、串、趋势',
    langNote: '中文为主，可夹英文 / 日文',
    tokenHint: '约 1~2k tokens/话（含译文）',
  },
];

// 图片生成（可选）：内置画风预设与默认提示词模板（来源见 docs/升级设计方案 6.9）
// 默认锁定二次元手绘，负面词排除写实真人照片 / 3D，避免「真人感」
export const IMAGE_STYLES = {
  cel: {
    label: '赛璐璐动画风（默认）',
    tags: 'masterpiece, best quality, anime style, anime cel shading, clean black outlines, flat color fill, hard shadow, anime screencap, detailed anime eyes, vibrant hair color, 2D animation, anime key visual',
    suffix: 'highres, crisp lines, vibrant colors',
  },
  painted: {
    label: '厚涂立绘',
    tags: 'masterpiece, best quality, anime style, anime game splash art, highly detailed painted illustration, dynamic action pose, cinematic dramatic lighting, jewel-like eyes, ornate accessories',
    suffix: 'painterly brushstrokes, dramatic light, detailed background',
  },
  manga: {
    label: '漫画分镜',
    tags: 'masterpiece, best quality, manga, monochrome, screentone, speed lines, dynamic composition, comic panel, inked',
    suffix: 'black and white, screentone shading, ink lines',
  },
  illust: {
    label: '日系插画',
    tags: 'masterpiece, best quality, anime style, pixiv trending illustration, vibrant colors, soft lighting, detailed background',
    suffix: 'detailed background, soft bloom, high saturation',
  },
};
export const DEFAULT_IMAGE_TEMPLATE = '{style}, {prompt}, {extra}, {suffix}';
export const DEFAULT_IMAGE_NEGATIVE = '(worst quality, low quality:1.4), (bad anatomy:1.2), bad hands, extra fingers, missing fingers, mutated hands, poorly drawn hands, deformed, blurry, photorealistic, realistic, real person, 3d, 3d render, photo, photograph, render, cgi, DSLR, semi-realistic, western cartoon, text, watermark, signature, username, jpeg artifacts, extra limbs, fused fingers';

// 统一生图质量串（按底模切换）：漫画与平台配图共用；通用二次元底模用 quality 词，Pony 系用 score_* 词
export const IMAGE_QUALITY = {
  general: 'masterpiece, best quality, absurdres, very aesthetic',
  pony: 'score_9, score_8_up, score_7_up, source_anime, rating_safe',
};
// 平台配图气质词（加在最终 prompt 末尾，按平台区分氛围）
export const PLATFORM_IMAGE_MOOD = {
  lofter: 'soft lighting, gentle expression, romantic atmosphere, clean background',
  x: 'close-up, simple background',
  pixiv: 'illustration, detailed background',
  ao3: 'simple composition',
  radish: '',
};
export const IMAGE_KEY_LS = 'radish_image_key';
export const LLM_KEY_LS = 'radish_llm_key';
export const GENERATION_LEVELS = {
  compact: '精简 · 只生成主内容（省 token）',
  standard: '标准 · 主内容 + 已启用平台各 1 次（推荐）',
  rich: '丰富 · 加剧情切片与回复链扩展',
};

// v2.11.0：漫画生图板块 —— 画风预设 / 配色模式 / 生成时机（复用现有生图 API 配置，不另加一套）
export const MANGA_STYLES = {
  shoujoRetro: '日漫古早（守护甜心）',
  guomanRetro: '国漫古早（斗罗大陆 / 知音漫客）',
  western: '美漫',
  custom: '自定义',
};
export const MANGA_PALETTES = {
  full: '全彩',
  bicolor: '全黑白',
  cover: '封面彩色 + 内页黑白',
  auto: '自动（按漫画类型决定）',
};
export const MANGA_TIMINGS = {
  follow: '跟随萝卜王「更新」同时生成',
  manual: '单独生成（手动触发）',
};

export const DEFAULT_SETTINGS = {
  mangaTitle: '',
  autoUpdate: true,
  pace: 'standard',
  hiatusChance: 8,
  danmakuAnim: true,
  usePreset: false,
  postToChat: false,
  compact: false,
  maxContextChars: 1800,
  // v2.1.0 新增
  platforms: { radish: true, lofter: false, ao3: false, pixiv: false, x: false, manga: false },
  generationLevel: 'standard',
  crossLinks: false,             // 跨平台链接：默认关闭，在平台管理页手动开启
  showTranslationDefault: false, // 译文默认收起，点每条内容的「译」按钮才展开
  realismCheck: true,
  // v2.7.0：其他平台的内容语言（按平台单独设置；默认全中文）
  platformLang: { lofter: 'zh', x: 'zh', ao3: 'zh', pixiv: 'zh' },
  imageGen: {
    enabled: false,
    mode: 'on-demand',           // v2.8.0：生图方式 —— 'batch' 批量（更新一话自动全生成）/ 'on-demand' 按需（卡片点按钮才生成，省 API）
    apiType: 'openai',           // OpenAI 兼容：POST {baseUrl}/images/generations
    baseUrl: '',
    model: '',
    size: '1024x1024',
    style: 'cel',
    modelTemplate: 'general',      // 生图底模：general 通用二次元 / pony Pony 系（影响质量串与负面）
    extraTags: '',
    template: DEFAULT_IMAGE_TEMPLATE,
    negative: DEFAULT_IMAGE_NEGATIVE,
    countMode: 'random',         // v2.7.0：每话生图数量 —— 'fixed' 固定张数 / 'random' 随机范围（二选一）
    fixedCount: 3,
    randomMin: 2,
    randomMax: 5,
  },
  // v2.9.0：文本生成 API（生成读者反响内容）来源 —— 'tavern' 跟随酒馆当前连接（默认）/ 'custom' 自定义 OpenAI 兼容 API
  llm: {
    source: 'tavern',
    baseUrl: '',
    model: '',
  },
  // v2.11.0：漫画生图板块（默认关闭，见 platforms.manga）——画风 / 配色 / 生成时机；古风题材自动套用国漫古早的古风变体
  manga: {
    style: 'shoujoRetro',   // 画风：shoujoRetro / guomanRetro / western / custom
    customStyle: '',        // 自定义画风（英文提示词，style=custom 时生效）
    negative: '',           // 漫画专属负面提示词（英文，留空则用生图 API 的负面词）
    palette: 'full',        // 配色：full 全彩 / bicolor 全黑白 / cover 封面彩+内页黑白 / auto 自动
    timing: 'follow',       // 生成时机：follow 跟随更新 / manual 单独生成
    pages: 4,               // 每话页数（1~10）
  },
};

// v2.7.0：其他平台的内容语言选项
export const PLATFORM_LANGS = {
  zh: '全中文',
  mix: '中日英混杂',
  other: '其他语言混杂',
};

// 作者腔质检：检测生成结果是否残留「作者/写手/旁白」口吻（预设污染）
export const AUTHOR_VOICE_RE = /(我作为作者|作为写手|作为创作者|本章我|这一章我|这一话我|写到这里|我决定让|作者注|画外音|旁白：|我写到|在我笔下)/i;

function normPlatformLang(v) {
  return (v === 'mix' || v === 'other') ? v : 'zh';
}
function normImageGenCount(cfg) {
  cfg.mode = cfg.mode === 'batch' ? 'batch' : 'on-demand';   // v2.8.0：生图方式归一化（默认按需）
  cfg.countMode = cfg.countMode === 'fixed' ? 'fixed' : 'random';
  cfg.fixedCount = clamp(Math.round(num(cfg.fixedCount, 3)) || 3, 1, 20);
  cfg.randomMin = clamp(Math.round(num(cfg.randomMin, 2)) || 2, 1, 20);
  cfg.randomMax = clamp(Math.round(num(cfg.randomMax, 5)) || 5, cfg.randomMin, 20);
  return cfg;
}

// ============================================================
// 纯工具函数（不读酒馆上下文、不碰 DOM）
// ============================================================
export function str(v, d) {
  if (v === null || v === undefined) return d === undefined ? '' : d;
  const s = String(v).trim();
  return s ? s : (d === undefined ? '' : d);
}

export function num(v, d) {
  if (typeof v === 'number' && isFinite(v)) return v;
  if (typeof v === 'string') {
    const s = v.replace(/,/g, '').trim();
    const m = s.match(/(-?\d+(?:\.\d+)?)\s*(万|w|k|千)?/i);
    if (m) {
      let n = parseFloat(m[1]);
      const u = (m[2] || '').toLowerCase();
      if (u === '万' || u === 'w') n *= 10000;
      else if (u === 'k' || u === '千') n *= 1000;
      if (isFinite(n)) return n;
    }
  }
  return d;
}

export function arr(v) {
  return Array.isArray(v) ? v : [];
}

export function clamp(n, a, b) {
  n = num(n, a);
  return Math.min(b, Math.max(a, n));
}

export function randInt(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

export function esc(s) {
  return String(s === null || s === undefined ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function plain(s) {
  return String(s === null || s === undefined ? '' : s)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function fmtNum(n) {
  n = Math.round(num(n, 0));
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function fmtLikes(n) {
  n = Math.round(num(n, 0));
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, '') + '万';
  return fmtNum(n);
}

export function hashStr(s) {
  s = String(s || '');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function avatarOf(name) {
  return AVATARS[hashStr(name) % AVATARS.length];
}

export function avatarColor(name) {
  return 'hsl(' + (hashStr(name) % 360) + ', 62%, 84%)';
}

export function levelOf(name) {
  return 3 + (hashStr(name) % 9);
}

export function escBr(s) {
  return esc(s).replace(/\n/g, '<br>');
}

export { normPlatformLang, normImageGenCount };
