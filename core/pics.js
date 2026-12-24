/* 墙上每一片用多大的图：看整面墙用小图（tools/small.py 出的三档），走近了才换原图。只由指挥改。
   放在 small.js 后面、core.js 前面。图等 page.js 摆墙的时候才开始取，不提前：试过一到就取，网慢时图和脚本抢网速，第一帧反而晚两秒多。
   small.js 里 window.SMALL = {W, VIEW, of: {片名: [原图宽, 原图高, 图高对应的厘米, 有哪几档小图, 原图路径]}}。没有这份数据的片，底座照旧直接用原图。 */
(function () {
'use strict';
const TIERS = [5, 9, 15], GAIN = 1.25;                    // 每厘米几个像素；和 tools/small.py 里的一样
const NAV = 88;                                           // 底部那一排的高（core.css 里 main 的 bottom）
const S = window.SMALL || {W: 250, VIEW: 138, of: {}}, dpr = () => devicePixelRatio || 1;
// 差多少还看不出来：三倍屏的像素很细，差三成也看不出；普通屏和两倍屏一成
const slack = () => dpr() > 2 ? 1.3 : 1.12;
// 这一片有哪几张图，从小到大 [[高多少像素, 路径]…]，最后一张是原图
function sizes(of, k) {
  const [, h, cm, mask, src] = of[k], a = TIERS.flatMap((t, i) => mask >> i & 1 ? [[t * cm * GAIN < h ? Math.round(t * cm) : h, `img/w${t}/${k}.webp`]] : []);
  return a.concat([[h, src || `img/${k}.webp`]]);
}
// 画面上要 need 个像素高，用第几张。都不够清楚时：走近了（close）用原图；看整面墙用最大的那张，和原图一样大的小图优先
function which(a, need, close) {
  const i = a.findIndex(v => v[0] * slack() >= need); if (i >= 0) return i;
  return close ? a.length - 1 : a.findIndex(v => v[0] >= a[a.length - 1][0]);
}
const scale = s => Math.min(innerWidth / s.W, (innerHeight - NAV) / s.VIEW) * dpr();      // 看整面墙时，一厘米占几个真实像素
const list = k => S.of[k] && sizes(S.of, k);

window.Pics = {
  // 开始取看整面墙用的那张：{im, i 现在是第几张, a 有哪几张, w 和 h 是原图的宽高}；没有小图数据的返回空
  take(k) {
    const a = list(k); if (!a) return null;
    const i = which(a, scale(S) * S.of[k][2]), im = new Image(); im.decoding = 'sync'; im.src = a[i][1];
    return {im, i, a, w: S.of[k][0], h: S.of[k][1]};
  },
  which,
  thumb: p => { const m = window.SMALL && /^img\/([^/]+)\.webp$/.exec(p); return m ? `img/l/${m[1]}.webp` : p },      // 清单里的一格：items.js 给的是原图，就换成专门缩好的那张
  plan: s => Object.keys(s.of).map(k => { const a = sizes(s.of, k); return a[which(a, scale(s) * s.of[k][2])][1] }),      // 别人那面墙（她的 SMALL）一打开要用的图，换人前先取
};
})();
