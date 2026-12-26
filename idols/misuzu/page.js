// 秦谷美鈴的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 刚有人睡过的坐垫和毯子；一只刚出壳大小的小海龟。都是自己画的，不是商品
const NOOK=`<svg viewBox="0 0 660 110" aria-hidden="true"><g stroke="#5c679c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M12 92C12 82 20 78 32 78L628 78C642 78 650 84 650 92C650 101 642 105 628 105L32 105C20 105 12 101 12 92Z" fill="#8d99c9"/><path d="M34 78C24 62 28 34 46 29C66 25 84 36 106 44C126 50 146 46 164 33C182 24 200 30 203 46C206 60 202 72 192 78Z" fill="#fff"/><path d="M62 43C88 60 132 64 166 47" fill="none" stroke="#b4bddc"/>
<path d="M250 78C262 66 284 66 300 56C324 42 362 38 404 40C452 42 500 46 548 54C590 61 622 66 640 78L640 90C632 98 618 88 604 94C590 99 576 88 560 94C546 99 532 88 516 94C502 99 488 88 472 94C458 99 444 88 428 94C414 99 400 88 384 94C370 99 356 88 340 92C318 97 282 92 250 78Z" fill="#c3bfe6"/><path d="M250 78C262 66 284 66 300 56C324 42 362 38 404 40C380 48 362 62 340 92C318 97 282 92 250 78Z" fill="#f3f0fb"/><path d="M414 41C398 56 388 72 385 92M448 42C434 56 426 74 428 92M556 56C548 66 546 80 560 92M590 62C584 72 586 84 604 92" fill="none" stroke="#f3f0fb" stroke-width="7"/></g></svg>`;
const TURTLE=`<svg viewBox="0 0 100 60" aria-hidden="true"><g class="legs" fill="#6f86a8"><path d="M30 44C22 50 14 54 8 54C10 46 18 40 28 38Z"/><path d="M62 44C70 52 78 56 86 55C84 47 76 41 66 38Z"/></g><path d="M74 34C82 26 94 26 97 34C98 42 88 46 76 42Z" fill="#7d94b5"/><circle cx="89" cy="33" r="2" fill="#23283a"/><path d="M14 42C16 20 34 10 50 10C66 10 80 22 80 42C66 47 28 47 14 42Z" fill="#4f6cb0"/><path d="M34 43L38 26L56 26L62 43M38 26L30 16M56 26L64 17" fill="none" stroke="#9fb2dd" stroke-width="2.5" stroke-linejoin="round"/></svg>`;

Gakumas.mount({
  data: IDOL,
  wall: {W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 134},
  shelves: [{y: 134, x: 0, w: 0}],          // 第 1 段架子就是地面（宽 0，看不见）：玩偶坐在地上，和立牌一样绕底边歪
  sign: {box: [219, 4, 21, 33.5], svg: signSVG()},
  mark: bellSVG,
  cheer: ({n}) => Array.from({length: n}, (_, i) => [i, 0, 0, 0, 7]),      // 观众席：不跳，整排慢慢横摇一次（圆片只有 44 像素，3° 看不出来）
  tape: .6,                                  // 架子最左头：睡窝、玩偶、刺猬都到不了这里
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数, {item: 对应清单里的哪件}]
  place: {
    'kuji5-e.saki+rinami+misuzu': [6, 8, 42], 'kuji4-d.china+hiro+ume+misuzu': [6, 56, 42], 'kuji2-d.temari+misuzu': [168, 8, 42], 'kuji3-d.misuzu': [45, 52, 59], 'kuji2-e.misuzu': [76, 14, 90], 'kuji1-k.misuzu': [101, 6, 100], 'kuji6-d.misuzu': [41, 8, 42], 'kuji6-f.misuzu': [177, 40, 70],
    'kuji1-last': [4, 's', 18.2], 'kuji5-d~a': [33, 's', 29.7], 'kuji3-g.misuzu': [57, 's', 12.05], 'kuji4-g.misuzu': [68.7, 's', 11.5], 'kuji1-p.misuzu': [104, 's', 9], 'kuji2-h.misuzu': [112.6, 's', 9], 'kuji3-h.misuzu': [120, 's', 9.3], 'kuji4-i.misuzu': [130, 's', 9], 'kuji5-g.misuzu': [138, 's', 9], 'kuji6-h.misuzu': [146.4, 's', 9.5], 'kuji7-h.misuzu': [155, 's', 9],
    'kuji1-o.misuzu': [166, 's', 7], 'kuji2-g.misuzu': [175, 's', 7.5], 'kuji3-f.misuzu': [184.5, 's', 7.5], 'kuji7-g.misuzu~a': [193, 's', 29.7], 'kuji7-g.misuzu~b': [215.2, 's', 10], 'kuji7-e.misuzu': [222, 's', 20], 'kuji5-f.misuzu': [233, 's', 6.4],
    'kuji1-m.misuzu': [66.5, 'h', 10.54], 'kuji2-f.misuzu': [85.8, 'h', 11.7], 'kuji3-e.misuzu': [105, 'h', 13.2], 'kuji4-h.misuzu': [124.9, 'h', 10.5], 'kuji6-g.misuzu': [144.9, 'h', 11.64], 'kuji7-d.misuzu': [165, 'h', 13.7], 'kuji7-f.misuzu': [184.9, 'h', 11.95],
    'as199315.misuzu': [164.4, 53.2, 17], 'as232598.misuzu': [165.4, 79, 10], 'as229546.misuzu': [237, 42.5, 10],
    'as252305.misuzu': [151.1, 's', 16.5, {shelf: 1}],      // 左右位置跟着睡窝走，见 setup 最后一段
  },
  back: ['kuji2-e.misuzu', 'kuji3-d.misuzu', 'kuji2-d.temari+misuzu', 'kuji4-d.china+hiro+ume+misuzu', 'kuji5-e.saki+rinami+misuzu', 'kuji1-k.misuzu', 'kuji6-f.misuzu', 'kuji6-d.misuzu'],
  setup(G) {
    const q = G.q, W = G.W, H = G.H, FLOOR = G.FLOOR, body = document.body;
    const nook = G.layer('prop nook', 'front'), turtle = G.layer('prop turtle', 'front');
    nook.innerHTML = NOOK; turtle.innerHTML = TURTLE;
    const sun = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sun.setAttribute('class', 'sun'); sun.setAttribute('viewBox', `0 0 ${W} ${H}`); sun.setAttribute('aria-hidden', 'true');
    G.layer(sun, 'over');
    const nap = G.overlay('nap');

    // 窗光跟着真实时间走：白天是阳光，入夜是月光。光斑落在地上的位置（bx）就是她今天睡的地方
    let bx = 120, night = false, tx = +G.store.get('turtle', 12) || 12, td = 1;
    function light(h) {
      const lerp = (a, b, t) => a + (b - a) * t, mix = (a, b, t) => `rgb(${a.map((v, i) => lerp(v, b[i], t) | 0).join(' ')})`;
      night = h < 6 || h >= 18.5;
      const t = night ? ((h < 6 ? h + 24 : h) - 18.5) / 11.5 : (h - 6) / 12.5, off = Math.abs(t - .5) * 2, sk = lerp(29, -29, t), top = night ? 6 : lerp(26, -4, off), ht = FLOOR + 2 - top;
      bx = lerp(203, 47, t);
      const ev = Math.max(0, (h - 15) / 3.5), mo = Math.max(0, (9 - h) / 3), shade = night ? 'rgb(166 176 216)' : mix([222, 228, 242], [200, 194, 221], ev), pane = night ? 'rgb(238 243 255)' : ev ? mix([255, 255, 255], [255, 230, 192], ev) : mix([255, 255, 255], [255, 248, 234], mo);
      const x0 = bx - 40 - Math.tan(sk * Math.PI / 180) * ht; let p = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) p += `<rect x="${c * 42}" y="${r * (ht / 3)}" width="38" height="${ht / 3 - 3}"/>`;
      // 罩住整面墙的那一层往上画到四倍高：手机窗口又窄又高，墙上面多出一大截，只画一倍的话最顶上会露出一条没罩到的浅色带
      sun.innerHTML = `<defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${night ? 1.4 : lerp(.8, 1.6, off)}"/></filter></defs><rect x="${-W}" y="${-H * 4}" width="${W * 3}" height="${H * 9}" fill="${shade}"/><g filter="url(#f)" fill="${pane}" transform="translate(${x0} ${top}) skewX(${sk})">${p}</g>`;
      G.ground(shade);
    }
    const run = +q.get('run') || 0, born = Date.now();      // 调试：&run=60 让钟从 t 开始走快 60 倍
    const now = () => q.has('t') ? (+q.get('t') + (Date.now() - born) / 36e5 * run) % 24 : new Date().getHours() + new Date().getMinutes() / 60;
    const place = () => { G.put(nook, bx - 33, FLOOR - 10.2, 66, 11); G.put(turtle, tx, FLOOR - 2.7, 6, 3.6); turtle.classList.toggle('left', td < 0) };
    const TICK = 60000 / (run || 1);
    light(now());
    G.on('layout', u => { G.put(sun, 0, 0, W, H); sun.style.width = W * u + 'px'; place() });

    // 她很容易睡着：一会儿没动静，光就慢慢暗下来；真的动一下就醒。没人叫的话，整点自己醒一小会儿
    let nt; const doze = () => body.classList.add('asleep'), up = () => body.classList.remove('asleep');
    const wake = () => { up(); clearTimeout(nt); nt = setTimeout(doze, (+q.get('nap') || 40) * 1000) };
    G.on('act', wake);
    let hour = new Date().getHours();
    const chime = () => { up(); G.push(G.pieces.filter(e => e.hang)[3], 1); clearTimeout(nt); nt = setTimeout(doze, 9000) };
    // 月龟：只在她睡着的时候走，几秒挪一步，有人动就停；夜里朝月光走。走到哪记到哪（后台标签页不空转，清单盖住时按设定照常走）
    setInterval(() => {
      if (document.hidden) return;
      const h = new Date().getHours(); if (h !== hour) { hour = h; if (body.classList.contains('asleep')) chime() }
      if (G.calm || !body.classList.contains('asleep')) return;
      if (night) { if (Math.abs(bx - tx) < 2) return; td = Math.sign(bx - tx) } else if (tx > W - 12) td = -1; else if (tx < 8) td = 1;
      tx += td * 1.1; turtle.classList.toggle('step'); G.store.set('turtle', +tx.toFixed(1)); place();
    }, +q.get('pace') || 2600);
    if (q.has('chime')) setTimeout(chime, +q.get('chime') * 1000);
    wake();

    // ── 以下是后加的：陪她打瞌睡的玩偶、和手毬页成对的刺猬 ──
    // 地上谁坐哪：刺猬那一对靠左边空着的地方，睡窝挪过来时换到右边；玩偶坐在离睡窝最近、头上没有挂件的空当里。
    // 下面两排是玩偶左边能放在哪（从几厘米到几厘米）：照挂件和玩偶的真实轮廓量的，坐正时离挂件 0.3 厘米，打瞌睡往睡窝歪 5° 也碰不到
    const DOLL = 'as252305.misuzu', doll = G.piece(DOLL), dw = 12.45;
    const HEAD = [[3.9, 52.7], [91.2, 91.3], [108.1, 111.2], [129.4, 131.2], [150.7, 151.4]];                  // 坐在枕头那一侧（最左 3.9 是让开银色纸带）
    const FOOT = [[108.6, 112.2], [130, 132.2], [151.2, 152.4], [172.5, 172.5], [193.4, 237.4]];             // 坐在被尾那一侧
    const hw = 28, mh = hw * 550 / 914, th = hw * 304 / 540;                    // 官网没写尺寸：两只一样大，侧面照从鼻尖到尾巴按 28 厘米宽摆（和手毬页同一个数）
    const next = 26.4, HOGS = [17, 195];                                        // 两只隔多远、一对坐在左边时和右边时从哪里起：左边那处让开乌龟的起点（12～18），也不碰头上的卡套
    const LAP = +q.get('lap') || 0;                                             // 两边的空当都离得远时，许不许它坐到被尾前面、最多压住几厘米。0 就是不许
    if (LAP) G.wall.insertBefore(doll.b, turtle);
    const arrange = () => {
      const left = bx > 107, head = bx - 30.4 - dw, foot = bx + 31.6; let best = null;                        // head、foot：刚好挨着枕头、挨着被尾的位置
      const seat = (x, d) => { if (!best || d < best.d) best = {x, d} };
      for (const [a, b] of HEAD) if (head >= a && (!left || a > 75)) seat(Math.min(b, head), head - Math.min(b, head));
      for (const [a, b] of FOOT) { const x = Math.max(a, Math.min(b, foot)); if (foot - x <= LAP && (left || x < 183)) seat(x, Math.abs(x - foot) + 1) }
      return {hog: HOGS[left ? 0 : 1], doll: best ? best.x : G.cfg.place[DOLL][0]};
    };
    let at, lean = -1;
    const settle = n => { at = n; G.cfg.place[DOLL][0] = n.doll; lean = n.doll < bx ? 1 : -1 };
    settle(arrange());

    // 刺猬：淡紫的是她的，旁边那个浅浅的压痕留给手毬那只蓝的。两边的页面都打开过，蓝的就坐进来
    const seat = G.layer('prop', 'back'), hog = (n, cls) => {
      const b = document.createElement('button'); b.className = 'prop hog ' + cls; b.append(new Image()); b.firstChild.alt = ''; b.firstChild.src = `img/hedgehog-${n}.webp`;
      b.setAttribute('aria-label', '去月村手毬的页面'); G.layer(b, 'back'); return b;
    };
    seat.append(new Image()); seat.firstChild.alt = ''; seat.firstChild.src = 'img/hedgehog-spot.webp';
    const mine = hog('misuzu', 'mine'), hers = hog('temari', 'hers'); hers.tabIndex = -1;      // 去的是同一页，键盘只停一次
    const hogs = [mine.firstChild, hers.firstChild];
    G.shared.set('hedgehog-misuzu', 1);
    let pair = q.has('pair') || !!G.shared.get('hedgehog-temari'), met = pair && !q.has('pair') && !!G.store.get('hedgehogs');
    const sit = on => { hers.hidden = !on; seat.style.opacity = on ? 0 : 1 };
    sit(met || (pair && G.calm));
    G.on('layout', () => {
      const x = at.hog, y = FLOOR + .6, x2 = x + next, pad = 14 * hw / 540;
      G.put(mine, x, y - mh, hw, mh); G.put(hers, x2, y - th, hw, th); G.put(seat, x2 - pad, y - th - pad, hw + pad * 2, th + pad * 2);
    });
    // 第一次凑成一对：蓝的在空位上方出现、落下，两只各朝对方歪一下停正。演完才记
    G.on('still', s => {
      if (!pair || met || s.view !== 'wall' || s.near) return;
      met = true;
      setTimeout(() => {
        if (!G.visible() || G.near) { met = false; return }      // 已经走近或切走了：看不见，不演也不记，回到墙面再来
        const im = hogs[1], up = 1.2 * G.u; hers.hidden = false;
        G.play(im, [{opacity: 0, translate: `0 ${-up}px`}, {opacity: 1, translate: `0 ${-up}px`}], {ms: G.T.ack, cut: 'rush', done: () => {
          seat.style.opacity = 0;
          G.play(im, [{translate: `0 ${-up}px`}, {translate: '0 0'}], {ms: G.T.snap, ease: G.E.fall, cut: 'rush', done: () => {
            hogs.forEach((e, i) => G.play(e, [{rotate: '0deg', easing: G.E.ack}, {rotate: `${i ? -4 : 4}deg`, offset: .3, easing: G.E.move}, {rotate: '0deg'}], {ms: 900, ease: 'linear', cut: 'rush'}));
            G.store.set('hedgehogs', 1);
          }});
        }});
      }, s.from === 'enter' ? 600 : 100);
    });
    // 碰到：两只由同一个数带着，同相地摆两个来回；只有她那只时摆一下就停
    let moved = -1e9, swaying = false;
    G.on('act', k => { if (k === 'move') moved = performance.now() });
    const sway = dir => {
      if (G.calm || swaying) return; swaying = true;
      const two = !hers.hidden, all = two ? 3800 : 950, t0 = performance.now();
      const step = t => {
        const s = Math.max(0, Math.min(all, t - t0)), a = dir * 3 * (two ? Math.min(1, s / 400, (all - s) / 400) * Math.sin(s / 1900 * 2 * Math.PI) : Math.sin(s / 950 * Math.PI));
        hogs.forEach(e => { e.style.rotate = s < all ? a.toFixed(3) + 'deg' : '' });
        if (s < all) requestAnimationFrame(step); else swaying = false;
      };
      requestAnimationFrame(step);
    };
    for (const b of [mine, hers]) {
      b.onmouseenter = e => { if (performance.now() - moved < 200) sway((e.movementX || 6) > 0 ? 1 : -1) };
      b.onfocus = () => G.seen(b, () => sway(1));         // 走近后用键盘走到画面外的它：等镜头到了再摆
      b.onclick = () => { if ((window.ROSTER.find(r => r.slug === 'temari') || {}).ready) G.open('temari') };
    }

    // 玩偶：页面睡着 3 秒以后开始打瞌睡，慢慢歪下去、一下子抬回来；第三次就不抬了。有人动就坐正
    const nod = doll && doll.im, rest = (+q.get('doze') || 20) * 1000; let nt2, nods = 0, an = null;
    const asleep = () => body.classList.contains('asleep');
    const drowse = () => {
      if (!asleep() || G.calm) return;
      if (!G.visible()) { if (document.hidden) document.addEventListener('visibilitychange', drowse, {once: true}); return }      // 看不见就不打瞌睡，也不一直问：切标签页回来再接着；从清单回到墙面一定先有人动，会重新排
      if (turtle.getAnimations({subtree: true}).length) { nt2 = setTimeout(drowse, 120); return }      // 乌龟这一步没走完，先等着
      const from = nods ? 1 : 0, last = ++nods === 3, d = v => `${lean * v}deg`;
      const f = last ? [{rotate: d(from)}, {rotate: d(5)}] : [{rotate: d(from), easing: 'ease-in-out'}, {rotate: d(5), offset: .71}, {rotate: d(5), offset: .947, easing: G.E.ack}, {rotate: d(1)}];
      an = G.play(nod, f, {ms: last ? 2400 : 3380, ease: last ? 'ease-in-out' : 'linear', done: () => { an = null; if (!last) nt2 = setTimeout(drowse, rest) }});
    };
    const upright = () => {
      clearTimeout(nt2); nods = 0;
      const now = getComputedStyle(nod).rotate; if (an) { an.onfinish = null; an.cancel(); an = null }
      nod.style.rotate = ''; if (parseFloat(now)) G.play(nod, [{rotate: now}, {rotate: '0deg'}], {ms: G.T.small});
    };

    // 换位子只在看不见的时候：被清单盖住、页面在后台、或者她睡着而且已经暗下来。醒着时玩偶只跟着睡窝一点一点挪，不跳。
    // 例外：早上 6 点和傍晚 6 点半，日光换月光，睡窝自己一下子从墙的一头到另一头，这时大家同一刻跟着换，不然会被睡窝压住
    let slept = 0, st, seen = bx;
    const unseen = () => body.classList.contains('covered') || document.hidden || (asleep() && performance.now() - slept > 6000);
    const shift = forceUnseen => {
      clearTimeout(st);
      const n = arrange(), jump = n.hog !== at.hog || Math.abs(n.doll - at.doll) > 1;
      const flip = Math.abs(bx - seen) > 20; seen = bx;
      if (jump && !flip && !forceUnseen && !unseen()) return;
      if (jump && !flip && an) { st = setTimeout(() => shift(forceUnseen), 500); return }   // 正打着瞌睡，等这一下歪完
      settle(n); if (jump && nod) nod.style.rotate = nods ? lean * (nods < 3 ? 1 : 5) + 'deg' : '';
      G.layout();
    };
    // 合并窗光与换位定时器：页面在后台或被清单盖住时不空转重绘，切回墙面/前台时按最新时间一次补算
    setInterval(() => { if (!G.visible()) return; light(now()); place(); shift() }, TICK);
    const refresh = () => { if (!G.visible()) return; light(now()); shift(true); place() };
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh() });
    G.on('view', v => { if (v === 'wall') refresh() });
    let was = false, hid = false;
    new MutationObserver(() => {
      const c = body.classList.contains('covered'); if (c !== hid) { hid = c; if (c) { light(now()); shift(true) } }
      const on = asleep(); if (on === was) return; was = on; clearTimeout(st);
      if (on) { slept = performance.now(); st = setTimeout(() => shift(), 6600) }
      if (!nod) return;
      if (on) { clearTimeout(nt2); nt2 = setTimeout(drowse, 3000) } else upright();
    }).observe(body, {attributes: true, attributeFilter: ['class']});
    if (q.has('cheer')) G.on('still', s => { if (s.from === 'enter') G.seats(G.cfg.cheer({n: G.charms.length})) });
  },
});
