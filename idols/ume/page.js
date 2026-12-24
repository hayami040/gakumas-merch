// 花海佑芽的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 自己画的摆设（不是商品）：比脸大的饭团、垫在下面的格子布、夹住团扇柄的墙夹
const RICE = `<svg viewBox="0 0 215 195" aria-hidden="true"><g stroke="#7a3b2b" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"><path d="M107 6C115 6 121 8 126 11C121 23 127 33 137 33C133 45 141 55 152 53C149 64 157 72 166 69L199 131C213 159 201 188 169 189L46 189C14 188 2 159 16 131L63 41C75 18 88 6 107 6Z" fill="#fffdf9"/><path d="M199 131C213 159 201 188 169 189L46 189C32 189 21 183 15 174C60 181 128 180 160 168C184 158 196 146 199 131Z" fill="#f6e4d6" stroke="none"/><path d="M107 6C115 6 121 8 126 11C121 23 127 33 137 33C133 45 141 55 152 53C149 64 157 72 166 69L199 131C213 159 201 188 169 189L46 189C14 188 2 159 16 131L63 41C75 18 88 6 107 6Z" fill="none"/><path d="M72 189L72 122C72 115 76 112 82 112L131 112C137 112 141 115 141 122L141 189Z" fill="#33423b"/><path d="M84 126L84 178M97 124L97 178M129 125L129 178" stroke="#53665c" stroke-width="2"/></g><g fill="none" stroke="#e3c9b7" stroke-width="2" stroke-linecap="round"><path d="M88 34l7-5M70 62l3-8M104 52l8 3M92 80l8-4M58 92l6 5M118 74l3-8M140 92l7 4M42 124l3-8M54 148l8 2M34 158l5-6M156 118l6-5M168 146l3-8M160 168l8-2M110 98l8 1M78 102l-7-4"/></g></svg>`;
const CLOTH = `<svg viewBox="0 0 290 40" aria-hidden="true"><g stroke="#7a3b2b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M10 22C40 10 92 5 145 5C200 5 252 10 280 21C286 25 280 30 270 31C262 36 250 30 240 34C228 38 214 33 200 36C176 39 112 39 88 36C74 33 62 38 50 34C40 30 28 36 20 31C10 30 4 26 10 22Z" fill="#f7b9a2"/></g><path d="M52 11L38 33M84 7L74 35M116 5L111 37M148 5L149 38M180 6L187 37M212 9L225 35M243 13L259 32M24 18C80 11 210 11 266 18M14 26C80 21 210 21 276 26" fill="none" stroke="#fdefe7" stroke-width="5" stroke-opacity=".8"/></svg>`;
const CLIP = `<svg viewBox="0 0 60 64" aria-hidden="true"><g stroke="#7a3b2b" stroke-width="3" stroke-linejoin="round"><path d="M6 8H54C56 8 58 10 58 12V44C58 54 50 61 40 61H20C10 61 2 54 2 44V12C2 10 4 8 6 8Z" fill="#eda68d"/><circle cx="10.500" cy="20" r="3.200" fill="#fdefe7" stroke-width="2.200"/><circle cx="49.500" cy="20" r="3.200" fill="#fdefe7" stroke-width="2.200"/></g></svg>`;
// 签名外圈的梅花，照签名的线缩小
const UME = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M10.8 9.1C10.9 8.8 11.0 7.9 11.1 7.4C11.2 6.8 11.3 6.2 11.5 5.7C11.7 5.3 12.0 4.9 12.5 4.5C12.9 4.1 13.5 3.5 14.1 3.3C14.7 3.0 15.3 2.9 16.0 2.8C16.6 2.8 17.4 2.9 17.9 3.1C18.5 3.2 19.0 3.5 19.4 3.8C19.9 4.1 20.3 4.4 20.5 4.9C20.8 5.3 21.0 5.9 21.2 6.4C21.3 6.9 21.2 7.4 21.3 7.9C21.4 8.4 21.5 9.1 21.6 9.3C21.8 9.4 22.5 9.3 23.0 9.3C23.6 9.3 24.3 9.4 24.9 9.5C25.4 9.7 25.9 9.8 26.4 10.1C26.9 10.4 27.4 10.7 27.9 11.2C28.4 11.7 29.0 12.3 29.4 12.9C29.7 13.5 30.0 14.2 30.0 14.8C30.0 15.4 29.9 16.2 29.7 16.8C29.4 17.4 28.9 18.1 28.5 18.5C28.0 19.0 27.5 19.4 26.9 19.6C26.3 19.9 25.6 20.1 24.9 20.2C24.2 20.2 22.9 20.1 22.5 20.1C22.8 20.2 23.6 20.4 24.1 20.7C24.7 21.1 25.2 21.7 25.6 22.3C26.0 22.8 26.4 23.5 26.6 24.1C26.9 24.7 27.0 25.4 27.0 26.0C27.0 26.6 26.9 27.1 26.6 27.6C26.4 28.1 25.9 28.6 25.4 28.8C24.8 29.1 24.1 29.2 23.4 29.2C22.7 29.1 21.9 29.0 21.2 28.8C20.4 28.5 19.6 28.2 18.9 27.8C18.2 27.3 17.5 26.7 16.9 26.2C16.4 25.7 16.1 25.2 15.8 24.8C15.4 24.3 15.0 23.8 14.9 23.5C14.7 23.9 14.0 24.7 13.5 25.2C12.9 25.7 12.1 26.2 11.5 26.6C10.9 27.0 10.3 27.4 9.7 27.6C9.2 27.8 8.6 27.9 8.0 27.9C7.4 27.9 6.9 27.7 6.4 27.5C5.9 27.2 5.5 26.7 5.2 26.2C4.8 25.7 4.6 25.2 4.5 24.5C4.5 23.8 4.6 22.9 4.8 22.3C5.0 21.6 5.3 21.0 5.6 20.5C6.0 20.0 6.4 19.5 6.8 19.2C7.2 18.9 7.8 18.8 8.1 18.7C7.8 18.8 6.9 19.0 6.3 19.0C5.6 19.0 4.8 19.0 4.3 18.8C3.7 18.6 3.3 18.3 2.9 17.9C2.6 17.5 2.4 17.1 2.2 16.5C2.0 16.0 2.0 15.2 2.0 14.6C2.0 13.9 2.2 13.3 2.4 12.8C2.7 12.3 3.1 11.9 3.5 11.5C4.0 11.0 4.6 10.6 5.2 10.3C5.7 10.1 6.2 9.9 6.8 9.7C7.4 9.6 8.1 9.5 8.8 9.5C9.4 9.5 10.5 9.5 10.8 9.5Z" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const FAN = 'as243364.ume';
// 从她那一位往两边传：她跳 14 像素，每隔一位矮 1 像素、晚 35 毫秒
const ripple = (me, n) => Array.from({length: n}, (_, i) => [i, Math.abs(i - me) * 35, 14 - Math.abs(i - me)]);

Gakumas.mount({
  data: IDOL,
  wall: {W: 260, H: 152, VIEW: 143, SHELF: 115, FLOOR: 138.5},
  sign: {box: [73.5, 8, 22, 20.75], svg: signSVG()},
  mark: () => UME,
  swing: {k: 60, c: 2.4, kick: [170, 60, 24]},
  cheer: ({me, n}) => ripple(me, n),
  tape: 95.3,
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数]。挂件的图带着链子，高度按本体折算过
  place: {
    'as243364.ume': [6, 8, 42], 'kuji2-d.saki+ume': [6, 57, 42], 'kuji6-d.ume': [41, 8, 42], 'as229520.ume': [45.5, 56, 29.7], 'as219792.ume': [78, 36, 32.5], 'kuji1-i.ume': [99.5, 5, 100],
    'as219736.ume': [167, 5, 34], 'kuji3-d.ume': [167, 42.5, 59], 'kuji4-d.china+hiro+ume+misuzu': [192, 42.5, 42], 'kuji5-e.lilja+china+ume': [225, 42.5, 42],
    // 架上：小立牌不排成一队，各自插在徽章、手办、玩偶、挂旗之间，有疏有密。架下的挂件也打散：团扇跟前挤着三件，饭团那一段（28～58）和银纸带那一处（95～99.5，架上也空着）不放东西
    // 写的顺序就是从左到右的顺序：扫过一件时带动的“左右邻居”和 Tab 键都照它走
    'kuji5-g.ume': [5.5, 's', 9], 'kuji2-g.ume': [11.4, 's', 7.5], 'kuji1-p.ume': [20.6, 's', 9], 'p14913-3.ume': [44.5, 's', 25], 'kuji3-h.ume': [57, 's', 9], 'as204478.ume': [65, 's', 16.1],
    'kuji1-o.ume': [79, 's', 7], 'as204479.ume': [87.6, 's', 15.8], 'kuji2-h.ume': [101.5, 's', 9], 'kuji3-f.ume': [108, 's', 7.5], 'as232533.ume': [116.8, 's', 7.5], 'kuji7-h.ume': [133, 's', 9], 'as243351.ume': [139.8, 's', 7.5],
    'kuji4-i.ume': [161, 's', 9], 'kuji5-f.ume': [166.6, 's', 6.4], 'as252305.ume': [190, 's', 16.5], 'kuji6-h.ume': [202.6, 's', 9.5], 'kuji7-e.ume': [210, 's', 20], 'kuji7-g.ume~a': [223.5, 's', 29.7], 'kuji7-g.ume~b': [247.5, 's', 10],
    'kuji6-g.ume': [4.5, 'h', 11.8], 'kuji1-m.ume': [11.8, 'h', 10.5], 'as219778.ume': [24, 'h', 10.4], 'p12299-1.saki+ume': [61, 'h', 7.4], 'kuji7-d.ume': [69.5, 'h', 13.4],
    'kuji7-f.ume': [104, 'h', 12], 'kuji2-f.ume': [114.5, 'h', 10.9], 'as238010.ume': [152, 'h', 19.8], 'kuji4-h.ume': [198, 'h', 10.4], 'as213419.ume': [205, 'h', 9.4], 'kuji3-e.ume': [214.5, 'h', 13.1],
  },
  back: ['kuji2-d.saki+ume', 'kuji6-d.ume', 'as229520.ume', 'as219792.ume', 'kuji1-i.ume', 'as219736.ume', 'kuji3-d.ume', 'kuji4-d.china+hiro+ume+misuzu', 'kuji5-e.lilja+china+ume', 'as243364.ume'],
  setup(G) {
    const q = G.q, now = () => performance.now();
    const clip = G.layer('prop clip', 'back'), cloth = G.layer('prop cloth', 'front'), rice = G.layer('prop rice', 'front');
    clip.innerHTML = CLIP; cloth.innerHTML = CLOTH; rice.innerHTML = RICE;
    G.on('layout', () => { G.put(clip, 18.25, 45.4, 5, 5.33); G.put(cloth, 28.5, G.FLOOR - 1.6, 29, 4); G.put(rice, 32.2, G.FLOOR - 18.4, 21.5, 19.5) });

    // 大团扇：绕柄底转。撞一下、扇几下、收齐时都是同一根弹簧，中途再来就从当前角度和速度接着走
    const fan = G.piece(FAN); fan.im.style.transformOrigin = '50% 97%';
    const sway = G.spring(null, {k: 500, c: 18, apply: a => { fan.im.style.rotate = a ? a.toFixed(2) + 'deg' : '' }});
    // 饭团：最重，跳起来再落下，落地以后绕底边晃
    const rock = G.spring(rice, {k: 85, c: 4.2, at: '50% 100%'});
    const hop = (cm, v) => G.play(rice, [{translate: '0 0', easing: G.E.rise}, {translate: `0 ${-cm * G.u}px`, easing: G.E.fall}, {translate: '0 0'}], {ms: 240 * Math.sqrt(cm / 3), ease: 'linear', done: () => { if (G.visible()) rock.hit(v) }});

    // 还没出手的那几下都排在这里：去清单时全部取消，团扇放回 0，回到墙面时看到的就是静的
    const due = new Set(), later = (f, ms) => { const t = setTimeout(() => { due.delete(t); f() }, ms); due.add(t) };
    let stopWave = () => {}, busy = 0;
    G.on('view', v => { if (v === 'list') { due.forEach(clearTimeout); due.clear(); stopWave(); busy = 0; if (!G.calm) sway.to(0) } });
    // 照现在的手感算：每隔 220 毫秒推一下、推 n 下，每下 1 的力，最远摆到几度。想让它摆多大，用这个数反推力度
    const reach = (hang, n = 1) => {
      const k = G.swing.k * (hang ? 1 : 6), c = G.swing.c * (hang ? 1 : 5), dt = 1 / 240; let a = 0, v = 0, far = 0;
      for (let i = 0; i < 480; i++) { if (i % 53 === 0 && i < 53 * n) v++; v += (-k * a - c * v) * dt; a += v * dt; far = Math.max(far, a) }
      return far;
    };
    const mid = o => { const b = G.box(o); return b.x + b.w / 2 };

    // 进场：像有人从左边扑上来撞到墙。团扇和饭团先动，冲击往右传，越远越轻；临时多加阻尼，一秒左右停稳
    function bump(p) {
      if (G.calm) return;
      G.swing.c = 6.5; setTimeout(() => { G.swing.c = 2.4 }, 1600);
      sway.hit(470 * p); hop(2 * p, 84 * p);
      stopWave = G.wave({x0: 0, speed: 520, v: -150 * p, decay: 140});
      const most = 1.36 / reach(false);                    // 海报再用力也歪不过 1.4 度，不然像纸板；团扇不是海报，不封顶
      for (const o of G.pieces) if (!o.hang) {
        const d = mid(o), far = p * Math.exp(-d / 140), v = o.stand ? 3500 / G.box(o).h * far : -(o === fan ? 82 * far : Math.min(82 * far, most));      // 立着的按高度给力，末端都挪 1 厘米左右
        later(() => G.kick(o, v), d / 520 * 1000);
      }
      G.seats(ripple(G.charms.findIndex(c => c.slug === 'ume'), G.charms.length));
      later(() => G.store.set('bumped', Date.now()), 1000);      // 看完才算撞过：没到一秒就去了清单，下次照样用全力
    }
    G.on('still', s => {
      if (s.from !== 'enter' || s.view !== 'wall') return;
      bump(q.has('bump') ? +q.get('bump') || 1 : (Date.now() - G.store.get('bumped', 0) < 6e5 ? .5 : 1) * (G.from === 'saki' ? 1.3 : 1));      // 十分钟内再来就轻一半；从姐姐的页面过来更用力
    });

    // 碰到大团扇：扇三下，附近的挂件被风吹得往外偏（左边的往左、右边的往右），近的先动，每远 50 厘米减半。扇着的时候再碰不叠加
    // 直接定下端挪几厘米，再按各自的长度反推力度：短的挂件不会吃亏。挪不到 0.8 厘米的远看看不见，就不吹
    function blow(n = 3) {
      if (G.calm || now() < busy) return;
      const t0 = now(), ms = n * 220, fx = 20.75, one = reach(true, n); busy = t0 + ms + 260;
      sway.to(() => { const t = now() - t0; return t < ms ? 11 * Math.sin(t / 220 * 2 * Math.PI) : 0 });
      for (const o of G.pieces) if (o.hang) {
        const side = mid(o) - fx, d = Math.abs(side), cm = 1.9 * Math.pow(.5, d / 50); if (cm < .85) continue;
        const v = Math.asin(Math.min(1, cm / G.box(o).h)) * 180 / Math.PI / one * (side < 0 ? 1 : -1);      // 角度是正的，下端往左
        for (let i = 0; i < n; i++) later(() => G.kick(o, v), i * 220 + 60 + d * 3);
      }
    }
    G.on('hover', h => { if (h.on && h.key === FAN) blow() });
    fan.b.addEventListener('focus', () => { if (fan.b.matches(':focus-visible')) G.seen(fan.b, () => blow()) });      // 键盘走过来时等镜头到了、看得见它了再扇
    // 收齐一个系列、回到墙面：等那几件自己动完，团扇扇三下（全部收齐扇五下），饭团跟着蹦一下
    const praise = all => later(() => { blow(all ? 5 : 3); hop(1.4, 50) }, 320);
    G.on('done', d => praise(d.all));
    // 调试：?bump=1 按这个力度撞；?blow=1 扇一次；?done=1（或 ?done=all）看收齐以后的样子和观众席
    if (q.has('blow') || q.has('done')) G.on('still', s => {
      if (s.from !== 'enter') return;
      if (q.has('blow')) setTimeout(blow, 2000);
      if (q.has('done')) setTimeout(() => { G.seats(ripple(G.charms.findIndex(c => c.slug === 'ume'), G.charms.length)); praise(q.get('done') === 'all') }, 2000);
    });
  },
});
