// 十王星南的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 供着ことね周边的台子：自己画的，不是商品。单位 0.1 厘米，左上角对着墙上的 (ALT.x, ALT.y)
const ALT = {x: 27.8, y: 101, w: 62.4, h: 35};
const altarSVG = () => {
  const L = '#5f3a17', px = c => ((c - ALT.x) * 10).toFixed(0), py = c => ((c - ALT.y) * 10).toFixed(0);
  const tier = (x, y, w, h) => {                                        // 一级：垂下来的布、打褶、金边波浪、上面的板
    const n = Math.round(w / 7.5), s = w / n; let folds = '', swag = `M${px(x)} ${py(y + 1.6)}`;
    for (let i = 0; i < n; i++) swag += `Q${px(x + (i + .5) * s)} ${py(y + 5.6)} ${px(x + (i + 1) * s)} ${py(y + 1.6)}`;
    for (let i = 0; i < n * 3; i++) folds += `<path d="M${px(x + (i + .55) * s / 3)} ${py(y + 1)}H${px(x + (i + 1) * s / 3)}V${py(y + h)}H${px(x + (i + .55) * s / 3)}Z" fill="${i % 3 == 1 ? '#f1e4ca' : '#f7eedb'}"/>`;
    return `<path d="M${px(x)} ${py(y + 1)}H${px(x + w)}V${py(y + h)}H${px(x)}Z" fill="#fffdf6"/>${folds}` +
      `<path d="M${px(x)} ${py(y + 1)}H${px(x + w)}V${py(y + h)}H${px(x)}Z" fill="none" stroke="${L}" stroke-width="3.2" stroke-linejoin="round"/>` +
      `<path d="${swag}V${py(y + 1)}H${px(x)}Z" fill="#fffdf6" stroke="${L}" stroke-width="10" stroke-linejoin="round"/><path d="${swag}V${py(y + 1)}H${px(x)}Z" fill="#fffdf6" stroke="#f0b93a" stroke-width="5.5" stroke-linejoin="round"/>` +
      `<rect x="${px(x - .8)}" y="${py(y)}" width="${(w + 1.6) * 10}" height="17" rx="4" fill="#f6d584" stroke="${L}" stroke-width="3.2"/>`;
  };
  // 正中垂下来的一条，橙底金边，上面是她签名里的那颗星
  const cx = 59, r = 9, top = 110.4, bot = 131.5, run = `M${px(cx - r)} ${py(top)}V${py(bot - 4)}L${px(cx)} ${py(bot)}L${px(cx + r)} ${py(bot - 4)}V${py(top)}Z`, star = [[8.2, -.6], [-9, 9], [2.3, -7.8], [7.6, 8.8], [-8.2, 0]].map(p => `${px(cx + p[0] * .62)} ${py(119.6 + p[1] * .62)}`).join('L');
  const runner = `<path d="${run}" fill="#f0903a" stroke="${L}" stroke-width="3.2" stroke-linejoin="round"/><path d="M${px(cx - r + 1.1)} ${py(top)}V${py(bot - 4.8)}L${px(cx)} ${py(bot - 1.3)}L${px(cx + r - 1.1)} ${py(bot - 4.8)}V${py(top)}" fill="none" stroke="#ffd978" stroke-width="4"/><path d="M${star}Z" fill="none" stroke="#fff3cf" stroke-width="6" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 ${ALT.w * 10} ${ALT.h * 10}" aria-hidden="true">${tier(50, 101.7, 18, 5)}${tier(38, 105.2, 42, 5)}${tier(29, 108.7, 60, 26.8)}${runner}</svg>`;
};
const STAR = () => '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M26.4 11.5L2 26L18 2L25.6 25.8L3.2 13.2L24 12.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const TOWEL = 'as219858.kotone', ALTAR = ['as239262.kotone', 'as218678.kotone', 'as252305.kotone', 'as218679.kotone', 'as219750.kotone'];   // 台上的五件，左右对称

Gakumas.mount({
  data: IDOL,
  wall: {W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 134},
  shelves: [{y: 101.5, x: 50, w: 18}, {y: 105, x: 38, w: 42}, {y: 108.5, x: 29, w: 60}],
  sign: {box: [223, 3, 24, 24], svg: signSVG()},
  mark: STAR,
  swing: {k: 40, c: 3.2, kick: [80, 12, 0]},
  tape: 90.6,
  // 观众席：从左到右一级一级升高，停一停，一起落下
  cheer: ({n}) => { const up = h => 135 * Math.sqrt(h / 10), H = i => 4 + 10 * i / (n - 1), step = 62, drop = (n - 1) * step + up(14) + 400; return Array.from({length: n}, (_, i) => [i, i * step, H(i), drop - i * step - up(H(i))]) },
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数, {shelf: 第几段架子}]
  // 都照从左到右写：键盘 Tab 的先后就是这里的先后（back 里的排在前面）。架上架下混着写，走近后按 Tab 镜头不用来回跑
  // 小立牌倒着排（Part7 在最左）：两件之间的空隙一律 1.9 厘米，两头离徽章和旗架一样远。挂件照供台的样子，两三件一组，三件的大的居中
  place: {
    'as241005.sena': [2, 32.6, 72.8], 'as219858.kotone': [4, 11, 21.1, {rot: 1.5}], 'kuji2-d.kotone+sena': [44.2, 38.5, 42], 'as219764.sena': [91.5, 37, 42],
    'kuji1-l.sena': [125.5, 4, 100], 'kuji6-d.sena': [191, 4, 42], 'kuji5-e.temari+tsubame+mao+sena': [191, 48.6, 42], 'kuji3-d.sena': [224.4, 30, 59],
    'kuji4-h.sena': [5, 'h', 10.26], 'kuji5-f.sena': [8, 's', 6.4], 'kuji7-f.sena': [12.8, 'h', 11.89], 'as239262.kotone': [29.4, 's', 7.5, {shelf: 3}], 'as218678.kotone': [39.3, 's', 16.55, {shelf: 2}],
    'as252305.kotone': [52.8, 's', 16.5, {shelf: 1}], 'as218679.kotone': [70.2, 's', 16.55, {shelf: 2}], 'as219750.kotone': [81.1, 's', 7.5, {shelf: 3}], 'as219708.sena': [94, 's', 15.75], 'as219778.sena': [100, 'h', 10.4],
    'bsp2822803.sena': [103.4, 's', 22], 'kuji1-m.sena': [106.7, 'h', 10.5], 'as252305.sena': [112.4, 's', 16.5], 'kuji3-e.sena': [119.3, 'h', 13.1], 'kuji1-o.sena': [126, 's', 7],
    'kuji2-g.sena': [134.4, 's', 7.5], 'kuji3-f.sena': [143.3, 's', 7.5], 'kuji2-f.sena': [150.3, 'h', 11.57], 'as205102.sena': [152.2, 's', 7.5], 'kuji7-d.sena': [158.2, 'h', 13.78],
    'as219750.sena': [161.1, 's', 7.5], 'kuji6-g.sena': [168.3, 'h', 11.97], 'as232533.sena': [170, 's', 7.5], 'as243351.sena': [178.9, 's', 7.5], 'kuji7-h.sena': [190.65, 's', 9],
    'kuji6-h.sena': [197.08, 's', 9.5], 'kuji5-g.sena': [203.62, 's', 9], 'as210474.sena': [200.8, 'h', 11.2], 'kuji4-i.sena': [208.83, 's', 9], 'kuji3-h.sena': [214.3, 's', 9],
    'as229507.sena': [213.7, 'h', 12.1], 'kuji2-h.sena': [221.28, 's', 9], 'kuji1-p.sena': [227.83, 's', 9], 'kuji7-e.sena': [236.6, 's', 20],
  },
  back: ['as241005.sena', 'as219858.kotone', 'kuji2-d.kotone+sena', 'as219764.sena', 'kuji1-l.sena', 'kuji6-d.sena', 'kuji5-e.temari+tsubame+mao+sena', 'kuji3-d.sena'],
  setup(G) {
    const q = G.q, calm = G.calm, altar = G.layer('prop altar', 'front'); altar.innerHTML = altarSVG();
    const towel = G.piece(TOWEL), row = ALTAR.map(G.piece);

    // 位置和角度交给过渡：中途改主意就从当前位置接着走
    const move = (o, ms, ease, x, y, r) => { const s = o.im.style; s.transition = ms ? `translate ${ms}ms ${ease},rotate ${ms}ms ${ease}` : 'none'; s.translate = `${x * G.u}px ${-y * G.u}px`; s.rotate = r + 'deg' };

    // 加油毛巾：平时松松地低着、歪着。有人坐到ことね的位子上就一下子举高拉正，人一走赶紧放下
    const REST = [0, 1.5], UP = [6, 0], TOUCH = [1, 0], why = new Set();
    let pose = REST, tt = [];
    function towelTo(p, ms, ease) { pose = p; move(towel, ms, ease, 0, p[0], p[1]) }
    function act() {
      const p = why.has('seat') || why.has('show') ? UP : why.has('touch') ? TOUCH : REST; if (p === pose) return;
      if (p === UP) towelTo(p, 320, 'cubic-bezier(.2,.9,.2,1)'); else if (pose === UP) towelTo(p, 140, G.E.ack); else towelTo(p, p === TOUCH ? G.T.ack : G.T.small, p === TOUCH ? G.E.ack : 'cubic-bezier(.2,.6,.1,1)');
    }
    const cheer = on => { why[on ? 'add' : 'delete']('show'); act() }, stopShow = () => { tt.forEach(clearTimeout); tt = []; cheer(false) };
    const party = all => { stopShow(); const t = all ? 0 : 360; tt = [setTimeout(cheer, t, true), setTimeout(cheer, t + 1220, false)] };      // 收齐一个系列：举起来，停 0.9 秒，放下
    G.on('seat', s => { if (s.slug === 'kotone') { why[s.on ? 'add' : 'delete']('seat'); act() } });

    // 台上的：碰到就拿起一厘米，移开时轻轻放回去，落地不晃；放好以后对面那件也跟着重新落座一次，左右要一样高
    const SET = 'cubic-bezier(.2,.6,.1,1)', held = new Set(); let mate = [], keyed = null, keyT;
    const lift = (o, cm) => move(o, G.T.ack, G.E.ack, 0, cm, 0), set = o => move(o, G.T.small, SET, 0, 0, 0);
    function hold(o, on) {
      if (calm) return;
      if (o === towel) { why[on ? 'add' : 'delete']('touch'); act(); return }
      const i = row.indexOf(o); if (i < 0 || on === held.has(o)) return;      // 已经放下的，鼠标移开、焦点走开时不再放第二次
      mate.forEach(clearTimeout); mate = []; row.forEach(e => { if (e !== o && !held.has(e) && e.up) { e.up = false; set(e) } });
      if (on) { held.add(o); lift(o, 1); return }
      held.delete(o); set(o);
      const m = row[row.length - 1 - i]; if (m === o) return;
      mate = [setTimeout(() => { if (!held.has(m)) { m.up = true; lift(m, .8) } }, G.T.small + 120), setTimeout(() => { if (!held.has(m) && m.up) { m.up = false; set(m) } }, G.T.small + 120 + G.T.ack)];
    }
    G.on('hover', h => { if (h.on && h.piece === keyed) clearTimeout(keyT); hold(h.piece, h.on) });
    // 键盘走到它身上：举一下就放下，不一直举着。走到跟前站定以后，手里的也放下（毛巾一样）
    for (const o of row.concat(towel)) {
      o.b.addEventListener('focus', () => {
        if (!o.b.matches(':focus-visible')) return; clearTimeout(keyT); keyed = o;
        G.seen(o.b, () => { if (keyed !== o || document.activeElement !== o.b) return; hold(o, true); keyT = setTimeout(hold, G.T.ack + 200, o, false) });      // 走近后镜头要先挪过去：等到了才举，不在画面外举完
      });
      o.b.addEventListener('blur', () => { if (keyed === o) { clearTimeout(keyT); keyed = null; hold(o, false) } });
    }
    const drop = () => row.concat(towel).forEach(o => hold(o, false));
    G.on('still', s => { if (s.from === 'near') drop() });
    G.on('pan', drop); G.on('far', drop);                                   // 用方向键、滚轮把画面挪开，或者退后：鼠标没动，浏览器不会说“移开了”，这里自己放下

    // 刚从ことね的页面过来：毛巾还举着，台上刚被动过；0.9 秒后赶紧放下，再一件件摆回正中。
    // 从她的清单点过来时先看到的是清单，墙被盖着：先不演，等第一次看到墙再被撞见（seen）
    const caught = G.from === 'kotone' && !calm, off = [[-1, -4], [.9, 3], [-.9, -2.5], [.9, 3], [1, 4]]; let fresh = caught, seen = false, after = null;
    if (caught) { why.add('show'); pose = UP }
    const tidy = () => {
      if (!fresh) return; fresh = false; cheer(false); row.forEach((o, i) => setTimeout(() => { if (!held.has(o)) move(o, G.T.small, SET, 0, 0, 0) }, 60 * i));
      if (after) { tt = [setTimeout(after, 900)]; after = null }                 // 收齐的庆祝排在后面，不和这一段撞上
    };
    const cut = () => { after = null; tidy(); stopShow() };                     // 走近、去清单：马上收好
    G.on('still', s => { if (fresh && s.view === 'wall') { seen = true; setTimeout(tidy, s.from === 'enter' ? 600 : 500) } });
    G.on('near', cut); G.on('view', v => { if (v === 'list' && (seen || !fresh)) cut() });
    G.on('done', d => { if (calm) return; if (fresh) after = () => party(d.all); else party(d.all) });

    G.on('layout', () => {
      G.put(altar, ALT.x, ALT.y, ALT.w, ALT.h); move(towel, 0, '', 0, pose[0], pose[1]);
      row.forEach((o, i) => { if (fresh) move(o, 0, '', off[i][0], 0, off[i][1]); else if (!held.has(o)) move(o, 0, '', 0, 0, 0) });
    });

    // 调试：?towel=1 毛巾一直举着；?done=1 演一次收齐；?lift=0～4 拿起台上第几件再放下
    if (q.has('towel') || q.has('done') || q.has('lift')) G.on('still', s => {
      if (s.from !== 'enter') return;
      if (q.has('towel')) { why.add('seat'); act() }
      if (q.has('done')) setTimeout(party, 700, true);
      if (q.has('lift')) { const o = row[+q.get('lift') || 0]; setTimeout(hold, 700, o, true); setTimeout(hold, 1700, o, false) }
    });
  },
});
