// 读者反响 · 语料库分平台文件 —— LOFTER 词条
// 说明：每个词条都保留完整 platforms 数组，文件只是按「主平台」物理归置，便于分平台维护。
import { e } from './core.js';

export default {
  netSlang: [
    e('太太', '对同人创作者的尊称', '「太太饿饿饭饭」', 'safe', ['lofter', 'radish']),
    e('产粮', '创作同人作品', '「太太产粮了」', 'safe', ['lofter', 'radish']),
    e('粮', '同人作品 / 内容', '「没粮吃了」', 'safe', ['lofter', 'radish']),
    e('OOC', 'Out Of Character，角色崩人设', '「这篇有点 OOC，预警一下」', 'safe', ['lofter', 'ao3']),
    e('私设', '作者自己的设定改编', '「私设男主怕黑」', 'safe', ['lofter', 'ao3']),
    e('画手 / 写手', '画画 / 写文的人', '「画手太太太强了」', 'safe', ['lofter', 'radish']),
    e('触手', '画画很厉害的人（夸）', '「太太是触手吧」', 'safe', ['lofter', 'pixiv']),
    e('大触', '同「触手」，画技高超', '「大触下凡」', 'safe', ['lofter', 'pixiv']),
  ],
  fandom: [
    e('太太', '对同人画手 / 写手的尊称', '「太太产粮了！」', 'safe', ['lofter', 'x', 'radish']),
    e('产粮', '创作同人文 / 图', '「太太深夜产粮」', 'safe', ['lofter', 'x', 'radish']),
    e('粮', '同人作品（文 / 图）', '「有粮了，快去看」', 'safe', ['lofter', 'radish']),
    e('磕 / kswl', '「嗑死我了」，嗑 CP 嗑到上头', '「kswl 这对锁死」', 'safe', ['lofter', 'radish', 'x']),
    e('OOC', 'Out Of Character，角色性格走样', '「轻微 OOC 预警」', 'safe', ['lofter', 'ao3', 'radish']),
    e('私设', '同人作者自己的二设', '「私设如山，注意避雷」', 'safe', ['lofter', 'radish']),
    e('原作向', '贴合原作设定的同人', '「原作向，放心食用」', 'safe', ['lofter', 'ao3']),
    e('HE / BE', '好结局 / 坏结局', '「预警：BE，慎入」', 'safe', ['lofter', 'radish', 'x']),
    e('清水', '无性描写的同人', '「清水小甜饼」', 'safe', ['lofter', 'ao3']),
    e('开车 / 肉', '有性描写的同人', '「这篇开车预警」', 'edgy', ['lofter', 'x', 'radish']),
    e('拉灯', '性描写到关键处省略（灯一黑就第二天）', '「拉灯文学」', 'edgy', ['lofter', 'radish']),
    e('腿肉', '自己产的同人粮（自产自销）', '「自割腿肉」', 'safe', ['lofter', 'radish']),
    e('摸鱼', '不认真画 / 随手涂的图', '「上课摸鱼画了一张」', 'safe', ['lofter', 'pixiv', 'radish']),
    e('线稿 / 上色', '只勾线 / 已上色的图', '「先放线稿，上色后发」', 'safe', ['lofter', 'pixiv']),
    e('无料', '无偿 / 免费的同人周边或图', '「无料发放中」', 'safe', ['lofter', 'pixiv', 'radish']),
  ],
};
