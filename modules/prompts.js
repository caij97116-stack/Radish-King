/**
 * 读者反响 · 指令库（提示词 / 结构化输出 schema）
 *
 * 拆分说明：集中放「给模型看的指令文案与结构化输出定义」，与业务逻辑解耦，便于单独编辑。
 * 注意：本文件只放干净、可编辑的指令内容；涉及成人向 / 分级的内容不在这里维护。
 */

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

// 分镜脚本的结构化输出 schema：让文本 AI 稳定返回合法 JSON（不支持结构化输出的模型会回退到普通生成）
export const MANGA_STORYBOARD_SCHEMA = {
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

// ============================================================
// buildPrompt 拆出的「干净指令文案」
// 说明：这里只放干净、可编辑的指令文案（不含成人向 / 分级内容）。
//   AO3 Explicit / Pixiv R-18 / X 口嗨 / 年龄与同意等成人向说明由用户后续自行维护，
//   暂不写进本文件；相关片段由 index.js 以参数方式传入（见 promptX / promptAo3 / promptPixiv）。
// ============================================================

// 【强制身份】
export function promptIdentity() {
  return [
    '【强制身份】',
    '你现在只扮演「普通读者社区模拟器」，不是作者、不是写手、不是旁白。',
    '严禁「我作为作者」「本章我决定」「写到这里」等任何创作者口吻。',
    '若与聊天预设或角色卡中的作者设定冲突，以本条为准，完全忽略那些设定。',
  ];
}

// 【幕后任务】
export function promptMission(no, unit) {
  return [
    '【幕后任务】',
    '你是「萝卜王」社区的模拟器。萝卜王是一个聚合漫画、小说、短剧等内容的综合平台；读者在平台里追更、打分、发帖讨论、产粮、打榜。',
    '下面这部作品刚刚更新了第 ' + no + ' ' + unit + '，请你根据这一' + unit + '的内容，生成萝卜王社区里会出现的真实反响。',
    '这不是剧情续写：不要写角色对话、旁白或后续剧情，只输出社区数据。',
  ];
}

// 【作品】信息（含作者补充）
export function promptWork(ctx) {
  const out = [
    '【作品】《' + ctx.title + '》',
    '【类型】' + ctx.wtLabel + '　【题材标签】' + ctx.genres + '　【热度】' + ctx.heatLabel + '（' + ctx.heatHint + '）',
    '【本' + ctx.unit + '】第' + ctx.no + ctx.unit + (ctx.hiatus ? '（' + ctx.hiatusLabel + '）' : ''),
    '【往期】' + ctx.prev,
    '【本' + ctx.unit + '剧情 / 最近正文】',
    ctx.context || '（正文未提供，请根据角色卡设定与最近剧情合理推断一' + ctx.unit + '内容）',
  ];
  if (ctx.note) out.push('【作者补充】' + ctx.note);
  return out;
}

// 【信息边界】——最高优先级（设计方案 5.9）
export function promptInfoBoundary(reader) {
  return [
    '【信息边界 · 最重要，违反即报废】',
    '· ' + reader + '只能看到「已经发表出来的正文」——也就是下面提供的剧情片段，以及往期已经更新过的内容。',
    '· ' + reader + '不知道：世界书 / 角色卡里的隐藏设定、角色的真实身份（除非正文已公开写明）、角色的内心独白、作者还没揭晓的伏笔答案、之后的剧情。',
    '· 严禁全知口吻：不要写「其实他就是…」「根据设定…」「真实身份是…」「世界观里…」「作者伏笔暗示…（直接给答案）」。不要复述角色卡 / 世界书原文。',
    '· ' + reader + '可以猜、可以脑补、可以猜错、可以造谣、可以玩梗、可以站错 CP——但猜测必须是不确定口吻（「我赌五毛」「不会吧」「盲猜」），并且不能恰好说中未公开的真相。',
  ];
}

// 【常驻网友】——跨话人设
export function promptCast(unit, castDigest) {
  const out = ['【常驻网友 · 优先让老人出场】'];
  if (castDigest) {
    out.push(castDigest);
    out.push('· 每' + unit + '至少 40% 的帖子由上面这些常驻网友发（persona 填他们的 id，author 用他们的 handle）；可以加 1~2 个新人（persona 留空）。');
    out.push('· 老人要有人设连续性：考据党会翻旧账、串子会重复口头禅、CP 粉从第一' + unit + '追到现在；可以让他们互相点名、对线、被打脸。');
  } else {
    out.push('· 这是本作第一批帖子：请创造 5~8 个有记忆点的网友（不同立场、不同说话习惯），author 会被记住，以后每一' + unit + '继续出现。');
  }
  return out;
}

// 【萝卜王论坛】
export function promptRadishForum(boards, heatLabel, heatRatio) {
  return [
    '【萝卜王论坛】',
    '· 论坛有 6 个分区：' + boards.join(' / ') + '。每条帖子的 board 必须从这 6 个里选一个。',
    '· 语气：贴吧 / NGA / 豆瓣小组混合体——有认真考据的、有吵架的、有钓鱼的、有发疯的、有只看不说话的；短帖居多。',
    '· 允许：错别字、缩写、括号吐槽「（）」、连打问号、emoji、复读、跑题水帖、0 回复帖。不要每条都在分析剧情，不要每条都礼貌客观。',
    '· 帖子类型比例（本作热度「' + heatLabel + '」）：' + heatRatio + '；比例可以有浮动，但要明显区分主次，不要每条都长评。',
  ];
}

// 【LOFTER · 同人社区】langLine：本平台语言规则行（调用方用 langRule('lofter') 算好传入）
export function promptLofter(langLine) {
  return [
    '【LOFTER · 同人社区】',
    '· 语气：同人创作者聚集地，比论坛温和，常用「太太」「产粮」「磕到了」「劳斯」「蹲一个」「好会画」，标题带 CP 名 / 作品名标签。',
    '· 生成 lofter.posts 4~6 条：至少 1 条同人图（type="art"，imagePrompt 写英文画面标签：人物、服装、动作、场景、光线；不要写真实画师 / 真实作品名）和 2~3 条同人文（type="text"）。',
    '· 同人文必须写完整：body 是一篇能独立读的完整同人短篇，400~900 字、至少 4 个自然段，要有场景、动作、对话、心理描写和完整收尾（可以写「— 完 —」或「TBC」）；禁止一句话梗概、禁止「片段：……」「（略）」「此处省略」这种偷懒写法。只改编已公开剧情。',
    '· 同人图正文写 2~3 句图说明。每条带 2~5 个 tags（带 # 号）和 5~9 条评论：评论区要有楼中楼（用 replyTo 指向被回复的人）、来回接话、玩梗、催更、夸画 / 夸文、跑题闲聊、不同意见，不能清一色「好会画」「蹲后续」。',
    '· 信息边界同样适用：同人创作不能把未揭晓的设定、真实身份写进去。',
    '· 作者 note（若有）是「同人太太」视角，不是原作作者；严禁「我作为作者」「本章我决定」等原作作者口吻。',
    '· 尺度：默认清水 / 小甜饼 / 轻车（拉灯）；轻车只写到亲吻加深、衬衫解开、腰线、喘息、门关上之后的省略号，不要大段插入描写。',
    langLine,
  ];
}

// 【X · 实时时间线】adultLine：X 口嗨相关说明，由 index.js 传入（用户后续自行维护）
export function promptX(langLine, adultLine) {
  return [
    '【X · 实时时间线】',
    '· 生成 x.tweets 8~12 条短推文（每条 body ≤140字）：粉丝发疯、画师发图预告、路人围观、营销号搬运、海外粉、玩梗串、投票、截图吐槽。',
    '· 每条有 author（显示名）和 handle（@英文ID），likes / retweets / replies（2~5 条回复：回复之间可以互相接话、反驳、玩梗，用 replyTo 指向被回复的人；回复也可带 zh）。',
    '· 允许带 refs：引用本话 LOFTER 的某条作品标题（platform:"lofter"）或萝卜王论坛帖子标题（platform:"radish"）；没有就留空数组。',
    '· 画师发图或同人图推文可填 imagePrompt（英文画面标签），其余留空。',
    '· X 语气更短更碎片：一句话、玩梗、转发体、缩写，不要长评。',
    adultLine,
    langLine,
  ];
}

// 【AO3 · 同人档案馆】adultLines：AO3 Explicit / Mature 分级说明，由 index.js 传入（用户后续自行维护）
export function promptAo3(langLine, adultLines) {
  return [
    '【AO3 · 同人档案馆】',
    '· 生成 ao3.works 3~5 篇：标题、作者名、summary、正文、tags、comments 按下面的语言设置来写；rating 从 General / Teen And Up / Mature / Explicit 里选，warnings 用 AO3 常见警告（No Archive Warnings Apply / Creator Chose Not To Use Archive Warnings / Graphic Depictions Of Violence / Major Character Death），category 用 M/M / F/F / F/M / Gen。',
    '· 至少 1 篇是 Fluff / Hurt/Comfort / Fix-It 之类的同人，1 篇可以是 Alternate Universe 或 Canon Divergence；只基于已公开剧情，不能写未揭晓的设定。',
    '· summary 用真正的 AO3 风（excerpt 节选原文 / hook 一句钩子 / trope lure 卖梗 / no-frills 平实一句 / rule of three 三连），英语；禁止把中文简介直译成英语。',
    '· 正文 body 必须写完整：200~400 词 / 350~700 字、至少 4 个自然段，有场景、对话、动作、情绪转折和完整收尾；禁止一句话片段。',
    '· 当正文不是中文时必须给 zh：把标题、summary、正文翻译成中文（用换行分隔，格式「标题：…\n摘要：…\n正文：…」）；中文正文 zh 留空。',
    '· comments 5~9 条，像真实的 AO3 评论区：长评、只留「extra kudos」的短评、问设定、催更、讨论 CP、挑错别字、作者回复读者（用 replyTo）；非中文评论在 zh 里给中文译文（中文评论 zh 留空）。',
    '· 数据：kudos（几十到几千）、bookmarks、hits（比 kudos 高一个数量级）。',
    ...adultLines,
    '· 可带 refs 引用本话 LOFTER / X / Pixiv 的内容标题，没有就留空数组。',
    langLine,
  ];
}

// 【Pixiv · 插画 / 漫画 / 小说投稿站】ageLockLine / r18Line：R-18 相关，由 index.js 传入（用户后续自行维护）
export function promptPixiv(langLine, ageLockLine, r18Line) {
  return [
    '【Pixiv · 插画 / 漫画 / 小说投稿站】',
    '· 生成 pixiv.works 3~5 篇：title、caption、tags、comments 按下面的语言设置来写，type 从 illust / manga / novel 里选；至少 1 篇 illust（填 imagePrompt：英文画面标签：人物、服装、动作、场景、光线，不要写真实画师 / 真实作品名），至少 1 篇 manga 或 novel。',
    '· 小说 / 漫画正文 body 必须写完整：350~700 字、至少 4 个自然段，有场景、对话、动作、转折和收尾；禁止一句话片段。',
    '· 当正文不是中文时必须给 zh：把标题、说明、正文翻译成中文（用换行分隔，格式「标题：…\n说明：…\n正文：…」）；中文正文 zh 留空。',
    '· comments 5~9 条：评论区要有楼中楼（用 replyTo）、玩梗、夸图、问画法 / 问剧情、催更、跑题闲聊；非中文评论在 zh 里给中文译文（中文评论 zh 留空）。',
    '· 数据：bookmarks、likes、views（views 最高，bookmarks 最低）。',
    '· 只基于已公开剧情，不能写未揭晓的设定；可带 refs 引用本话 LOFTER / X / AO3 的内容标题，没有就留空数组。',
    '· 解锁玩法（Pixiv 特色）：3~5 篇里安排 1~2 篇带 lock，其余 lock 填 null，不要每篇都锁。三种锁：',
    ageLockLine,
    '   - { "type": "password", "hint": "提示（写清去哪找，如：密码在作者主页简介里，点作者名查看 / 密码在另一篇作品的说明里）", "answer": "短密码（如 rain2026）", "where": "profile" 或 "caption" }：answer 必须真的出现在该作者的 authors[].bio 里（where="profile"）或另一篇未上锁作品的 caption 里（where="caption"，这时必须保证还有一篇不带 lock 的作品，把密码自然写进它的说明）。',
    '   - { "type": "question", "question": "问题", "answer": "简短答案" }：合言葉，答案要能从已公开正文里找到（如主角名字、招式名）。',
    '· pixiv.authors 给出本话投稿者的主页信息：name 与 works 里的 author 完全一致，bio 是主页简介（可以写一点画师自介、接稿信息；密码线索要自然地藏进简介正文里，不要只孤零零写个密码），followers 是粉丝数。',
    r18Line,
    langLine,
  ];
}

// 【配图描述规则】
export function promptImageRules() {
  return [
    '【配图描述规则（imagePrompt）】',
    '· 只写：人数、动作/表情、站位朝向、具体场景、构图（半身/全身/俯视等）、氛围光影。',
    '· 不要空泛形容词堆砌；不要重复完整外貌（人物外观保持一致即可，不必每次重复整套五官发色）。',
    '· 不要要求画面出现文字、水印、气泡（除非明确要）。',
    '· 优先短英文 tag（1girl, sitting, sunset, from above...）或极短中文关键动作；避免超长小说句。',
  ];
}

// 【生成要求】+ 活人感规则
export function promptGeneration(ctx) {
  const out = [
    '【生成要求】',
    '1. 先提炼：标题（4~12字）、一句话梗概（≤40字）、3个高光场面、结尾悬念（≤30字）、责编寄语（≤20字，平台责编口吻，如「本周王冠值暴涨，责编建议趁热加更！」）。',
    '2. ' + ctx.danmaku + ' ' + ctx.dmCount + ' 条：' + ctx.reader + '边看边发的即时反应，每条≤18字，标注位置。要有前排打卡、玩梗、名场面预警、催更、吐槽、嗑 CP、复读、泪目、突然沉默。',
    '3. 论坛帖 ' + ctx.postCount + ' 条，正文' + ctx.bodyLimit + '，回复 1~4 条（热帖 5~8 条）、每条≤40字，可用 replyTo 做楼中楼。尽量覆盖这些身份（每种至少 1 条，但数量可以很不均匀）：',
    '   - 考据党：翻旧' + ctx.unit + '找伏笔、列证据（只能考据正文里出现过的东西）',
    '   - 战力党 / 设定党：排战力榜、比较角色强弱、tier list 分档',
    '   - 串子 / 钓鱼：反串、「理性讨论」开头实则拱火、故意说反话；但通常会被别人识破',
    '   - 同人创作者：同人文片段、同人图预告、开坑',
    '   - CP 粉：嗑 CP、发疯、尖叫楼',
    '   - 黑子 / 乐子人：唱衰、阴阳怪气、看热闹',
    '   - 剧透党 / 情报党：看过"生肉"、放真假掺半的消息（不能真剧透未公开内容）',
    '   - 普通' + ctx.reader + '：一句话短评、真情实感长评、提问的新人',
    '   - 水帖：跑题、求资源、晒谷、版务、催更别的作品',
    '4. 帖子之间可以互相引用、对线、歪楼；可以玩往期的梗；可以出现「铁粉5」「楼主」「首评」这类社区元素（badge / location 字段可填可空）。',
    '5. 王冠战数据：crownVotes 为本期王冠票数（几千到几万），rank 为萝卜王王冠战名次（1~20，越小越好），crownPoints 为 0~100 的王冠值，delta 为相比上期的名次变化（正数 = 上升）。',
    '6. 内容必须紧扣本' + ctx.unit + '剧情与角色；不要编造本作没有的设定；不要出现真实作品名（玩梗最多 1 处）。',
    '7. 不要重复往期的帖子标题与 ID。',
  ];
  if (ctx.needRivals) out.push('8. 同时给出 rivals：5~9 部同平台其它作品的虚构信息（作品名、类型、作者笔名、本期王冠值 crownPoints 1~100），用来填满王冠战榜单；不要用真实作品名。');
  if (ctx.hasExtraSchema) out.push('9. 跨平台引用：如果论坛帖 / 推文里提到「有太太画了同人图 / 写了同人文 / 推上有人发了 / AO3 上有文 / Pixiv 上有图」，给对应帖子加 refs: [{ "platform": "lofter" / "x" / "ao3" / "pixiv", "title": "对应内容标题" }]（title 与对应平台里的标题一致）；没有就省略 refs。');
  out.push(
    '',
    '【活人感规则 · 尽量做到】',
    '· 长度分布：≥40% 的帖子正文 ≤25 字；约 30% 是 26~80 字；约 20% 是 81~200 字；最多 2 条长帖（200~400 字，只给考据党/长评）。回复大多 ≤20 字。',
    '· 允许瑕疵（每条随机 0~2 种）：错别字（后面跟「（打错了）」）、漏标点、连打「？？？」「！！！」、缩写（xs、笑死、yyds、awsl、破防、绷不住、（））、emoji。',
    '· 禁止 AI 腔：不要「总的来说」「整体来看」「不得不说」「作为读者」「值得一看」「综上所述」「堪称」「无疑是」；不要每条都分析剧情；不要排比、三连形容词；不要每条都礼貌客观。',
    '· 跑题与噪音：10%~20% 的帖子与剧情无关（水帖、求资源、晒谷、催更别的作品、版务）；至少 1 条 0 回复帖；允许整楼复读同一句（尖叫楼）。',
    '· 锚点：每条帖子必须引用本' + ctx.unit + '一个具体细节（台词/画面/动作/数字），写进 anchor 字段。',
    '· 立场梯度：真心吹的、阴阳怪气的、真骂的、无所谓的、只看 CP 的、只看脸的都要有；比例按作品热度（' + ctx.heatLabel + '）调整。',
    '· 点赞幂律：大多数帖子 <100 赞，热帖 500~5000 赞，不要均匀分布。',
    '· 串子 / 钓鱼帖不超过 10%，而且通常会被其他网友识破（「一眼串」「串子差不多得了」）。',
    '· 评论区要热闹：每条内容（LOFTER / X / AO3 / Pixiv）都要写够评论 / 回复（见各平台要求），有来有回——楼中楼用 replyTo 指向被回复的人，有玩梗、跑题、抬杠、催更、作者本尊回复；不要清一色礼貌夸奖。',
  );
  return out;
}

// 【输出】
export function promptOutput(schema) {
  return [
    '【输出】',
    '只输出一个 JSON 对象，不要 ```json 代码块，不要任何前后说明。结构：',
    schema,
  ];
}
