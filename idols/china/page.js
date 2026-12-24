// 倉本千奈的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 墙角钉着一张没画完的狗，隔一阵再来就多几笔。画和蜡笔都是自己画的，不是商品

// 清单的记号：签名右边那朵五瓣的小花
const FLOWER = '<svg viewBox="259 626 48 48" aria-hidden="true"><path d="M278 642C276 637 276 632 282 630.5C288 631 289 640 286 647C291 642 299 641 302 648C303 656 297 659 290 654.5C296 660 294 668 288 669C282 668 280 663 280 658.5C278 665 272 670 267 666C261 660 266 654 273 653C265 653 261 647 264 641C268 637 275 640 278 643" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// ── 画。单位毫米，纸 360×250 ──────────────────────────────
const PAPER = {x: 125, y: 85, w: 36, h: 25, pin: [180, 9]};        // 钉在方巾正下方。图钉在上边正中，纸绕它转；蜡笔的位置都跟着 PAPER.x 走，要挪只改这里
const INK = {brown: '#4b332a', green: '#5d9f52', orange: '#ef8d2f', red: '#d9452f', blue: '#4f86c6', yellow: '#f2c230'};
// 每个阶段添的几笔：[蜡笔, 粗细, 折点…, 放在哪一层]。line 是线，fill 是涂的颜色（垫在线底下），tail 是尾巴（会摇）
const S = (ink, w, pts, on = 'line') => ({ink, w, pts, on});
const STAGES = [
  // 1 头和一只眼睛：第一次来看到的样子
  [S('brown', 7, [[86, 80], [93, 55], [117, 39], [150, 34], [183, 40], [205, 59], [209, 84], [197, 109], [175, 132], [154, 154], [132, 138], [108, 115], [92, 96]]),
   S('brown', 8, [[105, 82], [122, 80], [136, 91], [141, 106], [125, 106], [110, 96], [106, 84], [114, 88], [130, 89], [117, 95], [135, 98], [127, 101]])],
  // 2 另一只眼睛（大了一圈）、鼻子、嘴
  [S('brown', 8, [[203, 75], [183, 73], [167, 86], [162, 105], [181, 105], [198, 93], [204, 78], [194, 81], [175, 84], [191, 88], [169, 94], [186, 96], [171, 100]]),
   S('brown', 7, [[147, 120], [157, 119], [152, 125], [148, 121]]),
   S('brown', 5, [[139, 129], [146, 135], [152, 128], [159, 135], [167, 127]])],
  // 3 两只耳朵：太细太尖
  [S('brown', 7, [[99, 50], [80, 30], [54, 18], [58, 40], [70, 61], [88, 76]]),
   S('brown', 7, [[197, 48], [219, 27], [247, 18], [241, 42], [227, 60], [210, 74]])],
  // 4 头顶两根毛，梢上各有一个小疙瘩
  [S('brown', 5, [[139, 34], [133, 22], [124, 16], [118, 20], [122, 25], [127, 19]]),
   S('brown', 5, [[154, 33], [155, 21], [162, 13], [168, 17], [164, 23], [160, 16]])],
  // 5 身子：和头比起来太小了
  [S('brown', 7, [[176, 143], [206, 139], [238, 143], [259, 155], [265, 172], [257, 187], [241, 193]]),
   S('brown', 7, [[136, 147], [131, 166], [138, 184], [158, 191], [196, 193], [238, 194]])],
  // 6 四条腿，每只脚三个趾头
  [S('brown', 6, [[147, 189], [145, 211], [146, 227], [133, 233], [146, 227], [144, 238], [146, 227], [157, 235]]),
   S('brown', 6, [[174, 192], [178, 212], [176, 229], [164, 236], [176, 229], [175, 240], [176, 229], [188, 237]]),
   S('brown', 6, [[220, 194], [216, 212], [219, 228], [207, 235], [219, 228], [218, 239], [219, 228], [230, 235]]),
   S('brown', 6, [[248, 190], [255, 209], [253, 226], [241, 232], [253, 226], [253, 237], [253, 226], [265, 232]])],
  // 7 草地
  [S('green', 9, [[22, 236], [32, 222], [40, 238], [52, 224], [60, 240], [72, 226], [82, 241], [94, 228], [106, 242]], 'fill'),
   S('green', 9, [[276, 243], [286, 229], [295, 242], [306, 226], [315, 241], [326, 224], [334, 236]], 'fill')],
  // 8 尾巴
  [S('brown', 7, [[263, 163], [284, 158], [300, 143], [305, 122], [295, 107], [281, 111], [280, 126], [291, 129]], 'tail'),
   S('brown', 5, [[306, 114], [315, 106], [310, 122], [320, 118]], 'tail')],
  // 9 颜色：身子、两只耳朵、尾巴
  [S('orange', 14, [[142, 158], [148, 184], [160, 152], [170, 186], [182, 149], [193, 187], [205, 148], [215, 188], [226, 151], [238, 187], [247, 158], [254, 180]], 'fill'),
   S('orange', 9, [[62, 26], [72, 32], [64, 38], [80, 40], [70, 50], [88, 50], [80, 62], [93, 60]], 'fill'),
   S('orange', 9, [[239, 26], [228, 31], [238, 38], [220, 38], [231, 50], [212, 50], [222, 60], [208, 62]], 'fill'),
   S('orange', 8, [[272, 159], [289, 150], [298, 133], [296, 117], [287, 117]], 'tailfill')],
  // 10 项圈、红脸蛋、太阳
  [S('red', 9, [[131, 153], [146, 163], [164, 160], [177, 149]]),
   S('red', 8, [[112, 112], [119, 110], [117, 118], [126, 116]], 'fill'),
   S('red', 8, [[178, 116], [187, 110], [183, 121], [193, 109]], 'fill'),
   S('red', 9, [[322, 40], [334, 32], [342, 42], [334, 54], [320, 52], [318, 40], [330, 36], [336, 46], [326, 48]], 'fill')],
];
const LAST = STAGES.length, TAIL_AT = 8, HOUR6 = 6 * 3600e3;
const smooth = p => { let d = `M${p[0]}`; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c, k = 5.5; d += `C${(b[0] + (c[0] - a[0]) / k).toFixed(1)} ${(b[1] + (c[1] - a[1]) / k).toFixed(1)} ${(c[0] - (e[0] - b[0]) / k).toFixed(1)} ${(c[1] - (e[1] - b[1]) / k).toFixed(1)} ${c[0]} ${c[1]}` } return d };
// 蜡笔：笔尖在 (0,0)，身子往右。长短不一，用得多的短
const crayon = (ink, len) => `<g stroke="#4a2f22" stroke-width="2" stroke-linejoin="round"><path d="M1.5 -2.6L12 -6H${len}V6H12L1.5 2.6Q-1 0 1.5 -2.6Z" fill="${INK[ink]}"/><path d="M17 -6H${len - 5}V6H17Z" fill="#fff6e6"/><path d="M21 -6V6M${len - 9} -6V6" fill="none" stroke="${INK[ink]}" stroke-width="3"/><path d="M17 -6H${len - 5}V6H17Z" fill="none"/></g>`;
// 笔堆：[蜡笔, 长, 笔尖在纸左边往右多少, 笔身中线离架子面多高, 转几度]（毫米）。棕色那支压在别的上面
const PILE = [['blue', 60, 58, 6, 0], ['yellow', 54, 123, 6, 0], ['orange', 56, 242, 6, 180], ['green', 50, 248, 6, 0], ['red', 52, 304, 6, 0], ['brown', 44, 100, 17.6, 2]];
const PENS = {x: PAPER.x - 4.2, y: 80, w: 46, h: 34};              // 蜡笔那一层盖住的范围（厘米）

Gakumas.mount({
  data: IDOL,
  wall: {W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 134},
  sign: {box: [101.5, 57.5, 24, 22.9], svg: signSVG()},
  mark: () => FLOWER,
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数]。方巾挂在墙中间，她的画钉在方巾正下方，别的围着这两样摆；上沿故意不齐
  place: {
    'kuji6-d.china': [4, 4, 42], 'kuji2-d.china+hiro': [4, 49, 42], 'kuji1-f.china': [37.5, 2.5, 100], 'kuji6-f.china': [107.5, 3, 70.7],
    'as229546.china': [166, 62, 10], 'as199297.china': [167, 75, 5],
    'kuji3-d.china': [187, 14, 59], 'kuji4-d.china+hiro+ume+misuzu': [216, 5, 42], 'kuji7-g.china~a': [215.8, 55, 29.7], 'kuji7-g.china~b': [239.6, 74.7, 10],
    'as241009.china': [4, 's', 18.72], 'as252305.china': [23, 's', 16.5],
    'kuji1-o.china': [41, 's', 7], 'kuji2-g.china': [50.5, 's', 7.5], 'as210468.china': [65, 's', 8], 'kuji3-f.china': [87, 's', 7.5],
    'kuji6-b.china': [101.4, 's', 19], 'kuji4-b.china': [112.2, 's', 19], 'as236119.china': [163.4, 's', 8.25], 'kuji7-e.china': [173, 's', 20],
    // 七个小立牌像她自己摆的：没按出的先后，有挤有空，有两个没摆正
    'kuji3-h.china': [187, 's', 9], 'kuji1-p.china': [194.3, 's', 9, {rot: -2}], 'kuji5-g.china': [201, 's', 9], 'kuji7-h.china': [213.5, 's', 9], 'kuji2-h.china': [219.6, 's', 9], 'kuji6-h.china': [230.5, 's', 9.5, {rot: 1.6}], 'kuji4-i.china': [241, 's', 9],
    'kuji3-e.china': [8, 'h', 13.2], 'as255400.china': [19, 'h', 7.7], 'kuji7-f.china': [62, 'h', 12], 'kuji6-g.china': [74, 'h', 11.9], 'kuji4-h.china': [128, 'h', 10.6], 'kuji1-m.china': [196, 'h', 10.5], 'kuji2-f.china': [211, 'h', 11.5],
  },
  back: ['kuji6-d.china', 'kuji2-d.china+hiro', 'kuji1-f.china', 'kuji6-f.china', 'as229546.china', 'as199297.china', 'kuji3-d.china', 'kuji4-d.china+hiro+ume+misuzu', 'kuji7-g.china~a', 'kuji7-g.china~b'],
  swing: {k: 30, c: 1.8, kick: [90, 40, 20]},                       // 晃得最笨：两边都被带动，近三秒才稳
  // 观众席：她先蹦两下，其余的人再回她两下，每人错开一点，不整齐
  cheer: ({me, n}) => { const b = [[me, 0, 12], [me, 290, 12]]; for (let i = 0; i < n; i++) if (i !== me) for (const t of [760, 1090]) b.push([i, t + (Math.random() - .5) * 120, 10]); return b },
  tape: 35.2,
  setup(G) {
    const q = G.q, NS = 'http://www.w3.org/2000/svg';
    // 画纸：按钮不动，里面那张纸绕图钉转
    const btn = document.createElement('button'); btn.className = 'prop sketch'; btn.setAttribute('aria-label', '蜡笔画');
    btn.innerHTML = `<span class="leaf"><svg viewBox="0 0 360 250" aria-hidden="true"><defs><pattern id="grain" width="128" height="128" patternUnits="userSpaceOnUse"><image href="img/grain.webp" width="128" height="128"/></pattern></defs>
<path d="M2 3L357 1L359 226L338 249L3 248Z" fill="#fffcf5"/><g class="fill" fill="none" stroke-linecap="round" stroke-linejoin="round"></g><g class="tail"><g class="tailfill" fill="none" stroke-linecap="round" stroke-linejoin="round"></g><g class="tailline" fill="none" stroke-linecap="round" stroke-linejoin="round"></g></g><g class="line" fill="none" stroke-linecap="round" stroke-linejoin="round"></g>
<path d="M2 3L357 1L359 226L338 249L3 248Z" fill="url(#grain)"/><path d="M359 226L336 224L338 249Z" fill="#efe0cb"/><path d="M2 3L357 1L359 226L338 249L3 248ZM359 226L336 224L338 249" fill="none" stroke="#8a6246" stroke-width="2.2" stroke-linejoin="round"/>
<g stroke="#7c3a10" stroke-width="2"><ellipse cx="182" cy="13" rx="7" ry="4" fill="#d9691e"/><circle cx="180" cy="9" r="7" fill="#f28a35"/></g><circle cx="178" cy="7" r="2" fill="#ffd9b0"/></svg></span>`;
    G.layer(btn, 'back');
    G.wall.insertBefore(btn, G.piece('as229546.china').b);                                                                          // 按 Tab 走到的先后跟眼睛看到的一样：方巾之后轮到它（谁也不压谁，前后层次不变）
    const sheet = btn.firstChild, on = c => sheet.querySelector('.' + (c === 'tail' ? 'tailline' : c)), tail = sheet.querySelector('.tail');
    tail.style.transformOrigin = '264px 164px';
    const swing = G.spring(sheet, {at: `${PAPER.pin[0] / 3.6}% ${PAPER.pin[1] / 2.5}%`, k: 46, c: 3});
    // 蜡笔另放一层，坐标是墙上的毫米：笔尖要跟着歪掉的纸走，画完又要落回架子上
    const box = G.layer('prop crayons', 'front'); box.innerHTML = `<svg viewBox="${PENS.x * 10} ${PENS.y * 10} ${PENS.w * 10} ${PENS.h * 10}" aria-hidden="true">${PILE.map(([ink, len]) => `<g data-ink="${ink}">${crayon(ink, len)}</g>`).join('')}</svg>`;
    const REST = Object.fromEntries(PILE.map(([ink, len, x, up, r]) => [ink, {x: PAPER.x * 10 + x, y: G.SHELF * 10 - up, r, el: box.querySelector(`[data-ink=${ink}]`)}]));
    const pose = (ink, x, y, r) => REST[ink].el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)})`);
    const rest = ink => pose(ink, REST[ink].x, REST[ink].y, REST[ink].r); PILE.forEach(p => rest(p[0]));
    G.on('layout', u => { G.wall.style.setProperty('--cm', u + 'px'); G.put(btn, PAPER.x, PAPER.y, PAPER.w, PAPER.h); G.put(box, PENS.x, PENS.y, PENS.w, PENS.h) });

    // 把一笔放到纸上，返回画到几成的开关
    function stroke(s) {
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', smooth(s.pts)); p.setAttribute('stroke', INK[s.ink]); p.setAttribute('stroke-width', s.w); on(s.on).append(p);
      const len = p.getTotalLength();
      return {p, len, ink: s.ink, to(f) { if (f >= 1) { p.style.strokeDasharray = p.style.strokeDashoffset = '' ; p.style.opacity = '' } else { p.style.opacity = f > 0 ? '' : 0; p.style.strokeDasharray = `${len} ${len + 20}`; p.style.strokeDashoffset = len * (1 - f) } }, at: f => p.getPointAtLength(len * f)};
    }
    const show = n => { for (let i = shown; i < n; i++) STAGES[i].forEach(stroke); shown = Math.max(shown, n) };
    let shown = 0;

    // 现在画到第几个阶段。?stage=5 只看第 5 个阶段的样子；?draw=5 看从第 4 到第 5 是怎么添上去的。这两个都不动真的记录
    const lim = n => Math.max(1, Math.min(LAST, n | 0)), test = q.has('stage') || q.has('draw');
    let stage = q.has('draw') ? Math.max(0, lim(+q.get('draw')) - 1) : q.has('stage') ? lim(+q.get('stage')) : lim(G.store.get('stage', 1)), once = q.has('draw');
    if (!test && !G.store.get('drawn', 0)) { G.store.set('stage', stage); G.store.set('drawn', Date.now()) }      // 第一次来：从这一刻起算
    show(stage);
    const due = () => stage < LAST && (test ? once : Date.now() - G.store.get('drawn', 0) >= HOUR6);
    const keep = () => { stage++; once = false; if (!test) { G.store.set('stage', stage); G.store.set('drawn', Date.now()) } };      // 画完才记：中途关掉页面，下次重来

    // 添几笔：每笔走 60 毫秒、卡 30 毫秒，一卡一卡地蹭过去；笔和笔之间停 0.3 秒；蜡笔跟着笔尖走，画完滚回笔堆
    let busy = false, wait;
    function draw() {
      if (busy || !due()) return;
      if (G.calm) { show(stage + 1); keep(); return }
      busy = true;
      const st = STAGES[stage].map(stroke), STEP = .09, GO = .06, GAP = .3; st.forEach(s => s.to(0)); shown = stage + 1;
      const raw = st.map(s => Math.max(3, Math.min(11, Math.round(s.len / 24)))), room = 3 - GAP * (st.length - 1) - .3, cut = Math.min(1, room / STEP / raw.reduce((a, b) => a + b, 0)), segs = raw.map(n => Math.max(3, Math.floor(n * cut)));
      // 时间表：拿起 0.3 秒 → 各笔 → 滚回 0.5 秒
      let t = .3; const plan = st.map((s, i) => { const a = t; t += segs[i] * STEP; const r = {s, n: segs[i], a, b: t}; t += GAP; return r }), end = plan[plan.length - 1].b, ink = st[0].ink, home = REST[ink], HOLD = -52;
      const pin = [PAPER.x * 10 + PAPER.pin[0], PAPER.y * 10 + PAPER.pin[1]];
      const onWall = p => { const r = swing.a * Math.PI / 180, dx = p.x - PAPER.pin[0], dy = p.y - PAPER.pin[1]; return {x: pin[0] + dx * Math.cos(r) - dy * Math.sin(r), y: pin[1] + dx * Math.sin(r) + dy * Math.cos(r)} };
      const mix = (a, b, f) => a + (b - a) * f, soft = f => f * f * (3 - 2 * f);
      let T = 0, last = performance.now(), speed = 1, k = -1, quit = false; box.querySelector('svg').append(home.el);
      // 走开时：一笔还没画（刚拿起蜡笔）就放回去，不记账，下次站定再来；已经在画的赶完
      const rush = () => { if (k < 0) quit = true; else speed = 4 };
      ['near', 'far', 'view'].forEach(n => G.on(n, rush));
      const frame = now => {
        T += Math.min(.05, (now - last) / 1000) * speed; last = now;
        if (quit) { st.forEach(s => s.p.remove()); shown = stage; rest(ink); ['near', 'far', 'view'].forEach(n => G.off(n, rush)); busy = false; return }
        plan.forEach((c, i) => {
          if (T < c.a) return;
          if (i > k) { k = i; const a = c.s.at(0), b = c.s.at(.5); swing.hit((b.x < a.x ? 1 : -1) * 17 - swing.v * .6) }      // 每一笔都把纸带歪一点
          const x = Math.min(c.n, (T - c.a) / STEP), whole = Math.floor(x), f = Math.min(1, (whole + Math.min(1, (x - whole) * STEP / GO)) / c.n); c.f = f; c.s.to(f);
        });
        const i = plan.findIndex(c => T < c.b), c = plan[i];
        if (T < .3) { const g = soft(T / .3), p = onWall(plan[0].s.at(0)); pose(ink, mix(home.x, p.x, g), mix(home.y, p.y, g) - Math.sin(g * Math.PI) * 14, mix(home.r, HOLD, g)) }
        else if (c) {
          if (T >= c.a) { const p = onWall(c.s.at(c.f || 0)); pose(ink, p.x, p.y, HOLD + Math.sin(T * 30) * 2) }
          else { const g = soft((T - c.a + GAP) / GAP), a = onWall(plan[i - 1].s.at(1)), b = onWall(c.s.at(0)); pose(ink, mix(a.x, b.x, g), mix(a.y, b.y, g) - Math.sin(g * Math.PI) * 12, HOLD) }
        } else {                                                                                                         // 掉到架子上（匀加速），再滚回原来的地方
          const g = Math.min(1, (T - end) / .5), a = onWall(plan[plan.length - 1].s.at(1)), fall = Math.min(1, g / .5), land = home.x + (a.x > home.x ? 20 : -20);
          const x = fall < 1 ? mix(a.x, land, fall) : mix(land, home.x, 1 - Math.pow(1 - (g - .5) / .5, 2));
          pose(ink, x, mix(a.y, home.y, fall * fall), mix(HOLD, home.r, Math.min(1, g / .55)));
        }
        if (T < end + .5) { requestAnimationFrame(frame); return }
        rest(ink); ['near', 'far', 'view'].forEach(n => G.off(n, rush)); busy = false; keep();
        if (stage === LAST) setTimeout(() => G.play(sheet, [{rotate: '0deg', easing: G.E.ack}, {rotate: '-2deg', offset: .4, easing: G.E.move}, {rotate: '0deg'}], {ms: 400, ease: 'linear'}), 260);      // 画完的那天：纸轻轻一挺，只这一次
      };
      requestAnimationFrame(frame);
    }
    const mid = PAPER.x + PAPER.w / 2;
    // 这一次要添的几笔是不是整个在画面里（照镜头停稳以后的位置算）。看不见就不动笔、也不记账，等下次站定再看
    const inSight = () => {
      const pts = STAGES[stage].flatMap(s => s.pts), xs = pts.map(p => p[0] / 10), ys = pts.map(p => p[1] / 10), PAD = .8;
      const a = G.at(PAPER.x + Math.min(...xs) - PAD, PAPER.y + Math.min(...ys) - PAD), b = G.at(PAPER.x + Math.max(...xs) + PAD, PAPER.y + Math.max(...ys) + PAD);
      return a.x >= 0 && a.y >= 0 && b.x <= innerWidth && b.y <= G.view.clientHeight;
    };
    let hold = 0;                                                                                                        // 刚收齐一个系列时先让狗摇完尾巴，再添笔：墙上同一时刻只演一出
    const soon = () => { clearTimeout(wait); if (due() && inSight()) wait = setTimeout(() => { if (wag) soon(); else if (G.visible() && inSight()) draw() }, G.calm ? 0 : Math.max(600, hold - performance.now())) };
    G.on('still', s => { if (s.view === 'wall') soon() });
    ['near', 'far', 'view'].forEach(n => G.on(n, () => clearTimeout(wait)));                                            // 还没动笔就走开了：下次站定再画
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !test && !G.near && G.visible()) soon() });      // 页面一直开着、隔了很久才切回来，也算又来了一次

    // 碰到画纸：绕图钉摆一摆；画到有尾巴以后，狗摇三下尾巴
    let moved = -1e9, wag = null;
    function touch(dir) {
      swing.hit(dir * 34);
      if (stage < TAIL_AT || busy || wag || G.calm) return;
      wag = G.play(tail, [0, 20, -14, 20, -14, 20, -9, 0].map(r => ({rotate: r + 'deg', easing: 'ease-in-out'})), {ms: 1050, ease: 'linear', done: () => { wag = null }});
    }
    G.on('act', k => { if (k === 'move') moved = performance.now() });
    btn.addEventListener('mouseenter', e => { if (performance.now() - moved < 200) touch((e.movementX || 6) > 0 ? -1 : 1) });
    btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) G.seen(btn, () => touch(1)) });      // 走近后用键盘走到它：等镜头对过来、看得见了再摆
    btn.addEventListener('click', () => G.look(mid, PAPER.y + PAPER.h / 2));                                                          // 走近看画：整张都在画面里
    G.on('done', () => { hold = performance.now() + 1500; touch(1) });
    G.sketch = {draw, touch, get stage() { return stage }, get busy() { return busy }};
  },
});
