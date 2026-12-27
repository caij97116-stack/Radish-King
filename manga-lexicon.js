// 漫画生图语料库
// 根据「正常漫画各类型」整理，供漫画生图板块生成分镜脚本 / 生图提示词时抽样参考。
// 用途：画风描述、镜头语言、氛围滤镜、人物一致性规则、漫画类型特点、特效/拟声词。
// 说明：本文件是数据模块，与 lexicon.js 并列；接入漫画生图时再 import。

export const mangaLexicon = {

  // ============================================================
  // 画风特征（用于生图提示词；含中文说明 + 英文提示词片段）
  // ============================================================
  artStyles: {
    shoujoRetro: {
      name: '日漫古早',
      ref: '守护甜心 / 90 年代少女漫',
      zh: '日漫古早少女漫风：大而闪亮的眼睛（星星高光、大瞳孔）、圆润脸型、清爽发型、上唇网点阴影、背景点缀花朵、网点与闪光、细腻少女感。',
      prompt: 'retro 90s shoujo manga style, huge sparkling starry eyes with highlights, round soft face, delicate thin linework, floral background accents, screentone and sparkle effects, cute dreamy atmosphere',
    },
    guomanRetro: {
      name: '国漫古早',
      ref: '斗罗大陆 / 知音漫客',
      zh: '国漫古早风（知音漫客/斗罗大陆时期）：东方异世界、偏青年漫画风、线条利落、上色浓郁、角色造型硬朗英气、画面信息量大。',
      prompt: 'retro Chinese manhua style, Zhiyin Manke / Soul Land era, oriental fantasy world, clean bold linework, saturated cel shading, heroic and sharp character design, dynamic composition',
    },
    guomanGufeng: {
      name: '国漫古风',
      ref: '花千骨漫画',
      zh: '国漫古风（花千骨漫画一脉）：古装仙侠、水墨晕染、飘逸长发与宽大衣袂、淡雅配色、写意留白、意境唯美。',
      prompt: 'Chinese gufeng manhua style, xianxia ancient costume fantasy, ink wash texture, flowing robes and long hair, elegant muted palette, ethereal poetic atmosphere',
    },
    western: {
      name: '美漫',
      ref: '美式漫画',
      zh: '美漫风：粗轮廓线、大块纯黑/高对比、拟真但比例夸张的解剖、动态姿势、网点半调、戏剧性打光、6 格或跨页大格。',
      prompt: 'American comic book style, bold ink outlines, high contrast spotted blacks, exaggerated muscular anatomy, dynamic heroic poses, halftone dots, dramatic cinematic lighting',
    },
  },

  // ============================================================
  // 漫画类型特点（叙事基调 + 画面气质）
  // ============================================================
  genres: {
    battle: {
      name: '热血/战斗',
      zh: '热血战斗：团队精神、努力升级、友谊与坚持；快节奏、跨页大格、速度线、冲击闪光、情绪高燃。',
      prompt: 'shonen battle manga energy, fast pacing, speed lines, impact flashes, big dramatic spreads',
    },
    romance: {
      name: '恋爱',
      zh: '恋爱：情感细腻、表情特写多、花朵/闪光/柔网点、留白、内心独白、氛围暧昧或甜。',
      prompt: 'romantic shoujo mood, emotional close-ups, flowers and sparkles, soft screentone, dreamy atmosphere',
    },
    suspense: {
      name: '悬疑/恐怖',
      zh: '悬疑恐怖：暗调冷色、大块纯黑阴影、格周压黑、逆光剪影、特写聚焦细节、不安与压迫感。',
      prompt: 'suspense horror mood, dark cold palette, heavy black shadows, low-key lighting, unsettling tension',
    },
    comedy: {
      name: '搞笑',
      zh: '搞笑：夸张表情（Q 版崩坏）、漫画符号（汗滴/青筋/黑线）、轻快节奏、多小格、拟声词活跃。',
      prompt: 'comedy manga mood, exaggerated funny expressions, chibi gags, lively pace, comedic symbols',
    },
    gufeng: {
      name: '古风/仙侠',
      zh: '古风仙侠：古装、水墨、飘逸、意境留白、工笔细节、配色淡雅或浓墨重彩。',
      prompt: 'ancient Chinese xianxia atmosphere, flowing hanfu, ink wash, poetic composition',
    },
    school: {
      name: '校园/日常',
      zh: '校园日常：清爽明亮、生活化场景、平视居多、轻松温馨、表情自然。',
      prompt: 'school slice-of-life mood, bright clean look, everyday settings, natural relaxed expressions',
    },
    scifi: {
      name: '科幻',
      zh: '科幻：未来感场景、冷色调、机械/金属质感、几何构图、科技 UI 细节。',
      prompt: 'sci-fi manga mood, futuristic setting, cool tones, mechanical details, geometric composition',
    },
  },

  // ============================================================
  // 镜头语言（分镜脚本用）
  // ============================================================
  shots: {
    // 景别
    framings: ['远景（建立镜头/交代环境）', '全景（全身+环境）', '中景（膝盖以上）', '近景（胸部以上）', '特写（面部/局部）', '大特写（眼睛/手等细节）'],
    // 角度
    angles: ['平视（自然亲切）', '俯视/高角度（柔弱、哀伤、说明位置）', '仰视/低角度（强势、压迫、威严）', '鸟瞰（全局/孤立感）', '逆光剪影（神秘/轮廓）', '主观视角 POV（代入感）'],
    // 分格形态
    panels: ['标准方格', '长横格（宽阔场景/全景）', '长竖格（高度/压迫/坠落）', '出血格/出框（冲击力）', '跨页大格（大场面）', '斜格（动感/失衡）', '多小格连排（快节奏）', '无格留白（呼吸/意境）'],
  },

  // ============================================================
  // 氛围滤镜 / 美工手法（关键）
  // ============================================================
  moodFilters: {
    suspense: {
      name: '阴间/悬疑滤镜',
      zh: '暗调冷色、低饱和、大块纯黑阴影、格周压黑、逆光轮廓、只留一点亮色点缀，制造不安与压迫。',
      prompt: 'dark moody horror filter, cold desaturated palette, heavy black shadows, low-key lighting, unsettling eerie atmosphere',
    },
    warm: {
      name: '好人/治愈滤镜',
      zh: '暖色柔光、明亮、柔和阴影、阳光或光斑，温暖安心。',
      prompt: 'warm soft light filter, bright cozy palette, gentle shadows, golden sunlight glow',
    },
    memory: {
      name: '回忆滤镜',
      zh: '泛黄、柔焦、褪色、边缘晕染，怀旧感。',
      prompt: 'nostalgic memory filter, sepia tone, soft focus, faded edges, dreamy flashback',
    },
    battle: {
      name: '战斗特效',
      zh: '速度线、集中线、冲击闪光、爆炸、动势模糊，强化张力。',
      prompt: 'dynamic battle effects, speed lines, focus lines, impact flashes, explosion, motion blur',
    },
    pure: {
      name: '好人/纯净滤镜',
      zh: '高光柔化、清透、留白多，纯净无邪。',
      prompt: 'pure clean filter, soft highlights, clear airy look, gentle positive mood',
    },
  },

  // ============================================================
  // 特效 / 拟声词 / 漫画符号
  // ============================================================
  effects: [
    '速度线（速度/紧迫/情绪；自上而下=阴郁，自下而上=上升感）',
    '集中线（聚焦主体/压迫感）',
    '刮线（烦躁/痛苦/打击/失望/悲伤）',
    '网点纸 / 叠网 / 刮网（明暗与质感）',
    '爆炸 / 碰撞 / 冲击波',
    '对话框：气泡（对白）、呐喊框（大叫）、云朵框（内心）、方框（旁白）',
    '漫画符号：汗滴=慌张、青筋=愤怒、黑线=无语、星星眼=兴奋',
    '拟声词（ドドド / 啪 / 轰 / 沙沙 等，按情绪与动作填）',
  ],

  // ============================================================
  // 人物一致性规则（关键，用于提示词锁定）
  // ============================================================
  characterConsistency: [
    '先定义角色永久特征：脸型、五官、发型发色、瞳色、肤色、体型、常服、标志性配饰。',
    '每话首次生成时产出角色定妆（正面/侧面 + 4~6 表情），后续所有分镜复用同一段角色描述，逐字不改。',
    '提示词里固定写入角色身份块（identity block），每次只改姿势/场景/表情，绝不重写外貌。',
    '同一角色绝不改变外貌；只有剧情需要的伪装/变身才允许改变，且必须在分镜脚本里明确标注原因。',
    '生成后与角色定妆对比，发现跑脸/造型漂移立即重roll该格，不保存跑偏结果。',
  ],

  // ============================================================
  // 分镜脚本单格字段说明
  // ============================================================
  panelSchema: [
    '格号', '景别+角度', '画面内容', '对白/旁白/拟声词', '氛围滤镜', '特效',
  ],
};

// 抽样辅助（可传 rng 让结果可复现）
export function pickManga(arr, rng) {
  const a = Array.isArray(arr) ? arr : [];
  if (!a.length) return '';
  const i = Math.floor((rng ? rng() : Math.random()) * a.length);
  return a[i];
}

// 配色模式 → 提示词片段
export function mangaPalette(mode) {
  const map = {
    full: 'full color',
    bicolor: 'black and white manga, grayscale screentone',
    cover: 'color cover, black and white interior with grayscale screentone',
    auto: '',
  };
  return map[mode] || '';
}

// 组装画风提示词片段：style(画风 key) + genre(类型 key) + mood(滤镜 key) + palette(配色 mode)
export function mangaStylePrompt({ style, genre, mood, palette }) {
  const st = mangaLexicon.artStyles[style] || mangaLexicon.artStyles.shoujoRetro;
  const g = mangaLexicon.genres[genre];
  const m = mangaLexicon.moodFilters[mood];
  const parts = [st.prompt];
  if (g && g.prompt) parts.push(g.prompt);
  if (m && m.prompt) parts.push(m.prompt);
  const p = mangaPalette(palette);
  if (p) parts.push(p);
  return parts.join(', ');
}
