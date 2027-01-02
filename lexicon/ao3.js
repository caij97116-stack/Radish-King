// 读者反响 · 语料库分平台文件 —— AO3 词条
// 说明：每个词条都保留完整 platforms 数组，文件只是按「主平台」物理归置，便于分平台维护。
import { e } from './core.js';

export default {
  fandom: [
    e('PWP', 'Plot? What Plot? 纯车无剧情', '「PWP 文」', 'edgy', ['ao3', 'lofter']),
    e('Slow burn', '慢热、感情线极慢推进', '「slow burn 我磕死」', 'safe', ['ao3', 'lofter']),
    e('Hurt/Comfort', '虐后治愈', '「Hurt/Comfort 预警」', 'safe', ['ao3', 'lofter']),
    e('Dead dove', '「死鸽子」：警告标签即内容，别点进来又说没预警', '「Dead Dove: Do Not Eat」', 'edgy', ['ao3']),
  ],
};
