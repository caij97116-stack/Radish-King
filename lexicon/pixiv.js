// 读者反响 · 语料库分平台文件 —— Pixiv 词条
// 说明：每个词条都保留完整 platforms 数组，文件只是按「主平台」物理归置，便于分平台维护。
import { e } from './core.js';

export default {
  fandom: [
    e('色气', '有性张力但不出格', '「这张图色气拉满」', 'edgy', ['pixiv', 'lofter', 'x']),
  ],
  abstract: [
    e('www', '日式网络笑（笑う）', '「www 草」', 'safe', ['pixiv', 'radish', 'x']),
  ],
};
