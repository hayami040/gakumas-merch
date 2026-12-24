// 篠澤広的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 清单的勾：手写的两笔，中间歇一口气
const TICK = '<svg viewBox="0 0 34 34" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M7.5 18.5C9.6 19.6 11.8 22.4 13.4 26"/><path pathLength="1" d="M13.4 26C16 18.4 21.4 10.4 29.6 5"/></g></svg>';

// 祝花换成她养的观叶植物：黑铁花架、白瓷盆、应援丝带是固定的，叶子一片一片按收齐的系列数长出来。都是自己画的，不是商品
const LINE = '#1d3b38', ROOT = [220, 560];
const HALF = 'C14 -30 58 -42 78 -8C84 4 88 16 88 28L46 29Q36 32 46 37L87 45C86 58 82 70 77 80L38 66Q29 69 37 75L71 91C64 103 56 113 48 121L28 100Q20 102 26 109L40 129C27 143 8 152 0 172';
const mirror = HALF.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${-x} ${y}`);
const BLADE = `M0 0${HALF}M0 0${mirror}`, VEINS = 'M0 2V160M0 22L62 6M0 22L-62 6M0 52L62 54M0 52L-62 54M0 84L52 98M0 84L-52 98';
// 每片：叶柄歪的角度、叶柄长、叶子大小、叶尖朝向（0 朝上，180 朝下）、前后、颜色。先后就是长出来的先后。
// 两边都给摆动留了约 3 厘米：左边是毛巾，右边是窗口的边
const LEAVES = [
  [-5, 345, .86, 170, 4, 1], [24, 250, .78, 152, 6, 0], [-25, 232, .78, -154, 6, 2], [13, 420, .76, 156, 1, 0], [-16, 394, .76, -160, 2, 1], [40, 160, .68, 144, 8, 2],
  [-41, 152, .68, -146, 8, 0], [5, 205, .68, 178, 9, 1], [18, 352, .7, 150, 3, 2], [-20, 324, .68, -152, 3, 0], [3, 480, .68, 174, 0, 2], [-14, 118, .58, -166, 10, 0]];
const GREEN = [['#2f8062', '#67b18f'], ['#3b9270', '#7cc4a0'], ['#28705a', '#5ba486']], YOUNG = ['#7cc48a', '#b9e3b4'];
const blade = (fill, vein) => `<path d="${BLADE}" fill="${fill}" stroke="${LINE}" stroke-width="4.5" stroke-linejoin="round"/><path d="${VEINS}" fill="none" stroke="${vein}" stroke-width="3" stroke-linecap="round"/>`;
function leafAt(i) {
  const [a, len, size, dir] = LEAVES[i], [x0, y0] = ROOT, r = a * Math.PI / 180, x = x0 + Math.sin(r) * len, y = y0 - Math.cos(r) * len;
  const bx = x0 + Math.sin(r * .35) * len * .62, by = y0 - Math.cos(r * .35) * len * .62;
  return {stem: `M${x0} ${y0}Q${bx.toFixed(1)} ${by.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`, tip: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${dir + 180}) scale(${size})`};
}
// 一片叶子（在原位、没摆的时候）最高到哪里，画布坐标
function leafTop(i) {
  const [a, len, size, dir] = LEAVES[i], t = (dir + 180) * Math.PI / 180, y0 = ROOT[1] - Math.cos(a * Math.PI / 180) * len, n = (HALF + mirror).match(/-?[\d.]+/g).map(Number);
  let top = y0; for (let k = 0; k < n.length; k += 2) top = Math.min(top, y0 + size * (n[k] * Math.sin(t) + n[k + 1] * Math.cos(t)));
  return top;
}
function leafSVG(i) {
  const {stem, tip} = leafAt(i), [fill, vein] = GREEN[LEAVES[i][5]];
  return `<g class="sway"><g class="grow"><path d="${stem}" fill="none" stroke="${LINE}" stroke-width="11" stroke-linecap="round"/><path d="${stem}" fill="none" stroke="#5a9c74" stroke-width="5.5" stroke-linecap="round"/>` +
    `<g transform="${tip}"><g class="blade">${blade(fill, vein)}<g class="young">${blade(...YOUNG)}</g></g></g></g></g>`;
}
// 鼠标碰的是这一层：盆、架子和每片叶子原位的轮廓，看不见，也不跟着摆，鼠标停在叶子边上不会一进一出
const HIT = '<path d="M130 540H310L286 700L322 888H118L154 700Z"/>' + LEAVES.map((l, i) => { const {stem, tip} = leafAt(i); return `<g class="hit-leaf"><path d="${stem}" stroke="none"/><path d="${stem}" class="hit-stem"/><path d="${BLADE}" transform="${tip}"/></g>` }).join('');
const STAND = `<g stroke="${LINE}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M150 706L118 888M290 706L322 888M220 712V880M136 800H304" fill="none" stroke-width="9"/><path d="M128 706H312" stroke-width="12"/></g>`;
const POT = `<g stroke="${LINE}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M136 556H304L286 690C285 697 280 700 273 700H167C160 700 155 697 154 690Z" fill="#fbfaf5"/><path d="M262 562H299L282 688C281 694 278 697 273 697H250Z" fill="#dfe6e3" stroke="none"/><path d="M130 540H310V562H130Z" fill="#fbfaf5"/>
<path d="M141 590H299L294 626H146Z" fill="#18a2b6"/><path d="M196 624L168 742L190 732L206 748L222 640Z" fill="#1593a6"/><path d="M226 640L240 744L257 730L278 738L250 622Z" fill="#18a2b6"/>
<path d="M222 608C196 570 158 566 150 584C144 600 148 632 160 640C178 646 204 632 222 608Z" fill="#2bb6c8"/><path d="M222 608C248 570 286 566 294 584C300 600 296 632 284 640C266 646 240 632 222 608Z" fill="#2bb6c8"/><path d="M204 606C188 598 172 598 162 604M240 606C256 598 272 598 282 604" fill="none" stroke-width="3"/><rect x="206" y="592" width="32" height="34" rx="8" fill="#18a2b6"/></g>`;

const R = 8.2, BX = 136, BY = 43.4;                        // 徽章排成 1、2、3、4，斜边和方巾的边平行
Gakumas.mount({
  data: IDOL,
  wall: {W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 134},
  sign: {box: [211, 6, 36, 22.2], svg: signSVG()},
  mark: () => TICK,
  swing: {k: 22, c: 2.4, kick: [48, 6, 0]},              // 慢而没力气，带不动邻居
  // 收齐一个系列：全员先抬到一半停住，歇一口气，再一起跳上去
  cheer: ({n}) => {
    const all = [...Array(n).keys()], up = 135 * Math.sqrt(.5);
    setTimeout(() => Gakumas.page.seats(all.map(i => [i, -135 * (1 - Math.SQRT1_2), 10])), up + 450);      // 从 5 像素处接着往上，不落回去
    return all.map(i => [i, 0, 5, 450]);
  },
  tape: 203.5,
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数]
  place: {
    'kuji3-d.hiro': [4, 4, 59], 'kuji6-d.hiro': [28.5, 4, 42], 'kuji4-d.china+hiro+ume+misuzu': [28.5, 48.5, 42], 'kuji6-f.hiro': [60.5, 3.5, 70.7], 'as219792.hiro': [132.4, 4, 36.9], 'kuji2-d.china+hiro': [147.6, 4, 42], 'kuji5-e.kotone+sumika+hiro': [179, 4, 42], 'as239302.hiro': [160, 49.5, 25.7], 'as219858.hiro': [98.5, 78.5, 21.1],
    'kuji1-o.hiro': [BX + .25, BY + .25, 7], 'kuji2-g.hiro': [BX - R, BY + R, 7.5], 'kuji3-f.hiro': [BX, BY + R, 7.5], 'as205102.hiro': [BX - R * 2, BY + R * 2, 7.5], 'as210360.hiro': [BX - R, BY + R * 2, 7.5], 'as219750.hiro': [BX, BY + R * 2, 7.5],
    'as229442.hiro': [BX - R * 3, BY + R * 3, 7.5], 'as232533.hiro': [BX - R * 2, BY + R * 3, 7.5], 'as239262.hiro': [BX - R, BY + R * 3, 7.5], 'as243351.hiro': [BX, BY + R * 3, 7.5],
    'kuji3-c.hiro': [4.5, 's', 21], 'kuji6-c.hiro': [15.5, 's', 21], 'kuji7-e.hiro': [30.5, 's', 20], 'as252305.hiro': [43.5, 's', 16.5], 'kuji7-g.hiro~a': [60, 's', 29.7], 'kuji7-g.hiro~b': [82.6, 's', 10], 'as201030.hiro': [89.6, 's', 17.5],
    // 七个小立牌也是做到一半歇一下：前四个、空一大格、后三个
    'kuji1-p.hiro': [102, 's', 9], 'kuji2-h.hiro': [110, 's', 9], 'kuji3-h.hiro': [117.8, 's', 9], 'kuji4-i.hiro': [126.5, 's', 9], 'kuji5-g.hiro': [151.2, 's', 9], 'kuji6-h.hiro': [158.8, 's', 9.5], 'kuji7-h.hiro': [166.9, 's', 9],
    'kuji4-e.hiro': [175.5, 's', 8], 'kuji3-g.hiro~a': [188, 's', 9], 'kuji3-g.hiro~b': [195.2, 's', 9],
    'kuji7-f.hiro': [14, 'h', 12.1], 'kuji3-e.hiro': [34, 'h', 13.1], 'kuji6-g.hiro': [47.9, 'h', 11.9], 'kuji1-m.hiro': [97.3, 'h', 10.5], 'kuji4-h.hiro': [120.8, 'h', 10.7], 'kuji2-f.hiro': [177.8, 'h', 11.3],
  },
  back: ['kuji6-f.hiro', 'as219858.hiro', 'kuji3-d.hiro', 'kuji6-d.hiro', 'kuji4-d.china+hiro+ume+misuzu', 'kuji5-e.kotone+sumika+hiro', 'kuji2-d.china+hiro', 'as219792.hiro', 'as239302.hiro',
    'kuji1-o.hiro', 'kuji2-g.hiro', 'kuji3-f.hiro', 'as205102.hiro', 'as210360.hiro', 'as219750.hiro', 'as229442.hiro', 'as232533.hiro', 'as239262.hiro', 'as243351.hiro'],
  setup(G) {
    const q = G.q, wait = (f, ms) => setTimeout(f, ms);

    // 打勾：点下去立刻算数，记号写到拐角歇一口气再写完。连着勾会越来越喘，歇一阵就缓过来
    const GASP = .45, MORE = .09, MOST = .8; let tired = 0, last = -1e9;
    G.on('mark', m => {
      if (!m.on) return;
      const now = performance.now(), gap = now - last; last = now;
      if (gap < 5000) tired++; else if (gap > 8000) tired = 0;
      m.box.style.setProperty('--gasp', (q.has('gasp') ? +q.get('gasp') : Math.min(MOST, GASP + MORE * tired)).toFixed(2) + 's');
    });

    // 植物：叶数＝3＋已收齐的系列数，最多 12 片
    const total = () => Math.min(LEAVES.length, 3 + G.feted().length);
    const plant = document.createElement('button');
    plant.className = 'prop plant'; plant.setAttribute('aria-label', '观叶植物');
    const order = LEAVES.map((l, i) => i).sort((a, b) => LEAVES[a][4] - LEAVES[b][4]);
    plant.innerHTML = `<svg aria-hidden="true"><g>${STAND}<ellipse cx="220" cy="546" rx="80" ry="12" fill="#5a4638"/><g class="tree">${order.map(i => leafSVG(i)).join('')}</g>${POT}<g class="hit" fill="none">${HIT}</g></g></svg>`;
    G.layer(plant, 'front');
    // 按钮的框只包住植物现在这么高（键盘走到它时，镜头和框都照这个来），画的时候整体往左上挪同样多
    const svg = plant.firstElementChild, fit = () => {
      const top = Math.floor(Math.min(...LEAVES.slice(0, n).map((l, i) => leafTop(i)))) - 14, h = 894 - top;
      svg.setAttribute('viewBox', `0 0 380 ${h}`); svg.firstElementChild.setAttribute('transform', `translate(-32 ${-top})`); G.put(plant, 210.2, 46.6 + top / 10, 38, h / 10);
    };
    G.on('layout', fit);
    const tree = plant.querySelector('.tree'), at = `${ROOT[0]}px ${ROOT[1]}px`; tree.style.transformOrigin = at;
    const leaf = []; [...plant.querySelectorAll('.sway')].forEach((g, j) => { leaf[order[j]] = {g, grow: g.querySelector('.grow'), blade: g.querySelector('.blade'), young: g.querySelector('.young')} });
    leaf.forEach((l, i) => { l.grow.style.transformOrigin = at; l.blade.style.transformOrigin = '0 0'; l.bend = G.spring(l.g, {k: 12 - i % 3 * .8, c: 2.4, at}) });
    const hits = [...plant.querySelectorAll('.hit-leaf')], fixed = q.has('leaves') || q.has('grow');
    // 已经当面长出来的叶数记着。在别的页面上凑齐的系列，打开这一页时扣掉 G.owed()，等画面站定再当面长
    const initLeaves = Math.min(LEAVES.length, 3 + Math.max(0, G.feted().length - G.owed()));
    let n = q.has('leaves') ? Math.max(1, Math.min(LEAVES.length, +q.get('leaves') || 3)) : Math.min(total(), G.store.get('leaves', initLeaves)), busy = false;
    const keep = () => { if (!fixed) G.store.set('leaves', n) };
    if (n === total()) keep();
    const paint = () => leaf.forEach((l, i) => {
      l.g.style.display = hits[i].style.display = i < n ? '' : 'none';
      l.young.style.opacity = i === n - 1 && n > 3 ? 1 : 0;                                 // 最新的一片是嫩绿的
    });
    paint();

    // 碰到它：叶子慢半拍地低头再抬起，一片比一片慢一点
    // 还低着头的那片不再推，推的力也不叠加：连着碰，幅度不会越来越大
    const push = LEAVES.map(l => (l[0] < 0 ? -1 : 1) * 24 * Math.min(1, 330 / (l[1] + 80)));      // 柄越长推得越轻，叶尖挪的距离差不多
    const nod = () => {
      if (busy || G.calm) return;
      for (let i = 0; i < n; i++) wait(() => { const b = leaf[i].bend, v = push[i]; if (b.a * Math.sign(v) < 1) b.hit(v - b.v) }, 90 + i % 3 * 130);
    };
    plant.addEventListener('mouseenter', nod); plant.addEventListener('focus', () => wait(() => G.seen(plant, nod), 0));      // 晚一拍：等底座先把镜头派出去，不然只露出一点点时会当场就演
    plant.addEventListener('click', nod);

    // 收齐一个系列回到墙面：冒一片新叶。展到六成（叶柄和叶子两层缩放乘起来，叶宽是长成后的六成），整棵往下一沉，歇一口气，再展完
    function sprout(to) {
      const from = n; n = to; paint(); fit(); if (from >= to) return;
      if (from > 3) G.play(leaf[from - 1].young, [{opacity: 1}, {opacity: 0}], {ms: 1100, ease: 'linear', cut: 'rush'});      // 上一片嫩叶转成深绿
      const T1 = 1100, SINK = 260, REST = 500, T2 = 1400, ms = T1 + SINK + REST + T2, a = T1 / ms, b = (T1 + SINK) / ms, c = (T1 + SINK + REST) / ms, slow = 'cubic-bezier(.2,.5,.2,1)';
      const tip = (LEAVES[to - 1][0] < 0 ? -1.5 : 1.5) + 'deg';                              // 往新叶那一边沉
      busy = true;
      for (let i = from; i < to; i++) {
        G.play(leaf[i].grow, [{scale: '.12', easing: G.E.move}, {scale: '.84', offset: a, easing: 'linear'}, {scale: '.84', offset: c, easing: slow}, {scale: '1'}], {ms, ease: 'linear', cut: 'rush'});
        G.play(leaf[i].blade, [{scale: '.1 .6', easing: G.E.move}, {scale: '.72 .9', offset: a, easing: 'linear'}, {scale: '.72 .9', offset: c, easing: slow}, {scale: '1 1'}], {ms, ease: 'linear', cut: 'rush'});
      }
      G.play(tree, [{rotate: '0deg'}, {rotate: '0deg', offset: a, easing: G.E.move}, {rotate: tip, offset: b, easing: 'linear'}, {rotate: tip, offset: c, easing: slow}, {rotate: '0deg'}], {ms, ease: 'linear', cut: 'rush', done: () => { busy = false; keep() }});
    }
    G.on('done', () => sprout(Math.max(n, total())));
    // 上次没等它长完就走了：回到墙面、站定以后补上（等底座的 done 先来）
    G.on('still', s => { if (!fixed && s.view === 'wall' && !G.near && n < total()) wait(() => { if (G.visible() && !G.near) sprout(total()) }, s.from === 'enter' ? 2000 : 200) });
    if (q.has('grow')) G.on('still', s => { if (s.from === 'enter') sprout(Math.min(LEAVES.length, n + 1)) });      // 调试：打开就长一片
  },
});
