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
