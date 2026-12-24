// 花海咲季的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 墙边的门框，1:1。她的 152 厘米和佑芽的 158 厘米都从地面往上量（身高是官方数据，门框是自己画的）
const SAKI = 152, UME = 158, HER = '#c70f2e', SIS = '#ea6a2e';      // 两人在 Part6、Part7 周边上的专属色
const X0 = 290, POST = 10, OPEN = 78, TOP = -44, LINTEL = 200;       // 门框左边柱的左沿、柱宽、门洞宽、画到墙顶以上多少、门洞高（厘米）
const REST = 22;                                                       // 门框上搁铅笔头的小木条，离墙顶多少厘米
const MOST = 11;                                                       // 她那道线最多描几层
const node = document.createElementNS.bind(document, 'http://www.w3.org/2000/svg');

function doorSVG(FLOOR) {
  const H = FLOOR - TOP, y = v => (v - TOP) * 10, W = (POST * 2 + OPEN) * 10, p = POST * 10, o = OPEN * 10, top = y(FLOOR - LINTEL), end = y(FLOOR);
  return `<svg viewBox="0 0 ${W} ${H * 10}" aria-hidden="true">
<rect x="${p}" y="${top}" width="${o}" height="${end - top}" fill="#c3a49c"/>
<g stroke="#5b3b2b" stroke-width="4" stroke-linejoin="round" fill="#e3c08f">
<path d="M0 ${end}V${top - p}H${W}V${end}H${W - p}V${top}H${p}V${end}Z"/></g>
<g fill="none" stroke="#b98d5b" stroke-width="3"><path d="M16 ${end - 90}V${top - p + 16}H${W - 16}V${end - 90}"/><path d="M${p - 16} ${end - 90}V${top - 16}"/></g>
<rect x="${p}" y="${top}" width="16" height="${end - top}" fill="#a97c50" stroke="#5b3b2b" stroke-width="3"/>
<rect x="-4" y="${end - 90}" width="${p + 8}" height="90" fill="#e3c08f" stroke="#5b3b2b" stroke-width="4"/>
<g class="pencil"></g>
<path d="M8 ${y(REST)}H92L86 ${y(REST) + 9}H14Z" fill="#c9a06a" stroke="#5b3b2b" stroke-width="3" stroke-linejoin="round"/>
<g class="stub" stroke="#4a2426" stroke-width="2.6" stroke-linejoin="round"><path d="M-17 -6H-60C-64 -6 -64 6 -60 6H-17Z" fill="${HER}"/><path d="M-17 -6L-5 -1.8V1.8L-17 6C-14 3 -14 -3 -17 -6Z" fill="#f0d6a8"/><path d="M-5 -1.8L0 0L-5 1.8Z" fill="${HER}"/><path d="M-57 -1.6H-19" stroke="#f0a5ad" stroke-width="1.6" fill="none"/></g></svg>`;
}

// 墙上的生日牌：2025 年那款（建档在 _s-more）。清单数据重建以后才有它；还没有的时候先挂原来那款，免得墙上空一块
const PLATE = IDOL.items.some(i => i.id === 'p16120-10.saki') ? 'p16120-10.saki' : 'p18759-16.saki';

Gakumas.mount({
  data: IDOL,
  wall: {W: 308, H: 180, VIEW: 168, SHELF: 140, FLOOR: 164, rise: .6},
  sign: {box: [181, 89.6, 31, 22.6], svg: signSVG()},
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数]
  // 按高矮排队：墙上的上沿都齐着她那道 152 的线（y＝12），从长到短；架子上从矮到高。绶带在门框旁，离柱子留 16 厘米：窗口宽 1110 像素以上，它的品名框盖不到那两道线
  // 毛毯和海报下面各补一件（生日牌、横海报），走近看架子时上面不空
  place: {
    'p10982-10.saki': [6, 12, 110], 'kuji1-a.saki': [31, 12, 100], [PLATE]: [47.2, 114.6, 15.3],
    'kuji2-d.saki+ume': [99.4, 12, 42], 'kuji6-d.saki': [131.5, 12, 42], 'kuji4-d.saki+temari+kotone+lilja+sumika': [99.4, 56.4, 42], 'kuji5-e.saki+rinami+misuzu': [131.5, 56.4, 42], 'as239302.saki': [112.1, 100.8, 25.7],
    'as239224.saki': [166.6, 12, 66], 'kuji3-d.saki': [231.6, 12, 59], 'as219824.saki': [257, 12, 80],
    'kuji5-f.saki': [6, 's', 6.4], 'kuji1-o.saki': [25.5, 's', 7], 'kuji2-g.saki': [37.5, 's', 7.5], 'kuji3-f.saki': [50, 's', 7.5], 'as219750.saki': [62.5, 's', 7.5], 'as232533.saki': [75, 's', 7.5],
    'kuji1-p.saki': [89, 's', 9], 'kuji2-h.saki': [97.3, 's', 9], 'kuji3-h.saki': [105.2, 's', 9], 'kuji4-i.saki': [114.6, 's', 9], 'kuji5-g.saki': [122.5, 's', 9], 'kuji7-h.saki': [130.3, 's', 9], 'kuji3-g.saki': [139, 's', 9], 'kuji4-g.saki': [154.4, 's', 9], 'kuji6-h.saki': [169.5, 's', 9.5],
    'as239297.saki': [181, 's', 14], 'as252305.saki': [196, 's', 16.5], 'as210463.saki': [210, 's', 19.6], 'kuji7-e.saki': [221.6, 's', 20], 'kuji2-a.saki': [233.6, 's', 22], 'kuji5-a.saki': [247, 's', 22], 'kuji7-g.saki~a': [259, 's', 29.7], 'kuji7-g.saki~b': [282, 's', 10],
    'kuji1-m.saki': [12, 'h', 10.5], 'kuji2-f.saki': [54, 'h', 11.6], 'kuji3-e.saki': [93, 'h', 13.1], 'kuji4-f.saki': [134, 'h', 12.2], 'kuji4-h.saki': [184, 'h', 10.5], 'kuji6-g.saki': [220, 'h', 12], 'kuji7-f.saki': [258, 'h', 11.9],
  },
  back: ['p10982-10.saki', 'kuji1-a.saki', PLATE, 'kuji2-d.saki+ume', 'kuji6-d.saki', 'kuji4-d.saki+temari+kotone+lilja+sumika', 'kuji5-e.saki+rinami+misuzu', 'as239302.saki', 'as239224.saki', 'kuji3-d.saki', 'as219824.saki'],
  tape: 175.8,
  // 一个来回就立正，邻居不动
  swing: {k: 90, c: 9, kick: [130, 0, 0]},
  mark: () => '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3.4 12.6C5.8 14.2 7.8 16.7 9.2 20C11.9 13.4 15.7 7.8 21 3.4" stroke-width="2.6"/><path d="M9.9 18.4C12.6 12.6 15.8 8 19.4 4.8" stroke-width="1" opacity=".55" transform="translate(1.3 1.1)"/></g></svg>',
  // 观众席：从左到右一个接一个，越跑越快，最后一位落地全场停
  cheer: ({n}) => { let t = 0; return Array.from({length: n}, (_, i) => { const beat = [i, Math.round(t), 10]; t += 90 - 60 * i / Math.max(1, n - 2); return beat }) },
  setup(G) {
    const F = G.FLOOR, T = G.T, E = G.E;

    // 门框
    const door = G.layer('prop door', 'front'); door.innerHTML = doorSVG(F);
    G.on('layout', () => G.put(door, X0, TOP, POST * 2 + OPEN, F - TOP));
    // 门框的左边柱可以点：走到那两道线跟前。单独一个透明的按钮，只盖着柱子；键盘也能按
    const post = document.createElement('button'); post.className = 'prop post'; post.type = 'button'; post.setAttribute('aria-label', '门框上的身高线'); post.onclick = () => G.look(X0 + POST / 2, (F - UME + REST) / 2);
    G.layer(post, 'front'); G.on('layout', () => G.put(post, X0, .6, POST + 1.6, F - .6));
    const pen = door.querySelector('.pencil'), Y = h => (F - h - TOP) * 10;
    const add = (to, d, css, cls) => { const e = node('path'); e.setAttribute('d', d); e.setAttribute('style', css); if (cls) e.setAttribute('class', cls); to.append(e); return e };
    // 量了又量的痕迹：几道没画满的浅铅笔印，挤在 152 上下
    for (const [h, a, b, op] of [[151.1, 30, 62, .5], [152.9, 44, 80, .4], [150.5, 22, 48, .32], [151.6, 58, 88, .5]]) add(pen, `M${b} ${Y(h)}L${a} ${Y(h) + 1}`, `stroke:#6d5a50;stroke-width:1.6;opacity:${op}`);
    // 佑芽那一道：永远只有干净的一笔
    add(pen, `M92 ${Y(UME)}C70 ${Y(UME) - .6} 40 ${Y(UME) + .6} 10 ${Y(UME)}`, `fill:none;stroke:${SIS};stroke-width:3.4;stroke-linecap:round`);
    // 她自己那一道：第 n 笔上下交替、各再偏 0.1 厘米，斜 0.3°，两头长短不齐
    let drawn = 0;
    function stroke() {
      const n = drawn++, up = n % 2 ? 1 : -1, g = node('g'), r = 95 - (n * 37 % 8), l = 5 + (n * 53 % 11), y = Y(SAKI) + up * Math.ceil(n / 2);
      g.setAttribute('transform', `translate(0 ${y}) rotate(${up * .3} 50 0)`); pen.append(g);
      // 同一支笔，每笔轻重和弧度略有不同：远看是一道粗线，凑近数得出描了几层
      const ink = [HER, '#a30a24', '#dd3a52'][n % 3], b1 = (n * 29 % 21) / 10 - 1, b2 = (n * 43 % 21) / 10 - 1;
      return Object.assign(add(g, `M${r} .5C${r - 26} ${b1} ${l + 30} ${b2} ${l} 0`, `fill:none;stroke:${ink};stroke-width:${2.2 + n * 7 % 5 / 5};stroke-linecap:round;opacity:.92`, 'ln'), {r, l, y});
    }
    // 笔数＝3＋收齐的系列数。在别人页面上凑齐的，一打开就已经算在 G.feted() 里、1.8 秒后才补发 done：所以另记“已经描过几个系列”，先只画描过的，欠的那几笔等 done 再当面描
    const seen = Math.min(G.feted().length, G.store.get('strokes', G.feted().length - G.owed())), base = G.q.has('strokes') ? +G.q.get('strokes') - seen : 3;
    const goal = () => Math.min(MOST, base + G.feted().length);
    while (drawn < Math.min(MOST, base + seen)) stroke();

    // 绶带：往下一拽就绷直，不摆、不歪、不过头
    const sash = G.piece('as219824.saki'); let tight = null;
    function tug(then) {
      if (tight) { then && then(); return }
      tight = true;
      G.play(sash.im, [{translate: '0 0', easing: E.ack}, {translate: `0 ${1.2 * G.u}px`, offset: 1 / 3, easing: E.ack}, {translate: '0 0'}], {ms: T.snap + T.ack, ease: 'linear', keep: false, done: () => { tight = null; then && then() }});
    }
    G.on('hover', h => { if (h.on && h.piece === sash) tug() });
    sash.b.addEventListener('focus', () => { if (sash.b.matches(':focus-visible')) G.seen(sash.b, () => tug()) });      // 走近后键盘走到它：等镜头到了再拽

    // 收齐一个系列、回到墙面：先把绶带拽直，再描一笔。从右往左（她是左撇子）
    // 那截红铅笔头平时搁在木条上（笔尖朝右）；描的时候拿起来，画完放回去，不过头、不回弹
    const stub = door.querySelector('.stub'), pose = (x, y, a) => ({translate: `${x}px ${y}px`, rotate: `${a}deg`}), rest = pose(82, Y(F - REST) - 7.5, 0);
    Object.assign(stub.style, rest);
    let todo = 0, busy = false, at = rest;
    const move = (to, ms, done) => { G.play(stub, [at, to], {ms, ease: E.move, cut: 'rush', done}); at = to };
    function next(first) {
      if (!todo) { move(rest, 260, () => { busy = false; if (todo) begin() }); return }
      todo--; const e = stroke(), ms = 340 + drawn * 37 % 130; e.style.scale = '0 1';
      move(pose(e.r, e.y, -38), first === true ? 260 : 170, () => {
        move(pose(e.l, e.y, -38), ms);
        G.play(e, [{scale: '0 1'}, {scale: '1 1'}], {ms, ease: E.move, cut: 'rush', done: next});
      });
    }
    const begin = () => { busy = true; tug(() => next(true)) };
    const draw = n => { todo = Math.min(MOST - drawn, todo + n); if (!busy) begin() };
    const flush = () => { while (todo) { todo--; stroke() } };          // 没描完就走近、切到清单：剩下的直接算画好
    const owe = () => { G.store.set('strokes', G.feted().length); if (goal() > drawn + todo) draw(goal() - drawn - todo) };
    G.on('done', owe).on('near', flush).on('view', flush);
    G.on('still', s => { if (s.from === 'enter') setTimeout(() => { if (G.visible() && !G.near) owe() }, 2400) });      // 上次没等到 done 就关掉了页面：这里补上
    if (G.q.has('draw')) G.on('still', s => { if (s.from === 'enter') draw(+G.q.get('draw') || 1) });
  },
});
