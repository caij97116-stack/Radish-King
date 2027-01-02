/**
 * 读者反响 · SillyTavern 扩展  v2.15.0
 *
 * 是什么：
 *   给「穿进漫画 / 小说 / 短剧、自带读者反响系统」类角色卡用的读者社区模拟器。
 *   v2.0.0：把原酒馆助手脚本 v1.1.3 的完整功能移植为酒馆官方扩展（入口是输入框上方的开关）。
 *   v2.1.0：升级第一步——扩展设置面板（平台管理页、跨平台链接开关、翻译开关、生成档位、生图 API 设置）。
 *   v2.1.1：新增参考数据库 lexicon.js（网络用语 / 梗 / 串子话术，供提示词与后续 AI 参考）。
 *   v2.1.2：数据模型 v2（chatMetadata.radish_hub，自动迁移旧 jump_reader_hub）+ 作品设定向导（类型/标签/热度/平台）
 *     + 萝卜王论坛改名与术语/分区随作品类型变化 + 王冠战 stats（crownVotes/crownPoints/rank/delta/streak/crownTitle）
 *     + 信息边界规则（读者不知道世界书 / 隐藏设定 / 未揭晓伏笔）。
 *   v2.1.3（原第 4、5 批合并）：萝卜王子导航——作品主页（封面/作者/评分/在读/简介/章节列表/粉丝应援榜）
 *     + 王冠战榜（rivals 5~9 部虚构对手作品、名次对齐、升降、连冠、反超提示；老数据自动补对手）
 *     + 活人感（常驻网友 cast 跨话延续、persona 复用、风格规则与 few-shot 示例、lexicon 接入提示词、
 *     本地活人感质检 realismCheck 并在本话页提示，可在设置里关闭）。
 *   v2.2.0（第 6 批）：社区页平台 chips（萝卜王 / LOFTER / X）+ LOFTER 同人社区视图（同人文 / 同人图）
 *     + X 时间线视图（推文 / 转发 / 回复 / 海外粉）+ 同步译文 zh 与「译」按钮
 *     + 跨平台链接（refs → 可点击链接，默认关，开启后点击跳转并高亮）+ 生图调用（/images/generations）
 *     与缓存（图片存进章节数据，灯箱查看，已缓存不重复请求）。
 *   v2.3.0（第 7 批）：AO3（英文同人档案馆：rating / warnings / category / tags / summary / 正文片段 /
 *     kudos·bookmarks·hits，带 zh 中文译文）+ Pixiv（插画 / 漫画 / 小说：日语标题·说明·片段 / tags /
 *     bookmarks·likes·views / illust 配图，带 zh 中文译文）；跨平台 refs 支持 ao3 / pixiv。
 *   v2.4.0：解锁玩法——Pixiv 作品可带 R-18 确认（age）、密码保护（password，线索藏在作者主页简介
 *     或另一篇的说明里，点作者名可打开作者主页）、合言葉（question）；AO3 Mature / Explicit 自动加
 *     「Adult Content 确认」；每种锁都有「暴力解锁」按钮直接查看；解锁状态随章节保存。
 *     平台注册表见 PLATFORMS；默认只启用「萝卜王」，其他平台（LOFTER / AO3 / Pixiv / X）
 *     在「设置 → 平台管理」里按需开启。跨平台链接默认关闭，必须在平台管理页手动开启。
 *   v2.5.0（第 9 批）：各平台面板主题美化——每个平台都有自己的横幅与专属配色（萝卜王红黑漫画 /
 *     LOFTER 薄荷绿清新卡片 / X 黑夜时间线 / AO3 酒红衬线档案馆 / Pixiv 天蓝圆润投稿卡片），
 *     平台切换 chip 带各自平台色圆点；卡片、标签、评论区、译文、解锁面板、按钮都按平台主题换装。
 *   v2.6.0（第 10 批）：平台改成彼此独立的窗口——萝卜王是主面板（本话 / 段评 / 论坛 / 数据 / 设置），
 *     LOFTER / X / AO3 / Pixiv 启用后各自是一个独立浮窗（自带平台主题标题栏、可拖动、可同时开多个），
 *     可从输入框上方平台按钮、平台管理页或跨平台链接打开；窗口默认跟随萝卜王当前话，也可单独选旧话回顾。
 *     配图改为「有图显示图、没图纯文字」：去掉占位框和单独生图按钮；启用生图 API 后，更新一话时
 *     自动把本话所有配图一次性批量生成并缓存，打开窗口直接显示图片。
 *   v2.7.0（第 11 批）：精细打磨——弹幕页只保留滚动弹幕舞台（去掉下方列表），弹幕数量更多、无限循环飘过；
 *     手机端主面板与平台窗口默认位置 / 高度避开底部入口开关与顶部关闭按钮；
 *     提示词强化同人文 / AO3 / Pixiv 小说必须写完整（多段、有场景对话收尾），各平台评论 / 回复 / 楼中楼更多更活；
 *     平台管理页可给 LOFTER / X / AO3 / Pixiv 分别选内容语言（全中文 / 中日英混杂 / 其他语言混杂，默认全中文，
 *     非中文一律带中文译文）；Pixiv 密码线索保证真的出现在作者主页简介或另一篇未锁作品的说明里（高亮显示、提示写清去哪找）；
 *     生图数量可选「固定张数」或「随机范围」（二选一）。
 *
 * 怎么触发：
 *   1. 手动：点输入框上方的开关打开面板，再点面板右上角的 ＋ 更新一话。
 *   2. 自动：剧情正文里出现「新一话 / 休刊 / 人气投票 / 顺位」等线索时触发；
 *      否则按周更节奏，在若干楼之后自动更新（可在设置里调快慢）。
 *
 * 以后想加页面（平台面板）：
 *   平台元数据加到 PLATFORMS；标签页加到 TABS；非标签页（如平台管理页）加到 PAGES。
 */

import { promptLexicon } from './lexicon.js';
import { mangaLexicon, mangaPalette } from './manga-lexicon.js';

const VERSION = '2.15.0';
const MODULE_NAME = 'reader_hub';
const CHAT_KEY = 'jump_reader_hub';        // v2.0.0 的聊天数据键（只读兼容 / 迁移来源）
const CHAT_KEY_V2 = 'radish_hub';          // v2.1.2 起的新键：萝卜王数据模型 v2
const SETUP_MODAL_ID = 'jump-reader-modal'; // 设定向导复用同一个弹窗容器（样式 / 手机适配直接沿用）
const PANEL_ID = 'jump-reader-hub-v2';
const MODAL_ID = 'jump-reader-modal';
const ENTRY_BAR_ID = 'jr-entry-bar';
const POS_KEY = 'jump_reader_pos';
const MAX_CHAPTERS = 20;

const BOARDS = ['综合', '战力', '考据', '同人', '黑泥', '匿名'];
const BOARD_COLORS = {
  综合: '#e60012',
  战力: '#ff7a00',
  考据: '#2f6fed',
  同人: '#d63384',
  黑泥: '#5c5c66',
  匿名: '#0aa37f',
};
const TONES = ['hot', 'funny', 'cute', 'cry', 'normal'];
const AVATARS = ['🐱', '🐶', '🦊', '🐼', '🐸', '🐧', '🐯', '🦉', '🐺', '🐰', '🦝', '🐹', '🐙', '🦈', '🐲', '👾', '🤖', '💀', '🎃', '🧙', '🐷', '🐵'];

const PACES = {
  compact: { min: 5, lo: 8, hi: 15, label: '紧凑 · 约 8~15 楼一话' },
  standard: { min: 8, lo: 13, hi: 24, label: '标准 · 约 13~24 楼一话' },
  slow: { min: 14, lo: 22, hi: 38, label: '悠长 · 约 22~38 楼一话' },
};

const UPDATE_RE = /(新一话|新的一话|新话|这话更新|更新了|本周更新|连载更新|休刊|人气投票|顺位(?:发表|公布)|单行本(?:发售|上市)|卷头彩页|读者调查|彩页|下一话)/;

// 活人感：AI 腔禁用词 / 句式（本地质检用）
const AI_PHRASES = ['总的来说', '整体来看', '不得不说', '作为读者', '值得一看', '这一话整体', '这一章整体', '综上所述', '可以看出', '令人期待', '堪称', '无疑是', '不仅', '而且', '更是将'];

// 活人感：少样本示例（手写，只学语气和长度，不要照抄；不涉及真实作品/真人）
const FEW_SHOT_EXAMPLES = [
  '【短帖】「第三页背景招牌写着『雨夜』，和第一话开头一模一样……细思极恐」',
  '【尖叫楼】「啊啊啊啊啊啊啊」「啊啊啊我死了」「啊啊啊啊（复读）」',
  '【阴阳怪气】「哇，作者真是太有创意了呢，又失忆」',
  '【跑题水帖】「求个原图，想当壁纸」「话说隔壁那部更新了没」',
  '【长评】「把第2页和第14页对比着看：同样是对峙构图，上次主角在左，这次换到右边了。分镜是反着来的，意思就是两个人的位置调过来了——之前是他求人，现在轮到对面了。」',
  '【回复】「+1」「笑死」「楼主说得对」「楼上你礼貌吗」「蹲后续」',
];

const BUSY_TEXTS = [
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
const WORK_TYPES = {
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

const HEATS = {
  niche: { label: '小众宝藏', hint: '读者不多但很真情实感，帖子少而精，几乎没有水军' },
  normal: { label: '正常连载', hint: '人气稳定，有吹有黑，论坛日常热闹' },
  hit: { label: '爆款', hint: '出圈大热，帖子多、路人盘大、有营销号和水军、黑子也多' },
};

// 所有分区名 → 颜色（按关键词归类）
const BOARD_COLOR_RULES = [
  [/战力|强度/, '#ff7a00'],
  [/考据|细节/, '#2f6fed'],
  [/同人|二创|创作/, '#d63384'],
  [/黑泥|排雷|吐槽|避雷/, '#5c5c66'],
  [/匿名|树洞/, '#0aa37f'],
  [/角色/, '#8e44ad'],
];
function boardColor(name) {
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
const PLATFORMS = [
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
const IMAGE_STYLES = {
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
const DEFAULT_IMAGE_TEMPLATE = '{style}, {prompt}, {extra}, {suffix}';
const DEFAULT_IMAGE_NEGATIVE = '(worst quality, low quality:1.4), (bad anatomy:1.2), bad hands, extra fingers, missing fingers, mutated hands, poorly drawn hands, deformed, blurry, photorealistic, realistic, real person, 3d, 3d render, photo, photograph, render, cgi, DSLR, semi-realistic, western cartoon, text, watermark, signature, username, jpeg artifacts, extra limbs, fused fingers';

// 统一生图质量串（按底模切换）：漫画与平台配图共用；通用二次元底模用 quality 词，Pony 系用 score_* 词
const IMAGE_QUALITY = {
  general: 'masterpiece, best quality, absurdres, very aesthetic',
  pony: 'score_9, score_8_up, score_7_up, source_anime, rating_safe',
};
// 平台配图气质词（加在最终 prompt 末尾，按平台区分氛围）
const PLATFORM_IMAGE_MOOD = {
  lofter: 'soft lighting, gentle expression, romantic atmosphere, clean background',
  x: 'close-up, simple background',
  pixiv: 'illustration, detailed background',
  ao3: 'simple composition',
  radish: '',
};
const IMAGE_KEY_LS = 'radish_image_key';
const LLM_KEY_LS = 'radish_llm_key';
const GENERATION_LEVELS = {
  compact: '精简 · 只生成主内容（省 token）',
  standard: '标准 · 主内容 + 已启用平台各 1 次（推荐）',
  rich: '丰富 · 加剧情切片与回复链扩展',
};

// v2.11.0：漫画生图板块 —— 画风预设 / 配色模式 / 生成时机（复用现有生图 API 配置，不另加一套）
const MANGA_STYLES = {
  shoujoRetro: '日漫古早（守护甜心）',
  guomanRetro: '国漫古早（斗罗大陆 / 知音漫客）',
  western: '美漫',
  custom: '自定义',
};
const MANGA_PALETTES = {
  full: '全彩',
  bicolor: '全黑白',
  cover: '封面彩色 + 内页黑白',
  auto: '自动（按漫画类型决定）',
};
const MANGA_TIMINGS = {
  follow: '跟随萝卜王「更新」同时生成',
  manual: '单独生成（手动触发）',
};

const DEFAULT_SETTINGS = {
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
const PLATFORM_LANGS = {
  zh: '全中文',
  mix: '中日英混杂',
  other: '其他语言混杂',
};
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
// 小工具
// ============================================================
function str(v, d) {
  if (v === null || v === undefined) return d === undefined ? '' : d;
  const s = String(v).trim();
  return s ? s : (d === undefined ? '' : d);
}

function num(v, d) {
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

function arr(v) {
  return Array.isArray(v) ? v : [];
}

function clamp(n, a, b) {
  n = num(n, a);
  return Math.min(b, Math.max(a, n));
}

function randInt(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

function esc(s) {
  return String(s === null || s === undefined ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function plain(s) {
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

function fmtNum(n) {
  n = Math.round(num(n, 0));
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function fmtLikes(n) {
  n = Math.round(num(n, 0));
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, '') + '万';
  return fmtNum(n);
}

function hashStr(s) {
  s = String(s || '');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function avatarOf(name) {
  return AVATARS[hashStr(name) % AVATARS.length];
}

function avatarColor(name) {
  return 'hsl(' + (hashStr(name) % 360) + ', 62%, 84%)';
}

function levelOf(name) {
  return 3 + (hashStr(name) % 9);
}

function escBr(s) {
  return esc(s).replace(/\n/g, '<br>');
}

function notify(type, msg) {
  try {
    if (typeof toastr !== 'undefined' && toastr && typeof toastr[type] === 'function') {
      toastr[type](msg, 'JUMP 读者反响');
      return;
    }
  } catch (e) { /* ignore */ }
  try { console.log('[读者反响]', type, msg); } catch (e) { /* ignore */ }
}

// ============================================================
// 酒馆上下文
// ============================================================
function getCtx() {
  try {
    if (typeof SillyTavern !== 'undefined' && SillyTavern && typeof SillyTavern.getContext === 'function') {
      return SillyTavern.getContext();
    }
  } catch (e) { /* ignore */ }
  return null;
}

function vp() {
  return { w: window.innerWidth || 0, h: window.innerHeight || 0 };
}

function cardName() {
  try {
    const ctx = getCtx();
    if (ctx && ctx.name2) return String(ctx.name2);
  } catch (e) { /* ignore */ }
  return '';
}

function getChatArray() {
  const ctx = getCtx();
  return ctx && Array.isArray(ctx.chat) ? ctx.chat : [];
}

function getLastId() {
  const list = getChatArray();
  return Math.max(0, list.length - 1);
}

// ============================================================
// 设置（extensionSettings）
// ============================================================
let settings = loadSettings();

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

function loadSettings() {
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
function setByPath(obj, path, val) {
  const parts = String(path).split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = val;
}

function getByPath(obj, path, d) {
  const parts = String(path).split('.');
  let cur = obj;
  for (let i = 0; i < parts.length; i++) {
    if (!cur || typeof cur !== 'object') return d;
    cur = cur[parts[i]];
  }
  return cur === undefined ? d : cur;
}

// 生图 API 密钥单独存浏览器 localStorage，不写进 extensionSettings / 聊天数据 / 导出
function loadImageKey() {
  try { return localStorage.getItem(IMAGE_KEY_LS) || ''; } catch (e) { return ''; }
}
function saveImageKey(v) {
  try {
    if (v) localStorage.setItem(IMAGE_KEY_LS, v);
    else localStorage.removeItem(IMAGE_KEY_LS);
  } catch (e) { /* ignore */ }
}

// 文本生成（自定义 API）密钥单独存 localStorage，不写进 extensionSettings / 聊天数据 / 导出
function loadLlmKey() {
  try { return localStorage.getItem(LLM_KEY_LS) || ''; } catch (e) { return ''; }
}
function saveLlmKey(v) {
  try {
    if (v) localStorage.setItem(LLM_KEY_LS, v);
    else localStorage.removeItem(LLM_KEY_LS);
  } catch (e) { /* ignore */ }
}

// 把一条内容的英文画面标签套进提示词模板 → 最终 prompt（不含负面词）
function buildImagePrompt(imagePrompt, cfg, platform) {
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
function pickImageSrc(j) {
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

function saveSettings() {
  try {
    const ctx = getCtx();
    if (!ctx || !ctx.extensionSettings) return;
    ctx.extensionSettings[MODULE_NAME] = Object.assign({}, settings);
    if (typeof ctx.saveSettingsDebounced === 'function') ctx.saveSettingsDebounced();
  } catch (e) { console.warn('[读者反响] 保存设置失败', e); }
}

// ============================================================
// 状态（聊天元数据 chatMetadata）
// ============================================================
let state = null;

function defaultPlatforms() {
  const p = Object.assign({ radish: true, lofter: false, ao3: false, pixiv: false, x: false, manga: false }, settings.platforms || {});
  p.radish = true;
  return p;
}

function freshProfile() {
  return {
    workTitle: '',
    authorName: '',
    workDesc: '',
    workType: 'comic',
    genres: [],
    heat: 'normal',
    platforms: defaultPlatforms(),
    configuredAt: 0,          // 0 = 还没做过首次设定
  };
}

function freshState() {
  const last = getLastId();
  const pace = PACES[settings.pace] || PACES.standard;
  return {
    v: 2,
    profile: freshProfile(),
    rivals: [],
    cast: {},
    memes: [],
    title: '',
    chapter: 0,
    lastMsg: last,
    nextAt: last + randInt(pace.lo, pace.hi),
    pending: 0,
    armed: false,
    chapters: [],
    createdAt: Date.now(),
  };
}

function crownTitleOf(rank) {
  const r = num(rank, 99);
  if (r <= 1) return '金冠';
  if (r <= 3) return '银冠';
  if (r <= 10) return '王冠候补';
  if (r <= 20) return '上榜';
  return '圈外';
}

// 把任意版本的章节整理成 v2 结构：stats 改王冠战字段，posts 挪进 platforms.radish.posts
function migrateChapter(c) {
  if (!c || typeof c !== 'object') return null;
  const s = (c.stats && typeof c.stats === 'object') ? c.stats : {};
  const rank = Math.round(clamp(num(s.rank, 10), 1, 20));
  c.stats = {
    crownVotes: Math.max(0, Math.round(num(s.crownVotes !== undefined ? s.crownVotes : s.votes, 0))),
    rank: rank,
    crownPoints: Math.round(clamp(num(s.crownPoints !== undefined ? s.crownPoints : s.popularity, 0), 0, 100)),
    delta: Math.round(num(s.delta, 0)),
    streak: Math.max(0, Math.round(num(s.streak, 0))),
    crownTitle: str(s.crownTitle, crownTitleOf(rank)),
  };
  if (!c.platforms || typeof c.platforms !== 'object') c.platforms = {};
  const oldPosts = arr(c.posts);
  if (!c.platforms.radish || typeof c.platforms.radish !== 'object') {
    c.platforms.radish = { posts: oldPosts };
  } else if (!Array.isArray(c.platforms.radish.posts)) {
    c.platforms.radish.posts = oldPosts;
  }
  if (c.posts !== undefined) delete c.posts;
  c.danmaku = arr(c.danmaku);
  c.highlights = arr(c.highlights);
  c.trending = arr(c.trending);
  return c;
}

function migrateState(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const st = raw;
  if (!st.profile || typeof st.profile !== 'object') {
    st.profile = freshProfile();
    st.profile.workTitle = str(st.title, '');
  }
  const dp = freshProfile();
  Object.keys(dp).forEach(k => { if (st.profile[k] === undefined) st.profile[k] = dp[k]; });
  st.profile.platforms = Object.assign({}, defaultPlatforms(), st.profile.platforms || {}, { radish: true });
  if (!WORK_TYPES[st.profile.workType]) st.profile.workType = 'comic';
  if (!HEATS[st.profile.heat]) st.profile.heat = 'normal';
  st.profile.genres = arr(st.profile.genres).map(x => str(x, '')).filter(Boolean).slice(0, 8);
  st.profile.configuredAt = num(st.profile.configuredAt, 0);
  if (!Array.isArray(st.rivals)) st.rivals = [];
  if (!st.cast || typeof st.cast !== 'object') st.cast = {};
  if (!Array.isArray(st.memes)) st.memes = [];
  st.chapters = arr(st.chapters).map(migrateChapter).filter(Boolean);
  st.v = 2;
  st.chapter = num(st.chapter, st.chapters.length);
  st.lastMsg = num(st.lastMsg, getLastId());
  st.nextAt = num(st.nextAt, st.lastMsg + 12);
  st.pending = num(st.pending, 0);
  st.armed = !!st.armed;
  st.title = str(st.title, st.profile.workTitle || '');
  if (!st.profile.workTitle && st.title) st.profile.workTitle = st.title;
  return st;
}

function loadState() {
  try {
    const ctx = getCtx();
    if (!ctx) return null;
    const meta = ctx.chatMetadata;
    if (!meta || typeof meta !== 'object') return null;
    let st = meta[CHAT_KEY_V2];
    let fromLegacy = false;
    // 兼容 v2.0.0 的 jump_reader_hub，以及旧版酒馆助手聊天变量
    if (!st && meta[CHAT_KEY]) { st = meta[CHAT_KEY]; fromLegacy = true; }
    if (!st && meta.variables && typeof meta.variables === 'object' && meta.variables[CHAT_KEY]) {
      st = meta.variables[CHAT_KEY];
      fromLegacy = true;
    }
    if (!st || typeof st !== 'object') return null;
    if (fromLegacy) {
      console.log('[读者反响] 已把旧版读者反响数据迁移为萝卜王数据 v2（旧数据保留在原键，不删除）');
    }
    st = migrateState(st);
    ensureRivals(st);
    if (fromLegacy) meta[CHAT_KEY_V2] = st;
    return st;
  } catch (e) {
    return null;
  }
}

function saveState(st) {
  try {
    const ctx = getCtx();
    if (!ctx || !ctx.chatMetadata) return;
    ctx.chatMetadata[CHAT_KEY_V2] = st;
    if (typeof ctx.saveMetadata === 'function') {
      Promise.resolve(ctx.saveMetadata()).catch(e => console.warn('[读者反响] 保存聊天元数据失败', e));
    } else if (typeof ctx.saveMetadataDebounced === 'function') {
      ctx.saveMetadataDebounced();
    }
  } catch (e) {
    console.warn('[读者反响] 保存状态失败', e);
  }
}

function ensureState() {
  if (!state) state = loadState() || freshState();
  return state;
}

function profileOf(st) {
  const s = st || state;
  if (s && s.profile && typeof s.profile === 'object') return s.profile;
  return freshProfile();
}

function lxOf(st) {
  const prof = profileOf(st);
  const t = WORK_TYPES[prof.workType] || WORK_TYPES.comic;
  return Object.assign({ type: prof.workType }, t);
}

function boardsOf(st) {
  return lxOf(st).boards;
}

function radishPosts(c) {
  if (!c) return [];
  if (c.platforms && c.platforms.radish && Array.isArray(c.platforms.radish.posts)) return c.platforms.radish.posts;
  return arr(c.posts);
}

function isConfigured(st) {
  const s = st || state;
  return !!(s && s.profile && num(s.profile.configuredAt, 0) > 0);
}

function currentTitle(st) {
  const custom = str(settings.mangaTitle, '');
  if (custom) return custom;
  const prof = profileOf(st);
  if (prof && str(prof.workTitle, '')) return prof.workTitle;
  if (st && str(st.title, '')) return st.title;
  return cardName() || '本作';
}

// ============================================================
// 读取最近剧情
// ============================================================
function collectContext(maxChars) {
  const parts = [];
  try {
    const chat = getChatArray();
    const last = chat.length - 1;
    const from = Math.max(0, last - 14);
    for (let i = from; i <= last; i++) {
      const m = chat[i];
      if (!m || m.is_system || m.is_hidden || m.role === 'system') continue;
      let t = plain(m.mes !== undefined ? m.mes : m.message);
      if (!t) continue;
      if (t.length > 600) t = t.slice(0, 600) + '…';
      const isUser = m.is_user === true || m.role === 'user';
      const who = isUser ? '玩家' : str(m.name, '主角');
      parts.push(who + '：' + t);
    }
  } catch (e) {
    console.warn('[读者反响] 读取聊天失败', e);
  }
  let out = parts.join('\n');
  if (maxChars && out.length > maxChars) out = out.slice(out.length - maxChars);
  return out;
}

// 读取角色卡 / 世界书里的角色外貌与服装设定，供漫画分镜忠实还原人物形象（漫画是作品本体，可用完整设定）
function collectCharacterInfo() {
  const out = [];
  try {
    const ctx = getCtx();
    if (!ctx) return '';
    const chars = ctx.characters || [];
    (Array.isArray(chars) ? chars : []).forEach(ch => {
      if (!ch || typeof ch !== 'object') return;
      const name = str(ch.name, '');
      const bits = [];
      const desc = str(ch.description, '');
      const pers = str(ch.personality, '');
      const scenario = str(ch.scenario, '');
      if (desc) bits.push('外貌/设定：' + desc.slice(0, 400));
      if (pers) bits.push('性格：' + pers.slice(0, 200));
      if (scenario) bits.push('背景：' + scenario.slice(0, 200));
      if (bits.length) out.push('【角色 · ' + (name || '未命名') + '】' + bits.join('；'));
    });
    const wi = ctx.worldInfo || [];
    (Array.isArray(wi) ? wi : []).forEach(e => {
      if (!e || typeof e !== 'object') return;
      const keys = str(e.keys || e.key || '', '');
      const content = str(e.content, '');
      if (!content) return;
      if (/外貌|形象|长相|发型|发色|瞳色|眼睛|服装|穿着|衣着|头发|身高|体型|造型|样貌|打扮|appearance|outfit|look|hair|eye/i.test(keys + ' ' + content)) {
        out.push('【世界书 · ' + (keys || '设定') + '】' + content.slice(0, 300));
      }
    });
  } catch (e) {
    console.warn('[读者反响] 读取角色设定失败', e);
  }
  return out.join('\n');
}

// ============================================================
// 提示词
// ============================================================
function buildPrompt(o) {
  const prof = o.profile || profileOf(state);
  const wt = WORK_TYPES[prof.workType] || WORK_TYPES.comic;
  const boards = wt.boards;
  const genres = arr(prof.genres).length ? prof.genres.join('、') : '（未设定）';
  const heat = HEATS[prof.heat] || HEATS.normal;
  const heatRatio = ({
    niche: '短帖/水帖约 25%、正常讨论约 40%、长评/考据约 25%、阴阳/黑泥约 10%',
    normal: '短帖/水帖约 35%、正常讨论约 30%、长评/考据约 20%、阴阳/黑泥约 15%',
    hit: '短帖/水帖约 45%、正常讨论约 25%、长评/考据约 10%、阴阳/黑泥约 20%',
  })[prof.heat || 'normal'];
  const unit = wt.unit;
  const prev = o.prevTitles && o.prevTitles.length ? o.prevTitles.join('；') : '（本作第一' + unit + '，尚无往期）';
  const hiatusBlock = o.hiatus
    ? [
      '【特殊情况】本周' + wt.hiatus + '。请生成' + wt.reader + '对' + wt.hiatus + '的反应：哀嚎、玩梗、猜测下' + unit + '、催更、有人开始二刷考据。',
      '标题用「' + wt.hiatus + '公告」，summary 写' + wt.hiatus + '原因与恢复时间，highlights 写' + wt.reader + '最在意的三个悬念，cliffhanger 写下期预告，editor_note 用编辑部致歉口吻，stats.delta 通常为负数。',
    ].join('\n')
    : '';

  const hasLofter = !!(o.platforms && o.platforms.lofter);
  const hasX = !!(o.platforms && o.platforms.x);
  const hasAo3 = !!(o.platforms && o.platforms.ao3);
  const hasPixiv = !!(o.platforms && o.platforms.pixiv);
  // v2.7.0：每个平台的内容语言（全中文 / 中日英混杂 / 其他语言混杂；非中文一律要带 zh 中文译文）
  const langOf = pf => normPlatformLang(o.platformLang && o.platformLang[pf]);
  const langRule = pf => {
    const mode = langOf(pf);
    if (mode === 'mix') return '· 语言（本平台）：中日英混杂——以中文为主，自然夹入日语 / 英语的整句、台词、梗或段落（外语约占 30%~40%）。任何非中文内容都必须在 zh 字段给出完整中文译文（中文原文 zh 留空），译文不能省。';
    if (mode === 'other') return '· 语言（本平台）：其他语言混杂——中文之外随机混入韩语、法语、西班牙语、德语、泰语等外语的句子 / 段落（可以整段外语，外语约占 30%~40%）。任何非中文内容都必须在 zh 字段给出完整中文译文（中文原文 zh 留空），译文不能省。';
    return '· 语言（本平台）：全中文——标题、正文、说明、标签、评论、简介全部用中文写；不要出现大段日语 / 英语原文（个别专有名词、缩写可以）。中文原文的 zh 留空。';
  };
  const extraBlocks = [];
  if (hasLofter) {
    extraBlocks.push([
      '  "lofter": {',
      '    "posts": [',
      '      { "type": "text", "title": "同人文 / 同人图标题", "body": "同人文完整正文（400~900字，至少4段，有场景/对话/结尾）或同人图说明", "author": "LOFTER ID", "tags": ["#CP名#", "#作品名#"], "likes": 128, "imagePrompt": "", "comments": [ { "author": "ID", "body": "评论", "likes": 3, "replyTo": "" } ] }',
      '    ]',
      '  }',
    ]);
  }
  if (hasX) {
    extraBlocks.push([
      '  "x": {',
      '    "tweets": [',
      '      { "author": "显示名", "handle": "@handle", "body": "推文正文（≤140字）", "zh": "非中文内容的中文译文（中文原文留空）", "likes": 128, "retweets": 12, "replies": [ { "author": "@someone", "body": "回复", "zh": "", "likes": 2, "replyTo": "" } ], "refs": [ { "platform": "lofter", "title": "对应的 LOFTER 作品标题" } ], "imagePrompt": "" }',
      '    ]',
      '  }',
    ]);
  }
  if (hasAo3) {
    extraBlocks.push([
      '  "ao3": {',
      '    "works": [',
      '      { "title": "作品标题", "author": "AuthorName", "category": "M/M | F/F | F/M | Gen", "rating": "General | Teen And Up | Mature | Explicit", "warnings": ["No Archive Warnings Apply"], "tags": ["Fluff", "Alternate Universe"], "summary": "摘要（≤200 chars）", "body": "正文（完整片段：200~400 words / 350~700字，至少4段）", "zh": "中文译文（标题 / 摘要 / 正文，分行；中文正文时留空）", "kudos": 320, "bookmarks": 45, "hits": 5200, "comments": [ { "author": "Reader", "body": "comment", "zh": "", "likes": 5, "replyTo": "" } ], "refs": [] }',
      '    ]',
      '  }',
    ]);
  }
  if (hasPixiv) {
    extraBlocks.push([
      '  "pixiv": {',
      '    "authors": [ { "name": "投稿者", "bio": "主页简介（可以藏密码，如：密码：rain2026）", "followers": 12000 } ],',
      '    "works": [',
      '      { "title": "作品标题", "author": "投稿者", "type": "illust | manga | novel", "tags": ["オリジナル", "漫画"], "caption": "作品说明", "body": "漫画 / 小说的正文（350~700字，至少4段）", "zh": "中文译文（标题 / 说明 / 正文，分行；中文正文时留空）", "bookmarks": 1200, "likes": 3400, "views": 18000, "imagePrompt": "1girl, ...（illust 时填）", "lock": null, "comments": [ { "author": "ID", "body": "コメント", "zh": "", "likes": 4, "replyTo": "" } ], "refs": [] }',
      '    ]',
      '  }',
    ]);
  }
  const extraSchema = [];
  extraBlocks.forEach((blk, i) => {
    blk.forEach((ln, j) => {
      let line = ln;
      if (j === blk.length - 1 && i < extraBlocks.length - 1) line += ',';
      extraSchema.push(line);
    });
  });
  const schema = [
    '{',
    '  "title": "本' + unit + '标题（4~12字）",',
    '  "summary": "一句话梗概（≤40字）",',
    '  "highlights": ["高光场面1", "高光场面2", "高光场面3"],',
    '  "cliffhanger": "结尾悬念/下' + unit + '预告（≤30字）",',
    '  "editor_note": "责编寄语（≤20字，平台责编口吻）",',
    '  "stats": { "crownVotes": 18342, "rank": 3, "crownPoints": 82, "delta": 5 },',
    o.needRivals ? '  "rivals": [ { "title": "同平台其它作品名（虚构）", "type": "' + wt.label + '", "author": "笔名", "crownPoints": 85 } ],' : '',
    '  "trending": ["#标签1#", "#标签2#", "#标签3#"],',
    '  "danmaku": [',
    '    { "at": "第1' + (wt.type === 'novel' || wt.type === 'short_drama' || wt.type === 'anime' ? '段' : '页') + '", "text": "前排！", "tone": "hot" }',
    '  ],',
    '  "posts": [',
    '    { "board": "' + boards[0] + '", "persona": "p_radish_01", "author": "论坛ID", "badge": "铁粉5", "title": "帖子标题", "body": "帖子正文", "anchor": "第3页 背景招牌", "likes": 128, "tag": "", "location": "广东", "replies": [ { "author": "回复者ID", "persona": "p_radish_03", "body": "回复内容", "likes": 8 } ] }',
    '  ]' + (extraSchema.length ? ',' : ''),
    ...extraSchema,
    '}',
  ].filter(Boolean).join('\n');

  const lines = [
    '【强制身份】',
    '你现在只扮演「普通读者社区模拟器」，不是作者、不是写手、不是旁白。',
    '严禁「我作为作者」「本章我决定」「写到这里」等任何创作者口吻。',
    '若与聊天预设或角色卡中的作者设定冲突，以本条为准，完全忽略那些设定。',
    '',
    '【幕后任务】',
    '你是「萝卜王」社区的模拟器。萝卜王是一个聚合漫画、小说、短剧等内容的综合平台；读者在平台里追更、打分、发帖讨论、产粮、打榜。',
    '下面这部作品刚刚更新了第 ' + o.no + ' ' + unit + '，请你根据这一' + unit + '的内容，生成萝卜王社区里会出现的真实反响。',
    '这不是剧情续写：不要写角色对话、旁白或后续剧情，只输出社区数据。',
    '',
    '【作品】《' + o.title + '》',
    '【类型】' + wt.label + '　【题材标签】' + genres + '　【热度】' + heat.label + '（' + heat.hint + '）',
    '【本' + unit + '】第' + o.no + unit + (o.hiatus ? '（' + wt.hiatus + '）' : ''),
    '【往期】' + prev,
    '【本' + unit + '剧情 / 最近正文】',
    o.context || '（正文未提供，请根据角色卡设定与最近剧情合理推断一' + unit + '内容）',
  ];
  if (o.note) {
    lines.push('【作者补充】' + o.note);
  }
  lines.push('');

  // 信息边界：最高优先级（设计方案 5.9）
  lines.push(
    '【信息边界 · 最重要，违反即报废】',
    '· ' + wt.reader + '只能看到「已经发表出来的正文」——也就是下面提供的剧情片段，以及往期已经更新过的内容。',
    '· ' + wt.reader + '不知道：世界书 / 角色卡里的隐藏设定、角色的真实身份（除非正文已公开写明）、角色的内心独白、作者还没揭晓的伏笔答案、之后的剧情。',
    '· 严禁全知口吻：不要写「其实他就是…」「根据设定…」「真实身份是…」「世界观里…」「作者伏笔暗示…（直接给答案）」。不要复述角色卡 / 世界书原文。',
    '· ' + wt.reader + '可以猜、可以脑补、可以猜错、可以造谣、可以玩梗、可以站错 CP——但猜测必须是不确定口吻（「我赌五毛」「不会吧」「盲猜」），并且不能恰好说中未公开的真相。',
    ''
  );
  // 常驻网友（跨话人设）
  lines.push('【常驻网友 · 优先让老人出场】');
  if (o.castDigest) {
    lines.push(o.castDigest);
    lines.push('· 每' + unit + '至少 40% 的帖子由上面这些常驻网友发（persona 填他们的 id，author 用他们的 handle）；可以加 1~2 个新人（persona 留空）。');
    lines.push('· 老人要有人设连续性：考据党会翻旧账、串子会重复口头禅、CP 粉从第一' + unit + '追到现在；可以让他们互相点名、对线、被打脸。');
  } else {
    lines.push('· 这是本作第一批帖子：请创造 5~8 个有记忆点的网友（不同立场、不同说话习惯），author 会被记住，以后每一' + unit + '继续出现。');
  }
  lines.push('');
  if (hiatusBlock) lines.push(hiatusBlock, '');

  const level = settings.compact ? 'compact' : (settings.generationLevel || 'standard');
  const dmCount = level === 'compact' ? '12~16' : (level === 'rich' ? '26~32' : '20~26');
  const postCount = level === 'compact' ? '6~8' : (level === 'rich' ? '10~14' : '8~10');
  const bodyLimit = level === 'compact' ? '≤100字' : '≤150字';

  lines.push(
    '【萝卜王论坛】',
    '· 论坛有 6 个分区：' + boards.join(' / ') + '。每条帖子的 board 必须从这 6 个里选一个。',
    '· 语气：贴吧 / NGA / 豆瓣小组混合体——有认真考据的、有吵架的、有钓鱼的、有发疯的、有只看不说话的；短帖居多。',
    '· 允许：错别字、缩写、括号吐槽「（）」、连打问号、emoji、复读、跑题水帖、0 回复帖。不要每条都在分析剧情，不要每条都礼貌客观。',
    '· 帖子类型比例（本作热度「' + heat.label + '」）：' + heatRatio + '；比例可以有浮动，但要明显区分主次，不要每条都长评。'
  );
  if (hasLofter) {
    lines.push(
      '',
      '【LOFTER · 同人社区】',
      '· 语气：同人创作者聚集地，比论坛温和，常用「太太」「产粮」「磕到了」「劳斯」「蹲一个」「好会画」，标题带 CP 名 / 作品名标签。',
      '· 生成 lofter.posts 4~6 条：至少 1 条同人图（type="art"，imagePrompt 写英文画面标签：人物、服装、动作、场景、光线；不要写真实画师 / 真实作品名）和 2~3 条同人文（type="text"）。',
      '· 同人文必须写完整：body 是一篇能独立读的完整同人短篇，400~900 字、至少 4 个自然段，要有场景、动作、对话、心理描写和完整收尾（可以写「— 完 —」或「TBC」）；禁止一句话梗概、禁止「片段：……」「（略）」「此处省略」这种偷懒写法。只改编已公开剧情。',
      '· 同人图正文写 2~3 句图说明。每条带 2~5 个 tags（带 # 号）和 5~9 条评论：评论区要有楼中楼（用 replyTo 指向被回复的人）、来回接话、玩梗、催更、夸画 / 夸文、跑题闲聊、不同意见，不能清一色「好会画」「蹲后续」。',
      '· 信息边界同样适用：同人创作不能把未揭晓的设定、真实身份写进去。',
      '· 作者 note（若有）是「同人太太」视角，不是原作作者；严禁「我作为作者」「本章我决定」等原作作者口吻。',
      '· 尺度：默认清水 / 小甜饼 / 轻车（拉灯）；轻车只写到亲吻加深、衬衫解开、腰线、喘息、门关上之后的省略号，不要大段插入描写。',
      langRule('lofter')
    );
  }
  if (hasX) {
    lines.push(
      '',
      '【X · 实时时间线】',
      '· 生成 x.tweets 8~12 条短推文（每条 body ≤140字）：粉丝发疯、画师发图预告、路人围观、营销号搬运、海外粉、玩梗串、投票、截图吐槽。',
      '· 每条有 author（显示名）和 handle（@英文ID），likes / retweets / replies（2~5 条回复：回复之间可以互相接话、反驳、玩梗，用 replyTo 指向被回复的人；回复也可带 zh）。',
      '· 允许带 refs：引用本话 LOFTER 的某条作品标题（platform:"lofter"）或萝卜王论坛帖子标题（platform:"radish"）；没有就留空数组。',
      '· 画师发图或同人图推文可填 imagePrompt（英文画面标签），其余留空。',
      '· X 语气更短更碎片：一句话、玩梗、转发体、缩写，不要长评。',
      '· 口嗨可直白但短（「这腰违法吧」「锁骨……我先走了」），1~3 条即可；禁止把整段 AO3 式性交描写贴进单条推文；禁止作者视角。',
      langRule('x')
    );
  }
  if (hasAo3) {
    lines.push(
      '',
      '【AO3 · 同人档案馆】',
      '· 生成 ao3.works 3~5 篇：标题、作者名、summary、正文、tags、comments 按下面的语言设置来写；rating 从 General / Teen And Up / Mature / Explicit 里选，warnings 用 AO3 常见警告（No Archive Warnings Apply / Creator Chose Not To Use Archive Warnings / Graphic Depictions Of Violence / Major Character Death），category 用 M/M / F/F / F/M / Gen。',
      '· 至少 1 篇是 Fluff / Hurt/Comfort / Fix-It 之类的同人，1 篇可以是 Alternate Universe 或 Canon Divergence；只基于已公开剧情，不能写未揭晓的设定。',
      '· summary 用真正的 AO3 风（excerpt 节选原文 / hook 一句钩子 / trope lure 卖梗 / no-frills 平实一句 / rule of three 三连），英语；禁止把中文简介直译成英语。',
      '· 正文 body 必须写完整：200~400 词 / 350~700 字、至少 4 个自然段，有场景、对话、动作、情绪转折和完整收尾；禁止一句话片段。',
      '· 当正文不是中文时必须给 zh：把标题、summary、正文翻译成中文（用换行分隔，格式「标题：…\n摘要：…\n正文：…」）；中文正文 zh 留空。',
      '· comments 5~9 条，像真实的 AO3 评论区：长评、只留「extra kudos」的短评、问设定、催更、讨论 CP、挑错别字、作者回复读者（用 replyTo）；非中文评论在 zh 里给中文译文（中文评论 zh 留空）。',
      '· 数据：kudos（几十到几千）、bookmarks、hits（比 kudos 高一个数量级）。',
      '· rating 为 Mature 或 Explicit 的作品会触发「Adult Content 确认」页（读者点 Continue 才能看），只给真正需要的那一篇用，不要每篇都 Mature / Explicit。',
      '· Rating 必须和正文对齐：General 无性描写（可拥抱/牵手/亲吻一笔带过）；Teen And Up 可亲吻/暗示/淡淡性张力（无详细性交）；Mature 可有较直白性暗示、脱衣、抚摸、事后，性交可「半拉灯」；Explicit 允许完整具体性行为描写。禁止 Rating=General 却出现详细性交。',
      '· 当某篇 Rating=Explicit 时：正文至少包含一个完整情色场景（场合与气氛、身体动作与感官、直接成人词汇如 cock/ass/hole/cum/thrust，有来有回的反应），不要只写大纲式「然后他们做了」；Additional Tags 必须含 Explicit Sexual Content 及相符的 trope/kink 标签；Summary 仍是 AO3 风。多篇 AO3 时拉开 Rating（至少一篇 E/M，一篇 G/T）。',
      '· 可带 refs 引用本话 LOFTER / X / Pixiv 的内容标题，没有就留空数组。',
      langRule('ao3')
    );
  }
  if (hasPixiv) {
    lines.push(
      '',
      '【Pixiv · 插画 / 漫画 / 小说投稿站】',
      '· 生成 pixiv.works 3~5 篇：title、caption、tags、comments 按下面的语言设置来写，type 从 illust / manga / novel 里选；至少 1 篇 illust（填 imagePrompt：英文画面标签：人物、服装、动作、场景、光线，不要写真实画师 / 真实作品名），至少 1 篇 manga 或 novel。',
      '· 小说 / 漫画正文 body 必须写完整：350~700 字、至少 4 个自然段，有场景、对话、动作、转折和收尾；禁止一句话片段。',
      '· 当正文不是中文时必须给 zh：把标题、说明、正文翻译成中文（用换行分隔，格式「标题：…\n说明：…\n正文：…」）；中文正文 zh 留空。',
      '· comments 5~9 条：评论区要有楼中楼（用 replyTo）、玩梗、夸图、问画法 / 问剧情、催更、跑题闲聊；非中文评论在 zh 里给中文译文（中文评论 zh 留空）。',
      '· 数据：bookmarks、likes、views（views 最高，bookmarks 最低）。',
      '· 只基于已公开剧情，不能写未揭晓的设定；可带 refs 引用本话 LOFTER / X / AO3 的内容标题，没有就留空数组。',
      '· 解锁玩法（Pixiv 特色）：3~5 篇里安排 1~2 篇带 lock，其余 lock 填 null，不要每篇都锁。三种锁：',
      '   - { "type": "age" }：R-18 / R-18G 作品，读者要确认「Yes, I\'m 18+」才能看（tags 里也可以带 "R-18"）。',
      '   - { "type": "password", "hint": "提示（写清去哪找，如：密码在作者主页简介里，点作者名查看 / 密码在另一篇作品的说明里）", "answer": "短密码（如 rain2026）", "where": "profile" 或 "caption" }：answer 必须真的出现在该作者的 authors[].bio 里（where="profile"）或另一篇未上锁作品的 caption 里（where="caption"，这时必须保证还有一篇不带 lock 的作品，把密码自然写进它的说明）。',
      '   - { "type": "question", "question": "问题", "answer": "简短答案" }：合言葉，答案要能从已公开正文里找到（如主角名字、招式名）。',
      '· pixiv.authors 给出本话投稿者的主页信息：name 与 works 里的 author 完全一致，bio 是主页简介（可以写一点画师自介、接稿信息；密码线索要自然地藏进简介正文里，不要只孤零零写个密码），followers 是粉丝数。',
      '· R-18 尺度：R-18 / R-18G 作品必须走 age 锁；caption 可用日语口语轻度口嗨（色気、ドキドキ、見えてる？）；illust 的 imagePrompt 可按尺度加 nsfw 构图词，但仍保持二次元插画、挡写实。',
      langRule('pixiv')
    );
  }
  if (hasLofter || hasX || hasPixiv) {
    lines.push(
      '',
      '【配图描述规则（imagePrompt）】',
      '· 只写：人数、动作/表情、站位朝向、具体场景、构图（半身/全身/俯视等）、氛围光影。',
      '· 不要空泛形容词堆砌；不要重复完整外貌（人物外观保持一致即可，不必每次重复整套五官发色）。',
      '· 不要要求画面出现文字、水印、气泡（除非明确要）。',
      '· 优先短英文 tag（1girl, sitting, sunset, from above...）或极短中文关键动作；避免超长小说句。'
    );
  }
  if (hasLofter || hasX || hasPixiv || hasAo3) {
    lines.push(
      '',
      '【年龄与同意（所有同人 / 成人向内容，最高优先级）】',
      '· 所有性相关描写仅限明确的成年角色（18+）。禁止任何未成年或儿童化角色的性内容。',
      '· 默认同人角色之间为自愿；若写 dubcon / non-con 等黑暗向，必须在 AO3 的 Archive Warnings 与 Additional Tags 正确标注，且不得用于 LOFTER 默认清水路径。'
    );
  }
  lines.push(
    '',
    '【生成要求】',
    '1. 先提炼：标题（4~12字）、一句话梗概（≤40字）、3个高光场面、结尾悬念（≤30字）、责编寄语（≤20字，平台责编口吻，如「本周王冠值暴涨，责编建议趁热加更！」）。',
    '2. ' + wt.danmaku + ' ' + dmCount + ' 条：' + wt.reader + '边看边发的即时反应，每条≤18字，标注位置。要有前排打卡、玩梗、名场面预警、催更、吐槽、嗑 CP、复读、泪目、突然沉默。',
    '3. 论坛帖 ' + postCount + ' 条，正文' + bodyLimit + '，回复 1~4 条（热帖 5~8 条）、每条≤40字，可用 replyTo 做楼中楼。尽量覆盖这些身份（每种至少 1 条，但数量可以很不均匀）：',
    '   - 考据党：翻旧' + unit + '找伏笔、列证据（只能考据正文里出现过的东西）',
    '   - 战力党 / 设定党：排战力榜、比较角色强弱、tier list 分档',
    '   - 串子 / 钓鱼：反串、「理性讨论」开头实则拱火、故意说反话；但通常会被别人识破',
    '   - 同人创作者：同人文片段、同人图预告、开坑',
    '   - CP 粉：嗑 CP、发疯、尖叫楼',
    '   - 黑子 / 乐子人：唱衰、阴阳怪气、看热闹',
    '   - 剧透党 / 情报党：看过"生肉"、放真假掺半的消息（不能真剧透未公开内容）',
    '   - 普通' + wt.reader + '：一句话短评、真情实感长评、提问的新人',
    '   - 水帖：跑题、求资源、晒谷、版务、催更别的作品',
    '4. 帖子之间可以互相引用、对线、歪楼；可以玩往期的梗；可以出现「铁粉5」「楼主」「首评」这类社区元素（badge / location 字段可填可空）。',
    '5. 王冠战数据：crownVotes 为本期王冠票数（几千到几万），rank 为萝卜王王冠战名次（1~20，越小越好），crownPoints 为 0~100 的王冠值，delta 为相比上期的名次变化（正数 = 上升）。',
    '6. 内容必须紧扣本' + unit + '剧情与角色；不要编造本作没有的设定；不要出现真实作品名（玩梗最多 1 处）。',
    '7. 不要重复往期的帖子标题与 ID。',
    o.needRivals ? '8. 同时给出 rivals：5~9 部同平台其它作品的虚构信息（作品名、类型、作者笔名、本期王冠值 crownPoints 1~100），用来填满王冠战榜单；不要用真实作品名。' : '',
    extraSchema.length ? '9. 跨平台引用：如果论坛帖 / 推文里提到「有太太画了同人图 / 写了同人文 / 推上有人发了 / AO3 上有文 / Pixiv 上有图」，给对应帖子加 refs: [{ "platform": "lofter" / "x" / "ao3" / "pixiv", "title": "对应内容标题" }]（title 与对应平台里的标题一致）；没有就省略 refs。' : '',
    '',
    '【活人感规则 · 尽量做到】',
    '· 长度分布：≥40% 的帖子正文 ≤25 字；约 30% 是 26~80 字；约 20% 是 81~200 字；最多 2 条长帖（200~400 字，只给考据党/长评）。回复大多 ≤20 字。',
    '· 允许瑕疵（每条随机 0~2 种）：错别字（后面跟「（打错了）」）、漏标点、连打「？？？」「！！！」、缩写（xs、笑死、yyds、awsl、破防、绷不住、（））、emoji。',
    '· 禁止 AI 腔：不要「总的来说」「整体来看」「不得不说」「作为读者」「值得一看」「综上所述」「堪称」「无疑是」；不要每条都分析剧情；不要排比、三连形容词；不要每条都礼貌客观。',
    '· 跑题与噪音：10%~20% 的帖子与剧情无关（水帖、求资源、晒谷、催更别的作品、版务）；至少 1 条 0 回复帖；允许整楼复读同一句（尖叫楼）。',
    '· 锚点：每条帖子必须引用本' + unit + '一个具体细节（台词/画面/动作/数字），写进 anchor 字段。',
    '· 立场梯度：真心吹的、阴阳怪气的、真骂的、无所谓的、只看 CP 的、只看脸的都要有；比例按作品热度（' + heat.label + '）调整。',
    '· 点赞幂律：大多数帖子 <100 赞，热帖 500~5000 赞，不要均匀分布。',
    '· 串子 / 钓鱼帖不超过 10%，而且通常会被其他网友识破（「一眼串」「串子差不多得了」）。',
    '· 评论区要热闹：每条内容（LOFTER / X / AO3 / Pixiv）都要写够评论 / 回复（见各平台要求），有来有回——楼中楼用 replyTo 指向被回复的人，有玩梗、跑题、抬杠、催更、作者本尊回复；不要清一色礼貌夸奖。',
  );
  if (o.lexicon) {
    lines.push('', '【可参考的网络用语（随机挑的，少量取用 ≤3 个，不要堆梗；没列出的梗也可以自己发挥）】', o.lexicon);
  }
  if (o.examples) {
    lines.push('', '【示例（只学语气和长度，不要照抄）】', o.examples);
  }
  lines.push(
    '',
    '【输出】',
    '只输出一个 JSON 对象，不要 ```json 代码块，不要任何前后说明。结构：',
    schema,
  );
  return lines.join('\n');
}

// ============================================================
// 调用 AI
// ============================================================
function asText(r) {
  if (typeof r === 'string') return r;
  if (r && typeof r.content === 'string') return r.content;
  return '';
}

// 隔离预设：所有生成统一用这套强系统提示，禁止酒馆预设里的角色 / 旁白 / 剧情渗透进生成结果
const LLM_SYSTEM = [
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

// 作者腔质检：检测生成结果是否残留「作者/写手/旁白」口吻（预设污染）
const AUTHOR_VOICE_RE = /(我作为作者|作为写手|作为创作者|本章我|这一章我|这一话我|写到这里|我决定让|作者注|画外音|旁白：|我写到|在我笔下)/i;

function hasAuthorVoice(text) {
  return AUTHOR_VOICE_RE.test(String(text || ''));
}

async function callLLM(prompt, jsonSchema) {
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
async function callLLMWithGuard(prompt, jsonSchema) {
  let txt = await callLLM(prompt, jsonSchema);
  if (hasAuthorVoice(txt)) {
    console.warn('[读者反响] 检测到作者腔，自动重试一次');
    const reinforced = prompt + '\n\n【再次强调】禁止任何作者/写手/旁白口吻，只输出读者社区内容。';
    txt = await callLLM(reinforced, jsonSchema);
  }
  return txt;
}

// 自定义 API 生成：POST {baseUrl}/chat/completions（OpenAI 兼容），带 system + user 提示词
async function callCustomLLM(prompt, jsonSchema) {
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
function parseJSONLoose(text) {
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

function normBoard(b, tag, boards) {
  const list = (boards && boards.length) ? boards : WORK_TYPES.comic.boards;
  const raw = String(b || '').trim();
  for (let i = 0; i < list.length; i++) {
    if (raw && (raw.indexOf(list[i]) >= 0 || (raw.length >= 2 && list[i].indexOf(raw) >= 0))) return list[i];
  }
  const s = raw + ' ' + String(tag || '');
  const rules = [
    [/战力|强度|实力|排名|打架|胜负/, ['战力', '强度']],
    [/考据|分析|伏笔|设定|细节|原型/, ['考据', '细节']],
    [/同人|二创|产粮|fanart|画/i, ['同人', '二创']],
    [/黑泥|唱衰|差评|烂|炎上|乐子|喷|排雷|避雷|吐槽/, ['黑泥', '排雷', '吐槽', '避雷']],
    [/匿名|树洞|爆料/, ['匿名', '树洞']],
    [/角色|人物|CP/i, ['角色']],
    [/剧情|名场面|讨论|综合|书评/, ['综合', '剧情', '名场面']],
  ];
  for (let r = 0; r < rules.length; r++) {
    if (!rules[r][0].test(s)) continue;
    const keys = rules[r][1];
    for (let k = 0; k < keys.length; k++) {
      const hit = list.filter(n => n.indexOf(keys[k]) >= 0)[0];
      if (hit) return hit;
    }
  }
  return list[0];
}

function normTone(t) {
  const s = String(t || '');
  if (/hot|燃|热血|炸|高能|名场面/i.test(s)) return 'hot';
  if (/funny|笑|乐|梗|草|哈哈/i.test(s)) return 'funny';
  if (/cute|可爱|萌|磕|甜/i.test(s)) return 'cute';
  if (/cry|泪|哭|刀|虐/i.test(s)) return 'cry';
  return 'normal';
}

function normalizeDanmaku(d, i) {
  if (!d) return null;
  if (typeof d === 'string') d = { text: d };
  if (typeof d !== 'object') return null;
  const text = str(d.text || d.content || d.message, '');
  if (!text) return null;
  return {
    at: str(d.at || d.page || d.pos, '第' + (1 + (i % 6)) + '页'),
    text: text.length > 40 ? text.slice(0, 40) : text,
    tone: normTone(d.tone || d.type),
  };
}

function normalizeReply(r, i) {
  if (!r) return null;
  if (typeof r === 'string') r = { body: r };
  if (typeof r !== 'object') return null;
  const body = str(r.body || r.content || r.text, '');
  if (!body) return null;
  const out = {
    author: str(r.author || r.name || r.user, '路人' + (i + 1)),
    body: body.length > 220 ? body.slice(0, 220) + '…' : body,
    likes: Math.max(0, Math.round(num(r.likes || r.like, randInt(0, 30)))),
  };
  if (r.persona || r.persona_id) out.persona = str(r.persona || r.persona_id, '');
  if (r.badge) out.badge = str(r.badge, '');
  if (r.replyTo || r.reply_to) out.replyTo = str(r.replyTo || r.reply_to, '');
  return out;
}

function normalizePost(p, i, boards) {
  if (!p) return null;
  if (typeof p === 'string') p = { body: p };
  if (typeof p !== 'object') return null;
  const body = str(p.body || p.content || p.text, '');
  const title = str(p.title || p.subject, '');
  if (!body && !title) return null;
  const author = str(p.author || p.name || p.user, '匿名读者' + (i + 1));
  const out = {
    board: normBoard(p.board || p.section || p.tag, p.tag, boards),
    author: author,
    title: title || body.slice(0, 20),
    body: body.length > 520 ? body.slice(0, 520) + '…' : body,
    likes: Math.max(0, Math.round(num(p.likes || p.like || p.upvotes, randInt(2, 260)))),
    tag: str(p.tag || p.flair, ''),
    replies: arr(p.replies).map(normalizeReply).filter(Boolean).slice(0, 8),
  };
  if (p.badge) out.badge = str(p.badge, '');
  if (p.location || p.ip) out.location = str(p.location || p.ip, '');
  if (p.anchor || p.ref) out.anchor = str(p.anchor || p.ref, '');
  if (p.persona || p.persona_id) out.persona = str(p.persona || p.persona_id, '');
  if (p.time) out.time = str(p.time, '');
  if (p.refs && Array.isArray(p.refs)) out.refs = p.refs;
  if (p.links && Array.isArray(p.links)) out.links = p.links;
  return out;
}

// ---------- LOFTER / X 平台内容归一化 ----------
function normalizeLofterPost(p, i, no) {
  if (!p) return null;
  if (typeof p === 'string') p = { body: p };
  if (typeof p !== 'object') return null;
  const body = str(p.body || p.content || p.text, '');
  const title = str(p.title || p.subject, '');
  if (!body && !title) return null;
  const imagePrompt = str(p.imagePrompt || p.image_prompt, '');
  const type = (str(p.type, '').toLowerCase() === 'art' || (!str(p.type, '') && imagePrompt)) ? 'art' : 'text';
  const out = {
    id: 'lofter_c' + no + '_' + (i + 1),
    type: type,
    title: title || body.slice(0, 20),
    body: body.length > 1800 ? body.slice(0, 1800) + '…' : body,
    author: str(p.author || p.name || p.user, '匿名太太' + (i + 1)),
    tags: arr(p.tags).map(t => '#' + str(t, '').replace(/^#+|#+$/g, '') + '#').filter(t => t.length > 2).slice(0, 6),
    likes: Math.max(0, Math.round(num(p.likes || p.like || p.hearts, randInt(20, 600)))),
    comments: arr(p.comments || p.replies).map((c, j) => {
      if (!c || typeof c !== 'object') return null;
      const cb = str(c.body || c.text, '');
      if (!cb) return null;
      return { author: str(c.author || c.name, '路人' + (j + 1)), body: cb.slice(0, 240), likes: Math.max(0, Math.round(num(c.likes, 0))), zh: str(c.zh, ''), replyTo: str(c.replyTo || c.reply_to, '') };
    }).filter(Boolean).slice(0, 10),
    imagePrompt: imagePrompt,
  };
  if (p.zh) out.zh = str(p.zh, '');
  if (p.refs && Array.isArray(p.refs)) out.refs = p.refs;
  return out;
}

function normalizeLofter(raw, no) {
  const src = (raw && typeof raw === 'object') ? raw : {};
  const list = Array.isArray(src) ? src : src.posts;
  return { posts: arr(list).map((p, i) => normalizeLofterPost(p, i, no)).filter(Boolean).slice(0, 8) };
}

function normalizeTweetReply(r, j) {
  if (!r || typeof r !== 'object') return null;
  const body = str(r.body || r.text, '');
  if (!body) return null;
  let handle = str(r.author || r.handle || r.name, '路人' + (j + 1));
  if (handle.charAt(0) !== '@') handle = '@' + handle.replace(/^@+/, '');
  return { author: handle, body: body.slice(0, 200), zh: str(r.zh, ''), likes: Math.max(0, Math.round(num(r.likes, 0))), replyTo: str(r.replyTo || r.reply_to, '') };
}

function normalizeTweet(t, i, no) {
  if (!t) return null;
  if (typeof t === 'string') t = { body: t };
  if (typeof t !== 'object') return null;
  const body = str(t.body || t.text || t.content, '');
  if (!body) return null;
  let handle = str(t.handle || t.username || t.author || ('user' + (i + 1)), 'user' + (i + 1));
  if (handle.charAt(0) !== '@') handle = '@' + handle.replace(/^@+/, '');
  const out = {
    id: 'x_c' + no + '_' + (i + 1),
    author: str(t.author || t.name, handle.replace(/^@/, '')),
    handle: handle,
    body: body.length > 280 ? body.slice(0, 280) + '…' : body,
    zh: str(t.zh, ''),
    likes: Math.max(0, Math.round(num(t.likes || t.like, randInt(5, 2000)))),
    retweets: Math.max(0, Math.round(num(t.retweets || t.retweet || t.rts, randInt(0, 300)))),
    replies: arr(t.replies).map(normalizeTweetReply).filter(Boolean).slice(0, 8),
    refs: arr(t.refs).map(r => {
      if (typeof r === 'string') return { platform: '', title: r };
      if (!r || typeof r !== 'object') return null;
      const title = str(r.title || r.name, '');
      if (!title) return null;
      return { platform: str(r.platform, '').toLowerCase(), title: title.slice(0, 60) };
    }).filter(Boolean).slice(0, 3),
    imagePrompt: str(t.imagePrompt || t.image_prompt, ''),
    time: str(t.time, ''),
  };
  return out;
}

function normalizeX(raw, no) {
  const src = (raw && typeof raw === 'object') ? raw : {};
  const list = Array.isArray(src) ? src : src.tweets;
  return { tweets: arr(list).map((t, i) => normalizeTweet(t, i, no)).filter(Boolean).slice(0, 16) };
}

function normalizeRefList(raw) {
  return arr(raw).map(r => {
    if (typeof r === 'string') return { platform: '', title: r.slice(0, 60) };
    if (!r || typeof r !== 'object') return null;
    const title = str(r.title || r.name, '');
    if (!title) return null;
    return { platform: str(r.platform, '').toLowerCase(), title: title.slice(0, 60) };
  }).filter(Boolean).slice(0, 3);
}

function normalizeZhComments(raw, max) {
  return arr(raw).map((c, j) => {
    if (!c || typeof c !== 'object') return null;
    const body = str(c.body || c.text, '');
    if (!body) return null;
    return { author: str(c.author || c.name || c.user, 'guest' + (j + 1)), body: body.slice(0, 260), zh: str(c.zh, ''), likes: Math.max(0, Math.round(num(c.likes, 0))), replyTo: str(c.replyTo || c.reply_to, '') };
  }).filter(Boolean).slice(0, max || 4);
}

// 解锁机制：age（R-18 / 成人内容确认）/ password（密码保护，线索在作者主页或另一篇说明里）/ question（合言葉）
function normalizeLock(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const type = str(raw.type, '').toLowerCase();
  if (type === 'age' || type === 'r18' || type === 'r-18' || type === 'adult') {
    return { type: 'age', label: str(raw.label, 'R-18') };
  }
  if (type === 'password') {
    const answer = str(raw.answer || raw.password, '');
    if (!answer) return null;
    return {
      type: 'password', label: 'パスワード保護',
      hint: str(raw.hint, '密码在作者主页简介里'),
      answer: answer.slice(0, 40),
      where: str(raw.where, 'profile').toLowerCase() === 'caption' ? 'caption' : 'profile',
    };
  }
  if (type === 'question') {
    const answer = str(raw.answer, '');
    if (!answer) return null;
    return {
      type: 'question', label: '合言葉',
      question: str(raw.question, '合言葉を入力してください'),
      hint: str(raw.hint, '答案在本话正文里'),
      answer: answer.slice(0, 40),
    };
  }
  return null;
}

function normalizeAo3Work(w, i, no) {
  if (!w || typeof w !== 'object') return null;
  const title = str(w.title || w.name, '');
  const summary = str(w.summary || w.desc, '');
  const body = str(w.body || w.excerpt || w.text, '');
  if (!title && !summary && !body) return null;
  const rating = str(w.rating, 'General');
  const out = {
    id: 'ao3_c' + no + '_' + (i + 1),
    title: title || 'Untitled',
    author: str(w.author, 'Anonymous'),
    category: str(w.category, ''),
    rating: rating,
    warnings: arr(w.warnings).map(x => str(x, '')).filter(Boolean).slice(0, 4),
    tags: arr(w.tags).map(x => str(x, '').replace(/^#+|#+$/g, '')).filter(Boolean).slice(0, 8),
    summary: summary.slice(0, 400),
    body: body.length > 2400 ? body.slice(0, 2400) + '…' : body,
    zh: str(w.zh, ''),
    kudos: Math.max(0, Math.round(num(w.kudos || w.likes, randInt(20, 1500)))),
    bookmarks: Math.max(0, Math.round(num(w.bookmarks, randInt(5, 400)))),
    hits: Math.max(0, Math.round(num(w.hits || w.views, randInt(500, 20000)))),
    comments: normalizeZhComments(w.comments, 9),
    refs: normalizeRefList(w.refs),
  };
  // AO3 成人内容确认：Mature / Explicit 自动加一道 Continue 门
  if (/mature|explicit/i.test(rating)) {
    out.lock = { type: 'age', label: 'Adult Content' };
    out.unlocked = false;
  }
  return out;
}

function normalizeAo3(raw, no) {
  const src = (raw && typeof raw === 'object') ? raw : {};
  const list = Array.isArray(src) ? src : src.works;
  return { works: arr(list).map((w, i) => normalizeAo3Work(w, i, no)).filter(Boolean).slice(0, 6) };
}

function normalizePixivWork(w, i, no) {
  if (!w || typeof w !== 'object') return null;
  const title = str(w.title || w.name, '');
  const caption = str(w.caption || w.desc || w.summary, '');
  const body = str(w.body || w.excerpt || w.text, '');
  if (!title && !caption && !body) return null;
  const imagePrompt = str(w.imagePrompt || w.image_prompt, '');
  let type = str(w.type, '').toLowerCase();
  if (type !== 'manga' && type !== 'novel' && type !== 'illust') type = 'illust';
  const tags = arr(w.tags).map(x => str(x, '').replace(/^#+|#+$/g, '')).filter(Boolean).slice(0, 8);
  let lock = normalizeLock(w.lock);
  if (!lock && (w.r18 === true || w.r18 === 'true' || /r-?18/i.test(tags.join(' ')))) {
    lock = { type: 'age', label: 'R-18' };
  }
  const out = {
    id: 'pixiv_c' + no + '_' + (i + 1),
    title: title || '無題',
    author: str(w.author, '名無し'),
    type: type,
    tags: tags,
    caption: caption.slice(0, 600),
    body: body.length > 2400 ? body.slice(0, 2400) + '…' : body,
    zh: str(w.zh, ''),
    bookmarks: Math.max(0, Math.round(num(w.bookmarks, randInt(10, 2000)))),
    likes: Math.max(0, Math.round(num(w.likes, randInt(20, 5000)))),
    views: Math.max(0, Math.round(num(w.views, randInt(500, 30000)))),
    imagePrompt: imagePrompt,
    comments: normalizeZhComments(w.comments, 9),
    refs: normalizeRefList(w.refs),
  };
  if (lock) { out.lock = lock; out.unlocked = false; }
  return out;
}

function normalizePixiv(raw, no) {
  const src = (raw && typeof raw === 'object') ? raw : {};
  const list = Array.isArray(src) ? src : src.works;
  const works = arr(list).map((w, i) => normalizePixivWork(w, i, no)).filter(Boolean).slice(0, 6);
  // 作者主页（bio 里可以藏密码线索）
  const authors = [];
  const byName = {};
  arr(src.authors).forEach(a => {
    if (!a || typeof a !== 'object') return;
    const name = str(a.name, '');
    if (!name || byName[name]) return;
    const prof = { name: name, bio: str(a.bio, ''), followers: Math.max(0, Math.round(num(a.followers, randInt(200, 20000)))) };
    authors.push(prof);
    byName[name] = prof;
  });
  works.forEach(w => {
    if (!byName[w.author]) {
      const prof = { name: w.author, bio: '', followers: randInt(200, 20000) };
      authors.push(prof);
      byName[w.author] = prof;
    }
  });
  // 保证密码线索真的能找到、真的能看见：
  //   where=profile → 写进作者主页简介（viewPixivAuthor 会高亮线索行）
  //   where=caption → 写进另一篇「没上锁」作品的说明（上锁作品的说明是看不到的；没有未上锁作品就改放主页简介）
  works.forEach(w => {
    const lk = w.lock;
    if (!lk || lk.type !== 'password') return;
    const clue = '密码：' + lk.answer;
    if (lk.where === 'caption') {
      const other = works.filter(x => x !== w && !x.lock)[0];
      if (other) {
        if (other.caption.indexOf(lk.answer) < 0) other.caption = (other.caption ? other.caption + '\n' : '') + clue;
        if (lk.hint.indexOf('另一篇') < 0 && lk.hint.indexOf('说明') < 0) lk.hint = '密码藏在另一篇作品的说明（caption）里：找找《' + other.title + '》';
        else if (lk.hint.indexOf(other.title) < 0) lk.hint = lk.hint + '（找找《' + other.title + '》的说明）';
      } else {
        lk.where = 'profile';
      }
    }
    if (lk.where !== 'caption') {
      const a = byName[w.author];
      if (a && a.bio.indexOf(lk.answer) < 0) a.bio = (a.bio ? a.bio + '\n' : '') + clue;
      if (lk.hint.indexOf('主页') < 0 && lk.hint.indexOf('简介') < 0) lk.hint = '密码在作者主页简介里（点作者名「' + w.author + '」查看主页）';
    }
  });
  // 所有带锁作品的作者主页都必须保留（避免被 slice 截掉后线索丢失）
  const keep = authors.filter(a => works.some(w => w.author === a.name && w.lock));
  const rest = authors.filter(a => keep.indexOf(a) < 0);
  return { authors: keep.concat(rest).slice(0, 20), works: works };
}

function normalizeChapter(data, no, opt) {
  let src = (data && typeof data === 'object') ? data : {};
  if (src.chapter && typeof src.chapter === 'object') {
    src = Object.assign({}, src, src.chapter);
  }
  if (src.data && typeof src.data === 'object' && !src.posts && !src.title) {
    src = src.data;
  }
  const wt = WORK_TYPES[(opt.profile || profileOf(state)).workType] || WORK_TYPES.comic;
  const st = (src.stats && typeof src.stats === 'object') ? src.stats : {};

  const crownVotes = Math.max(0, Math.round(num(st.crownVotes !== undefined ? st.crownVotes : (st.votes || src.votes), randInt(6000, 26000))));
  const rank = Math.round(clamp(num(st.rank || src.rank, randInt(2, 12)), 1, 20));
  const crownPoints = Math.round(clamp(num(st.crownPoints !== undefined ? st.crownPoints : (st.popularity || src.popularity), randInt(58, 92)), 0, 100));
  const delta = Math.round(clamp(num(st.delta !== undefined ? st.delta : src.delta, randInt(-6, 8)), -25, 25));

  const posts = arr(src.posts).map((p, i) => normalizePost(p, i, wt.boards)).filter(Boolean).slice(0, 16)
    .map((p, i) => { p.id = 'radish_c' + no + '_' + (i + 1); return p; });
  const danmaku = arr(src.danmaku).map(normalizeDanmaku).filter(Boolean).slice(0, 40);
  const plats = opt.platforms || {};
  const platforms = { radish: { posts: posts } };
  if (plats.lofter) platforms.lofter = normalizeLofter(src.lofter, no);
  if (plats.x) platforms.x = normalizeX(src.x, no);
  if (plats.ao3) platforms.ao3 = normalizeAo3(src.ao3, no);
  if (plats.pixiv) platforms.pixiv = normalizePixiv(src.pixiv, no);

  return {
    no: no,
    title: str(opt.titleHint, '') || str(src.title, opt.hiatus ? wt.hiatus + '公告' : '未命名的一' + wt.unit),
    summary: str(src.summary || src.synopsis, ''),
    // 剧情正文（更新时从酒馆聊天历史读取），供漫画分镜等需要完整剧情的场景使用
    plot: str(opt.context || src.plot || src.body, '').slice(0, 2000),
    highlights: arr(src.highlights).map(x => str(x, '')).filter(Boolean).slice(0, 5),
    cliffhanger: str(src.cliffhanger || src.teaser, ''),
    editorNote: str(src.editor_note || src.editorNote, ''),
    hiatus: !!opt.hiatus,
    stats: { crownVotes: crownVotes, rank: rank, crownPoints: crownPoints, delta: delta, streak: 0, crownTitle: crownTitleOf(rank) },
    trending: arr(src.trending).map(x => str(x, '')).filter(Boolean).slice(0, 6),
    danmaku: danmaku,
    platforms: platforms,
    auto: !!opt.auto,
    note: str(opt.note, ''),
    at: Date.now(),
  };
}

// ============================================================
// 王冠战：对手作品 rivals 与榜单
// ============================================================
function normalizeRivals(raw) {
  return arr(raw).map(r => {
    if (!r || typeof r !== 'object') return null;
    const title = str(r.title || r.name, '');
    if (!title) return null;
    return {
      id: 'r_' + hashStr(title).toString(36),
      title: title.slice(0, 24),
      type: str(r.type || r.workType, ''),
      author: str(r.author, '佚名'),
      crownPoints: Math.round(clamp(num(r.crownPoints !== undefined ? r.crownPoints : r.popularity, randInt(40, 90)), 1, 100)),
      rank: 0, prevRank: 0, streak: 0, tagline: str(r.tagline, ''),
    };
  }).filter(Boolean).slice(0, 9);
}

// 把对手作品合并进 st.rivals，并让榜单名次和本作 chapter.stats.rank 对齐
function updateRivals(st, chapter, rawRivals) {
  const ours = clamp(num(chapter.stats.crownPoints, 70), 1, 100);
  let rivals = arr(st.rivals).map(r => Object.assign({}, r));
  const fresh = normalizeRivals(rawRivals);
  if (!rivals.length && fresh.length) {
    rivals = fresh;
  } else if (rivals.length) {
    rivals.forEach(r => {
      const hit = fresh.filter(f => f.title === r.title)[0];
      if (hit) r.crownPoints = hit.crownPoints;
      else r.crownPoints = Math.round(clamp(num(r.crownPoints, 60) + randInt(-4, 4), 5, 100));
    });
    fresh.forEach(f => { if (!rivals.some(r => r.title === f.title) && rivals.length < 9) rivals.push(f); });
  }
  if (!rivals.length) { st.rivals = []; return; }

  const prevRanks = {};
  rivals.forEach(r => { if (num(r.rank, 0) > 0) prevRanks[r.id] = num(r.rank, 0); });
  const want = clamp(num(chapter.stats.rank, 5) - 1, 0, rivals.length);
  rivals.sort((a, b) => b.crownPoints - a.crownPoints);
  rivals.forEach((r, i) => {
    // 高出/低于本作，保证「恰有 want 个对手排在我们前面」
    if (i < want) r.crownPoints = Math.min(100, Math.max(ours + 1, ours + (want - i)));
    else r.crownPoints = Math.max(1, Math.min(ours - 1, ours - (i - want + 1)));
  });
  rivals.sort((a, b) => b.crownPoints - a.crownPoints);
  rivals.forEach((r, i) => {
    r.rank = i < want ? i + 1 : i + 2;
    const was = prevRanks[r.id];
    r.prevRank = was || r.rank;
    r.streak = r.rank === 1 ? (was === 1 ? num(r.streak, 0) + 1 : 1) : 0;
    r.crownTitle = crownTitleOf(r.rank);
  });
  chapter.stats.rank = want + 1;
  chapter.stats.crownTitle = crownTitleOf(chapter.stats.rank);
  st.rivals = rivals;
}

// 合并本作 + 对手 → 王冠战榜（按名次排序）
function crownBoard(st, chapter) {
  const c = chapter || (st && st.chapters && st.chapters[0]);
  if (!c) return [];
  const lx = lxOf(st);
  const prof = profileOf(st);
  const list = [{
    mine: true, id: 'mine', title: currentTitle(st), type: lx.label, author: str(prof.authorName, '本作'),
    crownPoints: c.stats.crownPoints, rank: c.stats.rank, prevRank: c.stats.rank - num(c.stats.delta, 0),
    streak: num(c.stats.streak, 0), delta: num(c.stats.delta, 0),
    crownTitle: c.stats.crownTitle || crownTitleOf(c.stats.rank),
  }];
  arr(st.rivals).forEach(r => {
    const rank = num(r.rank, 99);
    list.push({
      id: r.id, title: r.title, type: r.type || '作品', author: r.author || '佚名',
      crownPoints: r.crownPoints, rank: rank, prevRank: num(r.prevRank, rank),
      streak: num(r.streak, 0), delta: num(r.prevRank, rank) - rank,
      crownTitle: crownTitleOf(rank),
    });
  });
  list.sort((a, b) => a.rank - b.rank);
  return list;
}

// ============================================================
// 活人感：常驻网友 cast + 本地质检
// ============================================================
function castList(st, platform) {
  const c = st && st.cast && st.cast[platform || 'radish'];
  return Array.isArray(c) ? c : [];
}

function castDigest(st, platform, max) {
  const list = castList(st, platform || 'radish').slice(0, max || 14);
  if (!list.length) return '';
  return list.map(p => {
    const last = p.history && p.history.length ? p.history[p.history.length - 1] : null;
    return '- ' + p.id + ' @' + p.handle + ' [' + [p.faction, p.stance, p.badge].filter(Boolean).join('·') + ']' +
      (p.style ? ' 风格：' + p.style : '') + (last ? ' 最近：第' + last.chapter + '话' + last.did : '');
  }).join('\n');
}

// 生成后：老人追加 history，新人加入 cast（每人最多保留 5 条 history，cast 上限 20 人）
function updateCast(st, chapter) {
  if (!st.cast || typeof st.cast !== 'object') st.cast = {};
  const list = castList(st, 'radish').slice();
  const byId = {};
  list.forEach(p => { byId[p.id] = p; });
  let seq = list.reduce((m, p) => {
    const n = parseInt(String(p.id || '').replace(/\D+/g, ''), 10);
    return Math.max(m, isNaN(n) ? 0 : n);
  }, 0);
  function didText(post) {
    const t = str(post.title, '') || str(post.body, '');
    return '发了《' + t.slice(0, 18) + '》';
  }
  function touch(post) {
    if (!post) return;
    const pid = str(post.persona, '');
    if (pid && byId[pid]) {
      const p = byId[pid];
      p.history = arr(p.history).concat([{ chapter: chapter.no, did: didText(post) }]).slice(-5);
      post.author = p.handle;
      if (!post.badge && p.badge) post.badge = p.badge;
      return;
    }
    if (list.length >= 20) return;
    seq += 1;
    const id = 'p_radish_' + String(seq).padStart(2, '0');
    const np = {
      id: id, handle: post.author || ('网友' + seq), faction: post.board || '', style: '', stance: '',
      badge: post.badge || '', catchphrases: [],
      history: [{ chapter: chapter.no, did: didText(post) }],
      followers: randInt(20, 800), joinedAt: chapter.no,
    };
    list.push(np);
    byId[id] = np;
    post.persona = id;
  }
  radishPosts(chapter).forEach(post => { touch(post); });
  st.cast.radish = list;
}

// 本地活人感质检：返回问题列表（空 = 通过）
function realismCheck(chapter) {
  const out = [];
  const posts = radishPosts(chapter);
  if (!posts.length) return out;
  const lens = posts.map(p => String(p.body || '').length);
  const shortPct = Math.round(lens.filter(n => n <= 25).length / posts.length * 100);
  if (shortPct < 40) out.push('短帖（≤25字）只占 ' + shortPct + '%，建议 ≥40%');
  const zero = posts.filter(p => !p.replies || !p.replies.length).length;
  if (!zero) out.push('没有 0 回复的帖子');
  const long = lens.filter(n => n > 200).length;
  if (long > 2) out.push('长帖（>200字）有 ' + long + ' 条，建议 ≤2 条');
  const heads = {};
  posts.forEach(p => { const h = String(p.body || '').slice(0, 4); if (h) heads[h] = (heads[h] || 0) + 1; });
  if (Object.keys(heads).some(h => heads[h] > 1)) out.push('有帖子开头重复');
  const all = posts.map(p => (p.title || '') + ' ' + (p.body || '')).join('\n');
  const hits = AI_PHRASES.filter(w => all.indexOf(w) >= 0);
  if (hits.length) out.push('出现 AI 腔用词：' + hits.slice(0, 4).join('、'));
  const noAnchor = posts.filter(p => !str(p.anchor, '')).length;
  if (noAnchor) out.push(noAnchor + ' 条帖子没有 anchor（引用本' + lxOf(state).unit + '具体细节）');
  const likes = posts.map(p => num(p.likes, 0)).sort((a, b) => a - b);
  const mid = likes[Math.floor(likes.length / 2)] || 0;
  if (mid > 0 && likes[likes.length - 1] / mid < 3) out.push('点赞分布太均匀，热帖不够热');
  return out;
}

// 老数据（v2.1.2 及以前）没有对手作品：按当前王冠值补一批虚构对手，榜单立刻能看
const RIVAL_POOL = [
  '转生后我在学院当咸鱼', '反派千金今天也在装乖', '退婚之后我成了首富', '关于我靠种田拯救世界这件事',
  '开局一座破道观', '龙傲天他不想努力', '被退队后我捡到了魔王', '我在末世开便利店',
  '师妹她只想摆烂', '重生之我是路人甲', '魔王大人今天也想退休', '修仙不如考公',
];
function ensureRivals(st) {
  if (!st || arr(st.rivals).length || !arr(st.chapters).length) return;
  const lx = lxOf(st);
  const pool = RIVAL_POOL.slice().sort(() => Math.random() - 0.5).slice(0, 8);
  const names = ['青柠', '白开水', '夜行灯', '半盏茶', '橘子汽水', '晚风', '纸飞机', '咸鱼翻身'];
  updateRivals(st, st.chapters[0], pool.map((t, i) => ({
    title: t, type: lx.label, author: names[i], crownPoints: 50 + ((i * 7) % 45),
  })));
}

// ============================================================
// 更新流程
// ============================================================
let busy = false;

// 在聊天里留一条公告（设置项 postToChat 开启时）
function postAnnouncement(text) {
  try {
    const ctx = getCtx();
    if (!ctx || !Array.isArray(ctx.chat)) return;
    const mes = {
      name: '读者反响',
      is_user: false,
      is_system: true,
      send_date: typeof ctx.humanizedDateTime === 'function' ? ctx.humanizedDateTime() : new Date().toLocaleString(),
      mes: text,
      extra: { type: 'generic' },
    };
    ctx.chat.push(mes);
    if (typeof ctx.addOneMessage === 'function') ctx.addOneMessage(mes);
    if (typeof ctx.saveChat === 'function') Promise.resolve(ctx.saveChat()).catch(() => { /* ignore */ });
  } catch (e) {
    console.warn('[读者反响] 写入聊天失败', e);
  }
}

async function runUpdate(opt) {
  opt = opt || {};
  if (busy) return;
  const st = ensureState();
  const no = opt.replace ? num(opt.no, st.chapter) : (num(st.chapter, 0) + 1);
  const title = currentTitle(st);
  const pace = PACES[settings.pace] || PACES.standard;

  busy = true;
  ui.busy = true;
  ui.error = '';
  if (!opt.auto) {
    ui.open = true;
    ui.tab = 'chapter';
    ui.viewNo = no;
  }
  ui.lastOpts = opt;
  ensurePanel();
  startBusyTicker();
  render();

  try {
    const context = collectContext(settings.maxContextChars);
    const prevTitles = st.chapters
      .filter(c => !opt.replace || c.no !== no)
      .slice(0, 4)
      .map(c => '第' + c.no + '话《' + c.title + '》');

    const lx = lxOf(st);
    const plats = { lofter: !!settings.platforms.lofter, x: !!settings.platforms.x, ao3: !!settings.platforms.ao3, pixiv: !!settings.platforms.pixiv };
    const digest = castDigest(st, 'radish');
    const needRivals = !arr(st.rivals).length;
    let lexicon = '';
    try { lexicon = promptLexicon('radish', { n: 6 }); } catch (e) { lexicon = ''; }
    const prompt = buildPrompt({
      title: title,
      no: no,
      context: context,
      note: opt.note || '',
      prevTitles: prevTitles,
      hiatus: !!opt.hiatus,
      compact: !!settings.compact,
      profile: profileOf(st),
      castDigest: digest,
      needRivals: needRivals,
      lexicon: lexicon,
      examples: FEW_SHOT_EXAMPLES.join('\n'),
      platforms: plats,
      platformLang: Object.assign({}, settings.platformLang),
    });

    notify('info', '《' + title + '》第' + no + lx.unit + '开始印刷…');
    const raw = await callLLMWithGuard(prompt);
    const data = parseJSONLoose(raw);
    const chapter = normalizeChapter(data, no, Object.assign({}, opt, { profile: profileOf(st), platforms: plats, context: context }));
    // 王冠战：连冠（卫冕）与头衔
    const prevCh = st.chapters.filter(c => c.no !== no).sort((a, b) => b.no - a.no)[0];
    if (chapter.stats.rank === 1) {
      chapter.stats.streak = (prevCh && prevCh.stats && prevCh.stats.rank === 1) ? num(prevCh.stats.streak, 1) + 1 : 1;
    } else {
      chapter.stats.streak = 0;
    }
    chapter.stats.crownTitle = crownTitleOf(chapter.stats.rank);
    // 王冠战对手榜单对齐 + 常驻网友 + 活人感质检
    updateRivals(st, chapter, data.rivals);
    updateCast(st, chapter);
    chapter.qa = realismCheck(chapter);

    if (opt.replace) {
      st.chapters = st.chapters.filter(c => c.no !== no);
    }
    st.chapters.push(chapter);
    st.chapters.sort((a, b) => b.no - a.no);
    st.chapters = st.chapters.slice(0, MAX_CHAPTERS);
    st.title = title;
    st.chapter = Math.max(num(st.chapter, 0), no);
    st.lastMsg = getLastId();
    st.nextAt = st.lastMsg + randInt(pace.lo, pace.hi);
    st.armed = true;
    st.pending = 0;
    saveState(st);
    state = st;

    // 启用了生图 API：本话配图在更新时一次性批量生成（不点按钮、不等打开平台窗口）
    await generateChapterImages(st, chapter);

    // v2.12.0：漫画板块（启用且生成时机=跟随更新时）——更新一话同步生成分镜漫画
    await generateChapterManga(st, chapter);

    if (!opt.auto) ui.viewNo = no;
    ui.error = '';
    ui.board = 'all';
    if (opt.auto && !ui.open) ui.unseen = (ui.unseen || 0) + 1;
    else ui.unseen = 0;
    notify('success', '第' + no + lx.unit + '「' + chapter.title + '」更新！' + lx.reader + '反响已生成');

    if (settings.postToChat) {
      postAnnouncement('【《' + title + '》第' + no + lx.unit + ' 已更新】\n' + (chapter.summary || chapter.title) + '\n（萝卜王王冠战 #' + chapter.stats.rank + ' · ' + chapter.stats.crownTitle + '，王冠值 ' + chapter.stats.crownPoints + '）');
    }
  } catch (err) {
    console.error('[读者反响]', err);
    ui.error = (err && err.message) ? err.message : String(err);
    notify('error', '生成失败：' + ui.error);
  } finally {
    stopBusyTicker();
    busy = false;
    ui.busy = false;
    render();
  }
}

// ============================================================
// 自动更新
// ============================================================
let autoRetryTimer = null;

function autoCheck(messageId, retry) {
  if (!settings.autoUpdate || busy) return;
  const ctx = getCtx();
  if (!ctx) return;
  const st = loadState();
  if (!st || !st.armed) return;
  if (st.chapters.length === 0) return;

  // 模型正忙（用户正在生成 / 正在执行别的命令）：稍后再试
  if (typeof ctx.isGenerating === 'function' && ctx.isGenerating()) {
    if ((retry || 0) < 20 && !autoRetryTimer) {
      autoRetryTimer = setTimeout(() => {
        autoRetryTimer = null;
        try { autoCheck(messageId, (retry || 0) + 1); } catch (e) { /* ignore */ }
      }, 4000);
    }
    return;
  }

  let text = '';
  try {
    if (Array.isArray(messageId)) messageId = messageId[0];
    const m = Array.isArray(ctx.chat) ? ctx.chat[messageId] : null;
    if (!m || m.is_user || m.is_system || m.is_hidden) return;
    text = plain(m.mes !== undefined ? m.mes : m.message);
  } catch (e) {
    return;
  }

  const now = getLastId();
  const gap = now - num(st.lastMsg, 0);
  const pace = PACES[settings.pace] || PACES.standard;

  // 剧情里出现「新一话 / 休刊 / 人气投票」等线索时，先记一个待更新标记，
  // 等间隔达到最低楼数再真正生成，避免连着两楼就更新。
  if (UPDATE_RE.test(text)) {
    st.pending = now;
    saveState(st);
  }

  const keywordGap = Math.max(3, Math.floor(pace.min * 0.6));
  const byKeyword = num(st.pending, 0) > 0 && gap >= keywordGap;
  const byCalendar = num(st.nextAt, 0) > 0 && now >= num(st.nextAt, 0);

  if (!byKeyword && !byCalendar) return;

  state = st;
  const last = st.chapters[0];
  const canHiatus = !last || !last.hiatus;
  const hiatus = canHiatus && Math.random() * 100 < num(settings.hiatusChance, 0);

  runUpdate({
    auto: true,
    hiatus: hiatus,
    note: byKeyword ? '（剧情中出现了更新/休刊相关的线索）' : '',
  });
}

// ============================================================
// 面板：全局 UI 状态
// ============================================================
const ui = {
  open: false,
  tab: 'chapter',
  board: 'all',
  radishView: 'forum',
  pfWin: {},          // 各平台独立窗口是否打开 { lofter, x, ao3, pixiv }
  pfNo: {},           // 各平台窗口当前看的第几话（null / 未设 = 跟随萝卜王）
  pfPos: {},          // 各平台窗口位置 { left, top, width, height }
  pfPage: {},         // 各平台窗口内的子页面（如 pixiv 作者主页 { name, no }）
  zhOpen: {},
  lockErr: {},
  lockNo: {},
  highlightId: '',
  viewNo: null,
  busy: false,
  error: '',
  unseen: 0,
  clearArmedAt: 0,
  busyTimer: null,
  busyText: '',
  lastOpts: null,
  imageModels: [],   // 生图 API 拉取到的模型 id 列表（用于 datalist 下拉，临时状态）
  llmModels: [],     // 文本生成（自定义 API）拉取到的模型 id 列表（临时状态）
};

let root = null;
let busyTick = null;

function startBusyTicker() {
  stopBusyTicker();
  let i = 0;
  ui.busyText = BUSY_TEXTS[0];
  busyTick = setInterval(() => {
    i = (i + 1) % BUSY_TEXTS.length;
    ui.busyText = BUSY_TEXTS[i];
    const el = root && root.querySelector('#jr-busy-text');
    if (el) el.textContent = ui.busyText;
    renderEntryBar();
  }, 2600);
}

function stopBusyTicker() {
  if (busyTick) clearInterval(busyTick);
  busyTick = null;
}

// ============================================================
// 输入框上方的入口开关（#jr-entry-bar）
// ============================================================
function ensureEntryBar() {
  let bar = document.getElementById(ENTRY_BAR_ID);
  if (bar && bar.isConnected) return bar;

  const form = document.getElementById('send_form');
  if (!form) return null;

  bar = document.createElement('div');
  bar.id = ENTRY_BAR_ID;
  bar.innerHTML = [
    '<button type="button" id="jr-entry-toggle" class="jr-entry-toggle" aria-pressed="false" title="打开 / 收起读者反响面板">',
    '  <span class="jr-entry-logo">萝卜王</span>',
    '  <span class="jr-entry-name">读者反响</span>',
    '  <span class="jr-entry-badge" id="jr-entry-badge">尚未创刊</span>',
    '  <span class="jr-entry-dot" id="jr-entry-dot" title="有新一话"></span>',
    '  <span class="jr-entry-switch" aria-hidden="true"><i></i></span>',
    '</button>',
    '<span class="jr-entry-pfs" id="jr-entry-pfs"></span>',
  ].join('');

  // 放在输入行 #nonQRFormItems 之前，配合 CSS 的 order:20 排在输入框正上方
  const anchor = form.querySelector('#nonQRFormItems');
  if (anchor && anchor.parentNode === form) form.insertBefore(bar, anchor);
  else form.appendChild(bar);

  const btn = bar.querySelector('#jr-entry-toggle');
  if (btn) btn.addEventListener('click', onEntryToggle);
  bar.addEventListener('click', ev => {
    const b = ev.target && ev.target.closest ? ev.target.closest('[data-pfopen]') : null;
    if (!b) return;
    togglePfWin(b.getAttribute('data-pfopen'));
  });
  renderEntryBar();
  return bar;
}

function onEntryToggle() {
  if (ui.open) {
    ui.open = false;
    render();
  } else {
    forceOpenPanel();
  }
}

function renderEntryBar() {
  const bar = document.getElementById(ENTRY_BAR_ID);
  if (!bar) return;
  const btn = bar.querySelector('#jr-entry-toggle');
  if (btn) {
    btn.classList.toggle('on', !!ui.open);
    btn.setAttribute('aria-pressed', ui.open ? 'true' : 'false');
  }
  const badge = bar.querySelector('#jr-entry-badge');
  if (badge) {
    let text = '尚未创刊';
    if (ui.busy) text = '排版中…';
    else if (state && state.chapters && state.chapters.length) {
      const latest = state.chapters[0];
      const lx = lxOf(state);
      text = '第' + latest.no + lx.unit + (latest.hiatus ? '（' + lx.hiatus + '）' : '') + ' · 王冠战#' + latest.stats.rank;
    }
    badge.textContent = text;
  }
  const dot = bar.querySelector('#jr-entry-dot');
  if (dot) dot.style.display = ui.unseen ? 'inline-block' : 'none';
  // 已启用平台的小按钮：点一下打开 / 收起该平台的独立窗口
  const pfsBox = bar.querySelector('#jr-entry-pfs');
  if (pfsBox) {
    let ph = '';
    PLATFORMS.forEach(p => {
      if (p.id === 'radish' || p.status !== 'ready' || !platformEnabled(p.id)) return;
      ph += '<button type="button" class="jr-entry-pf' + (ui.pfWin[p.id] ? ' on' : '') + '" data-pfopen="' + p.id + '" style="--jr-pf-c:' + esc(p.color) + '" title="打开 / 收起 ' + esc(p.name) + ' 面板">' + esc(p.name) + '</button>';
    });
    pfsBox.innerHTML = ph;
    pfsBox.style.display = ph ? '' : 'none';
  }
}

// ============================================================
// 面板：挂载与布局
// ============================================================
// v2.7.0：入口开关（#jr-entry-bar）在屏幕上的顶边 y 坐标；面板 / 平台窗口的底边都要停在它上面
function entryBarTop() {
  try {
    const bar = document.getElementById(ENTRY_BAR_ID);
    if (bar) {
      const r = bar.getBoundingClientRect();
      if (r.height > 0 && r.top > 0) return Math.round(r.top);
    }
    const form = document.getElementById('form_sheld') || document.getElementById('send_form');
    if (form) {
      const r = form.getBoundingClientRect();
      if (r.height > 0 && r.top > 0) return Math.round(r.top);
    }
  } catch (e) { /* ignore */ }
  const v = vp();
  return Math.max(120, Math.round(v.h - 110));
}
function defaultBottom() {
  // 面板默认贴在入口栏上方（按入口栏的实际位置算，输入框变高 / 多行也不会挡住开关）
  try {
    const top = entryBarTop();
    return Math.max(8, Math.round(vp().h - top + 8));
  } catch (e) { /* ignore */ }
  return window.innerWidth <= 768 ? 112 : 128;
}

function mountPanel() {
  if (!document.body) return false;
  // 扩展重载后旧面板可能还留在页面上，但事件还绑在旧实例上：直接重建
  [PANEL_ID, 'jump-reader-hub', 'jump-reader-hub-style'].forEach(id => {
    const el = document.getElementById(id);
    if (el && el.parentNode) el.parentNode.removeChild(el);
  });
  const staleModal = document.getElementById(MODAL_ID);
  if (staleModal && staleModal.parentNode) staleModal.parentNode.removeChild(staleModal);

  root = document.createElement('div');
  root.id = PANEL_ID;
  root.innerHTML = shellHTML();
  // 挂到 <html> 下，避免 body / #app 带 transform 时 fixed 面板错位
  (document.documentElement || document.body).appendChild(root);
  bindPanel();
  restorePosition();
  return true;
}

function ensurePanel() {
  if (root && root.parentNode && root.isConnected) return true;
  return mountPanel();
}

// 手机键盘弹出时，把面板抬到键盘上方，保证输入框可见
function syncPanelKeyboard() {
  if (!root) return;
  if (vp().w > 768) {
    root.style.bottom = '';
    root.style.height = '';
    return;
  }
  const vv = window.visualViewport;
  if (!vv) return;
  const focused = document.activeElement && root.contains(document.activeElement);
  const gap = Math.max(0, window.innerHeight - (vv.offsetTop + vv.height));
  if (focused && gap > 80) {
    const h = Math.max(260, Math.min(window.innerHeight - gap - 8, Math.round(window.innerHeight * 0.64)));
    root.style.bottom = gap + 'px';
    root.style.height = h + 'px';
  } else {
    root.style.bottom = '';
    root.style.height = '';
  }
}

function panelOnScreen() {
  if (!root || !root.parentNode) return false;
  const r = root.getBoundingClientRect();
  if (r.width < 40 || r.height < 40) return false;
  const v = vp();
  return r.right > 0 && r.left < v.w && r.bottom > 0 && r.top < v.h;
}

function panelHittable() {
  if (!panelOnScreen()) return false;
  try {
    if (document.getElementById(MODAL_ID)) return true;
    const r = root.getBoundingClientRect();
    const v = vp();
    return r.right > 2 && r.left < v.w - 2 && r.bottom > 2 && r.top < v.h - 2;
  } catch (e) {
    return true;
  }
}

function panelInViewport() {
  if (!root || !root.parentNode) return false;
  try {
    const q = root.getBoundingClientRect();
    const v = vp();
    if (q.width < 40 || q.height < 40) return false;
    const cx = q.left + q.width / 2;
    const cy = q.top + q.height / 2;
    return cx > 0 && cx < v.w && cy > 0 && cy < v.h;
  } catch (e) {
    return false;
  }
}

// 把面板确保为一个落在视口内、可拖拽移动、可右下角缩放的浮动弹窗
function lockPanelToViewport() {
  if (!root) return false;
  const v = vp();
  const mobile = v.w <= 768;
  const s = root.style;
  const P = (k, val) => {
    try { s.setProperty(k, val, 'important'); } catch (e) { try { s[k] = val; } catch (e2) { /* ignore */ } }
  };
  P('position', 'fixed');
  P('z-index', '2147483000');
  P('display', 'flex');
  P('visibility', 'visible');
  P('opacity', '1');
  P('margin', '0');
  P('max-width', 'calc(100vw - 20px)');
  P('border-radius', '10px');
  P('overflow', 'hidden');
  P('resize', 'both');
  if (!s.left && !s.right) { P('right', '12px'); P('left', 'auto'); }
  if (!s.top && !s.bottom) {
    P('bottom', defaultBottom() + 'px');
    P('top', 'auto');
  }
  // v2.7.0：最大高度按当前底部/顶部位置计算——下不压住入口开关，上不顶出屏幕（至少留 12px）
  const hasTop = !!(s.top && s.top !== 'auto');
  const hasBottom = !!(s.bottom && s.bottom !== 'auto');
  const topPx = hasTop ? Math.max(0, parseFloat(s.top) || 0) : 0;
  const bottomPx = hasBottom ? Math.max(0, parseFloat(s.bottom) || 0) : 0;
  const maxH = hasTop
    ? Math.max(240, Math.round(v.h - Math.max(12, topPx + 12) - 8))
    : Math.max(240, Math.round(v.h - Math.max(12, bottomPx + 12)));
  if (!s.width) P('width', mobile ? 'min(480px, calc(100vw - 24px))' : '400px');
  if (!s.height) P('height', mobile ? Math.min(560, Math.max(240, maxH)) + 'px' : '640px');
  P('max-height', maxH + 'px');

  try {
    const q = root.getBoundingClientRect();
    const inside = q.width > 0 && q.height > 0 && q.bottom > 0 && q.right > 0 && q.top < v.h && q.left < v.w;
    if (!inside) {
      P('left', Math.max(0, Math.round((v.w - (q.width || 360)) / 2)) + 'px');
      P('top', Math.max(0, Math.round((v.h - (q.height || 520)) / 4)) + 'px');
      P('right', 'auto');
      P('bottom', 'auto');
    }
  } catch (e) { /* ignore */ }

  const frame = root.querySelector('.jr-frame');
  if (frame) {
    const fs = frame.style;
    const FP = (k, val) => { try { fs.setProperty(k, val, 'important'); } catch (e) { /* ignore */ } };
    FP('display', 'flex'); FP('flex-direction', 'column'); FP('height', '100%');
    FP('max-height', '100%'); FP('min-height', '0'); FP('overflow', 'hidden'); FP('transform', 'none');
  }
  const bodyEl = root.querySelector('.jr-body');
  if (bodyEl) { try { bodyEl.style.overflowY = 'auto'; } catch (e) { /* ignore */ } }
  return true;
}

function clearLockStyles() {
  if (!root) return;
  const keys = ['position', 'top', 'left', 'right', 'bottom', 'inset', 'margin', 'width', 'height', 'min-height', 'max-height', 'max-width', 'transform', 'transition', 'animation', 'visibility', 'opacity', 'display', 'z-index', 'overflow', 'resize', 'border-radius'];
  keys.forEach(k => { try { root.style.removeProperty(k); } catch (e) { /* ignore */ } });
  const frame = root.querySelector('.jr-frame');
  if (frame) {
    const fk = ['display', 'flex-direction', 'height', 'max-height', 'min-height', 'overflow', 'transform'];
    fk.forEach(k => { try { frame.style.removeProperty(k); } catch (e) { /* ignore */ } });
  }
}

function resetPanelPosition() {
  if (!root) return;
  ['left', 'top', 'right', 'bottom', 'width', 'height'].forEach(k => { try { root.style.removeProperty(k); } catch (e) { /* ignore */ } });
}

// 样式表被主题盖住时的保底布局：直接写内联样式并重新锁位
function applyEmergencyLayout() {
  if (!root) return;
  const hostEl = document.documentElement || document.body;
  if (hostEl && root.parentNode === hostEl && hostEl.lastElementChild !== root) {
    hostEl.appendChild(root);
  }
  lockPanelToViewport();
}

// 「读者反响」开关走这里：确保一定展开、一定在屏幕上
function forceOpenPanel() {
  if (!ensurePanel() || !root) {
    notify('error', '读者面板挂载失败，请刷新页面后重试');
    return;
  }
  ui.open = true;
  ui.unseen = 0;
  root.classList.remove('jr-collapsed');
  render();

  setTimeout(() => {
    if (!root) return;
    if (!panelHittable()) {
      resetPanelPosition();
      applyEmergencyLayout();
      render();
      setTimeout(() => {
        if (!root) return;
        if (!panelInViewport()) {
          resetPanelPosition();
          lockPanelToViewport();
          render();
        }
        if (!panelInViewport()) {
          let rr = 'size=0x0';
          try {
            const q = root.getBoundingClientRect();
            rr = 'rect=' + Math.round(q.width) + 'x' + Math.round(q.height) + ' @' + Math.round(q.left) + ',' + Math.round(q.top);
          } catch (e) { /* ignore */ }
          notify('warning', '读者面板没能显示，请刷新页面后再点一次「读者反响」（诊断：' + rr + '）');
        }
      }, 150);
    }
  }, 60);
}

function tabLabel(t, st) {
  const lx = lxOf(st || state);
  if (!t) return '';
  if (t.id === 'chapter') return lx.unitBig;
  if (t.id === 'danmaku') return lx.danmaku;
  return t.label;
}

function shellHTML() {
  const tabs = TABS.map(t => '<button data-tab="' + esc(t.id) + '">' + esc(tabLabel(t)) + '</button>').join('');
  return [
    '<div class="jr-frame">',
    '  <div class="jr-head" id="jr-head">',
    '    <div class="jr-brand">',
    '      <span class="jr-logo">萝卜王</span>',
    '      <span class="jr-brand-sub">读者反响</span>',
    '    </div>',
    '    <div class="jr-head-btns">',
    '      <button class="jr-icon-btn" data-act="open-update" title="更新一' + esc(lxOf(state).unit) + '">＋</button>',
    '      <button class="jr-icon-btn" data-act="refresh" title="刷新">⟳</button>',
    '      <button class="jr-icon-btn" data-act="collapse" title="收起">▾</button>',
    '    </div>',
    '  </div>',
    '  <div class="jr-meta" id="jr-meta"></div>',
    '  <div class="jr-tabs" id="jr-tabs">' + tabs + '</div>',
    '  <div class="jr-body" id="jr-body"></div>',
    '</div>',
  ].join('');
}

// ============================================================
// 面板：渲染
// ============================================================
function render() {
  if (root) {
    root.classList.toggle('jr-collapsed', !ui.open);
    if (ui.open) lockPanelToViewport();
    else clearLockStyles();
    renderMeta();
    renderTabs();
    renderBody();
  }
  renderPfWindows();
  renderEntryBar();
}

function renderMeta() {
  if (!root) return;
  const el = root.querySelector('#jr-meta');
  if (!el) return;
  const st = state || { chapters: [], chapter: 0, armed: false, nextAt: 0, lastMsg: 0 };
  const latest = st.chapters && st.chapters[0];
  const title = currentTitle(st);

  const lx = lxOf(st);
  let left = '<span class="jr-meta-title">《' + esc(title) + '》</span>';
  left += '<span class="jr-meta-ch">' + (latest ? '第' + latest.no + lx.unit : '尚未创刊') + '</span>';

  let right = '';
  if (latest) {
    const d = num(latest.stats.delta, 0);
    const arrow = d > 0 ? '▲' + d : (d < 0 ? '▼' + Math.abs(d) : '—');
    const cls = d > 0 ? 'up' : (d < 0 ? 'down' : 'flat');
    right += '<span class="jr-rank">王冠战 #' + latest.stats.rank + ' <i class="' + cls + '">' + arrow + '</i></span>';
  }

  let auto = '';
  if (!st.armed) {
    auto = '<span class="jr-auto off">自动更新：首更后启动</span>';
  } else if (!settings.autoUpdate) {
    auto = '<span class="jr-auto off">自动更新：已关闭</span>';
  } else {
    const remain = Math.max(0, num(st.nextAt, 0) - getLastId());
    const total = Math.max(1, num(st.nextAt, 0) - num(st.lastMsg, 0));
    const pct = Math.round((1 - remain / total) * 100);
    auto = '<span class="jr-auto">下期还有 <b>' + remain + '</b> 楼</span>' +
      '<span class="jr-progress"><i style="width:' + Math.min(100, Math.max(0, pct)) + '%"></i></span>';
  }

  el.innerHTML =
    '<div class="jr-meta-row">' + left + right + '</div>' +
    '<div class="jr-meta-row jr-meta-auto">' + auto + '</div>';
}

function renderTabs() {
  if (!root) return;
  const el = root.querySelector('#jr-tabs');
  if (!el) return;
  const activeId = ui.tab === 'platforms' ? 'settings' : ui.tab;   // 平台管理页算「设置」下的子页
  const btns = el.querySelectorAll('button[data-tab]');
  for (let i = 0; i < btns.length; i++) {
    const id = btns[i].getAttribute('data-tab');
    btns[i].classList.toggle('active', id === activeId);
    const def = TABS.filter(t => t.id === id)[0];
    if (def) btns[i].textContent = tabLabel(def, state);
  }
}

function renderBody() {
  if (!root) return;
  const el = root.querySelector('#jr-body');
  if (!el) return;
  if (ui.busy) {
    el.innerHTML =
      '<div class="jr-busy">' +
      '  <div class="jr-spinner"></div>' +
      '  <div class="jr-busy-title" id="jr-busy-text">' + esc(ui.busyText || BUSY_TEXTS[0]) + '</div>' +
      '  <div class="jr-busy-sub">正在生成' + esc(lxOf(state).danmaku) + '、萝卜王论坛帖与王冠战排名</div>' +
      '</div>';
    return;
  }

  const st = state || { chapters: [] };
  const tab = TABS.find(t => t.id === ui.tab) ||
    (PAGES[ui.tab] ? { id: ui.tab, render: PAGES[ui.tab] } : TABS[0]);
  let html = '';
  if (ui.error) {
    html += '<div class="jr-error"><div class="jr-error-title">生成失败</div><div class="jr-error-body">' + esc(ui.error) + '</div>' +
      '<button class="jr-btn primary" data-act="retry">重试</button></div>';
  }

  // 还没更新过时也能进设置页 / 平台管理页（先填作品名、调平台，再创刊）
  if ((!st.chapters || st.chapters.length === 0) && tab.id !== 'settings' && tab.id !== 'platforms') {
    html += emptyHTML();
    el.innerHTML = html;
    return;
  }

  html += tab.render(st);
  el.innerHTML = html;

  if (ui.highlightId) {
    const hl = el.querySelector('.jr-hl');
    if (hl && typeof hl.scrollIntoView === 'function') {
      try { hl.scrollIntoView({ block: 'center' }); } catch (e) { /* ignore */ }
    }
  }

  if (tab.id === 'danmaku' && settings.danmakuAnim) {
    const c = currentChapter(st);
    const list = (c && c.danmaku) || [];
    setTimeout(() => playDanmaku(list), 60);
  }
}

function currentChapter(st) {
  if (!st || !st.chapters || !st.chapters.length) return null;
  if (ui.viewNo !== null && ui.viewNo !== undefined) {
    for (let i = 0; i < st.chapters.length; i++) {
      if (st.chapters[i].no === ui.viewNo) return st.chapters[i];
    }
  }
  return st.chapters[0];
}

function emptyHTML() {
  const lx = lxOf(state);
  return [
    '<div class="jr-empty">',
    '  <div class="jr-empty-logo">萝卜王</div>',
    '  <h3>本作还没有更新记录</h3>',
    '  <p>点下面的按钮，把最近一段剧情做成「新一' + esc(lx.unit) + '」，看看' + esc(lx.reader) + '们会怎么炸锅。</p>',
    '  <button class="jr-btn primary jr-empty-btn" data-act="open-update">更新一' + esc(lx.unit) + '</button>',
    '  <ul class="jr-tips">',
    '    <li>第一次更新会先弹作品设定（类型、标签、热度），之后的帖子按设定来写</li>',
    '    <li>手动更新一次后，自动更新会按周更节奏接管</li>',
    '    <li>每' + esc(lx.unit) + '会生成' + esc(lx.danmaku) + '、萝卜王论坛帖、王冠值与王冠战排名</li>',
    '    <li>数据按聊天保存，换聊天会重新开始</li>',
    '  </ul>',
    '</div>',
  ].join('');
}

// ---------- 本话 ----------
function viewChapter(st) {
  const c = currentChapter(st);
  if (!c) return emptyHTML();
  const lx = lxOf(st);
  const isLatest = st.chapters[0] && st.chapters[0].no === c.no;
  const options = st.chapters.map(ch =>
    '<option value="' + ch.no + '"' + (ch.no === c.no ? ' selected' : '') + '>第' + ch.no + lx.unit + ' · ' + esc(ch.title) + '</option>'
  ).join('');

  let html = '';
  html += '<div class="jr-chapter-toolbar">';
  html += '  <select class="jr-select jr-chapter-select" id="jr-chapter-select">' + options + '</select>';
  if (!isLatest) html += '  <button class="jr-btn jr-mini" data-act="go-latest">回到最新</button>';
  html += '</div>';

  html += '<article class="jr-chapter' + (c.hiatus ? ' is-hiatus' : '') + '">';
  html += '  <div class="jr-chapter-top">';
  html += '    <span><span class="jr-chapter-no">第 ' + c.no + ' ' + esc(lx.unit) + '</span>' + (c.hiatus ? '<span class="jr-hiatus-badge">' + esc(lx.hiatus) + '</span>' : '') + '</span>';
  html += '    <span class="jr-chapter-rank">王冠战 #' + c.stats.rank + ' · ' + esc(c.stats.crownTitle || crownTitleOf(c.stats.rank)) + '</span>';
  html += '  </div>';
  html += '  <h2 class="jr-chapter-title">' + esc(c.title) + '</h2>';
  if (c.summary) html += '  <p class="jr-chapter-summary">' + esc(c.summary) + '</p>';
  if (c.trending && c.trending.length) {
    html += '<div class="jr-tags">' + c.trending.map(t => '<span class="jr-tag">' + esc(t) + '</span>').join('') + '</div>';
  }
  if (c.highlights && c.highlights.length) {
    html += '<div class="jr-block"><div class="jr-block-title">本话看点</div><ul class="jr-hl">';
    c.highlights.forEach(h => { html += '<li>' + esc(h) + '</li>'; });
    html += '</ul></div>';
  }
  if (c.cliffhanger) {
    html += '<div class="jr-cliff"><span>下话预告</span>' + esc(c.cliffhanger) + '</div>';
  }
  if (c.editorNote) {
    html += '<div class="jr-editor">责编寄语：「' + esc(c.editorNote) + '」</div>';
  }
  if (settings.realismCheck && c.qa && c.qa.length) {
    html += '<div class="jr-qa"><div class="jr-qa-title">活人感质检 · ' + c.qa.length + ' 条提示</div><ul>';
    c.qa.forEach(w => { html += '<li>' + esc(w) + '</li>'; });
    html += '</ul><div class="jr-dim">只是本地启发式检查，不影响内容；可在设置里关掉。</div></div>';
  }
  html += '  <div class="jr-chapter-foot">';
  html += '    <span>王冠票 ' + fmtNum(c.stats.crownVotes) + '</span>';
  html += '    <span>王冠值 ' + c.stats.crownPoints + '</span>';
  html += '    <button class="jr-btn jr-mini" data-act="regen" data-no="' + c.no + '">重roll本' + esc(lx.unit) + '</button>';
  html += '  </div>';
  html += '</article>';

  html += '<div class="jr-quick">';
  html += '  <button class="jr-btn" data-tab="danmaku">看' + esc(lx.danmaku) + ' (' + (c.danmaku || []).length + ')</button>';
  html += '  <button class="jr-btn" data-tab="forum">逛论坛 (' + radishPosts(c).length + ')</button>';
  html += '</div>';
  return html;
}

// ---------- 弹幕 ----------
function viewDanmaku(st) {
  const c = currentChapter(st);
  if (!c) return emptyHTML();
  const list = c.danmaku || [];
  let html = '';
  html += '<div class="jr-dm-stage" id="jr-dm-stage"></div>';
  html += '<div class="jr-dm-toolbar">';
  html += '  <button class="jr-btn jr-mini" data-act="play-dm">▶ 重播弹幕</button>';
  html += '  <span class="jr-dim">第' + c.no + lxOf(st).unit + ' · 共 ' + list.length + ' 条 · 循环飘过中</span>';
  html += '</div>';
  if (!list.length) {
    html += '<div class="jr-dim jr-pad">还没有内容，试试重roll本' + esc(lxOf(st).unit) + '。</div>';
  }
  return html;
}

// v2.7.0：弹幕只留滚动舞台——数量更多（弹幕循环复制到 3 倍、打乱顺序），每条无限循环，一直有弹幕飘过
function playDanmaku(list) {
  if (!root) return;
  const stage = root.querySelector('#jr-dm-stage');
  if (!stage) return;
  stage.innerHTML = '';
  const base = arr(list).filter(d => d && d.text);
  if (!base.length) return;
  const lanes = 8;
  const laneH = 22;
  const total = Math.max(base.length, Math.min(56, base.length * 3));
  const items = [];
  for (let i = 0; i < total; i++) items.push(base[i % base.length]);
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = items[i]; items[i] = items[j]; items[j] = t;
  }
  const gap = Math.max(0.28, Math.min(0.9, 12 / items.length));
  items.forEach((d, i) => {
    const el = document.createElement('span');
    el.className = 'jr-dm-item tone-' + (d.tone || 'normal');
    el.textContent = d.text;
    el.style.top = (6 + (i % lanes) * laneH) + 'px';
    el.style.animationDuration = (8 + Math.random() * 6).toFixed(2) + 's';
    el.style.animationDelay = (i * gap).toFixed(2) + 's';
    stage.appendChild(el);
  });
}

// ---------- 论坛 ----------
function viewForum(st) {
  const c = currentChapter(st);
  if (!c) return emptyHTML();
  const posts = radishPosts(c);
  const boards = boardsOf(st);
  const lx = lxOf(st);
  let html = '';

  html += '<div class="jr-forum-head"><b>萝卜王论坛</b><span class="jr-dim">《' + esc(currentTitle(st)) + '》第' + c.no + esc(lx.unit) + ' · ' + esc(lx.label) + '</span></div>';
  if (c.trending && c.trending.length) {
    html += '<div class="jr-hot-tags">' + c.trending.map(t => '<span class="jr-hot-tag">' + esc(t) + '</span>').join('') + '</div>';
  }

  const counts = { all: posts.length };
  boards.forEach(b => { counts[b] = 0; });
  posts.forEach(p => { counts[p.board] = (counts[p.board] || 0) + 1; });

  html += '<div class="jr-board-filter">';
  html += '<button class="jr-chip' + (ui.board === 'all' ? ' active' : '') + '" data-board="all">全部 ' + counts.all + '</button>';
  boards.forEach(b => {
    if (!counts[b]) return;
    html += '<button class="jr-chip' + (ui.board === b ? ' active' : '') + '" data-board="' + esc(b) + '">' + esc(b) + ' ' + counts[b] + '</button>';
  });
  html += '</div>';

  const filtered = ui.board === 'all' ? posts : posts.filter(p => p.board === ui.board);
  if (!filtered.length) {
    html += '<div class="jr-dim jr-pad">这个板块暂时没有人发帖。</div>';
    return html;
  }

  filtered.forEach((p, idx) => {
    html += renderPost(p, idx, c);
  });
  return html;
}

// ---------- 萝卜王：子导航（作品主页 / 论坛 / 王冠战榜） ----------
function radishNav(st) {
  const v = ui.radishView || 'forum';
  const items = [['home', '作品主页'], ['forum', '论坛'], ['crown', '王冠战榜']];
  return '<div class="jr-radish-nav">' + items.map(it =>
    '<button class="jr-rnav' + (v === it[0] ? ' active' : '') + '" data-rview="' + it[0] + '">' + it[1] + '</button>'
  ).join('') + '</div>';
}

function viewRadish(st) {
  const v = ui.radishView || 'forum';
  const body = v === 'home' ? viewRadishHome(st) : v === 'crown' ? viewCrownBoard(st) : viewForum(st);
  return radishNav(st) + body;
}

function deltaArrow(d) {
  if (d > 0) return '<span class="jr-delta up">▲' + d + '</span>';
  if (d < 0) return '<span class="jr-delta down">▼' + (-d) + '</span>';
  return '<span class="jr-delta flat">—</span>';
}

// ---------- 萝卜王：作品主页 ----------
function viewRadishHome(st) {
  const lx = lxOf(st);
  const prof = profileOf(st);
  const c = st.chapters[0];
  const title = currentTitle(st);
  const heat = HEATS[prof.heat] || HEATS.normal;
  const board = crownBoard(st, c);
  const mine = board.filter(x => x.mine)[0] || { rank: c.stats.rank, crownPoints: c.stats.crownPoints, crownTitle: crownTitleOf(c.stats.rank), streak: c.stats.streak, delta: c.stats.delta };
  const rating = (9.0 + ((num(c.stats.crownPoints, 70) % 10) / 10)).toFixed(1);
  const readers = Math.max(1200, num(c.stats.crownVotes, 0) * 4 + 8600);
  const author = str(prof.authorName, '') || '佚名老师';

  let html = '';
  html += '<div class="jr-home">';
  html += '  <div class="jr-home-cover"><span>' + esc(title.slice(0, 1) || '作') + '</span></div>';
  html += '  <div class="jr-home-info">';
  html += '    <h2 class="jr-home-title">' + esc(title) + '</h2>';
  html += '    <div class="jr-home-author">作者：' + esc(author) + '</div>';
  html += '    <div class="jr-prof-tags"><span class="jr-badge on">' + esc(lx.label) + '</span><span class="jr-badge on">' + esc(heat.label) + '</span>' +
    (prof.genres.length ? prof.genres.map(g => '<span class="jr-tag">' + esc(g) + '</span>').join('') : '') + '</div>';
  html += '  </div>';
  html += '</div>';
  html += '<div class="jr-home-stats">';
  html += '  <div><b>' + rating + '</b><span>评分</span></div>';
  html += '  <div><b>' + fmtNum(readers) + '</b><span>在读</span></div>';
  html += '  <div><b>' + st.chapters.length + '</b><span>已更' + esc(lx.unit) + '</span></div>';
  html += '  <div><b>' + esc(lx.reader) + '</b><span>主读者群</span></div>';
  html += '</div>';
  if (str(prof.workDesc, '')) html += '<div class="jr-block"><div class="jr-block-title">作品简介</div><p class="jr-home-desc">' + escBr(prof.workDesc) + '</p></div>';
  else if (c.summary) html += '<div class="jr-block"><div class="jr-block-title">最新剧情</div><p class="jr-home-desc">' + esc(c.summary) + '</p></div>';

  html += '<div class="jr-block jr-home-crown">';
  html += '  <div class="jr-block-title">萝卜王·王冠战</div>';
  html += '  <div class="jr-crown-mine"><b class="jr-crown-rank">#' + mine.rank + '</b><span class="jr-crown-title">' + esc(mine.crownTitle || crownTitleOf(mine.rank)) + '</span>' +
    '<span class="jr-dim">王冠值 ' + mine.crownPoints + '</span>' + deltaArrow(num(mine.delta, 0)) +
    (num(mine.streak, 0) > 1 ? '<span class="jr-crown-streak">' + mine.streak + ' 连冠</span>' : '') + '</div>';
  html += '  <div class="jr-row"><button class="jr-btn jr-mini" data-rview="crown">查看王冠战榜</button><button class="jr-btn jr-mini" data-rview="forum">进入论坛</button></div>';
  html += '</div>';

  html += '<div class="jr-block"><div class="jr-block-title">最新一' + esc(lx.unit) + '</div>';
  html += '  <div class="jr-home-latest"><b>第' + c.no + esc(lx.unit) + ' · ' + esc(c.title) + '</b>' + (c.hiatus ? '<span class="jr-hiatus-badge">' + esc(lx.hiatus) + '</span>' : '') + '</div>';
  if (c.cliffhanger) html += '  <div class="jr-dim">下' + esc(lx.unit) + '预告：' + esc(c.cliffhanger) + '</div>';
  html += '  <div class="jr-row"><button class="jr-btn jr-mini" data-act="open-chapter" data-no="' + c.no + '">看本' + esc(lx.unit) + '正文</button><button class="jr-btn jr-mini" data-tab="chapter">看本' + esc(lx.unit) + '反响</button></div>';
  html += '</div>';

  html += '<div class="jr-block"><div class="jr-block-title">章节列表</div><div class="jr-home-chapters">';
  st.chapters.slice(0, 12).forEach(ch => {
    html += '<button class="jr-home-ch' + (ch.no === c.no ? ' active' : '') + '" data-act="open-chapter" data-no="' + ch.no + '"><span>第' + ch.no + esc(lx.unit) + '</span><b>' + esc(ch.title) + '</b></button>';
  });
  html += '</div></div>';

  // 粉丝应援榜：本话里按点赞加权（楼主 + 回复）
  const score = {};
  radishPosts(c).forEach(p => {
    score[p.author] = (score[p.author] || 0) + num(p.likes, 0);
    arr(p.replies).forEach(r => { score[r.author] = (score[r.author] || 0) + num(r.likes, 0) * 2; });
  });
  const top = Object.keys(score).sort((a, b) => score[b] - score[a]).slice(0, 5);
  if (top.length) {
    html += '<div class="jr-block"><div class="jr-block-title">粉丝应援榜</div><div class="jr-fans">';
    top.forEach((name, i) => {
      html += '<div class="jr-fan"><span class="jr-fan-no">' + (i + 1) + '</span><span class="jr-avatar" style="background:' + avatarColor(name) + '">' + avatarOf(name) + '</span><span class="jr-fan-name">@' + esc(name) + '</span><span class="jr-dim">应援值 ' + fmtNum(score[name]) + '</span></div>';
    });
    html += '</div></div>';
  }
  return html;
}

// ---------- 萝卜王：王冠战榜 ----------
function viewCrownBoard(st) {
  const c = st.chapters[0];
  const lx = lxOf(st);
  const board = crownBoard(st, c);
  const top = board[0];
  let html = '';
  html += '<div class="jr-crown-top">';
  html += '  <div class="jr-crown-crown">👑 本期王冠持有者</div>';
  if (top) {
    html += '  <div class="jr-crown-king">' + esc(top.title) + (top.mine ? ' <span class="jr-crown-you">你追的</span>' : '') + '</div>';
    html += '  <div class="jr-dim">' + esc(top.author) + ' · 王冠值 ' + top.crownPoints + (num(top.streak, 0) > 1 ? ' · ' + top.streak + ' 连冠' : '') + '</div>';
  }
  html += '  <div class="jr-dim jr-pad-top">规则：王冠值 = 人气 + 口碑 + 更新稳定度，每' + esc(lx.unit) + '结算一次；#1 金冠 · #2~3 银冠 · #4~10 王冠候补 · #11~20 上榜。</div>';
  html += '</div>';

  html += '<div class="jr-crown-list">';
  board.forEach(r => {
    html += '<div class="jr-crown-row' + (r.mine ? ' mine' : '') + '">';
    html += '  <span class="jr-crown-no">#' + r.rank + '</span>';
    html += '  <div class="jr-crown-main"><div class="jr-crown-name">' + esc(r.title) + (r.mine ? ' <span class="jr-crown-you">你追的</span>' : '') + '</div>' +
      '<div class="jr-crown-sub">' + esc(r.type) + ' · ' + esc(r.author) + '</div></div>';
    html += '  <div class="jr-crown-right"><b>' + r.crownPoints + '</b><span class="jr-crown-badge">' + esc(r.crownTitle || crownTitleOf(r.rank)) + '</span>' + deltaArrow(num(r.delta, 0)) + '</div>';
    html += '</div>';
  });
  html += '</div>';

  const mine = board.filter(r => r.mine)[0];
  if (mine && arr(st.rivals).length) {
    const next = board.filter(r => !r.mine && r.rank === mine.rank - 1)[0];
    if (next) html += '<div class="jr-crown-tip">距离上一名《' + esc(next.title) + '》还差 ' + Math.max(1, next.crownPoints - mine.crownPoints + 1) + ' 王冠值——多更一' + esc(lx.unit) + '、把读者反响做大就能反超。</div>';
    else html += '<div class="jr-crown-tip">你追的作品目前排在王冠战榜首，守住金冠！</div>';
  }
  return html;
}

// ============================================================
// 平台：名称 / 启用 / 独立窗口（LOFTER / X / AO3 / Pixiv 各自一个独立浮窗）
// ============================================================
function platformName(id) {
  const p = PLATFORMS.filter(x => x.id === id)[0];
  return p ? p.name : id;
}

function platformEnabled(id) {
  return id === 'radish' || !!(settings.platforms && settings.platforms[id]);
}

function chapterPlatformItems(c, pf) {
  if (!c || !c.platforms) return [];
  if (pf === 'radish') return radishPosts(c);
  if (pf === 'lofter') return arr(c.platforms.lofter && c.platforms.lofter.posts);
  if (pf === 'x') return arr(c.platforms.x && c.platforms.x.tweets);
  if (pf === 'ao3') return arr(c.platforms.ao3 && c.platforms.ao3.works);
  if (pf === 'pixiv') return arr(c.platforms.pixiv && c.platforms.pixiv.works);
  return [];
}

const PF_WIN_ORDER = ['manga', 'lofter', 'x', 'ao3', 'pixiv'];
const PF_WIN_META = {
  manga: { logo: '漫画', sub: '分镜漫画' },
  lofter: { logo: 'LOFTER', sub: '同人社区' },
  x: { logo: 'X', sub: '实时时间线' },
  ao3: { logo: 'AO3', sub: 'Archive of Our Own' },
  pixiv: { logo: 'pixiv', sub: '插画 / 漫画 / 小说' },
};
const pfEls = {};
let pfZ = 2147483010;

function pfWindowOpen(pf) {
  return !!pf && pf !== 'radish' && !!ui.pfWin[pf] && platformEnabled(pf);
}

function pfChapter(st, pf) {
  const no = ui.pfNo[pf];
  if (no !== null && no !== undefined) {
    const hit = arr(st && st.chapters).filter(c => c.no === no)[0];
    if (hit) return hit;
  }
  return currentChapter(st);
}

function togglePfWin(pf) {
  if (!pf || pf === 'radish' || !platformEnabled(pf)) return;
  if (ui.pfWin[pf]) ui.pfWin[pf] = false;
  else ui.pfWin[pf] = true;
  render();
  if (ui.pfWin[pf]) focusPfWin(pf);
}

function focusPfWin(pf) {
  const el = pfEls[pf];
  if (!el) return;
  el.style.zIndex = String(++pfZ);
}

function pfDefaultPos(pf) {
  const idx = Math.max(0, PF_WIN_ORDER.indexOf(pf));
  const v = vp();
  const mobile = v.w <= 768;
  const w = Math.min(380, Math.max(260, v.w - 24));
  if (mobile) {
    // v2.7.0 手机端：
    //   · 底边停在入口开关（#jr-entry-bar）上方，不挡开关；
    //   · 顶边让出萝卜王主面板的标题栏（含右上角 ×），主面板收起时从 12px 开始；
    //   · 高度自适应，左右不超出屏幕。
    const limit = entryBarTop() - 8;
    let top = 12;
    try {
      const r = root ? root.getBoundingClientRect() : null;
      if (r && r.width > 0 && r.height > 0 && r.top >= 0) {
        top = Math.round(r.top + 46);
      }
    } catch (e) { /* ignore */ }
    top = Math.max(12, Math.min(top, Math.max(12, v.h - 240)));
    const h = Math.min(620, Math.max(200, limit - top));
    let left = Math.round((v.w - w) / 2) + Math.min(idx, 2) * 8;
    left = Math.max(8, Math.min(v.w - w - 8, left));
    return { left: left, top: top, width: w, height: h };
  }
  const h = Math.min(600, Math.max(240, v.h - 80));
  let left = Math.max(8, Math.round((v.w - w) / 2) + idx * 14);
  let top = 16 + idx * 18;
  if (v.w > 860) {
    // 电脑端：默认放在萝卜王面板左侧，一排放不下就错开
    let base = 12;
    try {
      const r = root ? root.getBoundingClientRect() : null;
      if (r && r.left > w + 30) base = Math.max(8, Math.round(r.left - w - 12));
    } catch (e) { /* ignore */ }
    left = Math.max(8, base - idx * 16);
    top = 28 + idx * 20;
  }
  return { left: left, top: top, width: w, height: h };
}

function pfChOptions(st, pf, cur) {
  const lx = lxOf(st);
  const follow = currentChapter(st);
  const pinned = ui.pfNo[pf] !== null && ui.pfNo[pf] !== undefined;
  let h = '<option value="">' + (follow ? '跟随（第' + follow.no + lx.unit + '）' : '跟随萝卜王') + '</option>';
  arr(st && st.chapters).forEach(c => {
    h += '<option value="' + c.no + '"' + (pinned && cur && cur.no === c.no ? ' selected' : '') + '>第' + c.no + lx.unit + '</option>';
  });
  return h;
}

function pfWinHTML(pf, st) {
  const meta = PF_WIN_META[pf];
  const c = pfChapter(st, pf);
  let head = '<div class="jr-pf-win-head">';
  head += '<div class="jr-pf-win-brand"><span class="jr-pf-win-logo">' + esc(meta.logo) + '</span><span class="jr-pf-win-sub">' + esc(meta.sub) + '</span></div>';
  head += '<div class="jr-pf-win-tools">';
  head += '<select class="jr-pf-win-ch" data-pfch="' + pf + '" title="查看哪一话">' + pfChOptions(st, pf, c) + '</select>';
  head += '<button type="button" class="jr-pf-win-btn" data-pfact="refresh" title="刷新">⟳</button>';
  head += '<button type="button" class="jr-pf-win-btn" data-pfact="close" title="关闭">×</button>';
  head += '</div></div>';
  let body;
  if (!st || !st.chapters || !st.chapters.length || !c) {
    body = '<div class="jr-dim jr-pad">还没有内容：先在萝卜王面板里更新一话，这里会同步出现该平台的内容。</div>';
  } else {
    let inner;
    if (pf === 'pixiv' && ui.pfPage && ui.pfPage.pixiv && ui.pfPage.pixiv.name) {
      const ap = ui.pfPage.pixiv;
      const ac = (ap.no !== null && ap.no !== undefined ? arr(st.chapters).filter(x => x.no === ap.no)[0] : null) || c;
      inner = viewPixivAuthor(st, ac, ap.name);
    } else {
      const view = pf === 'manga' ? viewManga : pf === 'lofter' ? viewLofter : pf === 'x' ? viewX : pf === 'ao3' ? viewAo3 : viewPixiv;
      inner = view(st, c);
    }
    body = '<div class="jr-pf-view jr-pf-view-' + pf + '">' + inner + '</div>';
  }
  return head + '<div class="jr-body jr-pf-win-body">' + body + '</div>';
}

function renderPfWindows() {
  const host = document.documentElement || document.body;
  if (!host) return;
  const st = state || freshState();
  PF_WIN_ORDER.forEach(pf => {
    const on = pfWindowOpen(pf);
    let el = pfEls[pf];
    if (!on) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
      delete pfEls[pf];
      return;
    }
    if (!el || !el.isConnected) {
      el = document.createElement('div');
      el.id = 'jr-pf-win-' + pf;
      el.className = 'jr-pf-win jr-pf-win-' + pf;
      el.setAttribute('data-pfwin', pf);
      const pos = ui.pfPos[pf] || pfDefaultPos(pf);
      el.style.left = pos.left + 'px';
      el.style.top = pos.top + 'px';
      el.style.width = pos.width + 'px';
      el.style.height = pos.height + 'px';
      el.style.zIndex = String(++pfZ);
      bindPfWin(el, pf);
      host.appendChild(el);
      pfEls[pf] = el;
    }
    el.innerHTML = pfWinHTML(pf, st);
    const hl = el.querySelector('.jr-hl');
    if (hl && typeof hl.scrollIntoView === 'function') {
      try { hl.scrollIntoView({ block: 'center' }); } catch (e) { /* ignore */ }
    }
  });
}

function bindPfWin(el, pf) {
  el.addEventListener('mousedown', () => focusPfWin(pf), true);
  el.addEventListener('touchstart', () => focusPfWin(pf), { capture: true, passive: true });
  el.addEventListener('click', ev => onPfWinClick(ev, pf));
  el.addEventListener('change', ev => {
    const t = ev.target;
    if (t && t.getAttribute && t.getAttribute('data-pfch') === pf) {
      ui.pfNo[pf] = t.value === '' ? null : num(t.value, null);
      ui.highlightId = '';
      render();
      return;
    }
    // v2.14.1：漫画窗口里的 data-set 设置（画风 / 配色 / 时机 / 页数）
    if (t && t.getAttribute && t.getAttribute('data-set')) {
      applySettingChange(t);
      render();
    }
  });
  el.addEventListener('keydown', ev => {
    if (ev.key !== 'Enter') return;
    const t = ev.target;
    if (!t || !t.classList || !t.classList.contains('jr-lock-input')) return;
    const box = t.closest ? t.closest('.jr-lock') : null;
    if (!box) return;
    ev.preventDefault();
    submitLock(box.getAttribute('data-lock-id'));
  });
  bindPfDrag(el);
}

function onPfWinClick(ev, pf) {
  const pbtn = ev.target.closest ? ev.target.closest('[data-pfact]') : null;
  if (pbtn) {
    const a = pbtn.getAttribute('data-pfact');
    if (a === 'close') { ui.pfWin[pf] = false; render(); return; }
    if (a === 'refresh') { state = loadState() || state || freshState(); render(); return; }
  }
  const el = ev.target.closest ? ev.target.closest('[data-act]') : null;
  if (!el) return;
  runPfAction(el.getAttribute('data-act'), el);
}

function bindPfDrag(el) {
  const pf = el.getAttribute('data-pfwin');
  let drag = null;
  function inHead(ev) {
    const t = ev.target;
    if (!t || !t.closest) return false;
    if (t.closest('button, select, input, a')) return false;
    return !!t.closest('.jr-pf-win-head');
  }
  function begin(x, y) {
    const rect = el.getBoundingClientRect();
    if (rect.width < 60) return false;
    drag = { dx: x - rect.left, dy: y - rect.top };
    return true;
  }
  function to(x, y) {
    if (!drag) return;
    const v = vp();
    const w = el.offsetWidth || 360, h = el.offsetHeight || 500;
    const left = Math.min(v.w - 60, Math.max(60 - w, x - drag.dx));
    // 手机端：窗口标题栏不拖进入口开关下方的区域
    const maxTop = v.w <= 768 ? Math.max(12, entryBarTop() - 40) : v.h - 30;
    const top = Math.min(maxTop, Math.max(0, y - drag.dy));
    el.style.left = left + 'px';
    el.style.top = top + 'px';
  }
  function done() {
    if (!drag) return;
    drag = null;
    ui.pfPos[pf] = { left: el.style.left, top: el.style.top, width: el.style.width, height: el.style.height };
  }
  el.addEventListener('mousedown', ev => {
    if (ev.button !== 0 || !inHead(ev)) return;
    if (!begin(ev.clientX, ev.clientY)) return;
    ev.preventDefault();
    const m = e => to(e.clientX, e.clientY);
    const u = () => { document.removeEventListener('mousemove', m); document.removeEventListener('mouseup', u); done(); };
    document.addEventListener('mousemove', m);
    document.addEventListener('mouseup', u);
  });
  el.addEventListener('touchstart', ev => {
    if (!inHead(ev)) return;
    const t = ev.touches[0]; if (!t) return;
    begin(t.clientX, t.clientY);
  }, { passive: true });
  el.addEventListener('touchmove', ev => {
    if (!drag) return;
    const t = ev.touches[0]; if (!t) return;
    to(t.clientX, t.clientY);
    ev.preventDefault();
  }, { passive: false });
  el.addEventListener('touchend', done);
  el.addEventListener('touchcancel', done);
}

// 跳转：萝卜王目标 → 打开主面板论坛并高亮；其他平台 → 打开 / 置前该平台独立窗口并高亮
function jumpToItem(pf, id, no) {
  if (!pf || !platformEnabled(pf)) return;
  if (pf === 'radish') {
    if (no !== null && no !== undefined) ui.viewNo = no;
    ui.tab = 'forum';
    ui.radishView = 'forum';
    ui.highlightId = id;
    if (!ui.open) forceOpenPanel();
    else render();
    return;
  }
  if (pf === 'radish' || !PF_WIN_META[pf]) return;
  ui.pfWin[pf] = true;
  const cur = currentChapter(state);
  if (no !== null && no !== undefined && (!cur || cur.no !== no)) ui.pfNo[pf] = no;
  ui.highlightId = id;
  render();
  focusPfWin(pf);
}

// 主面板和平台窗口共用的点击动作
function runPfAction(act, el) {
  if (act === 'toggle-zh') {
    const key = el.getAttribute('data-zhkey') || '';
    ui.zhOpen[key] = !zhOpenOf(key);
    render();
  } else if (act === 'jump-link') {
    jumpToItem(el.getAttribute('data-pf') || 'radish', el.getAttribute('data-id') || '', num(el.getAttribute('data-no'), null));
  } else if (act === 'open-img') {
    openLightbox(el.getAttribute('data-src') || '');
  } else if (act === 'lock-yes') {
    const w = findLockItem(state, el.getAttribute('data-id'));
    if (w) { w.unlocked = true; w.unlockedBy = 'yes'; delete ui.lockNo[w.id]; saveState(state); render(); }
  } else if (act === 'lock-no') {
    ui.lockNo[el.getAttribute('data-id')] = true;
    render();
  } else if (act === 'lock-brute') {
    const w = findLockItem(state, el.getAttribute('data-id'));
    if (w) { w.unlocked = true; w.unlockedBy = 'brute'; saveState(state); render(); }
  } else if (act === 'lock-submit') {
    submitLock(el.getAttribute('data-id'));
  } else if (act === 'pf-author') {
    ui.pfPage = ui.pfPage || {};
    ui.pfPage.pixiv = { name: el.getAttribute('data-name') || '', no: num(el.getAttribute('data-no'), null) };
    render();
  } else if (act === 'back-author') {
    ui.pfPage = ui.pfPage || {};
    delete ui.pfPage.pixiv;
    render();
  } else if (act === 'gen-image') {
    genImageByClick(el.getAttribute('data-pf') || '', el.getAttribute('data-id') || '', num(el.getAttribute('data-no'), null));
  } else if (act === 'gen-manga') {
    genMangaByClick(num(el.getAttribute('data-no'), null));
  }
}

// ---------- 译文（同步生成，点「译」展开，不额外调 AI） ----------
function hasZh(it) {
  return !!(it && str(it.zh, ''));
}
function zhOpenOf(key) {
  return ui.zhOpen[key] !== undefined ? !!ui.zhOpen[key] : !!settings.showTranslationDefault;
}
function zhHTML(it, key) {
  if (!hasZh(it)) return '';
  const open = zhOpenOf(key);
  return '<div class="jr-tr"><button class="jr-tr-btn" data-act="toggle-zh" data-zhkey="' + esc(key) + '">' + (open ? '收起译文' : '译') + '</button>' +
    '<div class="jr-zh' + (open ? ' open' : '') + '">' + escBr(it.zh) + '</div></div>';
}

// ---------- 跨平台链接（默认关；开启后把 refs 解析成可点击跳转的链接） ----------
function resolveRefs(c, item) {
  const out = [];
  arr(item && item.refs).forEach(r => {
    const pf = str(r && r.platform, '').toLowerCase();
    const title = str(r && r.title, '');
    if (!title) return;
    const cands = pf ? [pf] : ['radish', 'lofter', 'x', 'ao3', 'pixiv'];
    for (let k = 0; k < cands.length; k++) {
      const p = cands[k];
      if (!platformEnabled(p)) continue;
      const items = chapterPlatformItems(c, p);
      const hit = items.filter(it => {
        const t = str(it.title, '') || str(it.body, '');
        if (!t) return false;
        return t === title || t.indexOf(title) >= 0 || (t.length >= 8 && title.indexOf(t.slice(0, 8)) >= 0);
      })[0];
      if (hit && hit.id) {
        const nm = str(hit.title, '') || str(hit.body, '').slice(0, 14);
        out.push({ platform: p, id: hit.id, label: platformName(p) + '《' + nm + '》' });
        return;
      }
    }
  });
  return out;
}
function linksHTML(c, item) {
  if (!settings.crossLinks || !c) return '';
  const links = resolveRefs(c, item);
  if (!links.length) return '';
  return '<div class="jr-xlinks">' + links.map(l =>
    '<button class="jr-xlink" data-act="jump-link" data-pf="' + esc(l.platform) + '" data-id="' + esc(l.id) + '" data-no="' + c.no + '">🔗 ' + esc(l.label) + '</button>'
  ).join('') + '</div>';
}

// ---------- 同人图 / 配图：有图就直接显示图片，没图就是纯文字（不占位、不单独点按钮） ----------
function mediaKey(platform, id) {
  return platform + ':' + id;
}
function findMediaItem(c, platform, id) {
  return chapterPlatformItems(c, platform).filter(it => it.id === id)[0] || null;
}
function artHTML(c, platform, item, descText) {
  if (!item) return '';
  if (item.imageData) {
    return '<div class="jr-art jr-art-imgwrap" data-item-id="' + esc(item.id) + '"><img class="jr-art-img" data-act="open-img" data-src="' + esc(item.imageData) + '" src="' + esc(item.imageData) + '" alt="' + (platform === 'lofter' ? '同人图' : '配图') + '"></div>';
  }
  // v2.8.0 按需模式：有画面标签、还没生成图、且已启用生图 → 显示「生成配图」按钮，点一下才调接口（省 API）
  const ig = settings.imageGen || {};
  const onDemand = ig.mode !== 'batch';   // 默认按需；老数据没有 mode 字段也按需
  if (onDemand && ig.enabled && item.imagePrompt) {
    return '<div class="jr-art jr-art-genwrap"><button class="jr-btn jr-mini jr-gen-img" data-act="gen-image" data-pf="' + esc(platform) + '" data-id="' + esc(item.id) + '" data-no="' + (c && c.no ? esc(c.no) : '') + '">🖼 生成配图</button></div>';
  }
  // v2.10.0：没有图时显示「图片描述卡片」——用文字描述这幅图的内容，避免同人图/配图区域空着
  const desc = str(descText, '');
  const promptLine = item.imagePrompt ? '<div class="jr-art-ph-prompt">画面：' + esc(item.imagePrompt) + '</div>' : '';
  if (desc || promptLine) {
    return '<div class="jr-art jr-art-ph"><div class="jr-art-ph-icon">🖼️</div>' +
      (desc ? '<div class="jr-art-ph-text">' + escBr(desc) + '</div>' : '') +
      promptLine + '</div>';
  }
  return '';
}

// 更新一话时：如果启用了生图 API，就把本话所有带 imagePrompt 的配图一次性批量生成好（不点按钮、不等打开窗口）
function chapterImageItems(c) {
  const out = [];
  if (!c) return out;
  const add = (pf, list) => arr(list).forEach(it => { if (it && it.imagePrompt && !it.imageData) out.push({ pf: pf, item: it }); });
  add('lofter', c.platforms && c.platforms.lofter && c.platforms.lofter.posts);
  add('x', c.platforms && c.platforms.x && c.platforms.x.tweets);
  add('pixiv', c.platforms && c.platforms.pixiv && c.platforms.pixiv.works);
  return out;
}
// v2.7.0：按设置决定本话生成几张图——固定张数 或 随机范围（二选一，见 设置 → 平台管理 → 图片生成）
function imageCountLabel(cfg) {
  cfg = normImageGenCount(Object.assign({}, cfg || {}));
  return cfg.countMode === 'fixed' ? '固定 ' + cfg.fixedCount + ' 张' : '随机 ' + cfg.randomMin + '~' + cfg.randomMax + ' 张';
}
function pickChapterImageItems(items, cfg) {
  const all = arr(items);
  if (!all.length) return [];
  cfg = normImageGenCount(Object.assign({}, cfg || {}));
  let want;
  if (cfg.countMode === 'fixed') {
    want = Math.min(all.length, cfg.fixedCount);
    return all.slice(0, want);
  }
  want = Math.min(all.length, randInt(cfg.randomMin, cfg.randomMax));
  // 随机模式：随机挑 want 条（不总是前几条）
  const pool = all.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
  }
  return pool.slice(0, want);
}
// 单张生图（批量 / 按需共用）：POST {baseUrl}/images/generations。成功返回图片地址（data URL 或 http url），失败抛错。
async function generateOneImage(item, cfg, platform) {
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

async function generateChapterImages(st, c) {
  const cfg = settings.imageGen || {};
  if (!cfg.enabled) return;
  if (cfg.mode !== 'batch') return;   // v2.8.0：默认按需，只有选「批量生成」才在更新一话时自动生图
  const allItems = chapterImageItems(c);
  if (!allItems.length) return;
  const items = pickChapterImageItems(allItems, cfg);
  if (!items.length) return;
  const base = str(cfg.baseUrl, '').trim().replace(/\/+$/, '');
  if (!base) { notify('warning', '图片生成：还没有填写接口地址（Base URL），本话配图已跳过'); return; }
  stopBusyTicker();
  let ok = 0, fail = 0, lastErr = '';
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    ui.busyText = '正在生成配图 ' + (i + 1) + '/' + items.length + '…';
    const bt = root && root.querySelector('#jr-busy-text');
    if (bt) bt.textContent = ui.busyText;
    try {
      await generateOneImage(it.item, cfg, it.pf);
      ok += 1;
      saveState(st);
    } catch (err) {
      fail += 1;
      lastErr = (err && err.message) ? err.message : String(err);
    }
  }
  if (ok) notify('success', '本话配图已生成 ' + ok + ' 张');
  if (fail) notify('warning', '有 ' + fail + ' 张配图生成失败：' + String(lastErr).slice(0, 100));
}

// ============================================================
// v2.12.0：漫画生图板块 —— 分镜脚本 + 逐页生图
// ============================================================

// 画风 key：国漫古早 + 古风/仙侠题材 → 自动切「国漫古风」变体；custom 用自定义词
function mangaStyleKey(mg, st) {
  mg = mg || settings.manga || {};
  if (mg.style === 'custom') return 'custom';
  if (mg.style === 'guomanRetro') {
    const genres = arr((st && st.profile && st.profile.genres) || []);
    if (genres.some(g => /古风|仙侠|古装|玄幻|江湖|宫斗|修仙/.test(String(g)))) return 'guomanGufeng';
  }
  return mg.style || 'shoujoRetro';
}

// 画风英文提示词（custom 用用户填的词）
function mangaStyleTags(mg, st) {
  const key = mangaStyleKey(mg, st);
  if (key === 'custom') return str(mg.customStyle, '').trim() || 'manga style';
  const d = mangaLexicon.artStyles[key];
  return d ? d.prompt : 'manga style';
}

// 分镜脚本的结构化输出 schema：让文本 AI 稳定返回合法 JSON（不支持结构化输出的模型会回退到普通生成）
const MANGA_STORYBOARD_SCHEMA = {
  name: 'MangaStoryboard',
  description: '漫画分镜脚本：人物定妆 + 分页分格',
  schema: {
    type: 'object',
    properties: {
      characters: { type: 'string', description: '主要角色外貌描述（脸型、发型发色、瞳色、体型、常服、配饰）' },
      pages: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            panels: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  shot: { type: 'string', description: '景别 + 角度，如「全景 / 特写 / 仰视」' },
                  content: { type: 'string', description: '画面内容（中文，写清人物、动作、场景、站位朝向）' },
                  dialogue: { type: 'string', description: '对白 / 旁白 / 拟声词，没有留空字符串' },
                  mood: { type: 'string', enum: ['normal', 'suspense', 'warm', 'memory', 'battle'], description: '氛围' },
                },
                required: ['shot', 'content', 'dialogue', 'mood'],
              },
            },
          },
          required: ['panels'],
        },
      },
    },
    required: ['characters', 'pages'],
  },
};

// 生成分镜脚本的提示词（文本 AI）
function mangaStoryboardPrompt(st, chapter) {
  const mg = settings.manga || {};
  const pages = mg.pages || 4;
  const lx = lxOf(st);
  const title = (chapter && chapter.title) || currentTitle(st);
  // 剧情正文优先（chapter.plot 是更新时保存的酒馆聊天正文），没有则退回摘要/标题
  const body = str((chapter && (chapter.plot || chapter.summary || chapter.title)) || '', '') || '（剧情未提供，请根据标题与往期内容合理创作）';
  const charInfo = collectCharacterInfo();
  const lxr = mangaLexicon;
  const lines = [
    '你是漫画分镜师，不是故事作者。只根据已给出的剧情正文拆分镜头，禁止自行续写、禁止以作者口吻解说。',
    '把下面这一' + lx.unit + '的剧情浓缩成一个漫画分镜脚本。',
    '要求：',
    '· 分成 ' + pages + ' 页，每页 3~6 格，按阅读顺序排列。',
    '· 每格给出：shot（景别+角度，如「全景 / 特写 / 仰视」）、content（画面内容，中文，写清人物、动作、场景）、dialogue（对白 / 旁白 / 拟声词，没有就留空字符串）、mood（氛围：normal / suspense / warm / memory / battle；悬疑、紧张、恐怖用 suspense）。',
    '· 每格写清人物站位与朝向：谁左谁右、谁前谁后、谁高谁低、靠 / 坐 / 蹲 / 躺、侧头看向哪个方向、对视还是背对，不要让人物糊成一团。',
    '· 场景要具体（如教室、屋顶天台、街道、森林、废墟、海边等），不要只写「某处 / 场景模糊」。',
    '· 同时给出 characters：本作主要角色的外貌描述（脸型、发型发色、瞳色、体型、常服、标志性配饰），这段要能让人物在每一页都保持同一个人。',
    '· 世界观 / 剧情里若有原创道具、能力、生物、场景，要分析其具体特征并写进画面描述（描述不仔细就按剧情上下文合理推断，前后一致）。',
    '· 严格按剧情正文分镜，不要自己另编剧情、不要跳过或篡改剧情走向；正文没写到的内容不要脑补成「已经发生」。',
    '· 对白必须忠于正文：' + (lxr.dialogueRules || []).join('；'),
    '· 分镜节奏：' + (lxr.pacing && lxr.pacing.rules || []).join('；'),
    '· 表情缓冲：' + (lxr.expressions && lxr.expressions.rules || []).join('；') + '。渐进参考：' + (lxr.expressions && lxr.expressions.progression || []).join('；'),
    '· 明暗缓冲：' + (lxr.lightingRhythm && lxr.lightingRhythm.rules || []).join('；'),
    '· 只输出 JSON，不要 markdown 代码块，不要解释。',
    '',
    '作品：《' + title + '》',
    '本' + lx.unit + '剧情正文：',
    body,
  ];
  if (charInfo) {
    lines.push(
      '',
      '【角色与世界观设定（漫画必须忠实还原这些形象，不要随意改动外貌 / 服装 / 造型）】',
      charInfo,
    );
  }
  lines.push(
    '',
    'JSON 格式（严格按此）：',
    '{"characters":"主要角色外貌描述","pages":[{"panels":[{"shot":"...","content":"...","dialogue":"...","mood":"..."}]}]}',
  );
  return lines.join('\n');
}

// 解析分镜脚本
function parseMangaStoryboard(raw) {
  const data = parseJSONLoose(raw);
  const pages = arr(data && data.pages).map((pg, i) => ({
    no: i + 1,
    panels: arr(pg && pg.panels).map((pn, j) => ({
      no: j + 1,
      shot: str(pn && pn.shot, '全景'),
      content: str(pn && pn.content, ''),
      dialogue: str(pn && pn.dialogue, ''),
      mood: str(pn && pn.mood, 'normal'),
    })),
  })).filter(pg => pg.panels.length);
  return { characters: str(data && data.characters, ''), pages: pages };
}

// 每页生图提示词：画风 + 配色 + 多格分镜 + 人物一致性 + 每格画面 + 氛围滤镜
function mangaPagePrompt(page, mg, st, characters) {
  const styleTags = mangaStyleTags(mg, st);
  const palette = mangaPalette(mg.palette);
  // v2.14.8：把每格台词一并写进生图提示词，让画面里的对话气泡尽量贴合正文
  const scenes = arr(page.panels).map(p => {
    const d = str(p.dialogue, '').trim();
    return str(p.content, '').trim() + (d ? ' (dialogue: "' + d + '")' : '');
  }).filter(Boolean).join('; ');
  const moodKey = arr(page.panels).map(p => p.mood).filter(m => m && m !== 'normal')[0] || 'normal';
  const moodFilter = mangaLexicon.moodFilters[moodKey];
  const parts = [styleTags, palette || 'manga', 'manga page, multi-panel comic page, panel borders, gutters, read order'];
  if (characters) parts.push('characters: ' + characters);
  if (scenes) parts.push('scene: ' + scenes);
  if (moodFilter) parts.push(moodFilter.prompt);
  // v2.14.8：明暗缓冲——主体明暗对比强、明暗过渡、避免每格平均打光（否则像动画截图）
  parts.push('varied panel lighting, strong value contrast on the focal subject, gradual light-to-shadow transition, clear panel rhythm with varied panel sizes, not flat uniform lighting');
  // v2.13.0：光影细节——全彩 / 封面彩色时按氛围补光；全黑白用网点明暗（不加彩色光影词）
  if (mg.palette === 'full' || mg.palette === 'cover') {
    const lm = mangaLexicon.lighting && mangaLexicon.lighting.mood && mangaLexicon.lighting.mood[moodKey];
    if (lm) parts.push(lm.prompt);
  }
  // 打斗 / 动作指导
  if (moodKey === 'battle' && mangaLexicon.action) parts.push(mangaLexicon.action.prompt);
  return parts.filter(Boolean).join(', ');
}

// 单页生图（竖版漫画页）
async function generateMangaPage(page, cfg, mg, st, characters) {
  const base = str(cfg.baseUrl, '').trim().replace(/\/+$/, '');
  if (!base) throw new Error('还没有填写接口地址（Base URL）');
  const apiKey = loadImageKey();
  const prompt = mangaPagePrompt(page, mg, st, characters);
  const body = { model: str(cfg.model, '') || 'gpt-image-1', prompt: prompt, n: 1, size: '1024x1536' };
  const neg = str(mg.negative, '') || str(cfg.negative, '');
  if (neg) body.negative_prompt = neg;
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
  page.imageData = src;
  page.prompt = prompt;
  page.imageAt = Date.now();
  return src;
}

// 主流程：为一话生成漫画（分镜脚本 → 逐页生图 → 存进 chapter.manga）
async function generateChapterManga(st, chapter, force) {
  if (!settings.platforms.manga) return;
  const mg = settings.manga || {};
  if (!force && mg.timing !== 'follow') return;   // 单独生成走手动按钮
  const cfg = settings.imageGen || {};
  if (!cfg.enabled) { notify('warning', '漫画生图：还没有启用图片生成 API'); return; }
  const base = str(cfg.baseUrl, '').trim().replace(/\/+$/, '');
  if (!base) { notify('warning', '漫画生图：还没有填写接口地址（Base URL）'); return; }

  const setBusy = txt => {
    ui.busyText = txt;
    const bt = root && root.querySelector('#jr-busy-text');
    if (bt) bt.textContent = txt;
  };

  stopBusyTicker();
  try {
    setBusy('正在生成分镜脚本…');
    let raw, sb;
    try {
      raw = await callLLMWithGuard(mangaStoryboardPrompt(st, chapter), MANGA_STORYBOARD_SCHEMA);
      sb = parseMangaStoryboard(raw);
      if (!sb.pages.length) throw new Error('empty');
    } catch (e) {
      console.warn('[读者反响] 分镜脚本结构化输出失败，改用普通生成', e);
      raw = await callLLMWithGuard(mangaStoryboardPrompt(st, chapter));
      sb = parseMangaStoryboard(raw);
    }
    if (!sb.pages.length) throw new Error('分镜脚本解析失败（没有有效的分镜页）');
    const characters = sb.characters || '';

    let ok = 0, firstErr = '';
    for (let i = 0; i < sb.pages.length; i++) {
      setBusy('正在生成漫画第 ' + (i + 1) + '/' + sb.pages.length + ' 页…');
      try {
        await generateMangaPage(sb.pages[i], cfg, mg, st, characters);
        ok += 1;
        saveState(st);
      } catch (err) {
        if (!firstErr) firstErr = String((err && err.message) || err).slice(0, 100);
        console.warn('[读者反响] 漫画第 ' + (i + 1) + ' 页生图失败', err);
      }
    }

    chapter.manga = {
      style: mangaStyleKey(mg, st),
      palette: mg.palette,
      characters: characters,
      pages: sb.pages,
      generatedAt: Date.now(),
    };
    saveState(st);
    state = st;

    if (ok) notify('success', '本' + lxOf(st).unit + '漫画已生成 ' + ok + '/' + sb.pages.length + ' 页');
    else notify('warning', '漫画生图：没有一页生成成功' + (firstErr ? '（' + firstErr + '）' : ''));
  } catch (err) {
    notify('warning', '漫画生图失败：' + String((err && err.message) || err).slice(0, 120));
  } finally {
    startBusyTicker();
  }
}

// 手动生成：漫画窗口里的「生成漫画」按钮（timing=manual 时用，或随时手动触发）
async function genMangaByClick(no) {
  const st = loadState() || state;
  const c = (no ? arr(st.chapters).filter(x => x.no === no)[0] : null) || currentChapter(st);
  if (!c) { notify('warning', '还没有章节内容'); return; }
  const cfg = settings.imageGen || {};
  if (!cfg.enabled) { notify('warning', '漫画生图：还没有启用图片生成 API（设置 → 平台管理 → 图片生成 API）'); return; }
  await generateChapterManga(st, c, true);
  render();
}

// 按需模式：点卡片上的「生成配图」按钮，只生成这一张
async function genImageByClick(pf, id, no) {
  const st = loadState() || state;
  const chapters = arr(st.chapters);
  const c = (no ? chapters.filter(x => x.no === no)[0] : null) || currentChapter(st);
  const item = findMediaItem(c, pf, id);
  if (!item) { notify('warning', '找不到这条内容'); return; }
  if (!item.imagePrompt) { notify('warning', '这条内容没有配图标签'); return; }
  const cfg = settings.imageGen || {};
  if (!cfg.enabled) { notify('warning', '还没有启用图片生成（设置 → 平台管理 → 图片生成 API）'); return; }
  if (item.imageData) return;   // 已生成过，防重复点击
  const base = str(cfg.baseUrl, '').trim().replace(/\/+$/, '');
  if (!base) { notify('warning', '图片生成：还没有填写接口地址（Base URL）'); return; }
  stopBusyTicker();
  ui.busyText = '正在生成配图…';
  const bt = root && root.querySelector('#jr-busy-text');
  if (bt) bt.textContent = ui.busyText;
  try {
    await generateOneImage(item, cfg, pf);
    saveState(st);
    state = st;
    notify('success', '配图已生成');
  } catch (err) {
    notify('warning', '配图生成失败：' + String((err && err.message) || err).slice(0, 100));
  } finally {
    startBusyTicker();
    render();
  }
}

// 拉取生图接口的可用模型列表（GET {baseUrl}/models），填充到设置页模型下拉（datalist）
async function fetchImageModels() {
  const baseInput = root && root.querySelector('[data-set="imageGen.baseUrl"]');
  const keyInput = root && root.querySelector('#jr-img-key');
  const base = str(baseInput ? baseInput.value : '', '').trim().replace(/\/+$/, '');
  const key = str(keyInput ? keyInput.value : '', '').trim() || loadImageKey();
  if (!base) { notify('warning', '请先填写接口地址（Base URL）'); return; }
  // 先把当前输入保存，避免拉取后 render 把还没失焦的输入丢掉
  if (baseInput && baseInput.value) settings.imageGen.baseUrl = str(baseInput.value).trim().replace(/\/+$/, '');
  if (keyInput && keyInput.value) saveImageKey(keyInput.value.trim());
  stopBusyTicker();
  ui.busyText = '正在拉取模型…';
  const bt = root && root.querySelector('#jr-busy-text');
  if (bt) bt.textContent = ui.busyText;
  try {
    const res = await fetch(base + '/models', {
      method: 'GET',
      headers: Object.assign({}, key ? { Authorization: 'Bearer ' + key } : {}),
    });
    if (!res.ok) {
      let msg = '';
      try { const j = await res.json(); msg = (j && j.error && (j.error.message || j.error)) || ''; } catch (e) { /* ignore */ }
      throw new Error('HTTP ' + res.status + '（生图模型列表：' + base + '/models）' + (msg ? '：' + String(msg).slice(0, 120) : ''));
    }
    const j = await res.json();
    const ids = arr(j && j.data).map(m => str(m && m.id, '')).filter(Boolean);
    if (!ids.length) throw new Error('接口没有返回模型列表');
    // 生图相关模型排前面，方便选；其余保留在列表里
    ids.sort((a, b) => {
      const ka = /image|dall|diffus|flux|\bsd\b|stable|midjourney|\bmj\b/i.test(a) ? 0 : 1;
      const kb = /image|dall|diffus|flux|\bsd\b|stable|midjourney|\bmj\b/i.test(b) ? 0 : 1;
      return ka - kb || a.localeCompare(b);
    });
    ui.imageModels = ids;
    if (!str(settings.imageGen.model, '') && ids.length) settings.imageGen.model = ids[0];
    saveSettings();
    notify('success', '拉到 ' + ids.length + ' 个模型');
  } catch (err) {
    notify('warning', '拉取模型失败：' + String((err && err.message) || err).slice(0, 100));
  } finally {
    startBusyTicker();
    render();
  }
}

// 拉取文本生成（自定义 API）的可用模型列表（GET {baseUrl}/models），填充到设置页模型下拉（datalist）
async function fetchLlmModels() {
  const baseInput = root && root.querySelector('[data-set="llm.baseUrl"]');
  const keyInput = root && root.querySelector('#jr-llm-key');
  const base = str(baseInput ? baseInput.value : '', '').trim().replace(/\/+$/, '');
  const key = str(keyInput ? keyInput.value : '', '').trim() || loadLlmKey();
  if (!base) { notify('warning', '请先填写接口地址（Base URL）'); return; }
  if (baseInput && baseInput.value) settings.llm.baseUrl = str(baseInput.value).trim().replace(/\/+$/, '');
  if (keyInput && keyInput.value) saveLlmKey(keyInput.value.trim());
  stopBusyTicker();
  ui.busyText = '正在拉取模型…';
  const bt = root && root.querySelector('#jr-busy-text');
  if (bt) bt.textContent = ui.busyText;
  try {
    const res = await fetch(base + '/models', {
      method: 'GET',
      headers: Object.assign({}, key ? { Authorization: 'Bearer ' + key } : {}),
    });
    if (!res.ok) {
      let msg = '';
      try { const j = await res.json(); msg = (j && j.error && (j.error.message || j.error)) || ''; } catch (e) { /* ignore */ }
      throw new Error('HTTP ' + res.status + '（文本模型列表：' + base + '/models）' + (msg ? '：' + String(msg).slice(0, 120) : ''));
    }
    const j = await res.json();
    const ids = arr(j && j.data).map(m => str(m && m.id, '')).filter(Boolean);
    if (!ids.length) throw new Error('接口没有返回模型列表');
    ids.sort((a, b) => {
      const ka = /gpt|claude|deepseek|qwen|glm|gemini|llama|mistral|moonshot|doubao|kimi/i.test(a) ? 0 : 1;
      const kb = /gpt|claude|deepseek|qwen|glm|gemini|llama|mistral|moonshot|doubao|kimi/i.test(b) ? 0 : 1;
      return ka - kb || a.localeCompare(b);
    });
    ui.llmModels = ids;
    if (!str(settings.llm.model, '') && ids.length) settings.llm.model = ids[0];
    saveSettings();
    notify('success', '拉到 ' + ids.length + ' 个模型');
  } catch (err) {
    notify('warning', '拉取模型失败：' + String((err && err.message) || err).slice(0, 100));
  } finally {
    startBusyTicker();
    render();
  }
}

let lightboxEl = null;
function closeLightbox() {
  if (lightboxEl && lightboxEl.parentNode) lightboxEl.parentNode.removeChild(lightboxEl);
  lightboxEl = null;
}
function openLightbox(src) {
  closeLightbox();
  const el = document.createElement('div');
  el.className = 'jr-lightbox';
  el.innerHTML = '<img src="' + esc(src) + '" alt=""><div class="jr-lightbox-tip">点击任意处关闭</div>';
  el.addEventListener('click', closeLightbox);
  document.body.appendChild(el);
  lightboxEl = el;
}

// ---------- LOFTER 视图 ----------
// 楼中楼：评论 / 回复带 replyTo 时显示「回复 @某人」
function replyToHTML(c) {
  const to = str(c && (c.replyTo || c.reply_to), '');
  if (!to) return '';
  return '<span class="jr-reply-to">回复 @' + esc(to.replace(/^@+/, '')) + '</span> ';
}
function viewLofter(st, c) {
  c = c || currentChapter(st);
  if (!c) return emptyHTML();
  const lx = lxOf(st);
  const data = c.platforms && c.platforms.lofter;
  const posts = arr(data && data.posts);
  let html = '';
  if (!data) return html + '<div class="jr-dim jr-pad">本' + esc(lx.unit) + '还没有 LOFTER 内容：需要在平台管理页启用 LOFTER 后，重新更新或重roll本' + esc(lx.unit) + '。</div>';
  if (!posts.length) return html + '<div class="jr-dim jr-pad">本' + esc(lx.unit) + ' LOFTER 上没有新内容。</div>';
  posts.forEach(p => {
    const hl = ui.highlightId && ui.highlightId === p.id ? ' jr-hl' : '';
    html += '<article class="jr-lf-card' + hl + '" data-item-id="' + esc(p.id) + '">';
    html += '  <div class="jr-lf-head"><span class="jr-avatar" style="background:' + avatarColor(p.author) + '">' + avatarOf(p.author) + '</span>' +
      '<div class="jr-lf-who"><div class="jr-author">' + esc(p.author) + '</div><div class="jr-post-sub">' + (p.type === 'art' ? '同人图' : '同人文') + ' · ❤ ' + fmtLikes(p.likes) + '</div></div></div>';
    html += '  <h3 class="jr-lf-title">' + esc(p.title) + '</h3>';
    const lfIsArt = (p.type === 'art' || !!p.imagePrompt);
    if (lfIsArt || p.imageData) html += artHTML(c, 'lofter', p, lfIsArt ? p.body : '');
    if (!lfIsArt && p.body) html += '  <div class="jr-lf-body">' + escBr(p.body) + '</div>';
    if (p.tags && p.tags.length) html += '  <div class="jr-tags">' + p.tags.map(t => '<span class="jr-tag">' + esc(t) + '</span>').join('') + '</div>';
    html += zhHTML(p, 'lofter:' + p.id);
    html += linksHTML(c, p);
    if (p.comments && p.comments.length) {
      html += '  <details class="jr-replies"><summary>查看 ' + p.comments.length + ' 条评论</summary>';
      p.comments.forEach((cm, j) => {
        html += '<div class="jr-reply"><span class="jr-reply-author">' + esc(cm.author) + '</span>' + replyToHTML(cm) + '<span class="jr-reply-body">' + escBr(cm.body) + '</span><span class="jr-reply-like">❤ ' + fmtLikes(cm.likes) + '</span>' + zhHTML(cm, 'lofter:' + p.id + ':c' + j) + '</div>';
      });
      html += '  </details>';
    }
    html += '</article>';
  });
  return html;
}

// ---------- X 视图 ----------
function viewX(st, c) {
  c = c || currentChapter(st);
  if (!c) return emptyHTML();
  const lx = lxOf(st);
  const data = c.platforms && c.platforms.x;
  const tweets = arr(data && data.tweets);
  let html = '';
  if (!data) return html + '<div class="jr-dim jr-pad">本' + esc(lx.unit) + '还没有 X 内容：需要在平台管理页启用 X 后，重新更新或重roll本' + esc(lx.unit) + '。</div>';
  if (!tweets.length) return html + '<div class="jr-dim jr-pad">本' + esc(lx.unit) + ' X 上没有人讨论。</div>';
  tweets.forEach(t => {
    const hl = ui.highlightId && ui.highlightId === t.id ? ' jr-hl' : '';
    html += '<article class="jr-x-card' + hl + '" data-item-id="' + esc(t.id) + '">';
    html += '  <div class="jr-x-head"><span class="jr-avatar" style="background:' + avatarColor(t.author) + '">' + avatarOf(t.author) + '</span>' +
      '<div class="jr-x-who"><div><b class="jr-x-name">' + esc(t.author) + '</b> <span class="jr-x-handle">' + esc(t.handle) + '</span></div>' +
      '<div class="jr-post-sub">' + (t.time ? esc(t.time) + ' · ' : '') + 'X</div></div></div>';
    html += '  <div class="jr-x-body">' + escBr(t.body) + '</div>';
    html += zhHTML(t, 'x:' + t.id);
    if (t.imagePrompt || t.imageData) html += artHTML(c, 'x', t, '');
    html += '  <div class="jr-x-actions"><span>💬 ' + fmtLikes(t.replies ? t.replies.length : 0) + '</span><span>🔁 ' + fmtLikes(t.retweets) + '</span><span>❤ ' + fmtLikes(t.likes) + '</span></div>';
    html += linksHTML(c, t);
    if (t.replies && t.replies.length) {
      html += '  <details class="jr-replies"><summary>查看 ' + t.replies.length + ' 条回复</summary>';
      t.replies.forEach((r, j) => {
        html += '<div class="jr-reply"><span class="jr-reply-author">' + esc(r.author) + '</span>' + replyToHTML(r) + '<span class="jr-reply-body">' + escBr(r.body) + '</span><span class="jr-reply-like">❤ ' + fmtLikes(r.likes) + '</span>' + zhHTML(r, 'x:' + t.id + ':r' + j) + '</div>';
      });
      html += '  </details>';
    }
    html += '</article>';
  });
  return html;
}

// ---------- 解锁：R-18 / 成人内容确认 / 密码 / 合言葉 ----------
function findLockItem(st, id) {
  const chapters = arr((st || state) && (st || state).chapters);
  for (let i = 0; i < chapters.length; i++) {
    const c = chapters[i];
    const pool = chapterPlatformItems(c, 'pixiv').concat(chapterPlatformItems(c, 'ao3'));
    const hit = pool.filter(w => w.id === id)[0];
    if (hit) return hit;
  }
  return null;
}

function unlockedTag(w) {
  if (!w || !w.lock || !w.unlocked) return '';
  if (w.unlockedBy === 'brute') return '<span class="jr-unlocked-tag brute">🔓 暴力解锁</span>';
  if (w.unlockedBy === 'answer') return '<span class="jr-unlocked-tag">🔓 解开了</span>';
  return '<span class="jr-unlocked-tag">🔓 已确认</span>';
}

function lockHTML(c, w, platform) {
  const lk = w.lock;
  if (!lk) return '';
  const id = w.id;
  const err = ui.lockErr[id] || '';
  const isAo3 = platform === 'ao3';
  let h = '<div class="jr-lock" data-lock-id="' + esc(id) + '">';
  if (lk.type === 'age') {
    h += '<div class="jr-lock-icon">🔞</div>';
    h += '<div class="jr-lock-title">' + (isAo3 ? 'This work could have adult content' : 'この作品は R-18 です') + '</div>';
    h += '<div class="jr-lock-text">' + (isAo3 ? 'If you continue, you have agreed that you are willing to see such content.' : '18歳以上の方のみ閲覧できます。あなたは18歳以上ですか？') + '</div>';
    if (ui.lockNo[id]) h += '<div class="jr-lock-no">已离开：你选择了「No」。（还是想看？可以点下面的暴力解锁）</div>';
    h += '<div class="jr-lock-btns">';
    h += '<button class="jr-btn jr-mini primary" data-act="lock-yes" data-id="' + esc(id) + '">' + (isAo3 ? 'Continue（继续）' : "Yes, I'm 18+（我已成年）") + '</button>';
    if (!isAo3) h += '<button class="jr-btn jr-mini" data-act="lock-no" data-id="' + esc(id) + '">No（离开）</button>';
    h += '</div>';
  } else if (lk.type === 'password' || lk.type === 'question') {
    h += '<div class="jr-lock-icon">' + (lk.type === 'password' ? '🔒' : '❓') + '</div>';
    h += '<div class="jr-lock-title">' + (lk.type === 'password' ? 'この作品はパスワード保護されています' : '合言葉が必要です') + '</div>';
    if (lk.type === 'question' && lk.question) h += '<div class="jr-lock-text">问题：' + esc(lk.question) + '</div>';
    if (lk.hint) h += '<div class="jr-lock-hint">提示：' + esc(lk.hint) + '</div>';
    h += '<div class="jr-lock-form"><input class="jr-input jr-lock-input" id="jr-lock-input-' + esc(id) + '" placeholder="' + (lk.type === 'password' ? '输入密码' : '输入答案') + '" autocomplete="off">' +
      '<button class="jr-btn jr-mini primary" data-act="lock-submit" data-id="' + esc(id) + '">解锁</button></div>';
    if (err) h += '<div class="jr-lock-err">' + esc(err) + '</div>';
  }
  h += '<div class="jr-lock-brute"><button class="jr-btn jr-mini danger-ghost" data-act="lock-brute" data-id="' + esc(id) + '">🔓 暴力解锁（不看题直接看）</button></div>';
  h += '</div>';
  return h;
}

function submitLock(id) {
  const st = state || loadState();
  const w = findLockItem(st, id);
  if (!w || !w.lock) return;
  const input = document.getElementById('jr-lock-input-' + id);
  const val = input ? String(input.value || '').trim() : '';
  const ans = String(w.lock.answer || '').trim();
  if (val && val.toLowerCase() === ans.toLowerCase()) {
    w.unlocked = true;
    w.unlockedBy = 'answer';
    delete ui.lockErr[id];
    saveState(st);
    state = st;
  } else {
    ui.lockErr[id] = '不对，再想想。（提示：' + (w.lock.hint || '答案在本话正文里') + '）';
  }
  render();
}

// 简介里像密码线索的行高亮显示，方便读者一眼看到
function bioHTML(bio) {
  if (!bio) return '<span class="jr-dim">（这个人很懒，什么都没写）</span>';
  return String(bio).split(/\r?\n/).map(line => {
    const isClue = /密码|パスワード|password|passcode|合言葉|暗号/i.test(line);
    return '<div class="jr-bio-line' + (isClue ? ' jr-clue' : '') + '">' + escBr(line) + '</div>';
  }).join('');
}
// Pixiv 作者主页：面板内切换（不再用全屏遮罩）。点作者名进入、点「返回」回到作品列表
function viewPixivAuthor(st, c, name) {
  const chapters = arr(st && st.chapters);
  const data = c && c.platforms && c.platforms.pixiv;
  const authors = arr(data && data.authors);
  let a = authors.filter(x => x.name === name)[0];
  // 本话里找不到主页（比如看的是旧话 / 作者只在别的话里出现过）：去其它话里找同名主页，优先有简介的
  if (!a) {
    chapters.forEach(ch => {
      const pd = ch.platforms && ch.platforms.pixiv;
      const hit = arr(pd && pd.authors).filter(x => x.name === name)[0];
      if (hit && (!a || (!str(a.bio, '') && str(hit.bio, '')))) a = hit;
    });
  }
  if (!a) a = { name: name, bio: '', followers: 0 };
  const works = arr(data && data.works).filter(w => w.author === name);
  const typeLabel = { illust: 'イラスト · 插画', manga: '漫画', novel: '小説 · 小说' };
  let html = '';
  html += '<div class="jr-author-page">';
  html += '  <div class="jr-author-top"><button class="jr-btn jr-mini" data-act="back-author">← 返回</button></div>';
  html += '  <div class="jr-author-head"><span class="jr-avatar" style="background:' + avatarColor(a.name) + '">' + avatarOf(a.name) + '</span>' +
    '<div class="jr-author-meta"><div class="jr-author-name">' + esc(a.name) + '</div><div class="jr-post-sub">Pixiv 投稿者 · 粉丝 ' + fmtLikes(a.followers) + ' · 本话投稿 ' + works.length + ' 篇</div></div></div>';
  html += '  <div class="jr-author-bio-title">主页简介</div>';
  html += '  <div class="jr-author-bio">' + bioHTML(a.bio) + '</div>';
  html += '  <div class="jr-author-bio-title">投稿作品</div>';
  html += '  <div class="jr-author-works">' + (works.length ? works.map(w => '<div class="jr-author-work"><span class="jr-ao3-chip">' + esc(typeLabel[w.type] || w.type) + '</span> ' + esc(w.title) + (w.lock && !w.unlocked ? ' <span class="jr-lock-mini">🔒 ' + esc(w.lock.label || '') + '</span>' : '') + '</div>').join('') : '<div class="jr-dim">本话没有投稿</div>') + '</div>';
  html += '</div>';
  return html;
}

// ---------- AO3 视图 ----------
function viewAo3(st, c) {
  c = c || currentChapter(st);
  if (!c) return emptyHTML();
  const lx = lxOf(st);
  const data = c.platforms && c.platforms.ao3;
  const works = arr(data && data.works);
  let html = '';
  if (!data) return html + '<div class="jr-dim jr-pad">本' + esc(lx.unit) + '还没有 AO3 内容：需要在平台管理页启用 AO3 后，重新更新或重roll本' + esc(lx.unit) + '。</div>';
  if (!works.length) return html + '<div class="jr-dim jr-pad">本' + esc(lx.unit) + ' AO3 上还没有新作品。</div>';
  works.forEach(w => {
    const hl = ui.highlightId && ui.highlightId === w.id ? ' jr-hl' : '';
    html += '<article class="jr-ao3-card' + hl + '" data-item-id="' + esc(w.id) + '">';
    html += '  <div class="jr-ao3-head"><span class="jr-ao3-fandom">' + esc(currentTitle(st)) + '</span><span class="jr-dim">· ' + esc(w.author) + '</span></div>';
    html += '  <h3 class="jr-ao3-title">' + esc(w.title) + '</h3>';
    html += '  <div class="jr-ao3-meta">' +
      (w.rating ? '<span class="jr-ao3-chip rating">' + esc(w.rating) + '</span>' : '') +
      (w.category ? '<span class="jr-ao3-chip">' + esc(w.category) + '</span>' : '') +
      arr(w.warnings).map(x => '<span class="jr-ao3-chip warn">' + esc(x) + '</span>').join('') + '</div>';
    if (w.tags && w.tags.length) html += '  <div class="jr-tags">' + w.tags.map(t => '<span class="jr-tag">' + esc(t) + '</span>').join('') + '</div>';
    if (w.lock && !w.unlocked) {
      html += lockHTML(c, w, 'ao3');
    } else {
      if (w.lock) html += '  <div class="jr-unlocked-row">' + unlockedTag(w) + '</div>';
      if (w.summary) html += '  <div class="jr-ao3-summary"><b>Summary:</b> ' + escBr(w.summary) + '</div>';
      if (w.body) html += '  <div class="jr-ao3-body">' + escBr(w.body) + '</div>';
      html += zhHTML(w, 'ao3:' + w.id);
      html += linksHTML(c, w);
      html += '  <div class="jr-ao3-stats"><span>Kudos ' + fmtLikes(w.kudos) + '</span><span>Bookmarks ' + fmtLikes(w.bookmarks) + '</span><span>Hits ' + fmtLikes(w.hits) + '</span></div>';
      if (w.comments && w.comments.length) {
        html += '  <details class="jr-replies"><summary>查看 ' + w.comments.length + ' 条评论</summary>';
        w.comments.forEach((cm, j) => {
          html += '<div class="jr-reply"><span class="jr-reply-author">' + esc(cm.author) + '</span>' + replyToHTML(cm) + '<span class="jr-reply-body">' + escBr(cm.body) + '</span>' + zhHTML(cm, 'ao3:' + w.id + ':c' + j) + '</div>';
        });
        html += '  </details>';
      }
    }
    html += '</article>';
  });
  return html;
}

// ---------- Pixiv 视图 ----------
function viewPixiv(st, c) {
  c = c || currentChapter(st);
  if (!c) return emptyHTML();
  const lx = lxOf(st);
  const data = c.platforms && c.platforms.pixiv;
  const works = arr(data && data.works);
  const typeLabel = { illust: 'イラスト · 插画', manga: '漫画', novel: '小説 · 小说' };
  let html = '';
  if (!data) return html + '<div class="jr-dim jr-pad">本' + esc(lx.unit) + '还没有 Pixiv 内容：需要在平台管理页启用 Pixiv 后，重新更新或重roll本' + esc(lx.unit) + '。</div>';
  if (!works.length) return html + '<div class="jr-dim jr-pad">本' + esc(lx.unit) + ' Pixiv 上还没有新投稿。</div>';
  works.forEach(w => {
    const hl = ui.highlightId && ui.highlightId === w.id ? ' jr-hl' : '';
    html += '<article class="jr-px-card' + hl + '" data-item-id="' + esc(w.id) + '">';
    html += '  <div class="jr-px-head"><span class="jr-avatar" style="background:' + avatarColor(w.author) + '">' + avatarOf(w.author) + '</span>' +
      '<div><div class="jr-author"><button class="jr-author-link" data-act="pf-author" data-name="' + esc(w.author) + '" data-no="' + c.no + '" title="查看作者主页（简介里可能有密码线索）">' + esc(w.author) + '</button> <span class="jr-author-home-tip">主页</span></div>' +
      '<div class="jr-post-sub">' + esc(typeLabel[w.type] || w.type) + (w.lock ? ' · <span class="jr-lock-mini">🔒 ' + esc(w.lock.label || '') + '</span>' : '') + '</div></div></div>';
    html += '  <h3 class="jr-px-title">' + esc(w.title) + '</h3>';
    if (w.lock && !w.unlocked) {
      if (w.tags && w.tags.length) html += '  <div class="jr-tags">' + w.tags.map(t => '<span class="jr-tag">' + esc(t) + '</span>').join('') + '</div>';
      html += lockHTML(c, w, 'pixiv');
    } else {
      if (w.lock) html += '  <div class="jr-unlocked-row">' + unlockedTag(w) + '</div>';
      const pxHasImg = (w.type === 'illust' || !!w.imagePrompt || !!w.imageData);
      if (pxHasImg) html += artHTML(c, 'pixiv', w, w.caption);
      if (w.caption && !pxHasImg) html += '  <div class="jr-px-caption">' + escBr(w.caption) + '</div>';
      if (w.body) html += '  <div class="jr-px-body">' + escBr(w.body) + '</div>';
      if (w.tags && w.tags.length) html += '  <div class="jr-tags">' + w.tags.map(t => '<span class="jr-tag">' + esc(t) + '</span>').join('') + '</div>';
      html += zhHTML(w, 'pixiv:' + w.id);
      html += linksHTML(c, w);
      html += '  <div class="jr-px-stats"><span>🔖 ' + fmtLikes(w.bookmarks) + '</span><span>❤ ' + fmtLikes(w.likes) + '</span><span>👁 ' + fmtLikes(w.views) + '</span></div>';
      if (w.comments && w.comments.length) {
        html += '  <details class="jr-replies"><summary>查看 ' + w.comments.length + ' 条コメント</summary>';
        w.comments.forEach((cm, j) => {
          html += '<div class="jr-reply"><span class="jr-reply-author">' + esc(cm.author) + '</span>' + replyToHTML(cm) + '<span class="jr-reply-body">' + escBr(cm.body) + '</span>' + zhHTML(cm, 'pixiv:' + w.id + ':c' + j) + '</div>';
        });
        html += '  </details>';
      }
    }
    html += '</article>';
  });
  return html;
}

// ---------- 漫画（漫画生图板块）视图 ----------
function mangaSelectOptions(map, cur) {
  return Object.keys(map).map(k => '<option value="' + k + '"' + (cur === k ? ' selected' : '') + '>' + esc(map[k]) + '</option>').join('');
}

function viewManga(st, c) {
  c = c || currentChapter(st);
  if (!c) return emptyHTML();
  const mg = settings.manga || {};
  const manga = c.manga;
  const pages = manga && arr(manga.pages);
  const hasManga = !!(pages && pages.length);
  let html = '';
  html += '<div class="jr-manga-wrap">';

  // 引导 / 设置卡片：画风 / 配色 / 生成时机 / 页数 + 生成按钮
  html += '  <div class="jr-manga-setup">';
  html += '    <div class="jr-manga-setup-title">' + (hasManga ? '漫画 · 第 ' + esc(c.no) + lxOf(st).unit : '开始创作漫画') + '</div>';
  if (!hasManga) {
    html += '    <p class="jr-dim">选好画风、配色与生成时机，点「生成漫画」，把本' + esc(lxOf(st).unit) + '剧情变成分镜漫画页。</p>';
  }
  html += '    <div class="jr-row jr-manga-fields">';
  html += '      <label class="jr-field"><span>画风</span><select class="jr-select" data-set="manga.style">' + mangaSelectOptions(MANGA_STYLES, mg.style) + '</select></label>';
  html += '      <label class="jr-field"><span>配色</span><select class="jr-select" data-set="manga.palette">' + mangaSelectOptions(MANGA_PALETTES, mg.palette) + '</select></label>';
  html += '      <label class="jr-field"><span>生成时机</span><select class="jr-select" data-set="manga.timing">' + mangaSelectOptions(MANGA_TIMINGS, mg.timing) + '</select></label>';
  html += '      <label class="jr-field"><span>页数</span><input class="jr-input" type="number" min="1" max="10" step="1" data-set="manga.pages" value="' + (mg.pages || 4) + '"></label>';
  html += '    </div>';
  if (mg.style === 'custom') {
    html += '    <label class="jr-field jr-manga-custom"><span>自定义画风（英文提示词）</span><input class="jr-input" data-set="manga.customStyle" value="' + esc(mg.customStyle || '') + '" placeholder="例：Korean manhwa webtoon style, clean linework..."></label>';
  }
  html += '    <label class="jr-field jr-manga-custom"><span>负面提示词（英文，可选）</span><input class="jr-input" data-set="manga.negative" value="' + esc(mg.negative || '') + '" placeholder="例：low quality, blurry, extra fingers, realistic photo"></label>';
  html += '    <div class="jr-row jr-pf-openrow"><button class="jr-btn jr-mini" data-act="gen-manga" data-no="' + esc(c.no) + '">' + (hasManga ? '重新生成漫画' : '🖌️ 生成漫画') + '</button>' + (hasManga ? '<span class="jr-dim jr-manga-count">已生成 ' + pages.length + ' 页</span>' : '') + '</div>';
  html += '  </div>';

  // 阅读区：竖向滚动浏览漫画页（第一页即封面）
  if (hasManga) {
    html += '  <div class="jr-manga-reader">';
    pages.forEach(pg => {
      if (pg.imageData) {
        html += '    <figure class="jr-manga-page"><img class="jr-art-img" data-act="open-img" data-src="' + esc(pg.imageData) + '" src="' + esc(pg.imageData) + '" alt="第 ' + esc(pg.no) + ' 页"><figcaption class="jr-manga-page-no">第 ' + esc(pg.no) + ' 页</figcaption></figure>';
      } else {
        html += '    <div class="jr-manga-page jr-manga-page-pending"><div class="jr-manga-page-no">第 ' + esc(pg.no) + ' 页</div><div class="jr-dim">生成失败 / 未生成</div></div>';
      }
    });
    html += '  </div>';
  } else {
    html += '  <div class="jr-manga-placeholder">🖌️ 还没有漫画页——选好上面的设置后点「生成漫画」。</div>';
  }
  html += '</div>';
  return html;
}

function renderPost(p, idx, c) {
  const color = boardColor(p.board);
  const hot = p.likes >= 600;
  const hl = ui.highlightId && p.id && ui.highlightId === p.id ? ' jr-hl' : '';
  let html = '<article class="jr-post' + hl + '"' + (p.id ? ' data-item-id="' + esc(p.id) + '"' : '') + ' style="border-left-color:' + color + '">';
  html += '  <div class="jr-post-head">';
  html += '    <span class="jr-avatar" style="background:' + avatarColor(p.author) + '">' + avatarOf(p.author) + '</span>';
  html += '    <div class="jr-post-who"><div class="jr-author">@' + esc(p.author) + '</div>' +
    '<div class="jr-post-sub">Lv.' + levelOf(p.author) + ' · ' + esc(p.board) + '区' + (p.badge ? ' · ' + esc(p.badge) : '') + (p.tag ? ' · ' + esc(p.tag) : '') + (p.location ? ' · 发布于 ' + esc(p.location) : '') + '</div></div>';
  html += '    <span class="jr-like">👍 ' + fmtLikes(p.likes) + (hot ? ' 🔥' : '') + '</span>';
  html += '  </div>';
  html += '  <h3 class="jr-post-title">' + esc(p.title) + '</h3>';
  if (p.body) html += '  <div class="jr-post-body">' + escBr(p.body) + '</div>';
  if (c) html += linksHTML(c, p);
  if (p.replies && p.replies.length) {
    html += '  <details class="jr-replies"><summary>查看 ' + p.replies.length + ' 条回复</summary>';
    p.replies.forEach(r => {
      html += '<div class="jr-reply"><span class="jr-reply-author">@' + esc(r.author) + '</span>' + replyToHTML(r) +
        '<span class="jr-reply-body">' + escBr(r.body) + '</span>' +
        '<span class="jr-reply-like">👍 ' + fmtLikes(r.likes) + '</span></div>';
    });
    html += '  </details>';
  } else {
    html += '  <div class="jr-post-sub jr-pad-top">还没有回复</div>';
  }
  html += '</article>';
  return html;
}

// ---------- 数据 ----------
function viewStats(st) {
  const c = currentChapter(st);
  if (!c) return emptyHTML();
  const chapters = st.chapters.slice(0, 10).slice().reverse();

  const posts = radishPosts(c);
  let praise = 0;
  let neutral = 0;
  let negative = 0;
  posts.forEach(p => {
    if (p.board === '黑泥') negative++;
    else if (p.board === '战力' || p.board === '匿名') neutral++;
    else praise++;
  });
  const total = Math.max(1, praise + neutral + negative);
  const pct = n => Math.round(n / total * 100);

  let html = '<div class="jr-stat-grid">';
  html += '  <div class="jr-stat"><div class="jr-dim">本' + esc(lxOf(st).unit) + '王冠值</div><div class="jr-stat-num">' + c.stats.crownPoints + '<small>/100</small></div>' +
    '<div class="jr-gauge"><i style="width:' + c.stats.crownPoints + '%"></i></div></div>';
  html += '  <div class="jr-stat"><div class="jr-dim">王冠战排名</div><div class="jr-stat-num">#' + c.stats.rank + '</div>' +
    '<div class="jr-dim">' + esc(c.stats.crownTitle || crownTitleOf(c.stats.rank)) + ' · ' + deltaText(c.stats.delta) + '</div></div>';
  html += '  <div class="jr-stat"><div class="jr-dim">本' + esc(lxOf(st).unit) + '王冠票</div><div class="jr-stat-num">' + fmtNum(c.stats.crownVotes) + '</div>' +
    '<div class="jr-dim">读者打榜</div></div>';
  html += '  <div class="jr-stat"><div class="jr-dim">累计话数</div><div class="jr-stat-num">' + st.chapters.length + '</div>' +
    '<div class="jr-dim">已收录反响</div></div>';
  html += '</div>';

  html += '<div class="jr-block"><div class="jr-block-title">王冠值走势</div>';
  html += '<div class="jr-bars">';
  chapters.forEach(ch => {
    const h = Math.max(4, ch.stats.crownPoints);
    const cls = ch.no === c.no ? ' current' : '';
    html += '<div class="jr-bar' + cls + '" title="第' + ch.no + '话 王冠值' + ch.stats.crownPoints + ' 王冠战#' + ch.stats.rank + '">' +
      '<i style="height:' + h + '%"></i><span>' + ch.no + '</span></div>';
  });
  html += '</div></div>';

  html += '<div class="jr-block"><div class="jr-block-title">读者情绪</div>';
  html += '<div class="jr-senti">';
  html += '  <div class="jr-senti-bar"><i class="good" style="width:' + pct(praise) + '%"></i><i class="mid" style="width:' + pct(neutral) + '%"></i><i class="bad" style="width:' + pct(negative) + '%"></i></div>';
  html += '  <div class="jr-senti-legend"><span>好评 ' + pct(praise) + '%</span><span>中立 ' + pct(neutral) + '%</span><span>差评 ' + pct(negative) + '%</span></div>';
  html += '</div></div>';

  html += '<div class="jr-block"><div class="jr-block-title">本周热评</div>';
  const top = posts.slice().sort((a, b) => b.likes - a.likes)[0];
  if (top) {
    html += '<div class="jr-quote">「' + esc(top.title) + '」<br><span class="jr-dim">—— @' + esc(top.author) + ' · 👍 ' + fmtLikes(top.likes) + '</span></div>';
  } else {
    html += '<div class="jr-dim">还没有数据。</div>';
  }
  html += '</div>';
  return html;
}

function deltaText(d) {
  if (d > 0) return '较上周 ▲' + d + ' 位';
  if (d < 0) return '较上周 ▼' + Math.abs(d) + ' 位';
  return '与上周持平';
}

// ---------- 设置 ----------
function viewSettings(st) {
  const paceOpts = Object.keys(PACES).map(k =>
    '<option value="' + k + '"' + (settings.pace === k ? ' selected' : '') + '>' + PACES[k].label + '</option>'
  ).join('');
  const armed = ui.clearArmedAt > Date.now();
  const lx = lxOf(st);
  const prof = profileOf(st);
  const heat = HEATS[prof.heat] || HEATS.normal;
  const llm = settings.llm || {};
  const llmKey = loadLlmKey();

  let html = '';

  // 1) 作品设定
  html += '<div class="jr-block jr-profile-card">';
  html += '  <div class="jr-block-title">作品设定</div>';
  html += '  <div class="jr-prof-line"><b>《' + esc(currentTitle(st)) + '》</b> <span class="jr-badge on">' + esc(lx.label) + '</span> <span class="jr-badge on">' + esc(heat.label) + '</span>' + (isConfigured(st) ? '' : ' <span class="jr-badge soon">未设定</span>') + '</div>';
  html += '  <div class="jr-prof-tags">' + (prof.genres.length ? prof.genres.map(g => '<span class="jr-tag">' + esc(g) + '</span>').join('') : '<span class="jr-dim">还没有题材标签</span>') + '</div>';
  html += '  <p class="jr-dim">类型决定论坛分区和用词（一' + esc(lx.unit) + ' / ' + esc(lx.reader) + ' / ' + esc(lx.danmaku) + ' / ' + esc(lx.hiatus) + '），标签会写进提示词。</p>';
  html += '  <div class="jr-row"><button class="jr-btn" data-act="edit-profile">' + (isConfigured(st) ? '修改设定' : '开始设定') + '</button></div>';
  html += '  <label class="jr-field"><span>作品名（留空则用角色卡名）</span>' +
    '<input class="jr-input" data-set="mangaTitle" value="' + esc(settings.mangaTitle) + '" placeholder="' + esc(cardName() || '例如：转生成为反派的我') + '"></label>';
  html += '</div>';

  // 2) AI 生成
  html += '<div class="jr-block">';
  html += '  <div class="jr-block-title">AI 生成</div>';
  html += '  <p class="jr-dim">生成读者反响内容用哪个接口：默认<b>跟随酒馆当前连接</b>（不用另外配置）；也可以换成自己的 OpenAI 兼容 API。</p>';
  html += '  <div class="jr-row jr-llm-sources">';
  html += '    <label class="jr-check"><input type="radio" name="jr-llm-source" data-set="llm.source" value="tavern"' + (llm.source !== 'custom' ? ' checked' : '') + '><span>跟随酒馆当前连接（默认）</span></label>';
  html += '    <label class="jr-check"><input type="radio" name="jr-llm-source" data-set="llm.source" value="custom"' + (llm.source === 'custom' ? ' checked' : '') + '><span>自定义 API</span></label>';
  html += '  </div>';
  if (llm.source === 'custom') {
    html += '  <div class="jr-form">';
    html += '    <label class="jr-field"><span>接口地址（Base URL）</span><input class="jr-input" data-set="llm.baseUrl" value="' + esc(llm.baseUrl) + '" placeholder="https://api.openai.com/v1"></label>';
    html += '    <label class="jr-field"><span>API 密钥（只存在本机浏览器，不写进设置 / 导出）</span><input class="jr-input" id="jr-llm-key" type="password" autocomplete="off" value="' + esc(llmKey) + '" placeholder="sk-..."></label>';
    html += '    <label class="jr-field"><span>模型</span><input class="jr-input" data-set="llm.model" list="jr-llm-models" value="' + esc(llm.model) + '" placeholder="gpt-4o"></label>';
    html += '    <datalist id="jr-llm-models">' + arr(ui.llmModels).map(m => '<option value="' + esc(m) + '"></option>').join('') + '</datalist>';
    html += '    <div class="jr-row"><button class="jr-btn jr-mini" data-act="llm-models">拉取模型</button></div>';
    html += '  </div>';
  }
  html += '  <label class="jr-check"><input type="checkbox" data-set="usePreset"' + (settings.usePreset ? ' checked' : '') + '><span>使用当前预设生成（危险选项：预设里的「作家/旁白」身份极易污染论坛与弹幕。默认关闭，用干净上下文生成 JSON 更稳、更像真实读者）</span></label>';
  html += '  <label class="jr-check"><input type="checkbox" data-set="compact"' + (settings.compact ? ' checked' : '') + '><span>精简生成（帖子和弹幕更少，省 token）</span></label>';
  html += '  <label class="jr-check"><input type="checkbox" data-set="realismCheck"' + (settings.realismCheck ? ' checked' : '') + '><span>活人感质检（检查短帖比例、跑题帖、重复句式等，不达标会在本话页提示）</span></label>';
  html += '</div>';

  // 3) 更新与弹幕
  html += '<div class="jr-block">';
  html += '  <div class="jr-block-title">更新与弹幕</div>';
  html += '  <label class="jr-field"><span>更新节奏</span><select class="jr-select" data-set="pace">' + paceOpts + '</select></label>';
  html += '  <label class="jr-field"><span>' + esc(lx.hiatus) + '概率：<b id="jr-hiatus-val">' + settings.hiatusChance + '%</b></span>' +
    '<input class="jr-range" type="range" min="0" max="30" step="1" data-set="hiatusChance" value="' + settings.hiatusChance + '"></label>';
  html += '  <label class="jr-check"><input type="checkbox" data-set="autoUpdate"' + (settings.autoUpdate ? ' checked' : '') + '><span>自动更新（按周更节奏 + 剧情线索触发）</span></label>';
  html += '  <label class="jr-check"><input type="checkbox" data-set="danmakuAnim"' + (settings.danmakuAnim ? ' checked' : '') + '><span>弹幕滚动动画</span></label>';
  html += '  <label class="jr-check"><input type="checkbox" data-set="postToChat"' + (settings.postToChat ? ' checked' : '') + '><span>更新时在聊天里留一条公告</span></label>';
  html += '</div>';

  // 4) 平台与扩展
  html += '<div class="jr-block jr-pf-entry">';
  html += '  <div class="jr-block-title">平台与扩展</div>';
  html += '  <p class="jr-dim">默认只启用「萝卜王」。其他平台（LOFTER / AO3 / Pixiv / X）、跨平台链接、翻译显示、生成档位、图片生成 API 都在<b>平台管理页</b>里设置。</p>';
  html += '  <div class="jr-row"><button class="jr-btn primary" data-act="open-platforms">打开平台管理页</button></div>';
  html += '  <p class="jr-dim jr-pad-top">当前启用：' + esc(enabledPlatformNames()) + '<br>跨平台链接：' + (settings.crossLinks ? '开' : '关（默认）') + ' · 图片生成：' + (settings.imageGen.enabled ? '开' : '关') + '</p>';
  html += '</div>';

  // 5) 数据
  html += '<div class="jr-block"><div class="jr-block-title">数据</div>';
  html += '  <div class="jr-row">';
  html += '    <button class="jr-btn" data-act="export">导出反响 JSON</button>';
  html += '    <button class="jr-btn ' + (armed ? 'danger' : '') + '" data-act="clear">' + (armed ? '再点一次确认清空' : '清空本聊天数据') + '</button>';
  html += '  </div>';
  html += '  <p class="jr-dim jr-pad-top">共收录 ' + (st.chapters ? st.chapters.length : 0) + ' 话。数据保存在当前聊天的元数据 <code>' + CHAT_KEY + '</code> 中（按聊天保存）。</p>';
  html += '</div>';

  // 6) 使用提示
  html += '<div class="jr-block"><div class="jr-block-title">使用提示</div>';
  html += '  <ul class="jr-tips">';
  html += '    <li>「更新一话」会调用一次 AI 生成，建议手动更新一次后再开自动。</li>';
  html += '    <li>自动更新不会打断你的正文生成；如果模型正忙，稍后会自动再试。</li>';
  html += '    <li>生成不稳定时，点本话页的「重roll本话」重新生成同一话。</li>';
  html += '    <li>入口是输入框上方的 <b>读者反响</b> 开关；更新请使用面板右上角的 <b>＋</b>。</li>';
  html += '  </ul>';
  html += '</div>';
  html += '<div class="jr-about">读者反响 v' + VERSION + ' · 数据按聊天保存</div>';
  return html;
}

function enabledPlatformNames() {
  const on = PLATFORMS.filter(p => p.locked || settings.platforms[p.id]).map(p => p.name);
  return on.length ? on.join('、') : '萝卜王';
}

// ---------- 平台管理页（设置下的子页，不是标签页） ----------
function viewPlatforms() {
  const ig = settings.imageGen || {};
  const igc = normImageGenCount(Object.assign({}, ig));
  const key = loadImageKey();
  let html = '';

  html += '<div class="jr-subhead">';
  html += '  <button class="jr-btn" data-act="platforms-back">← 返回设置</button>';
  html += '  <span class="jr-subhead-title">平台管理</span>';
  html += '</div>';

  // 1) 平台启用
  html += '<div class="jr-block">';
  html += '  <div class="jr-block-title">平台</div>';
  html += '  <p class="jr-dim">默认只启用「萝卜王」。其他平台按需在这里打开：打开后，下一话更新时会一并生成该平台的内容（已更新的旧话不会补生成，可在本话页重roll）。每个已启用的平台都有自己的<b>独立窗口</b>，可以从这里、输入框上方的平台按钮或跨平台链接打开。</p>';
  PLATFORMS.forEach(p => {
    const on = p.locked ? true : !!settings.platforms[p.id];
    const badge = p.locked ? '<span class="jr-badge on">固定启用</span>'
      : (p.status === 'ready' ? '<span class="jr-badge on">可用</span>' : '<span class="jr-badge soon">即将推出</span>');
    html += '<div class="jr-pf-card" style="border-left-color:' + esc(p.color) + '">';
    html += '  <div class="jr-pf-head">';
    html += '    <span class="jr-pf-name" style="color:' + esc(p.color) + '">' + esc(p.name) + '</span>';
    html += '    ' + badge;
    html += '    <span class="jr-pf-spacer"></span>';
    html += '    <label class="jr-pf-switch" title="' + (p.locked ? '萝卜王固定启用' : '启用 / 停用 ' + esc(p.name)) + '">';
    html += '      <input type="checkbox" data-pf="' + esc(p.id) + '"' + (on ? ' checked' : '') + (p.locked ? ' disabled' : '') + '>';
    html += '      <span>' + (on ? '已启用' : '未启用') + '</span>';
    html += '    </label>';
    html += '  </div>';
    html += '  <div class="jr-pf-intro">' + esc(p.intro) + '</div>';
    html += '  <div class="jr-pf-meta"><span>' + (p.noLang ? '内容：分镜漫画（生图，复用图片生成 API）' : ('语言：' + esc(p.locked ? p.langNote : '默认全中文（可在下方切换）'))) + '</span><span>' + esc(p.tokenHint) + '</span></div>';
    if (!p.locked && p.status === 'ready') {
      if (p.noLang) {
        // v2.11.0：漫画板块专属设置（画风 / 配色 / 生成时机 / 页数），复用生图 API，不设内容语言
        const mg = settings.manga || {};
        html += '  <div class="jr-imgmode jr-manga-settings">';
        html += '    <div class="jr-imgmode-title">漫画生图设置</div>';
        html += '    <div class="jr-row" style="gap:8px;flex-wrap:wrap;">';
        html += '      <label class="jr-field jr-pf-lang"><span>画风</span><select class="jr-select" data-set="manga.style"' + (on ? '' : ' disabled') + '>';
        Object.keys(MANGA_STYLES).forEach(k => {
          html += '<option value="' + k + '"' + (mg.style === k ? ' selected' : '') + '>' + esc(MANGA_STYLES[k]) + '</option>';
        });
        html += '      </select></label>';
        html += '      <label class="jr-field jr-pf-lang"><span>配色</span><select class="jr-select" data-set="manga.palette"' + (on ? '' : ' disabled') + '>';
        Object.keys(MANGA_PALETTES).forEach(k => {
          html += '<option value="' + k + '"' + (mg.palette === k ? ' selected' : '') + '>' + esc(MANGA_PALETTES[k]) + '</option>';
        });
        html += '      </select></label>';
        html += '      <label class="jr-field jr-pf-lang"><span>生成时机</span><select class="jr-select" data-set="manga.timing"' + (on ? '' : ' disabled') + '>';
        Object.keys(MANGA_TIMINGS).forEach(k => {
          html += '<option value="' + k + '"' + (mg.timing === k ? ' selected' : '') + '>' + esc(MANGA_TIMINGS[k]) + '</option>';
        });
        html += '      </select></label>';
        html += '      <label class="jr-field jr-pf-lang"><span>每话页数</span><input class="jr-input" type="number" min="1" max="10" step="1" data-set="manga.pages" value="' + (mg.pages || 4) + '"' + (on ? '' : ' disabled') + '></label>';
        html += '    </div>';
        if (mg.style === 'custom') {
          html += '    <label class="jr-field"><span>自定义画风（英文提示词）</span><input class="jr-input" data-set="manga.customStyle" value="' + esc(mg.customStyle || '') + '" placeholder="例：Korean manhwa webtoon style, clean linework..."' + (on ? '' : ' disabled') + '></label>';
        }
        html += '    <label class="jr-field"><span>漫画负面提示词（英文，可选）</span><input class="jr-input" data-set="manga.negative" value="' + esc(mg.negative || '') + '" placeholder="例：low quality, blurry, extra fingers, realistic photo"' + (on ? '' : ' disabled') + '></label>';
        html += '  </div>';
      } else {
        // v2.7.0：每个平台单独选内容语言（全中文 / 中日英混杂 / 其他语言混杂；非中文一律附中文译文）
        const lang = normPlatformLang(settings.platformLang && settings.platformLang[p.id]);
        html += '  <div class="jr-row jr-pf-langrow">';
        html += '    <label class="jr-field jr-pf-lang"><span>内容语言</span><select class="jr-select" data-set="platformLang.' + esc(p.id) + '"' + (on ? '' : ' disabled') + '>';
        Object.keys(PLATFORM_LANGS).forEach(k => {
          html += '<option value="' + k + '"' + (lang === k ? ' selected' : '') + '>' + esc(PLATFORM_LANGS[k]) + '</option>';
        });
        html += '    </select></label>';
        html += '    <span class="jr-dim jr-pf-lang-tip">' + (lang === 'zh' ? '全中文（默认）' : '非中文内容都会附中文译文') + '</span>';
        html += '  </div>';
      }
    }
    if (!p.locked && on && p.status === 'ready') {
      html += '  <div class="jr-row jr-pf-openrow"><button class="jr-btn jr-mini" data-act="open-pfwin" data-pfopen="' + esc(p.id) + '">' + (ui.pfWin[p.id] ? '关闭 ' : '打开 ') + esc(p.name) + ' 独立窗口</button></div>';
    }
    html += '</div>';
  });
  html += '</div>';

  // 2) 跨平台链接
  html += '<div class="jr-block">';
  html += '  <div class="jr-block-title">跨平台链接</div>';
  html += '  <label class="jr-check"><input type="checkbox" data-set="crossLinks"' + (settings.crossLinks ? ' checked' : '') + '><span>显示跨平台跳转链接（<b>默认关闭</b>，在这里手动开启）</span></label>';
  html += '  <p class="jr-dim jr-pad-top">开启后：论坛帖 / 推文里提到「某太太画了图」「有人写了同人文」时，会显示一个链接按钮；点击直接跳到对应平台面板并定位到那条内容。关闭时不显示链接（数据仍会保留）。</p>';
  html += '</div>';

  // 3) 翻译
  html += '<div class="jr-block">';
  html += '  <div class="jr-block-title">翻译</div>';
  html += '  <label class="jr-check"><input type="checkbox" data-set="showTranslationDefault"' + (settings.showTranslationDefault ? ' checked' : '') + '><span>默认展开译文（关闭时：每条内容旁有小「译」按钮，点开才显示）</span></label>';
  html += '  <p class="jr-dim jr-pad-top">译文在生成内容时<b>同步产出并保存</b>（AO3 英文、Pixiv 日文等非中文内容会附带中文译文）；点「译」按钮只是展开 / 收起，不会额外调用 AI。</p>';
  html += '</div>';

  // 4) 生成档位
  html += '<div class="jr-block">';
  html += '  <div class="jr-block-title">生成档位</div>';
  html += '  <label class="jr-field"><span>每话生成量</span><select class="jr-select" data-set="generationLevel">';
  Object.keys(GENERATION_LEVELS).forEach(k => {
    html += '<option value="' + k + '"' + (settings.generationLevel === k ? ' selected' : '') + '>' + esc(GENERATION_LEVELS[k]) + '</option>';
  });
  html += '  </select></label>';
  html += '  <label class="jr-check"><input type="checkbox" data-set="realismCheck"' + (settings.realismCheck ? ' checked' : '') + '><span>活人感质检（检查短帖比例、跑题帖、重复句式等，不达标会提示）</span></label>';
  html += '</div>';

  // 5) 图片生成 API
  html += '<div class="jr-block">';
  html += '  <div class="jr-block-title">图片生成 API（可选）</div>';
  html += '  <p class="jr-dim">给同人图 / 插画类内容配一个生图接口：OpenAI 兼容格式（<code>POST {接口地址}/images/generations</code>）。不配置也能正常用，卡片只显示文字。</p>';
  html += '  <label class="jr-check"><input type="checkbox" data-set="imageGen.enabled"' + (ig.enabled ? ' checked' : '') + '><span>启用图片生成</span></label>';

  // v2.8.0：生图方式 —— 批量 / 按需（二选一）
  html += '  <div class="jr-imgmode">';
  html += '    <div class="jr-imgmode-title">生图方式（二选一）</div>';
  html += '    <label class="jr-check"><input type="radio" name="jr-img-mode" data-set="imageGen.mode" value="on-demand"' + (igc.mode !== 'batch' ? ' checked' : '') + '><span>按需生成（默认，省 API）：更新一话<b>不自动生图</b>，带配图的卡片上有个「生成配图」小按钮，点一下才生成这一张</span></label>';
  html += '    <label class="jr-check"><input type="radio" name="jr-img-mode" data-set="imageGen.mode" value="batch"' + (igc.mode === 'batch' ? ' checked' : '') + '><span>批量生成（原行为）：更新一话时按下面设置的张数，把本话带画面标签的配图一次性生成并缓存，打开窗口直接显示</span></label>';
  html += '  </div>';

  // v2.7.0：每话生图数量 —— 固定张数 / 随机范围（二选一）
  html += '  <div class="jr-imgcount">';
  html += '    <div class="jr-imgcount-title">每话生成图片数量（固定张数 / 随机范围，二选一）</div>';
  html += '    <div class="jr-row jr-imgcount-modes">';
  html += '      <label class="jr-check"><input type="radio" name="jr-img-count" data-set="imageGen.countMode" value="fixed"' + (igc.countMode === 'fixed' ? ' checked' : '') + '><span>固定张数</span></label>';
  html += '      <label class="jr-check"><input type="radio" name="jr-img-count" data-set="imageGen.countMode" value="random"' + (igc.countMode === 'random' ? ' checked' : '') + '><span>随机范围</span></label>';
  html += '    </div>';
  if (igc.countMode === 'fixed') {
    html += '    <label class="jr-field"><span>每话固定生成几张（1~20）</span><input class="jr-input" type="number" min="1" max="20" step="1" data-set="imageGen.fixedCount" value="' + igc.fixedCount + '"></label>';
  } else {
    html += '    <div class="jr-row jr-imgcount-range">';
    html += '      <label class="jr-field"><span>最少张数（1~20）</span><input class="jr-input" type="number" min="1" max="20" step="1" data-set="imageGen.randomMin" value="' + igc.randomMin + '"></label>';
    html += '      <label class="jr-field"><span>最多张数（1~20）</span><input class="jr-input" type="number" min="1" max="20" step="1" data-set="imageGen.randomMax" value="' + igc.randomMax + '"></label>';
    html += '    </div>';
  }
  html += '    <p class="jr-dim">当前：' + esc(imageCountLabel(ig)) + '。每次更新一话时在本话带画面标签的内容里挑这么多条生成（不够就按实际条数）。</p>';
  html += '  </div>';

  html += '  <div class="jr-form">';
  html += '    <label class="jr-field"><span>接口地址（Base URL）</span><input class="jr-input" data-set="imageGen.baseUrl" value="' + esc(ig.baseUrl) + '" placeholder="https://api.openai.com/v1"></label>';
  html += '    <label class="jr-field"><span>API 密钥（只存在本机浏览器，不写进聊天数据 / 设置 / 导出）</span><input class="jr-input" id="jr-img-key" type="password" autocomplete="off" value="' + esc(key) + '" placeholder="sk-..."></label>';
  html += '    <label class="jr-field"><span>模型</span><input class="jr-input" data-set="imageGen.model" list="jr-img-models" value="' + esc(ig.model) + '" placeholder="gpt-image-1"></label>';
  html += '    <datalist id="jr-img-models">' + arr(ui.imageModels).map(m => '<option value="' + esc(m) + '"></option>').join('') + '</datalist>';
  html += '    <div class="jr-row"><button class="jr-btn jr-mini" data-act="img-models">拉取模型</button></div>';
  html += '    <label class="jr-field"><span>尺寸</span><select class="jr-select" data-set="imageGen.size">';
  ['1024x1024', '1024x1536', '1536x1024'].forEach(s => {
    html += '<option value="' + s + '"' + (ig.size === s ? ' selected' : '') + '>' + s + '</option>';
  });
  html += '    </select></label>';
  html += '    <label class="jr-field"><span>画风预设</span><select class="jr-select" data-set="imageGen.style">';
  Object.keys(IMAGE_STYLES).forEach(k => {
    html += '<option value="' + k + '"' + (ig.style === k ? ' selected' : '') + '>' + esc(IMAGE_STYLES[k].label) + '</option>';
  });
  html += '    </select></label>';
  html += '    <label class="jr-field"><span>生图底模（影响质量串与负面词）</span><select class="jr-select" data-set="imageGen.modelTemplate">';
  html += '<option value="general"' + (ig.modelTemplate !== 'pony' ? ' selected' : '') + '>通用二次元（Illustrious / NoobAI 等）</option>';
  html += '<option value="pony"' + (ig.modelTemplate === 'pony' ? ' selected' : '') + '>Pony 系（score_* 词）</option>';
  html += '    </select></label>';
  html += '    <label class="jr-field"><span>额外补充词（可选，英文标签，会填进模板的 {extra}）</span><input class="jr-input" data-set="imageGen.extraTags" value="' + esc(ig.extraTags) + '" placeholder="例：soft lighting, cherry blossoms"></label>';
  html += '    <label class="jr-field"><span>提示词模板（{style} 画风词 · {prompt} 本条画面标签 · {extra} 补充词 · {suffix} 画风后缀）</span><textarea class="jr-textarea" data-set="imageGen.template">' + esc(ig.template) + '</textarea></label>';
  html += '    <label class="jr-field"><span>负面提示词（排除写实 / 真人照片 / 3D，避免「真人感」）</span><textarea class="jr-textarea" data-set="imageGen.negative">' + esc(ig.negative) + '</textarea></label>';
  html += '    <div class="jr-row"><button class="jr-btn" data-act="img-reset">恢复默认模板与负面词</button></div>';
  html += '  </div>';
  html += '  <p class="jr-dim jr-pad-top">效果示例：<code class="jr-code-wrap">' + esc(buildImagePrompt('1girl, solo, long black hair, school uniform, holding sword, rain, night, rooftop')) + '</code></p>';
  html += '</div>';

  html += '<div class="jr-about">读者反响 v' + VERSION + ' · 平台管理</div>';
  return html;
}

// 非标签页的整页（子页面）
const PAGES = {
  platforms: viewPlatforms,
};

// 标签页注册表：以后要加「LOFTER」「AO3」等平台页，在这里加一项即可
const TABS = [
  { id: 'chapter', label: '本话', render: viewChapter },
  { id: 'danmaku', label: '弹幕', render: viewDanmaku },
  { id: 'forum', label: '论坛', render: viewRadish },
  { id: 'stats', label: '数据', render: viewStats },
  { id: 'settings', label: '设置', render: viewSettings },
];

// ============================================================
// 面板：事件
// ============================================================
function bindPanel() {
  root.addEventListener('click', onRootClick);
  root.addEventListener('change', onRootChange);
  root.addEventListener('input', onRootInput);
  root.addEventListener('keydown', onRootKeydown);
  root.addEventListener('focusin', syncPanelKeyboard);
  root.addEventListener('focusout', () => setTimeout(syncPanelKeyboard, 200));
  bindDrag();
}

function onRootClick(e) {
  const tabBtn = e.target.closest('[data-tab]');
  if (tabBtn && root.contains(tabBtn)) {
    ui.tab = tabBtn.getAttribute('data-tab');
    render();
    return;
  }

  const rviewBtn = e.target.closest('[data-rview]');
  if (rviewBtn && root.contains(rviewBtn)) {
    ui.radishView = rviewBtn.getAttribute('data-rview') || 'forum';
    if (ui.tab !== 'forum') ui.tab = 'forum';
    render();
    return;
  }

  const boardBtn = e.target.closest('[data-board]');
  if (boardBtn && root.contains(boardBtn)) {
    ui.board = boardBtn.getAttribute('data-board');
    render();
    return;
  }

  const el = e.target.closest('[data-act]');
  if (!el || !root.contains(el)) return;
  const act = el.getAttribute('data-act');

  if (act === 'expand') {
    forceOpenPanel();
  } else if (act === 'collapse') {
    ui.open = false;
    render();
  } else if (act === 'edit-profile') {
    openSetupModal();
  } else if (act === 'open-platforms') {
    ui.tab = 'platforms';
    render();
  } else if (act === 'platforms-back') {
    ui.tab = 'settings';
    render();
  } else if (act === 'img-reset') {
    settings.imageGen.template = DEFAULT_IMAGE_TEMPLATE;
    settings.imageGen.negative = DEFAULT_IMAGE_NEGATIVE;
    settings.imageGen.modelTemplate = 'general';
    saveSettings();
    render();
  } else if (act === 'img-models') {
    fetchImageModels();
  } else if (act === 'llm-models') {
    fetchLlmModels();
  } else if (act === 'refresh') {
    state = loadState() || state || freshState();
    render();
  } else if (act === 'open-update') {
    openUpdateModal();
  } else if (act === 'retry') {
    runUpdate(ui.lastOpts || { auto: false });
  } else if (act === 'play-dm') {
    const c = currentChapter(state);
    playDanmaku(c ? c.danmaku : []);
  } else if (act === 'gen-image') {
    genImageByClick(el.getAttribute('data-pf') || '', el.getAttribute('data-id') || '', num(el.getAttribute('data-no'), null));
  } else if (act === 'toggle-zh' || act === 'jump-link' || act === 'open-img' || act === 'lock-yes' || act === 'lock-no' || act === 'lock-brute' || act === 'lock-submit' || act === 'pf-author' || act === 'back-author') {
    runPfAction(act, el);
  } else if (act === 'open-pfwin') {
    togglePfWin(el.getAttribute('data-pfopen'));
  } else if (act === 'gen-manga') {
    genMangaByClick(num(el.getAttribute('data-no'), null));
  } else if (act === 'open-chapter') {
    ui.viewNo = num(el.getAttribute('data-no'), null);
    ui.tab = 'chapter';
    render();
  } else if (act === 'go-latest') {
    ui.viewNo = null;
    render();
  } else if (act === 'regen') {
    const no = num(el.getAttribute('data-no'), 0);
    const old = state && state.chapters ? state.chapters.filter(c => c.no === no)[0] : null;
    if (no) runUpdate({ replace: true, no: no, hiatus: !!(old && old.hiatus) });
  } else if (act === 'export') {
    exportData();
  } else if (act === 'clear') {
    if (Date.now() < ui.clearArmedAt) {
      clearData();
    } else {
      ui.clearArmedAt = Date.now() + 3200;
      notify('warning', '再点一次「确认清空」才会删除本聊天的反响记录');
      render();
    }
  }
}

function onRootKeydown(e) {
  if (e.key !== 'Enter') return;
  const el = e.target;
  if (!el || !el.classList || !el.classList.contains('jr-lock-input')) return;
  const box = el.closest ? el.closest('.jr-lock') : null;
  if (!box) return;
  e.preventDefault();
  submitLock(box.getAttribute('data-lock-id'));
}

function onRootInput(e) {
  const el = e.target;
  if (el && el.getAttribute && el.getAttribute('data-set') === 'hiatusChance') {
    const v = root.querySelector('#jr-hiatus-val');
    if (v) v.textContent = el.value + '%';
  }
}

function onRootChange(e) {
  const el = e.target;
  if (!el || !el.getAttribute) return;

  if (el.id === 'jr-chapter-select') {
    ui.viewNo = num(el.value, null);
    render();
    return;
  }

  // 生图 API 密钥：单独存 localStorage，不进 settings
  if (el.id === 'jr-img-key') {
    saveImageKey((el.value || '').trim());
    return;
  }

  // 文本生成（自定义 API）密钥：单独存 localStorage，不进 settings
  if (el.id === 'jr-llm-key') {
    saveLlmKey((el.value || '').trim());
    return;
  }

  // 平台启用开关（萝卜王固定启用，不可改）
  const pf = el.getAttribute('data-pf');
  if (pf) {
    if (pf !== 'radish') {
      settings.platforms[pf] = !!el.checked;
      if (!el.checked) ui.pfWin[pf] = false;
      saveSettings();
      render();
    }
    return;
  }

  if (applySettingChange(el)) render();
}

// 处理 data-set 字段改动（主面板与独立窗口共用；漫画窗口里的画风 / 配色 / 时机 / 页数也走这里）
function applySettingChange(el) {
  if (!el || !el.getAttribute) return false;
  const key = el.getAttribute('data-set');
  if (!key) return false;
  let val;
  if (el.type === 'checkbox') val = !!el.checked;
  else if (el.type === 'radio') { if (!el.checked) return false; val = el.value; }
  else if (el.type === 'number' || el.type === 'range') val = Number(el.value);
  else val = el.value;
  if (key.indexOf('.') >= 0) setByPath(settings, key, val);
  else settings[key] = val;
  if (key === 'hiatusChance') settings.hiatusChance = clamp(settings.hiatusChance, 0, 40);
  if (key.indexOf('imageGen.') === 0) normImageGenCount(settings.imageGen);
  if (key.indexOf('platformLang.') === 0) {
    const pid = key.split('.')[1];
    settings.platformLang[pid] = normPlatformLang(settings.platformLang[pid]);
  }
  if (key === 'imageGen.template' && !String(val).trim()) settings.imageGen.template = DEFAULT_IMAGE_TEMPLATE;
  if (key === 'imageGen.negative' && !String(val).trim()) settings.imageGen.negative = DEFAULT_IMAGE_NEGATIVE;
  // v2.14.1：漫画设置归一化
  if (key.indexOf('manga.') === 0) {
    if (!MANGA_STYLES[settings.manga.style]) settings.manga.style = 'shoujoRetro';
    if (!MANGA_PALETTES[settings.manga.palette]) settings.manga.palette = 'full';
    settings.manga.timing = settings.manga.timing === 'manual' ? 'manual' : 'follow';
    settings.manga.customStyle = str(settings.manga.customStyle, '');
    settings.manga.negative = str(settings.manga.negative, '');
    settings.manga.pages = clamp(Math.round(num(settings.manga.pages, 4)) || 4, 1, 10);
  }
  saveSettings();
  return true;
}

function bindDrag() {
  const head = root.querySelector('#jr-head');
  if (!head) return;
  let drag = null;

  function begin(x, y) {
    const rect = root.getBoundingClientRect();
    if (rect.width < 60) return false;          // 收起态/未渲染时不拖
    drag = { dx: x - rect.left, dy: y - rect.top, moved: false };
    root.style.left = rect.left + 'px';
    root.style.top = rect.top + 'px';
    root.style.right = 'auto';
    root.style.bottom = 'auto';
    return true;
  }
  function to(x, y) {
    if (!drag) return;
    drag.moved = true;
    const w = root.offsetWidth, h = root.offsetHeight, view = vp();
    // 边界钳制：保证标题栏始终留在屏幕内，手机小屏也拖不丢
    const left = Math.min(view.w - 80, Math.max(80 - w, x - drag.dx));
    const top = Math.min(view.h - 40, Math.max(0, y - drag.dy));
    root.style.left = left + 'px';
    root.style.top = top + 'px';
  }
  function done() { if (drag) { drag = null; savePosition(); } }

  // 鼠标拖动
  head.addEventListener('mousedown', ev => {
    if (ev.button !== 0) return;
    if (ev.target.closest('button')) return;
    if (!begin(ev.clientX, ev.clientY)) return;
    ev.preventDefault();
    const m = e => to(e.clientX, e.clientY);
    const u = () => { document.removeEventListener('mousemove', m); document.removeEventListener('mouseup', u); done(); };
    document.addEventListener('mousemove', m);
    document.addEventListener('mouseup', u);
  });

  // 触摸拖动
  head.addEventListener('touchstart', ev => {
    if (ev.target.closest('button')) return;
    const t = ev.touches[0]; if (!t) return;
    begin(t.clientX, t.clientY);
  }, { passive: true });
  head.addEventListener('touchmove', ev => {
    if (!drag) return;
    const t = ev.touches[0]; if (!t) return;
    to(t.clientX, t.clientY);
    ev.preventDefault();
  }, { passive: false });
  head.addEventListener('touchend', done);
  head.addEventListener('touchcancel', done);
}

function savePosition() {
  try {
    if (!root) return;
    localStorage.setItem(POS_KEY, JSON.stringify({ left: root.style.left, top: root.style.top }));
  } catch (e) { /* ignore */ }
}

function restorePosition() {
  try {
    const raw = localStorage.getItem(POS_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (!p || !p.left || !p.top) return;
    // 位置可能来自更大的窗口，夹回视口内，避免面板跑到屏幕外
    const v = vp();
    const rw = root.offsetWidth || 400;
    const rh = root.offsetHeight || 640;
    let x = parseFloat(p.left);
    let y = parseFloat(p.top);
    if (!isFinite(x) || !isFinite(y)) return;
    x = Math.min(Math.max(0, x), Math.max(0, v.w - rw - 8));
    y = Math.min(Math.max(0, y), Math.max(0, v.h - Math.min(rh, v.h - 24) - 8));
    root.style.left = x + 'px';
    root.style.top = y + 'px';
    root.style.right = 'auto';
    root.style.bottom = 'auto';
  } catch (e) { /* ignore */ }
}

// ============================================================
// 更新弹窗
// ============================================================
let modalViewportCleanup = null;

function bindModalViewport(mask) {
  const vv = window.visualViewport;
  if (!vv) return;
  const apply = () => {
    try {
      mask.style.top = vv.offsetTop + 'px';
      mask.style.left = vv.offsetLeft + 'px';
      mask.style.width = vv.width + 'px';
      mask.style.height = vv.height + 'px';
      mask.style.right = 'auto';
      mask.style.bottom = 'auto';
      mask.style.setProperty('--jr-vh', vv.height + 'px');
    } catch (e) { /* ignore */ }
  };
  apply();
  vv.addEventListener('resize', apply);
  vv.addEventListener('scroll', apply);
  modalViewportCleanup = () => {
    try {
      vv.removeEventListener('resize', apply);
      vv.removeEventListener('scroll', apply);
    } catch (e) { /* ignore */ }
    modalViewportCleanup = null;
  };
}

function openUpdateModal() {
  ensurePanel();
  if (document.getElementById(MODAL_ID)) return;
  // 第一次更新前先做作品设定（跳过也可以）
  const cur = loadState() || state || freshState();
  if (!isConfigured(cur)) { openSetupModal(function () { openUpdateModal(); }); return; }
  const st = ensureState();
  const lx = lxOf(st);
  const no = num(st.chapter, 0) + 1;

  const enPfs = PLATFORMS.filter(p => p.id !== 'radish' && p.status === 'ready' && settings.platforms[p.id]).map(p => p.name);
  const willImg = !!(settings.imageGen && settings.imageGen.enabled);
  const mask = document.createElement('div');
  mask.id = MODAL_ID;
  mask.innerHTML = [
    '<div class="jr-modal">',
    '  <div class="jr-modal-head"><span class="jr-modal-logo">萝卜王</span> 确认更新 · 第' + no + esc(lx.unit) + '</div>',
    '  <div class="jr-modal-body">',
    '    <p class="jr-modal-tip">把最近一段剧情当作本' + esc(lx.unit) + '内容。也可以补充本' + esc(lx.unit) + '要点，让' + esc(lx.reader) + '反应更准。</p>',
    '    <label class="jr-field"><span>本' + esc(lx.unit) + '要点（可选）</span>',
    '      <textarea class="jr-textarea" id="jr-modal-note" placeholder="例：主角在雨中对宿敌摊牌，觉醒第二形态；结尾镜头给到天台上的神秘人。"></textarea></label>',
    '    <label class="jr-field"><span>标题（可选）</span>',
    '      <input class="jr-input" id="jr-modal-title" placeholder="留空由 AI 拟定"></label>',
    '    <div class="jr-modal-note">将调用一次 AI，同步生成：' + esc(['萝卜王'].concat(enPfs).join(' / ')) + ' 的内容' + (willImg ? '，并批量生成本话配图（' + esc(imageCountLabel(settings.imageGen)) + '）' : '') + '（约 5~12k tokens）。各平台在各自的独立窗口里查看。</div>',
    '  </div>',
    '  <div class="jr-modal-actions">',
    '    <button class="jr-btn" data-mact="cancel">取消</button>',
    '    <button class="jr-btn" data-mact="hiatus">本周' + esc(lx.hiatus) + '</button>',
    '    <button class="jr-btn primary" data-mact="confirm">确认更新</button>',
    '  </div>',
    '</div>',
  ].join('');
  // 弹窗也挂到 <html> 下，避免 body 带 transform 时 fixed 弹窗错位
  (document.documentElement || document.body).appendChild(mask);
  bindModalViewport(mask);

  mask.addEventListener('click', ev => {
    if (ev.target === mask) { closeModal(); return; }
    const btn = ev.target.closest('[data-mact]');
    if (!btn) return;
    const act = btn.getAttribute('data-mact');
    if (act === 'cancel') { closeModal(); return; }
    if (act === 'confirm') {
      const note = (mask.querySelector('#jr-modal-note').value || '').trim();
      const titleHint = (mask.querySelector('#jr-modal-title').value || '').trim();
      closeModal();
      runUpdate({ auto: false, note: note, titleHint: titleHint });
      return;
    }
    if (act === 'hiatus') {
      closeModal();
      runUpdate({ auto: false, hiatus: true });
    }
  });
}

function closeModal() {
  if (modalViewportCleanup) modalViewportCleanup();
  const m = document.getElementById(MODAL_ID);
  if (m && m.parentNode) m.parentNode.removeChild(m);
}

// ============================================================
// 首次作品设定向导（复用 #jump-reader-modal 弹窗容器）
// ============================================================
function openSetupModal(onDone) {
  ensurePanel();
  closeModal();
  const st = ensureState();
  const prof = profileOf(st);
  const editing = isConfigured(st);
  const sel = {
    workType: WORK_TYPES[prof.workType] ? prof.workType : 'comic',
    genres: arr(prof.genres).slice(0, 6),
    heat: HEATS[prof.heat] ? prof.heat : 'normal',
    // 以平台管理页的实时开关为准（两处保持一致）
    platforms: Object.assign({}, defaultPlatforms(), prof.platforms || {}, settings.platforms || {}, { radish: true }),
  };

  const mask = document.createElement('div');
  mask.id = MODAL_ID;
  mask.innerHTML = [
    '<div class="jr-modal jr-setup">',
    '  <div class="jr-modal-head"><span class="jr-modal-logo">萝卜王</span> ' + (editing ? '修改作品设定' : '作品设定 · 第一次见') + '</div>',
    '  <div class="jr-modal-body">',
    '    <p class="jr-modal-tip">告诉社区这是什么作品：类型决定论坛分区和用词，标签决定大家在考据什么、嗑什么 CP。以后随时可以在「设置 → 修改设定」里改。</p>',
    '    <label class="jr-field"><span>作品名（留空用角色卡名）</span>',
    '      <input class="jr-input" id="jr-setup-title" value="' + esc(str(prof.workTitle, '')) + '" placeholder="' + esc(cardName() || '例如：转生成为反派的我') + '"></label>',
    '    <div class="jr-field"><span>作品类型</span><div class="jr-setup-chips" id="jr-setup-types">',
    Object.keys(WORK_TYPES).map(k => '<button type="button" class="jr-setup-chip' + (sel.workType === k ? ' active' : '') + '" data-stype="' + k + '">' + esc(WORK_TYPES[k].label) + '</button>').join(''),
    '    </div></div>',
    '    <div class="jr-field"><span>题材标签（可多选，最多 6 个；选项会随类型变化）</span><div class="jr-setup-chips" id="jr-setup-tags"></div>',
    '      <input class="jr-input" id="jr-setup-tag-custom" placeholder="自定义标签，多个用逗号或空格隔开"></div>',
    '    <div class="jr-field"><span>作品热度</span><div class="jr-setup-chips" id="jr-setup-heats">',
    Object.keys(HEATS).map(k => '<button type="button" class="jr-setup-chip' + (sel.heat === k ? ' active' : '') + '" data-sheat="' + k + '">' + esc(HEATS[k].label) + '</button>').join(''),
    '    </div><div class="jr-dim" id="jr-setup-heat-hint">' + esc(HEATS[sel.heat].hint) + '</div></div>',
    '    <div class="jr-field"><span>启用平台（默认只开萝卜王；其他平台随时可在平台管理页开启）</span><div class="jr-setup-chips" id="jr-setup-plats">',
    PLATFORMS.map(p => '<label class="jr-setup-plat"><input type="checkbox" data-splf="' + p.id + '"' + (sel.platforms[p.id] || p.locked ? ' checked' : '') + (p.locked ? ' disabled' : '') + '><span>' + esc(p.name) + (p.locked ? '（固定）' : (p.status === 'soon' ? '（即将推出）' : '')) + '</span></label>').join(''),
    '    </div></div>',
    '    <div class="jr-modal-note">之后每一' + esc(lxOf(st).unit) + '更新都会按这里的设定生成社区内容。' + (editing ? '' : '点「跳过」会用默认设定（漫画 / 无标签 / 正常连载 / 只开萝卜王）。') + '</div>',
    '  </div>',
    '  <div class="jr-modal-actions">',
    (editing ? '' : '    <button class="jr-btn" data-sact="skip">跳过</button>'),
    '    <button class="jr-btn" data-sact="cancel">取消</button>',
    '    <button class="jr-btn primary" data-sact="save">保存并开始</button>',
    '  </div>',
    '</div>',
  ].join('');
  (document.documentElement || document.body).appendChild(mask);
  bindModalViewport(mask);

  function renderSetupTags() {
    const box = mask.querySelector('#jr-setup-tags');
    if (!box) return;
    const preset = (WORK_TYPES[sel.workType] || WORK_TYPES.comic).tags;
    const extra = sel.genres.filter(g => preset.indexOf(g) < 0);
    box.innerHTML = preset.concat(extra).map(g =>
      '<button type="button" class="jr-setup-chip' + (sel.genres.indexOf(g) >= 0 ? ' active' : '') + '" data-stag="' + esc(g) + '">' + esc(g) + '</button>'
    ).join('');
  }
  function refreshSetup() {
    const tbox = mask.querySelector('#jr-setup-types');
    if (tbox) {
      const btns = tbox.querySelectorAll('[data-stype]');
      for (let i = 0; i < btns.length; i++) btns[i].classList.toggle('active', btns[i].getAttribute('data-stype') === sel.workType);
    }
    const hbox = mask.querySelector('#jr-setup-heats');
    if (hbox) {
      const btns = hbox.querySelectorAll('[data-sheat]');
      for (let i = 0; i < btns.length; i++) btns[i].classList.toggle('active', btns[i].getAttribute('data-sheat') === sel.heat);
    }
    const hint = mask.querySelector('#jr-setup-heat-hint');
    if (hint) hint.textContent = (HEATS[sel.heat] || HEATS.normal).hint;
    renderSetupTags();
  }
  renderSetupTags();

  function finish(patch) {
    const s = ensureState();
    const prev = profileOf(s);
    s.profile = Object.assign({}, prev, patch);
    s.profile.platforms = Object.assign({}, defaultPlatforms(), s.profile.platforms || {}, { radish: true });
    s.title = s.profile.workTitle || s.title || currentTitle(s);
    settings.platforms = Object.assign({}, settings.platforms, s.profile.platforms, { radish: true });
    Object.keys(ui.pfWin).forEach(k => { if (!settings.platforms[k]) ui.pfWin[k] = false; });
    saveSettings();
    saveState(s);
    state = s;
    closeModal();
    ui.board = 'all';
    render();
    if (typeof onDone === 'function') onDone();
  }

  mask.addEventListener('click', ev => {
    if (ev.target === mask) { closeModal(); return; }
    const typeBtn = ev.target.closest('[data-stype]');
    if (typeBtn) { sel.workType = typeBtn.getAttribute('data-stype'); refreshSetup(); return; }
    const tagBtn = ev.target.closest('[data-stag]');
    if (tagBtn) {
      const g = tagBtn.getAttribute('data-stag');
      const i = sel.genres.indexOf(g);
      if (i >= 0) sel.genres.splice(i, 1);
      else if (sel.genres.length >= 6) { notify('warning', '题材标签最多选 6 个'); return; }
      else sel.genres.push(g);
      refreshSetup();
      return;
    }
    const heatBtn = ev.target.closest('[data-sheat]');
    if (heatBtn) { sel.heat = heatBtn.getAttribute('data-sheat'); refreshSetup(); return; }
    const actBtn = ev.target.closest('[data-sact]');
    if (!actBtn) return;
    const act = actBtn.getAttribute('data-sact');
    if (act === 'cancel') { closeModal(); return; }
    const titleEl = mask.querySelector('#jr-setup-title');
    const workTitle = titleEl ? String(titleEl.value || '').trim() : '';
    if (act === 'skip') {
      finish({ workTitle: workTitle, workType: 'comic', genres: [], heat: 'normal', platforms: { radish: true, lofter: false, ao3: false, pixiv: false, x: false }, configuredAt: Date.now() });
      return;
    }
    if (act === 'save') {
      const customEl = mask.querySelector('#jr-setup-tag-custom');
      const custom = customEl ? String(customEl.value || '').split(/[,，、;；\s]+/).map(x => x.trim()).filter(Boolean) : [];
      const genres = sel.genres.slice();
      custom.forEach(g => { if (genres.indexOf(g) < 0 && genres.length < 6) genres.push(g); });
      finish({ workTitle: workTitle, workType: sel.workType, genres: genres, heat: sel.heat, platforms: Object.assign({}, sel.platforms, { radish: true }), configuredAt: Date.now() });
    }
  });
  mask.addEventListener('change', ev => {
    const el = ev.target;
    if (el && el.getAttribute && el.getAttribute('data-splf')) {
      const id = el.getAttribute('data-splf');
      if (id !== 'radish') sel.platforms[id] = !!el.checked;
    }
  });
}

// ============================================================
// 数据管理
// ============================================================
function exportData() {
  const st = loadState() || state;
  if (!st) return;
  try {
    const blob = new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const safeTitle = String(currentTitle(st) || '本作').replace(/[\\/:*?"<>|]/g, '_');
    a.href = URL.createObjectURL(blob);
    a.download = '读者反响_' + safeTitle + '_' + stamp + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); if (a.parentNode) a.parentNode.removeChild(a); }, 1000);
    notify('success', '已导出反响数据');
  } catch (e) {
    notify('error', '导出失败：' + e.message);
  }
}

function clearData() {
  try {
    const ctx = getCtx();
    const meta = ctx && ctx.chatMetadata;
    if (meta) {
      delete meta[CHAT_KEY_V2];
      delete meta[CHAT_KEY];
      if (meta.variables && typeof meta.variables === 'object') delete meta.variables[CHAT_KEY];
      if (typeof ctx.saveMetadata === 'function') Promise.resolve(ctx.saveMetadata()).catch(() => { /* ignore */ });
    }
  } catch (e) { /* ignore */ }
  state = freshState();
  ui.clearArmedAt = 0;
  ui.viewNo = null;
  ui.error = '';
  ui.tab = 'chapter';
  notify('success', '本聊天的萝卜王记录已清空');
  render();
}

// ============================================================
// 酒馆事件
// ============================================================
function onChatChanged() {
  try {
    state = loadState() || freshState();
    ui.viewNo = null;
    ui.pfNo = {};
    ui.highlightId = '';
    ui.tab = 'chapter';
    ui.error = '';
    ui.board = 'all';
    render();
  } catch (e) { console.warn('[读者反响] 切换聊天处理失败', e); }
}

function onMessageReceived(messageId) {
  setTimeout(() => {
    try { autoCheck(messageId); } catch (e) { console.warn('[读者反响] 自动更新检查失败', e); }
  }, 600);
}

function registerEvents() {
  try {
    const ctx = getCtx();
    if (!ctx || !ctx.eventSource || !ctx.eventTypes) return;
    ctx.eventSource.on(ctx.eventTypes.CHAT_CHANGED, onChatChanged);
    ctx.eventSource.on(ctx.eventTypes.MESSAGE_RECEIVED, onMessageReceived);
  } catch (e) {
    console.warn('[读者反响] 事件注册失败', e);
  }
}

function unregisterEvents() {
  try {
    const ctx = getCtx();
    if (!ctx || !ctx.eventSource) return;
    if (typeof ctx.eventSource.removeListener === 'function') {
      ctx.eventSource.removeListener(ctx.eventTypes.CHAT_CHANGED, onChatChanged);
      ctx.eventSource.removeListener(ctx.eventTypes.MESSAGE_RECEIVED, onMessageReceived);
    }
  } catch (e) { /* ignore */ }
}

// ============================================================
// 启动 / 清理
// ============================================================
let booted = false;
let bootRetry = null;
let bootRetryCount = 0;
let entryTimer = null;
let onWindowResize = null;

// v2.7.0：窗口尺寸变化 / 屏幕旋转 / 输入框变高后，把已打开的平台窗口重新摆回视口内、停在入口开关上方
function layoutPfWindows() {
  const v = vp();
  const limit = entryBarTop() - 8;
  PF_WIN_ORDER.forEach(pf => {
    const el = pfEls[pf];
    if (!el) return;
    let pos;
    if (ui.pfPos[pf]) {
      pos = {
        left: parseFloat(ui.pfPos[pf].left) || 0,
        top: parseFloat(ui.pfPos[pf].top) || 0,
        width: parseFloat(ui.pfPos[pf].width) || el.offsetWidth || 340,
        height: parseFloat(ui.pfPos[pf].height) || el.offsetHeight || 480,
      };
      pos.width = Math.max(220, Math.min(pos.width, v.w - 16));
      pos.height = Math.max(180, Math.min(pos.height, Math.max(180, limit - 12)));
      pos.left = Math.max(8, Math.min(v.w - pos.width - 8, pos.left));
      pos.top = Math.max(8, Math.min(Math.max(8, limit - pos.height), pos.top));
    } else {
      pos = pfDefaultPos(pf);
    }
    el.style.left = pos.left + 'px';
    el.style.top = pos.top + 'px';
    el.style.width = pos.width + 'px';
    el.style.height = pos.height + 'px';
  });
}

function onResize() {
  if (root) {
    if (vp().w <= 768) {
      root.style.left = '';
      root.style.top = '';
      root.style.right = '';
      root.style.bottom = '';
    }
    syncPanelKeyboard();
    if (ui.open) lockPanelToViewport();
  }
  layoutPfWindows();
}

function boot() {
  if (booted) return;
  if (typeof SillyTavern === 'undefined' || !SillyTavern || typeof SillyTavern.getContext !== 'function') {
    bootRetryCount += 1;
    if (bootRetryCount <= 40 && !bootRetry) {
      bootRetry = setTimeout(() => { bootRetry = null; boot(); }, 250);
    } else {
      console.warn('[读者反响] 未找到 SillyTavern.getContext()，扩展未启动');
    }
    return;
  }
  booted = true;
  try {
    settings = loadSettings();
    state = loadState() || freshState();
    // 电脑上已有更新记录时直接展开面板；手机上先收起，点输入框上方开关再展开
    ui.open = !!(state && state.chapters && state.chapters.length) && vp().w > 768;
    mountPanel();
    render();
    ensureEntryBar();
    registerEvents();

    // 输入框可能还没渲染出来 / 被酒馆重建：持续检查入口栏是否还在
    entryTimer = setInterval(() => {
      try { ensureEntryBar(); } catch (e) { /* ignore */ }
    }, 2000);

    onWindowResize = onResize;
    window.addEventListener('resize', onWindowResize);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', onWindowResize);
  } catch (e) {
    console.error('[读者反响] 启动失败', e);
    notify('error', '读者反响扩展启动失败：' + (e && e.message ? e.message : e));
  }
}

function cleanup() {
  if (bootRetry) { clearTimeout(bootRetry); bootRetry = null; }
  if (entryTimer) { clearInterval(entryTimer); entryTimer = null; }
  if (autoRetryTimer) { clearTimeout(autoRetryTimer); autoRetryTimer = null; }
  stopBusyTicker();
  unregisterEvents();
  if (onWindowResize) {
    window.removeEventListener('resize', onWindowResize);
    if (window.visualViewport) window.visualViewport.removeEventListener('resize', onWindowResize);
    onWindowResize = null;
  }
  closeModal();
  closeLightbox();
  Object.keys(pfEls).forEach(k => {
    const el = pfEls[k];
    if (el && el.parentNode) el.parentNode.removeChild(el);
    delete pfEls[k];
  });
  const bar = document.getElementById(ENTRY_BAR_ID);
  if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
  if (root && root.parentNode) root.parentNode.removeChild(root);
  root = null;
  booted = false;
  bootRetryCount = 0;
}

// ============================================================
// 生命周期导出（兼容新旧酒馆）
// ============================================================
// 新版酒馆（manifest.hooks）：activate / disable / clean
export function onActivate() { boot(); }

export function onDisable() { cleanup(); }

export function onClean() {
  try {
    const ctx = getCtx();
    if (ctx && ctx.extensionSettings) {
      delete ctx.extensionSettings[MODULE_NAME];
      if (typeof ctx.saveSettingsDebounced === 'function') ctx.saveSettingsDebounced();
    }
  } catch (e) { /* ignore */ }
  try { localStorage.removeItem(POS_KEY); } catch (e) { /* ignore */ }
}

// 旧版酒馆：只加载脚本、不认 manifest.hooks，模块顶层启动即可
export function init() { boot(); }

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
