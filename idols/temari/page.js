// 月村手毬的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 脚边那台指针体重秤，自己画的，不是商品。刻度不标数字；零位左边有挡针
const SCALES = (() => {
  const ink = '#1b3350', cx = 140, cy = 60, ticks = [];
  for (let a = -55; a <= 55; a += 11) {
    const r = a * Math.PI / 180, l = a % 55 === 0 || a === 0 ? 9 : 6;
    ticks.push(`M${(cx + Math.sin(r) * 38).toFixed(1)} ${(cy - Math.cos(r) * 38).toFixed(1)}L${(cx + Math.sin(r) * (38 - l)).toFixed(1)} ${(cy - Math.cos(r) * (38 - l)).toFixed(1)}`);
  }
  return `<svg viewBox="0 0 280 110" aria-hidden="true"><g stroke="${ink}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">` +
    `<path d="M34 98h24v8H34zM222 98h24v8h-24z" fill="#33475e"/><path d="M89 74V60a51 51 0 0 1 102 0v14z" fill="#f4f8fb"/><path d="M98 66v-6a42 42 0 0 1 84 0v6z" fill="#fff"/>` +
    `<path d="${ticks.join('')}" fill="none" stroke-width="2.2"/><path d="M${cx - 34.5} 31.5l4.6 3.4" stroke-width="3.4" fill="none"/>` +
    `<g class="needle"><path d="M138.4 60L140 25l1.6 35z" fill="#e2562f" stroke="#e2562f" stroke-width="2"/></g><circle cx="${cx}" cy="${cy}" r="5" fill="${ink}"/>` +
    `<path d="M44 70h192l30 20v8q0 4-4 4H18q-4 0-4-4v-8z" fill="#f4f8fb"/><path d="M14 90h252" fill="none"/><path d="M62 75h156l19 11H43z" fill="#2b6098"/>` +
    `<path d="M92 77l-9 7M112 77l-5 7M132 77l-2 7M150 77l2 7M170 77l5 7M190 77l9 7" fill="none" stroke="#8fb6d8" stroke-width="2"/></g></svg>`;
})();
// 清单的记号：举起来的应援灯
const LIGHT = '<svg viewBox="0 0 20 20" aria-hidden="true"><g transform="rotate(24 10 10)" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="7.4" y="-.6" width="5.2" height="13" rx="1.4" fill="currentColor"/><path d="M8.2 14.2h3.6l.8 3.6a2.6 2.6 0 0 1-5.2 0z"/></g></svg>';

const HOG = {x: 125, w: 23, ratio: 334 / 444}, HERS = {x: 94.6, w: 28, ratio: 274 / 457};      // 官网没写尺寸：照公告图里抱着它的手估，侧面从鼻尖到尾巴 28 厘米；蓝的这张斜着朝前，按一样高摆。和美鈴页同一组数

Gakumas.mount({
  data: IDOL,
  wall: {W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 133, nearAt: .635, hang: .4},
  sign: {box: [122, 55, 54, 29], svg: signSVG()},
  mark: () => LIGHT,
  swing: {k: 38, c: 2.2, kick: [150, 34, 12]},
  tape: 185.2,
  // 全场一口气跳起来，后面越来越没力气
  cheer: ({n}) => [[0, 14], [320, 9], [576, 5], [768, 2]].flatMap(([t, h]) => Array.from({length: n}, (_, i) => [i, t, h])),
  // 左边几条长的从高到低一级级排下来，签名写在中间，毛毯压在最右
  place: {
    'kuji2-e.temari': [4, 4, 90], 'as204776.temari': [28, 4, 85], 'as239292.temari': [65.3, 1, 79.5], 'kuji3-d.temari': [94.5, 8, 59], 'kuji2-d.temari+misuzu': [119, 8, 42], 'kuji6-d.temari': [151.8, 8, 42], 'kuji1-b.temari': [185.5, 2, 100],
    // 小立牌：左边一口气挤上去，越往右间隔越大（0.2 厘米一路放到 6 厘米），像她一上来就把力气用完
    'kuji1-p.temari': [3, 's', 9], 'kuji2-h.temari': [7.4, 's', 9], 'kuji3-h.temari': [12.6, 's', 9], 'kuji4-i.temari': [18.3, 's', 9], 'kuji5-g.temari': [23.6, 's', 9], 'kuji6-h.temari': [30.2, 's', 9.5], 'kuji7-h.temari': [41.2, 's', 9],
    'as252305.temari': [47.2, 's', 16.5], 'bsp2766122.temari': [61.2, 's', 22], 'kuji2-b.temari': [70.8, 's', 23], 'kuji5-b.temari': [81.7, 's', 22],
    'as243226.temari': [149.8, 's', 20.95], 'p17916-2.temari': [157, 's', 23], 'p19373-7.temari': [169.4, 's', 24],
    'kuji1-o.temari': [189.6, 's', 7], 'kuji2-g.temari': [197.4, 's', 7.5], 'kuji3-f.temari': [205.6, 's', 7.5], 'as210464.temari': [214, 's', 9.6], 'as251562.temari': [234.6, 's', 10.4],
    // 挂件：不按期数排，左边五个挨得近，后面越来越稀；刺猬布贴留在两只刺猬下面。厘米数按本体最长的一边算，不含链和顶上的挂耳（裁定第 11 条）
    'kuji3-e.temari': [5.5, 'h', 13.1], 'kuji7-f.temari': [12, 'h', 12], 'kuji4-h.temari': [22.4, 'h', 10.5], 'kuji2-f.temari': [29.4, 'h', 11.6], 'kuji6-g.temari': [41, 'h', 11.8], 'kuji1-m.temari': [72, 'h', 10.5], 'as229481.temari': [118, 'h', 6.25], 'as204728.temari': [156, 'h', 9.5], 'kuji4-f.temari': [210, 'h', 13],
  },
  back: ['kuji2-e.temari', 'as204776.temari', 'as239292.temari', 'kuji3-d.temari', 'kuji2-d.temari+misuzu', 'kuji6-d.temari', 'kuji1-b.temari'],
  setup(G) {
    const q = G.q, T = G.T, E = G.E, S = G.SHELF, wait = ms => new Promise(r => setTimeout(r, ms));
    const make = (cls, label, html) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'prop ' + cls; b.setAttribute('aria-label', label); b.innerHTML = html; return b };
    // 鼠标真的挪到上面才算碰到：镜头把东西带到鼠标底下、浏览器补发的都不算
    const touch = (el, on, off) => {
      let inside = false, lx = -1, ly = -1;
      el.addEventListener('mousemove', e => { const moved = Math.hypot(e.clientX - lx, e.clientY - ly) > 1 && lx >= 0; lx = e.clientX; ly = e.clientY; if (!inside && moved) { inside = true; on() } });
      el.addEventListener('mouseleave', () => { lx = ly = -1; if (inside) { inside = false; off && off() } });
      // 键盘走到：底座会把镜头对过去（在这个事件之后才动），等它到了、焦点还在这儿，再演
      el.addEventListener('focus', () => { if (el.matches(':focus-visible')) setTimeout(() => G.seen(el, () => { if (document.activeElement === el) on() })) });
      el.addEventListener('blur', () => off && off());
    };

    // 一、成对的刺猬。左边是美鈴那只的位置，右边是她自己的
    const slot = G.layer('prop slot', 'front'); slot.innerHTML = '<img src="img/hedgehog-slot.webp" alt="">';
    const hers = G.layer(make('hog hers', '去秦谷美鈴的页面', '<img src="img/hedgehog-misuzu.webp" alt="">'), 'front');
    const mine = G.layer(make('hog mine', '去秦谷美鈴的页面', '<img src="img/hedgehog-temari.webp" alt="">'), 'front');
    hers.tabIndex = -1;                                    // 和她自己那只去同一页，键盘只停一次
    const herIm = hers.firstChild, myIm = mine.firstChild, light = G.piece('as243226.temari');
    G.shared.set('hedgehog-temari', 1);
    const visited = q.has('pair') ? +q.get('pair') > 0 : !!G.shared.get('hedgehog-misuzu', 0);
    const firstTime = visited && (q.has('pair') ? q.get('pair') === '2' : !G.store.get('paired', 0));
    addEventListener('pageshow', e => { if (e.persisted && !visited && G.shared.get('hedgehog-misuzu', 0)) location.reload() });      // 按浏览器的后退回来，拿出来的可能是去美鈴页之前的旧页面：重新载入，那只才坐得进来
    let paired = visited && (!firstTime || G.calm), busy = false;
    hers.hidden = !paired; slot.hidden = false; slot.style.visibility = paired ? 'hidden' : '';
    if (visited && G.calm) G.store.set('paired', 1);
    for (const b of [hers, mine]) b.onclick = () => G.open('misuzu');

    // 同相地摆：只有一个数，三样东西都照它转。周期 1.9 秒，幅度 3°，首尾各 0.4 秒渐入渐出；空位还空着时，摆一下就停
    const BEAT = 1.9, AMP = 3; let t0 = 0, end = 0, raf = 0;
    const lean = a => { const r = a ? a.toFixed(3) + 'deg' : ''; myIm.style.rotate = r; herIm.style.rotate = r; if (light) light.im.style.rotate = r };
    const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x) };
    function beat(now) {
      const el = (now - t0) / 1000;
      if (el >= end || !G.visible()) { raf = 0; lean(0); return }
      lean(AMP * Math.sin(el * 2 * Math.PI / BEAT) * ease(el / .4) * ease((end - el) / .4));
      raf = requestAnimationFrame(beat);
    }
    function sway() {
      if (G.calm || busy) return;
      if (raf) { const el = (performance.now() - t0) / 1000; if (paired && end - el < BEAT && end + BEAT <= 5.8) end += BEAT; return }      // 正摆着又碰到：接着摆，不从头来
      t0 = performance.now(); end = BEAT * (paired ? 2 : 1); raf = requestAnimationFrame(beat);
    }
    touch(mine, sway); touch(hers, sway);
    G.on('hover', e => { if (e.on && e.piece === light) sway() });
    if (light) light.b.addEventListener('focus', () => { if (light.b.matches(':focus-visible')) sway() });
    G.on('done', () => setTimeout(sway, 360));             // 收齐一个系列、回到墙面：等那几件先跳完，全场再跟着摆

    // 第一次凑成一对：美鈴那只在空位上方 1.2 厘米出现，落下来，两只各朝对方歪一下
    async function join() {
      busy = true; hers.hidden = false; const up = -1.2 * G.u + 'px';
      await new Promise(done => G.play(herIm, [{opacity: 0, translate: `0 ${up}`}, {opacity: 1, translate: `0 ${up}`}], {ms: T.ack, cut: 'rush', done}));
      slot.style.visibility = 'hidden';
      await new Promise(done => G.play(herIm, [{translate: `0 ${up}`}, {translate: '0 0'}], {ms: T.snap, ease: E.fall, cut: 'rush', done}));
      const nod = (im, a) => new Promise(done => G.play(im, [{rotate: '0deg', easing: E.ack}, {rotate: a + 'deg', offset: .36, easing: E.move}, {rotate: '0deg'}], {ms: 680, ease: 'linear', cut: 'rush', done}));
      await wait(60); await Promise.all([nod(herIm, 4), nod(myIm, -4)]);
      busy = false; paired = true; G.store.set('paired', 1); lean(0);
    }
    G.on('still', s => {
      if (s.from !== 'enter') return;
      if (firstTime && !paired) setTimeout(() => { if (G.visible() && !G.near) join(); else { hers.hidden = false; slot.style.visibility = 'hidden'; paired = true } }, 600);
      else if (q.has('sway')) sway();
    });

    // 二、脚边的体重秤：踩上去指针冲过头、再晃回来；移开就回零，零位有挡针
    const scales = G.layer(make('scales', '体重秤', SCALES), 'front'), needle = scales.querySelector('.needle');
    const dial = G.spring(null, {k: 180, c: 6, min: 0, max: 100, apply: a => { needle.style.transform = `rotate(${(a - 55).toFixed(2)}deg)` }}); dial.set(0);
    const step = () => { dial.k = 180; dial.c = 6; dial.to(38) }, off = () => { dial.k = 120; dial.c = 10; dial.to(0) };
    touch(scales, step, off);
    scales.onclick = () => G.look(124, 122);               // 点一下（或按回车）走到秤跟前，指针看得清
    if (q.has('scale')) G.on('still', s => { if (s.from === 'enter') { step(); setTimeout(off, 2600) } });

    // 三、耐力：歇了 20 秒以上第一下最猛，之后每碰一下力气只剩八成，最低四成
    const full = G.swing.kick.slice(); let breath = q.has('tired') ? .4 : 1, rest;
    const set = () => { G.swing.kick = full.map(v => v * breath) }; set();
    G.on('hover', e => {
      if (!e.on || !e.piece.hang) return;
      breath = Math.max(.4, breath * .8); set();
      clearTimeout(rest); rest = setTimeout(() => { breath = 1; set() }, (+q.get('rest') || 20) * 1000);
    });
    if (q.has('cheer')) G.on('still', s => { if (s.from === 'enter') G.seats(G.cfg.cheer({n: G.charms.length})) });

    G.on('layout', () => {
      G.put(mine, HOG.x, S - HOG.w * HOG.ratio, HOG.w, HOG.w * HOG.ratio);
      for (const e of [slot, hers]) G.put(e, HERS.x, S - HERS.w * HERS.ratio, HERS.w, HERS.w * HERS.ratio);
      G.put(scales, 110, 126.2, 28, 11);
    });
  },
});
