// 姫崎莉波的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 墙上的东西是用裁缝珠针别上去的；针插、线轴、胸花、针脚都是自己画的，不是商品。
// 依据只有官方特长“裁縫・手芸”一栏，只当视觉母题用，不暗示剧情（见 research/idols/rinami.md）
const INK = '#5a2436', THREAD = '#b13a60';
const el = (html, cls) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d };

// 珠针：一颗圆头，一小截针身。画的是从左上角斜着别进来的那一颗，针尖停在商品的角上，不进商品图；别的角转过去用
const BEAD = ['#fff6ec', '#c4446c', '#f0a9be'];
const pinSVG = c => `<i><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 8L15.6 15.6" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path d="M8 8L15 15" stroke="#e9e6ea" stroke-width="1.2" stroke-linecap="round"/><circle cx="6" cy="6" r="4.6" fill="${c}" stroke="${INK}" stroke-width="1.2"/><circle cx="4.7" cy="4.6" r="1.2" fill="#fff" opacity=".8"/></svg></i>`;

// 胸花：两层打褶的缎带围着一颗扣子。飘带分两节，各自能弯
const ring = (r, d, n) => { let p = ''; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + .5) / n * 6.2832, c = (i + 1) / n * 6.2832, q = (t, k) => `${(60 + Math.cos(t) * k).toFixed(1)} ${(44 + Math.sin(t) * k).toFixed(1)}`; p += (i ? '' : `M${q(a, r - d)}`) + `Q${q(b, r + d)} ${q(c, r - d)}` } return p + 'Z' };
const folds = (r0, r1, n) => { let p = ''; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; p += `M${(60 + Math.cos(a) * r0).toFixed(1)} ${(44 + Math.sin(a) * r0).toFixed(1)}L${(60 + Math.cos(a) * r1).toFixed(1)} ${(44 + Math.sin(a) * r1).toFixed(1)}` } return p };
const TAILS = [[15, '#e58fab', '#fff6ec'], [-17, '#fff6ec', '#e58fab'], [-1, '#c4446c', '#f6c9d6'], [31, '#fff6ec', '#c4446c'], [-33, '#e58fab', '#fff6ec']];   // 每条的角度、颜色、中间那道线
const tail = ([, c, s]) => `<g class="drop"><g class="up"><path d="M52 50V102H68V50Z" fill="${c}"/><path d="M52 50V102M68 50V102" stroke="${INK}" stroke-width="1.6"/><path d="M60 50V102" stroke="${s}" stroke-width="2.4"/><g class="lo"><path d="M52 99V145L60 137L68 145V99Z" fill="${c}"/><path d="M52 99V145L60 137L68 145V99" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M60 99V136" stroke="${s}" stroke-width="2.4"/></g></g></g>`;
const ROSE = `<svg viewBox="0 0 120 180" aria-hidden="true"><g class="all"><path class="end" fill="none" stroke="${THREAD}" stroke-width="2.2" stroke-linecap="round"/><g class="tails"></g><path d="${ring(38.5, 3.4, 18)}" fill="#e58fab" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="${folds(20, 34, 18)}" stroke="#b9607d" stroke-width="1.3"/><path d="${ring(25.5, 2.6, 14)}" fill="#fff6ec" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="${folds(12, 22, 14)}" stroke="#dcb9a8" stroke-width="1.2"/><circle cx="60" cy="44" r="13" fill="#c4446c" stroke="${INK}" stroke-width="1.6"/><circle cx="60" cy="44" r="9.4" fill="none" stroke="#8f2c4c" stroke-width="1.2"/><path d="M56.6 40.6L63.4 47.4M63.4 40.6L56.6 47.4" stroke="#fff6ec" stroke-width="1.8" stroke-linecap="round"/></g></svg>`;

// 针插（插着几颗备用的珠针）、线轴、别徽章的宽缎带、针
const spare = (x, y, a, l, c) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0V${-l}" stroke="${INK}" stroke-width="2.6"/><path d="M0 0V${-l}" stroke="#e9e6ea" stroke-width="1.1"/><circle cy="${-l - 3}" r="4.2" fill="${c}" stroke="${INK}" stroke-width="1.2"/></g>`;
const CUSHION = `<svg viewBox="0 0 100 100" aria-hidden="true">${spare(26, 52, -24, 20, BEAD[2])}${spare(41, 46, -7, 26, BEAD[0])}${spare(58, 46, 6, 19, BEAD[1])}<g class="kept"><g transform="translate(74 52) rotate(30)"><path d="M0 0L-1.7 -34Q0 -38 1.7 -34Z" fill="#e9e6ea" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/><path d="M0 -34C10 -42 14 -26 10 -18C6 -8 16 -6 15 4" fill="none" stroke="${THREAD}" stroke-width="1.8" stroke-linecap="round"/></g></g><path d="M50 42C76 40 95 50 95 70C95 88 78 97 50 97C22 97 5 88 5 70C5 50 24 40 50 42Z" fill="#cd5a7c" stroke="${INK}" stroke-width="2.2"/><path d="M50 43C36 50 29 62 29 73C29 84 35 92 42 96M50 43C64 50 71 62 71 73C71 84 65 92 58 96M50 43C24 45 13 58 12 78M50 43C76 45 87 58 88 78" fill="none" stroke="#93304f" stroke-width="1.8"/><path d="M50 38C46 44 38 44 33 49C41 50 45 48 50 52C55 48 59 50 67 49C62 44 54 44 50 38Z" fill="#7f9a72" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const spool = c => `<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M7 8H33V44H7Z" fill="${c}"/><path d="M7 14L33 11M7 20L33 17M7 26L33 23M7 32L33 29M7 38L33 35M7 43L33 41" stroke="${INK}" stroke-width="1" opacity=".45"/><path d="M7 8V44M33 8V44" stroke="${INK}" stroke-width="1.8"/><rect x="2" y="1.5" width="36" height="7.5" rx="2.4" fill="#e6c49a" stroke="${INK}" stroke-width="1.8"/><rect x="2" y="43" width="36" height="7.5" rx="2.4" fill="#e6c49a" stroke="${INK}" stroke-width="1.8"/></svg>`;
const BAND = `<svg viewBox="0 0 100 900" aria-hidden="true"><path d="M2 2H98V896L50 862L2 896Z" fill="#fffaf2" stroke="${INK}" stroke-width="2"/><path d="M9 8V880M91 8V880" stroke="${THREAD}" stroke-width="2.6" stroke-dasharray="12 7" stroke-linecap="round"/></svg>`;
const NEEDLE = `<svg viewBox="0 0 60 20" aria-hidden="true"><path d="M1 10C1 6.6 6 6.4 10 6.8L58 10.4L10 13.2C6 13.6 1 13.4 1 10Z" fill="#f1eff2" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><path d="M6 10H11" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></svg>`;
// 清单的记号：签名里最后那一笔连出来的心。“有”填上一层淡色，“想要”只有线
const heart = kind => `<svg viewBox="654 595 42 47" aria-hidden="true">${kind === 'have' ? '<path d="M674 608.5C669 603 661.5 607 661 614.5C660.6 623 670 625 683 620.6C688 614 690 603 683.6 601C679 600.4 676 605 674 608.5Z" fill="currentColor" opacity=".22"/>' : ''}<path d="M693 615C681 622.5 668 625.5 663 621.8C659 618 662 607.4 668.6 605.2C672 604.4 674.4 607 673.4 612C674.6 606.6 679.6 600.8 684 601.2C690 602 689 612.4 684.6 620.4C680 628.6 672 636.6 663 641" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// 上次来时已经庆祝过几个系列（底座一开始就会把在别人页面上凑齐的也算进去，所以要在 mount 之前先看一眼）
const FETED = (() => { try { const a = JSON.parse(localStorage.getItem('gakumas-rinami-feted')); return Array.isArray(a) ? a.length : null } catch (e) { return null } })();
const SHELF = 116, SEAM = SHELF + 1.05;                                     // 针脚走在架子面上，在挂钩上面，不压挂钩
Gakumas.mount({
  data: IDOL,
  wall: {W: 256, H: 150, VIEW: 142, SHELF, FLOOR: 138},
  sign: {box: [17, 4, 37, 23.8], svg: signSVG()},
  mark: heart,
  swing: {k: 32, c: 2.8, kick: [70, 18, 6]},
  tape: 153.5,
  // 观众席像走针：一位上、一位下，从左穿到右，最后一起抽平
  cheer: ({n}) => Array.from({length: n}, (_, i) => [i, i * 70, i % 2 ? -6 : 6, (n - 1 - i) * 70 + 140]),
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数]
  place: {
    'kuji6-f.rinami': [4, 32.2, 70.7], 'as232626.rinami': [66, 26, 21.7], 'kuji1-j.rinami': [79, 5, 100],
    'kuji1-o.rinami': [147.5, 8.6, 7], 'as205102.rinami': [147.25, 19.6, 7.5], 'kuji2-g.rinami': [147.25, 30.8, 7.5], 'kuji3-f.rinami': [147.25, 42, 7.5], 'as229442.rinami': [147.25, 53.2, 7.5], 'as232533.rinami': [147.25, 64.4, 7.5], 'as243351.rinami': [147.25, 75.6, 7.5],
    'kuji3-d.rinami': [160.5, 5, 59], 'as255400.rinami': [165.4, 69.6, 7.7],
    'kuji6-d.rinami': [186.5, 5, 42], 'kuji2-d.mao+rinami': [220, 5, 42], 'kuji4-d.mao+sena+rinami': [186.5, 52.5, 42], 'kuji5-e.saki+rinami+misuzu': [220, 52.5, 42],
    'kuji4-c.rinami': [4, 's', 22], 'as252305.rinami': [16, 's', 16.5], 'kuji4-g.rinami': [31.5, 's', 11.4], 'kuji7-c.rinami': [62, 's', 23.5],
    // 小立牌按衣服的颜色分成两组：红的、橙的一组，粉的一组；中间是针插，红线轴挨着红的，粉线轴挨着粉的（见 layout）
    'kuji4-i.rinami': [78.5, 's', 9], 'kuji5-g.rinami': [84.1, 's', 9], 'kuji1-p.rinami': [89.4, 's', 9],
    'kuji2-h.rinami': [125, 's', 9], 'kuji3-h.rinami': [131.6, 's', 9], 'kuji6-h.rinami': [139.6, 's', 9.5], 'kuji7-h.rinami': [146.4, 's', 9],
    'kuji7-g.rinami~a': [160.5, 's', 29.7], 'kuji7-g.rinami~b': [183.6, 's', 10], 'as199309.rinami': [193.5, 's', 17], 'kuji7-e.rinami': [210, 's', 20], 'kuji1-last': [224, 's', 18.2],
    // 挂件三两件一组，间距有疏有密；从左到右写（底座按这个顺序找左右邻居）。153～158 厘米留给银色纸带
    'kuji4-h.rinami': [12, 'h', 10.45], 'kuji3-e.rinami': [22, 'h', 13.1], 'kuji7-f.rinami': [31, 'h', 12], 'as232507.rinami': [66, 'h', 13.4], 'kuji1-m.rinami': [79, 'h', 10.44],
    'kuji2-f.rinami': [116, 'h', 11.65], 'as210433.rinami': [168, 'h', 10], 'as229481.rinami': [187, 'h', 9.2], 'kuji6-g.rinami': [232, 'h', 11.8],
  },
  back: ['kuji6-f.rinami', 'as232626.rinami', 'kuji1-j.rinami', 'kuji1-o.rinami', 'as205102.rinami', 'kuji2-g.rinami', 'kuji3-f.rinami', 'as229442.rinami', 'as232533.rinami', 'as243351.rinami', 'kuji3-d.rinami', 'as255400.rinami', 'kuji6-d.rinami', 'kuji2-d.mao+rinami', 'kuji4-d.mao+sena+rinami', 'kuji5-e.saki+rinami+misuzu'],
  setup(G) {
    const q = G.q, u = () => G.u;

    // 一、珠针。四角的、菱形四个尖的，和只别一两颗的（小法被、丝巾）
    // 每颗：[在这一片宽、高的几成处, 转多少度, 再横着、竖着挪几厘米]。走近后镜头只在商品四边外留 28 像素，针头竖着伸出去就会被窗口切掉，
    // 所以海报的针从左右两边别进来、离上下边 INSET 厘米，左边的针头朝外、右边的朝里，挨着的两张才不会碰头；方巾和毛毯顶上的针头朝旁边倒，只比商品高出不到 0.8 厘米
    const INSET = 3.6, RECT = [[0, 0, -15, -.1, INSET], [1, 0, 165, .1, INSET], [1, 1, 105, .1, -INSET], [0, 1, 285, -.1, -INSET]], TIPS = [[.5, 0, -35, 0, -.1], [1, .5, 55, .1, 0], [.5, 1, 145, 0, .1], [0, .5, 235, -.1, 0]];
    const PINNED = {'kuji1-j.rinami': [[.008, .006, -35], [.994, .024, 125], [.957, .975, 180], [.043, .975, 270]], 'kuji6-f.rinami': TIPS, 'as232626.rinami': [[.5, .004, 45]], 'as255400.rinami': [[.012, .07, 0], [.995, .07, 90]]};
    for (const k of ['kuji3-d.rinami', 'kuji6-d.rinami', 'kuji2-d.mao+rinami', 'kuji4-d.mao+sena+rinami', 'kuji5-e.saki+rinami+misuzu']) PINNED[k] = RECT;
    const band = G.layer(el(BAND, 'prop band'), 'back'), pins = [];
    let c = 0;
    const addPin = (at, a, group) => { const e = G.layer(el(pinSVG(BEAD[c++ % 3]), 'prop pin'), 'front'); e.style.transform = `rotate(${a}deg)`; pins.push({e, at, group}); return e };
    for (const k in PINNED) for (const [fx, fy, a, dx = 0, dy = 0] of PINNED[k]) addPin(() => { const b = G.box(G.piece(k)); return [b.x + b.w * fx + dx, b.y + b.h * fy + dy] }, a, k);
    addPin(() => [146, 4], 0); addPin(() => [156, 4], 90);
    const setPins = () => { for (const p of pins) { const [x, y] = p.at(); if (x === x) { G.put(p.e, x - 1.6, y - 1.6, 2, 2); p.e.style.transformOrigin = '80% 80%' } } };

    // 二、架上的针插、线轴；胸花
    const cushion = G.layer(el(CUSHION, 'prop cushion'), 'front'), spools = ['#b13a60', '#f3b7c7'].map(s => G.layer(el(spool(s), 'prop spool'), 'front'));
    const rose = document.createElement('button'); rose.className = 'prop rosette'; rose.setAttribute('aria-label', '缎带胸花'); rose.innerHTML = ROSE; G.layer(rose, 'front');
    const holder = rose.querySelector('.tails'), all = rose.querySelector('.all'), end = rose.querySelector('.end'), tails = [];
    const sway = G.spring(null, {k: 42, c: 3, apply: a => all.setAttribute('transform', `rotate(${a.toFixed(2)} 60 30)`)});
    function addTail() {                                                      // 后来的垫在最底下一层
      const t = TAILS[tails.length]; if (!t) return null;
      holder.insertAdjacentHTML('afterbegin', `<g transform="rotate(${t[0]} 60 52)">${tail(t)}</g>`);
      const g = holder.firstChild, up = g.querySelector('.up'), lo = g.querySelector('.lo');
      const s1 = G.spring(null, {k: 48, c: 2.6, apply: a => up.setAttribute('transform', `rotate(${a.toFixed(2)} 60 52)`)});
      const s2 = G.spring(null, {k: 30, c: 2.6, apply: a => lo.setAttribute('transform', `rotate(${a.toFixed(2)} 60 100)`)}); s2.to(() => -.6 * s1.a);   // 下半节总是晚到半拍
      const o = {g, drop: g.querySelector('.drop'), s1, s2}; tails.push(o); return o;
    }
    // 该有几条＝2＋收齐的系列数；已经垂下来的另记一个数，垂完才加。这样在别人页面上凑齐的、上次没看完的，都会当面补垂
    const want = () => Math.min(5, 2 + G.feted().length), show = q.has('ribbons'), hung = () => { if (!show) G.store.set('ribbons', Math.max(0, Math.min(tails.length - 2, G.feted().length))) };
    for (let i = 0, n = show ? +q.get('ribbons') : Math.min(want(), 2 + G.store.get('ribbons', FETED == null ? G.feted().length : FETED)); i < n; i++) addTail();
    hung();
    const flick = (v, d = 1) => tails.forEach((t, i) => t.s1.hit(d * v * (1 - i * .12)));
    let tm = 0, moved = -1e9, inside = false;
    const touch = e => { if (performance.now() - tm < 250) return; tm = performance.now(); flick(60, e && e.movementX < 0 ? 1 : -1) };
    G.on('act', k => { if (k === 'move') moved = performance.now() });
    rose.addEventListener('mousemove', e => { if (inside || performance.now() - moved > 200) return; inside = true; touch(e) }); rose.addEventListener('mouseleave', () => inside = false);     // 镜头把它带到鼠标底下的不算碰到
    rose.addEventListener('focus', () => G.seen(rose, () => touch()));      // 键盘走过来时镜头可能还在路上：等它到了画面里再摆
    rose.addEventListener('click', () => touch());

    // 三、针脚。走近以后针跟着镜头走，走过的地方留下松松的针脚；退后时一个数（slack）把针脚、胸花上的线头、胸花一起带紧
    const NS = 'http://www.w3.org/2000/svg', PITCH = 1.8, LEN = 12;
    const seam = G.layer(el(`<svg viewBox="0 0 ${G.W * 10} 20" aria-hidden="true"></svg>`, 'prop seam'), 'front'), sheet = seam.firstChild;
    const needle = G.layer(el(NEEDLE, 'prop needle'), 'front'), sewn = new Map();
    const lead = G.layer(el(`<svg viewBox="0 0 ${G.W * 10} 20" aria-hidden="true"><path/></svg>`, 'prop lead'), 'front'), line = lead.querySelector('path');      // 从最后一针连到针眼的那截线
    const stand0 = G.piece('kuji4-c.rinami').b; for (const e of [seam, needle, lead]) G.wall.insertBefore(e, stand0);      // 针脚贴着架子面：立着的、挂着的都在它前面
    let pos = null, dir = 1, run = 0, pulling = false, tugged = true;
    const bow = (s, k) => `M0 ${(s.y * k).toFixed(2)}Q${LEN / 2} ${(-s.b * k).toFixed(2)} ${LEN} ${(-s.y * k).toFixed(2)}`;
    const slack = G.spring(null, {k: 240, c: 25, apply: a => {
      const k = a / 10; if (pulling) for (const s of sewn.values()) if (s.loose) s.p.setAttribute('d', bow(s, k));
      end.setAttribute('d', `M44 70C${(38 - 30 * k).toFixed(1)} ${(92 + 4 * k).toFixed(1)} ${(34 + 24 * k).toFixed(1)} ${(112 - 4 * k).toFixed(1)} ${(30 - 12 * k).toFixed(1)} ${(134 - 6 * k).toFixed(1)}`);      // 胸花上留着的一小截线头：松的时候打弯，抽紧时绷直
      if (pos != null) thread(k);
      if (pulling && k < .25 && !tugged) { tugged = true; sway.hit(-48); flick(34, -1) }
      if (pulling && k === 0) { pulling = false; for (const s of sewn.values()) s.loose = false }
    }});
    slack.set(10);
    function thread(k = G.calm ? 0 : slack.a / 10) {                          // 线头在针眼里，另一头接着离针最近的那一针；一针还没缝时拖着一小截线尾。离得近就垂得多，像同一截线
      const ex = pos * 10 + dir * 8, ey = 7.3; let s, i = dir > 0 ? Math.floor((pos - 1.2) / PITCH + 1e-6) : Math.ceil(pos / PITCH - 1e-6);
      const near = i; for (let n = 0; n < 4 && !(s = sewn.get(i)); n++) i -= dir;
      const back = !s && !!(s = sewn.get(i = near + dir));                     // 刚掉头：身后还没有针脚，就接在脚下这一针的那一头
      const ax = s ? i * PITCH * 10 + (dir > 0 !== back ? LEN : 0) : ex - dir * 26, ay = s ? 8 - (s.loose ? (dir > 0 !== back ? 1 : -1) * s.y * k : 0) : 8 + 3 * k;
      line.setAttribute('d', `M${ax.toFixed(1)} ${ay.toFixed(2)}Q${((ax + ex) / 2).toFixed(1)} ${((ay + ey) / 2 + Math.max(2, 30 - Math.abs(ex - ax)) * .4 * k).toFixed(2)} ${ex.toFixed(1)} ${ey}`);
    }
    function stitch(i) {
      if (sewn.has(i) || i < 0 || i * PITCH + 1.2 > G.W) return;
      const p = document.createElementNS(NS, 'path'), s = {p, b: 9 + (i * 7 % 5) * .9, y: (i % 2 ? 1 : -1) * (1 + i * 3 % 4 * .35), loose: !G.calm};
      p.setAttribute('transform', `translate(${(i * PITCH * 10).toFixed(1)} 8)`); p.setAttribute('d', bow(s, s.loose ? 1 : 0)); if (!G.calm) p.setAttribute('class', 'new');
      sheet.append(p); sewn.set(i, s); if (s.loose) tugged = false;
    }
    function hold(x) {                                                        // 针捏到 x：针尾在 x，走过的整针都缝上
      if (pos != null && x !== pos) dir = x > pos ? 1 : -1;
      const a = Math.min(pos == null ? x : pos, x), b = Math.max(pos == null ? x : pos, x);
      for (let i = dir > 0 ? Math.floor(a / PITCH) : Math.ceil(a / PITCH - 1e-6); i * PITCH + 1.2 <= b; i++) stitch(i);
      pos = x; needle.style.transform = `translateX(${(x * u()).toFixed(1)}px) scaleX(${dir}) rotate(-5deg)`; thread();
    }
    function sew(to, ms) {                                                    // 镜头跳到旁边一件：针从上回停的地方一路缝过来
      cancelAnimationFrame(run); body.classList.add('sewing');
      if (G.calm || pos === to) { hold(to); return }
      const from = pos, t0 = performance.now();
      const step = t => { const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - (1 - k) * (1 - k); hold(from + (to - from) * e); if (k < 1) run = requestAnimationFrame(step) };
      run = requestAnimationFrame(step);
    }
    const body = document.body, start = x => { pos = Math.max(1, x - 9); dir = 1 };
    function tighten() {
      cancelAnimationFrame(run); pos = null; body.classList.remove('sewing');
      if (![...sewn.values()].some(s => s.loose)) return 0;
      pulling = true; tugged = false; slack.set(10); slack.to(0); return 1100;
    }
    G.on('pan', x => {
      cancelAnimationFrame(run); if (pos == null) { start(x); pos = x } body.classList.add('sewing');
      if (Math.abs(x - pos) > 10) sew(x, 240); else hold(x);                  // 滚轮直接跟手；方向键一下挪 14 厘米，针跟着镜头一起过去
      if (slack.a < 5 && !pulling) slack.to(10);
    });

    // 四、收齐一个系列、回到墙面：胸花多垂下来一条飘带
    let due = 0;
    const settleTails = () => { clearTimeout(due); due = 0; while (tails.length < want()) addTail(); hung() };
    function drip() {
      due = 0; if (!G.visible()) return;                   // 被清单盖着：回到墙面再垂，不在看不见的时候演完
      const t = tails.length < want() || q.has('drop') && tails.length < 5 ? addTail() : null; if (!t) return;
      G.play(t.drop, [{transform: 'scaleY(0)'}, {transform: 'scaleY(1)'}], {ms: 300, ease: G.E.fall, cut: 'rush', done: () => { t.drop.style.transform = ''; hung(); flick(38); sway.hit(14); if (tails.length < want()) due = setTimeout(drip, 260) }});
    }
    let wait = 0;
    G.on('still', s => {
      if (s.view !== 'wall') return;
      if (s.near && (s.from === 'near' || s.from === 'enter')) { if (pulling) { slack.set(0); pulling = false } if (pos == null) start(G.cx); if (slack.a < 5) slack.to(10); sew(G.cx, Math.min(900, 420 + Math.abs(G.cx - pos) * 6)) }
      wait = !s.near && (s.from === 'far' || s.from === 'list') ? tighten() : 0;
      if (!s.near && !due && tails.length < want()) due = setTimeout(drip, G.calm ? 0 : s.from === 'enter' ? 2600 : Math.max(500, wait));      // 上次在清单里收齐、没回墙面就走了的：底座不会再发 done，自己补垂。刚打开时晚于底座的补发（1.8 秒），done 来了会重新排
    });
    G.on('done', () => { clearTimeout(due); due = setTimeout(drip, G.calm ? 0 : Math.max(500, wait)) });      // 先让底座带着那几件动完，线也抽紧了，再垂飘带
    G.on('near', () => { if (due) settleTails() });

    // 五、挂件是被线提起来的：碰到上提一点，放手慢慢落下。走近时碰一张别着的海报，四颗珠针依次按实
    let pressed = '', pt = 0, over = null, fresh = false;
    function press(k) {
      fresh = false; if (pressed === k && performance.now() - pt <= 700) return;
      pressed = k; pt = performance.now();
      pins.filter(p => p.group === k).forEach((p, i) => G.play(p.e.firstChild, [{transform: 'translate(-20%,-20%) scale(1.12)'}, {transform: 'none'}], {ms: G.T.ack, delay: i * 60, ease: G.E.fall}));
    }
    G.on('still', s => { if (s.near && s.from === 'near') fresh = true });    // 点了海报走过去，鼠标一直没离开它：到了跟前再动一下鼠标也算碰到
    G.on('act', k => { if (k === 'move' && fresh && over && G.near && PINNED[over] && !G.calm) press(over) });
    G.on('hover', h => {
      const o = h.piece; over = h.on ? h.key : over === h.key ? null : over; if (G.calm) return;
      if (o.hang) { o.im.style.transition = h.on ? `translate .4s ${G.E.ack}` : 'translate .66s cubic-bezier(.35,0,.3,1)'; o.im.style.translate = h.on ? `0 ${-.8 * u()}px` : '0 0' }
      if (h.on && G.near && PINNED[h.key]) press(h.key);
    });

    G.on('layout', () => {
      setPins(); G.put(band, 146, 4, 10, 90);
      G.put(cushion, 104.5, SHELF - 9.1, 9.4, 9.4); G.put(spools[0], 100, SHELF - 4.9, 3.8, 4.9); G.put(spools[1], 114.7, SHELF - 4.9, 3.8, 4.9);
      G.put(rose, 3, 4, 12, 18);
      G.put(seam, 0, SEAM - .8, G.W, 2); G.put(lead, 0, SEAM - .8, G.W, 2); G.put(needle, 0, SEAM - 1, 6, 2); needle.style.transformOrigin = '0 50%'; if (pos != null) hold(pos);
    });

    // 调试：?ribbons=4 几条飘带；?drop=1 垂一条新的；?sew=60-140 先缝好一段再抽紧；?cheer=1 看观众席
    if (q.has('sew')) { const [a, b] = q.get('sew').split('-').map(Number); G.on('still', function go(s) { if (s.from !== 'enter') return; for (let i = Math.floor(a / PITCH); i * PITCH < (b || a + 80); i++) stitch(i); setTimeout(tighten, 900) }) }
    if (q.has('drop')) setTimeout(drip, 1200);
    if (q.has('cheer')) setTimeout(() => G.seats(G.cfg.cheer({n: G.charms.length})), 1200);
  },
});
