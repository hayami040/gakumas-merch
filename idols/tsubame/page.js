// 雨夜燕的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js

// ── 清单的记号：朱墨一笔圈 ──────────────────────────────
// 粗细画在圈的形状里（一条由粗到细的闭合轮廓），用一条遮罩线把它从起笔到收笔露出来
const INK = (() => {
  const TAU = Math.PI * 2, f = n => n.toFixed(1);
  // t 从 0 到 1 走一圈：从下方偏左起笔，顺时针，收笔略微甩到圈外
  const at = t => { const a = (.29 + t * .985) * TAU, r = 35 + 4.5 * t * t + 1.6 * Math.sin(a * 2 + .6); return [50 + Math.cos(a) * r * 1.03, 51 + Math.sin(a) * r * .97] };
  const width = t => t < .05 ? 11.5 - t * 60 : t < .55 ? 8.5 + 2.6 * Math.sin((t - .05) / .5 * Math.PI) : 8.5 - 5.6 * Math.pow((t - .55) / .39, 1.35);
  const edge = (t, d) => { const [x, y] = at(t), [a, b] = at(Math.max(0, t - .004)), [p, q] = at(t + .004), m = Math.hypot(p - a, q - b); return `${f(x - (q - b) / m * d)} ${f(y + (p - a) / m * d)}` };
  const band = (t0, t1, off, w, n = 40) => { let a = '', b = ''; for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, h = w(t) / 2; a += (i ? 'L' : 'M') + edge(t, off + h); b = 'L' + edge(t, off - h) + b } return a + b + 'Z' };
  const body = band(0, .93, 0, width, 90);
  const slit = (t0, t1, off, w) => band(t0, t1, off, t => w * Math.sin((t - t0) / (t1 - t0) * Math.PI), 20);          // 飞白：笔里留的白
  const hair = (t0, t1, off, w) => band(t0, t1, off, t => w * (1 - (t - t0) / (t1 - t0)) + .25, 24);                  // 收笔分开的三根
  const line = Array.from({length: 61}, (_, i) => { const [x, y] = at(i / 60 * 1.02 - .01); return (i ? 'L' : 'M') + f(x) + ' ' + f(y) }).join('');
  const [dx, dy] = at(.012);
  return {body, slits: slit(.6, .86, 1.5, 1.1) + slit(.7, .92, -1.1, .9), hairs: hair(.85, 1, 2.5, 1.7) + hair(.86, 1.012, .1, 1.9) + hair(.84, .985, -2.2, 1.5), line, dx, dy};
})();
let inkN = 0;
const TURN = [0, -5, 4, -2, 7, -7, 2, 5, -4];                 // 每个圈的起笔角度差几度，看着不像盖章
function inkSVG() {
  const id = 'ink' + inkN, turn = TURN[inkN++ % TURN.length];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120"><path class="run" d="${INK.line}" pathLength="100"/></mask>` +
    `<g transform="rotate(${turn} 50 50)"><g mask="url(#${id})"><path fill-rule="evenodd" d="${INK.body}${INK.slits}"/><path d="${INK.hairs}"/></g><g transform="translate(${INK.dx.toFixed(1)} ${INK.dy.toFixed(1)}) rotate(-24)"><ellipse class="dot" rx="6.6" ry="5.4"/></g></g></svg>`;
}
// 一笔写完 0.42 秒：起笔 0.07 只落一个点，行笔 0.24 走完九成，收笔 0.11 走最后一成、带出飞白
function write(box, E) {
  const run = box.querySelector('.run'), dot = box.querySelector('.dot'), k = {fill: 'both'};
  run.getAnimations().concat(dot.getAnimations()).forEach(a => a.cancel());
  const go = (el, fr, o) => { const a = el.animate(fr, Object.assign({}, k, o)); a.onfinish = () => a.cancel(); return a };
  return [go(dot, [{scale: .6}, {scale: 1}], {duration: 70, easing: E.ack}),
    go(run, [{strokeDashoffset: 100}, {strokeDashoffset: 100, offset: 70 / 420, easing: E.move}, {strokeDashoffset: 10, offset: 310 / 420, easing: E.ack}, {strokeDashoffset: 0}], {duration: 420, easing: 'linear'})];
}

// ── 架上的砚台和笔（自己画的，不是商品）。磨的是朱墨，和清单上的圈是同一种颜色；什么时候都不动 ──
const SUZURI = `<svg viewBox="0 0 204 112" aria-hidden="true"><g stroke="#211d33" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M26 36L148 36L168 90L6 90Z" fill="#6a6483"/><path d="M6 90L168 90L168 109L6 109Z" fill="#3b3650"/>
<path d="M38 44L138 44L152 82L24 82Z" fill="#494261" stroke-width="2"/>
<path d="M38 44L70 44C78 54 74 72 64 82L24 82Z" fill="#cf3a20" stroke-width="2"/><path d="M40 51C48 49 57 49 63 51" fill="none" stroke="#f3a48f" stroke-width="3"/>
<path d="M88 52L130 52M86 60L118 60" fill="none" stroke="#746d90" stroke-width="2.5"/>
<path d="M92 55L192 5L197 14L97 65Z" fill="#cda56a"/><path d="M118 42L123 52M146 28L151 38" fill="none" stroke-width="2"/><path d="M192 5L197 14" stroke-width="6"/>
<path d="M82 59L92 54L98 65L87 70Z" fill="#2c2740"/>
<path d="M83 59C72 60 60 67 51 77C64 79 79 76 88 69Z" fill="#fbf6ea"/><path d="M66 66C60 69 55 73 51 77C61 79 70 78 78 75C72 74 68 71 66 66Z" fill="#cf3a20" stroke-width="2"/></g></svg>`;
// 旗杆插的小座
const FOOT = `<svg viewBox="0 0 60 16" aria-hidden="true"><g stroke="#211d33" stroke-width="2" stroke-linejoin="round"><path d="M24 2L36 2L38 9L22 9Z" fill="#5b5670"/><path d="M6 9L54 9C57 9 58 11 58 15L2 15C2 11 3 9 6 9Z" fill="#3b3650"/></g></svg>`;

const FLAG = 'as232639.tsubame', STAR = 'kuji6-d.sena';
Gakumas.mount({
  data: IDOL,
  wall: {W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 134, hang: .3, nearAt: .572},
  shelves: [{y: 60.5, x: 110.3, w: 48}],
  sign: {box: [203.4, 7, 22, 48.4], svg: signSVG()},
  mark: inkSVG,
  swing: {k: 70, c: 9, kick: [110, 0, 0]},
  cheer: ({me, n}) => Array.from({length: n}, (_, i) => i).filter(i => i !== me).map(i => [i, 0, 12]),          // 她自己不动，其余十三位同时跳一下，全场只有一拍
  tape: 199.4,
  // 每一排都从左到右写：键盘 Tab 照这个先后走。厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数]。中轴在 134.3：毛巾、徽章、应援旗都对着它
  place: {
    // 墙：第一排上沿一律对齐 6，第二排（和徽章的顶）对齐 53；毛巾的左沿和它下面那张小海报的右沿在一条竖线上
    'as239292.tsubame': [5, 6, 72.8], 'kuji6-d.tsubame': [36, 6, 42], 'as219764.tsubame': [36.1, 53, 42], 'as229520.tsubame': [70.8, 53, 29.7],
    'as239257.tsubame': [91.8, 6, 34], [STAR]: [235.1, 6, 42],
    // 小架子：徽章
    'as219750.tsubame': [111.6, 's', 7.5, {shelf: 1}], 'as229442.tsubame': [121.1, 's', 7.5, {shelf: 1}], 'as232533.tsubame': [130.6, 's', 7.5, {shelf: 1}], 'as239262.tsubame': [140.1, 's', 7.5, {shelf: 1}], 'as243351.tsubame': [149.6, 's', 7.5, {shelf: 1}],
    // 主架子
    'as243403.tsubame': [5, 's', 22], 'kuji5-g.tsubame': [43.4, 's', 9], 'kuji6-h.tsubame': [49.8, 's', 9.5], 'kuji7-h.tsubame': [56.2, 's', 9],
    'as219708.tsubame': [63, 's', 16.4], 'as229403.tsubame': [73.6, 's', 17.3], 'as232494.tsubame': [82.7, 's', 17.3], 'as239247.tsubame': [95.6, 's', 17.4], 'as243312.tsubame': [104.2, 's', 17.7],
    [FLAG]: [114.6, 's', 37.7, {quiet: true}],
    'as238550.tsubame': [155.4, 's', 33.3], 'as232481.tsubame': [171.4, 's', 35.5], 'bsp2822802.tsubame': [203.6, 's', 22], 'as252305.tsubame': [213.6, 's', 16.5],
    // 架子下面，挂点等距
    'as219722.tsubame': [9, 'h', 12.8], 'as229416.tsubame': [32.6, 'h', 10.9], 'as239252.tsubame': [55.2, 'h', 11.6], 'as243325.tsubame': [78, 'h', 12.8], 'as219778.tsubame': [99.2, 'h', 10.4],
    'kuji6-e.tsubame': [120, 'h', 14.7], 'p18046-2.tsubame': [143.6, 'h', 16], 'as228160.tsubame': [165.6, 'h', 14], 'as229507.tsubame': [187.8, 'h', 12.4], 'kuji6-g.tsubame': [211.4, 'h', 11.95], 'kuji7-f.tsubame': [232, 'h', 11.9],
  },
  back: ['as239292.tsubame', 'kuji6-d.tsubame', 'as219764.tsubame', 'as229520.tsubame', 'as239257.tsubame', STAR],
  setup(G) {
    const q = G.q, E = G.E;
    // 摆设：砚台和笔、旗杆的座、墙的转角（星南那张海报只露半幅，另一半在转角后面；窗口比墙宽时才看得见转角）
    const suzuri = G.layer('prop suzuri', 'front'), foot = G.layer('prop foot', 'back'), corner = G.layer('prop corner', 'over');
    suzuri.innerHTML = SUZURI; foot.innerHTML = FOOT;
    const flag = G.piece(FLAG), POLE = 76.5 / 369;                        // 旗杆在图里的位置：离左边这么多
    flag.im.style.transformOrigin = `${POLE * 100}% 100%`;                 // 挥旗绕杆底转
    G.on('layout', () => {
      G.put(suzuri, 227, G.SHELF - 11.8, 21.6, 11.86);
      if (flag.im.naturalWidth) { const b = G.box(flag); G.put(foot, b.x + b.w * POLE - 3, G.SHELF - 1.6, 6, 1.6) }
      G.put(corner, G.W, -G.H, G.ext, G.H + G.SHELF + 60);
    });

    // 应援旗：只挥一次，不循环飘，没有回弹。steps 是一串 [转到几度, 用几毫秒, 缓动]，从当前角度接着走
    let chopping = false, an = null;
    function swing(steps, done) {
      if (G.calm || !G.visible()) { done && done(); return }
      const now = parseFloat(getComputedStyle(flag.im).rotate) || 0, ms = steps.reduce((a, s) => a + s[1], 0); let t = 0;
      if (an) an.cancel();
      const frames = [{rotate: now + 'deg', offset: 0, easing: steps[0][2]}];
      steps.forEach(([deg, d], i) => { t += d; frames.push({rotate: deg + 'deg', offset: Math.min(1, t / ms), easing: (steps[i + 1] || [0, 0, 'linear'])[2]}) });
      an = G.play(flag.im, frames, {ms, ease: 'linear', cut: 'rush', keep: false, done: () => { an = null; done && done() }});
    }
    const touch = () => { if (!chopping && !an) swing([[-5, 120, E.move], [11, 200, E.ack], [0, 500, E.move]]) };                                  // 碰到：后引，挥出去，收回来
    const chop = () => { chopping = true; swing([[-10, 150, E.move], [-10, 120, 'linear'], [24, 160, E.fall], [0, 370, E.move]], () => chopping = false) };   // 收齐：后倒，顿，劈下去，收直
    G.on('hover', e => { if (e.on && e.key === FLAG) touch() });
    flag.b.addEventListener('focus', () => { if (flag.b.matches(':focus-visible')) G.seen(flag.b, () => { if (document.activeElement === flag.b) touch() }) });      // 键盘走到旗：等镜头到了再挥
    G.on('done', chop);

    // 打勾：落笔。取消时停在写到的地方褪色（褪色写在 page.css）
    const strokes = new WeakMap();
    G.on('mark', e => {
      (strokes.get(e.box) || []).forEach(a => a.playState === 'running' && (e.on ? a.cancel() : a.pause()));
      if (e.on && !G.calm) strokes.set(e.box, write(e.box, E));
    });

    // 调试：?flag=touch 碰一下旗，?flag=done 收齐时的一劈；?ink=<几> 在清单第几行演示一次写圈（不记录）
    if (q.has('flag')) G.on('still', s => { if (s.from === 'enter') (q.get('flag') === 'done' ? chop : touch)() });
    if (q.has('ink')) G.on('still', s => { if (s.view !== 'list') return; const b = document.querySelectorAll('#list input[data-kind=have]+.box')[(+q.get('ink') || 1) - 1]; if (b) { b.classList.add('demo'); if (!G.calm) write(b, E) } });
    G.flag = {touch, chop};
  },
});
