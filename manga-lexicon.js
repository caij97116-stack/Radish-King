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
  // 分镜节奏（缓急 / 读看停流，避免像动画截图拼贴）
  // ============================================================
  pacing: {
    beatTypes: [
      { name: '读格', zh: '承载对白 / 信息，格多且小，节奏快。' },
      { name: '看格', zh: '承载画面冲击 / 大场面，格大，节奏慢，让读者停留。' },
      { name: '停格', zh: '情绪爆发或关键转折，单格 / 特写，节奏停住。' },
      { name: '流格', zh: '过渡 / 连贯动作，连续小格快速翻过。' },
    ],
    rules: [
      '每页要有大小格强弱变化，不能所有格子一样大、一样密（否则像截图拼贴）。',
      '大格 = 时间长 / 重要 / 冲击强；小格 = 紧张前奏 / 次要信息 / 快速过渡。',
      '关键情绪或大场面用大格或出血格，日常对话用小格连排。',
      '读与看交替：连续几格对白后安排一格大画面让读者喘口气（缓急交替）。',
    ],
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
  // 表情库（基础表情 + 情绪渐进，用于「表情缓冲」）
  // ============================================================
  expressions: {
    basic: [
      { name: '平静', prompt: 'calm neutral expression' },
      { name: '微笑', prompt: 'gentle smile' },
      { name: '大笑', prompt: 'laughing openly' },
      { name: '害羞', prompt: 'shy blushing expression, looking away' },
      { name: '惊讶', prompt: 'surprised wide-eyed expression' },
      { name: '震惊', prompt: 'shocked expression, widened eyes, open mouth' },
      { name: '愤怒', prompt: 'angry expression, furrowed brows' },
      { name: '悲伤', prompt: 'sad expression, teary eyes' },
      { name: '哭泣', prompt: 'crying, tears streaming' },
      { name: '恐惧', prompt: 'fearful expression, trembling' },
      { name: '沉思', prompt: 'thoughtful expression, hand on chin' },
      { name: '坚定', prompt: 'determined expression, firm gaze' },
      { name: '怀疑', prompt: 'suspicious expression, narrowed eyes' },
      { name: '疲惫', prompt: 'tired exhausted expression' },
      { name: '尴尬', prompt: 'embarrassed awkward expression, forced smile' },
      { name: '得意', prompt: 'smug confident expression' },
      { name: '冷漠', prompt: 'cold indifferent expression' },
      { name: '感动', prompt: 'touched emotional expression, glistening eyes' },
    ],
    progression: [
      '愤怒：不满皱眉 → 咬紧牙关 → 青筋暴起 → 爆发怒吼（不要一上来就怒吼）',
      '悲伤：眼眶泛红 → 泪光 → 落泪 → 崩溃大哭',
      '惊讶：微怔 → 睁大眼 → 瞳孔收缩 → 失声',
      '恐惧：僵住 → 颤抖 → 后退 → 崩溃',
      '喜悦：抿嘴 → 微笑 → 咧嘴笑 → 大笑',
      '紧张：吞口水 → 冒汗 → 握拳 → 窒息感',
      '坚定：迟疑 → 抿唇 → 攥拳 → 目光如炬',
    ],
    rules: [
      '表情要有缓冲与渐进：同一情绪按「轻微 → 中等 → 强烈」用多格层层推进，不要前一格平静、后一格突然爆发。',
      '情绪转折点（惊讶 / 愤怒 / 悲伤的爆发）前，至少留一格铺垫，让读者有心理准备。',
      '每格表情要与对白 / 动作匹配，不要面无表情念台词。',
    ],
  },

  // ============================================================
  // 光影 / 照明（全彩时用；黑白用网点明暗替代）
  // ============================================================
  lighting: {
    directions: {
      front: { name: '正面光', prompt: 'frontal lighting, even illumination' },
      side: { name: '侧光', prompt: 'side lighting, strong form shadow' },
      back: { name: '逆光', prompt: 'backlight, rim light, silhouette' },
      top: { name: '顶光', prompt: 'top lighting, dramatic downward shadow' },
      bottom: { name: '底光', prompt: 'under lighting, eerie upward shadow' },
    },
    mood: {
      normal: { name: '自然光', prompt: 'natural daylight, clear soft shadows' },
      warm: { name: '暖光', prompt: 'warm golden light, soft highlights, gentle shadows' },
      suspense: { name: '阴间光', prompt: 'low-key lighting, deep shadows, cold desaturated light, heavy vignette' },
      battle: { name: '硬朗戏剧光', prompt: 'hard dramatic light, strong contrast, dynamic rim light' },
      memory: { name: '回忆光', prompt: 'soft focus, hazy faded light, nostalgic glow' },
    },
    extras: ['volume light / god rays 体积光', 'rim light 边缘光', 'ambient occlusion 环境遮蔽', 'specular highlight 高光', 'bounce light 反射光', 'color grading 色调分级'],
  },

  // ============================================================
  // 明暗节奏 / 缓冲（避免每格同样亮度，像动画截图）
  // ============================================================
  lightingRhythm: {
    rules: [
      '明暗要有张弛与过渡：不要每格都是同样亮度 / 对比度，否则像动画截图。',
      '主体（人物）与背景、次要人物不要放在同一明暗值带，主体周边保留最大明暗差，让主体最醒目。',
      '阴影要成「块」整体设计，不要碎成无数小影。',
      '明→暗、亮→暗的转换用中间灰过渡，不要突然全黑或突然全亮（除非是刻意的惊吓或强光闪）。',
      '悬疑 / 紧张时逐步压暗，制造渐进的压迫感；温馨 / 治愈时逐步提亮，制造渐进的安心感。',
    ],
  },

  // ============================================================
  // 打斗 / 动作指导
  // ============================================================
  action: {
    // 打斗 / 战斗动作（含中英提示词）
    combat: [
      { name: '蓄力下蹲', prompt: 'crouching, coiling power, ready to spring' },
      { name: '挥拳', prompt: 'throwing a punch, swinging fist' },
      { name: '上勾拳', prompt: 'uppercut punch' },
      { name: '回旋踢', prompt: 'spinning roundhouse kick' },
      { name: '冲膝', prompt: 'knee strike' },
      { name: '腾空跃起', prompt: 'jumping into the air' },
      { name: '侧身闪避', prompt: 'dodging sideways, leaning away' },
      { name: '蹬墙借力', prompt: 'kicking off a wall for momentum' },
      { name: '格挡', prompt: 'blocking, guarding with arms' },
      { name: '擒拿锁喉', prompt: 'grappling, choke hold' },
      { name: '抓取投掷', prompt: 'grabbing and throwing' },
      { name: '持械挥砍', prompt: 'weapon thrust, slash with blade' },
      { name: '受身翻滚', prompt: 'rolling to break a fall' },
      { name: '收招定格', prompt: 'finishing pose, holding a stance' },
    ],
    // 日常动作（含中英提示词）
    daily: [
      { name: '靠墙', prompt: 'leaning back against a wall, one foot up, arms crossed' },
      { name: '手插口袋', prompt: 'standing with hands in pockets, shoulders slightly hunched' },
      { name: '蹲下系鞋带', prompt: 'crouched on one knee tying a shoelace, looking up' },
      { name: '抱臂', prompt: 'arms crossed over chest' },
      { name: '翘腿坐', prompt: 'sitting with legs crossed' },
      { name: '浅坐', prompt: 'sitting on the edge of a chair, hands on knees' },
      { name: '托腮', prompt: 'resting chin on hand' },
      { name: '俯身', prompt: 'leaning forward, bending down' },
      { name: '回头', prompt: 'turning head to look back' },
      { name: '仰望', prompt: 'looking up' },
      { name: '低头', prompt: 'head down, looking down' },
      { name: '转身', prompt: 'turning body around' },
    ],
    effects: ['速度线', '集中线', '冲击闪光', '冲击波', '碎屑飞溅', '残影'],
    camera: ['低角度仰视增强压迫感', '俯视全景交代战局', '特写聚焦关键一击', '多格连排加速节奏'],
    prompt: 'dynamic action scene, motion lines, impact effects, dramatic foreshortening, expressive body movement',
  },

  // ============================================================
  // 场景参考（常见漫画场景清单，供分镜写具体背景）
  // ============================================================
  scene: {
    school: { name: '学校', items: ['教室', '走廊', '屋顶天台', '图书馆', '校门', '体育馆', '操场'] },
    home: { name: '家', items: ['和室', '卧室', '客厅', '厨房', '玄关', '楼梯', '浴室'] },
    street: { name: '街道', items: ['住宅街', '商店街', '车站月台', '铁路道口', '小巷', '夜街', '便利店', '公交站', '公寓', '樱花道'] },
    nature: { name: '自然 / 其他', items: ['公园', '咖啡馆', '电车内', '神社鸟居', '海边', '办公室', '天空云', '夕阳', '桥上', '河堤', '森林', '废墟', '屋顶'] },
  },

  // ============================================================
  // 方位 / 站位（人物朝向与位置关系，避免人物糊成一团）
  // ============================================================
  position: {
    facing: ['正对', '侧身', '背对', '回头', '对视', '并肩', '面对面', '背靠背', '错位', '前后'],
    relation: ['一前一后', '一高一低', '一坐一立', '一近一远', '中间', '角落', '门口', '窗边', '台阶上下'],
    eyeline: ['视线交汇', '一高一低看对方', '越过肩膀看', '低头看', '抬头看', '余光瞥'],
    rules: [
      '人物站位要明确：谁在左谁在右、谁前谁后、谁高谁低，避免同格人物糊成一团。',
      '靠墙、侧头看、转身、回头这些动作要写清朝向与位置关系（如「背靠墙、侧头看向门口」）。',
      '对视 / 对话时写清视线方向（平视 / 俯视 / 仰视），高矮差要体现（高个子眼睛位置更高）。',
    ],
  },

  // ============================================================
  // 原创设定分析（世界观 / 剧情里的原创要素，让画面更准确）
  // ============================================================
  worldbuilding: [
    '世界观里有原创道具、能力、生物、场景时，从剧情里出现的具体描述去分析其特征并写进画面，不要含糊带过。',
    '原创设定描述不仔细时，从剧情上下文合理推断其功能与外观，并保持前后一致。',
    '同人 / 原作相关：优先使用世界书或剧情里已有的准确描述，其次才做推断。',
    '有准确描述（外貌 / 服装 / 道具 / 场景）时照用，不要自由发挥改设定。',
  ],

  // ============================================================
  // 准确描述来源（优先级，让生成更贴近原作）
  // ============================================================
  reference: [
    '外貌 / 服装 / 标志性道具 / 常驻场景：优先用世界书、角色设定、剧情里已出现的准确描述。',
    '描述缺失时，按画风与题材惯例补一个合理外观，并在 characters 里锁定，后续所有分镜保持一致。',
  ],

  // ============================================================
  // 分镜脚本单格字段说明
  // ============================================================
  panelSchema: [
    '格号', '景别+角度', '画面内容', '对白/旁白/拟声词', '氛围滤镜', '特效',
  ],

  // ============================================================
  // 台词贴合剧情（关键：漫画台词必须忠于正文，不能跑偏）
  // ============================================================
  dialogueRules: [
    '对白优先直接引用剧情正文里的原话，逐字不差；正文没有原话时才按角色性格合理创作，并尽量贴合正文语气。',
    '旁白只概括画面正在发生的事，不添加剧情里没有的信息。',
    '拟声词要与画面动作一致（脚步声、爆炸声、心跳声等）。',
    '关键剧情台词（转折、告白、宣战、真相）必须照搬原文，不得改写或省略。',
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
