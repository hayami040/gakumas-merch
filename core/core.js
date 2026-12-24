/* 共用底座：墙面、走近、清单、挂件晃动、底部切换，和全站共用的动作。14 页共用，只由指挥改。
   每页在自己的 page.js 里调用 Gakumas.mount({...})，专属细节写在 setup(G) 里，只用下面公开的东西。
   说明见 site/core/README.md。坐标一律是厘米：x 从墙的左边量，y 从墙的上沿往下量。 */
(function () {
'use strict';
const q = new URLSearchParams(location.search);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const BASE_W = 250, BASE_VIEW = 138, NEAR = 3.7;   // 走近后的放大倍数按这面标准墙算，各页走近后一厘米占的像素相同
const MARKS = 'gakumas-marks';                      // 全站共用的勾选记录：{商品编号: 1 有 | 2 想要 | 3 都勾}
const KINDS = [['have', '有', 1], ['want', '想要', 2]];
// 全站共用的时长（毫秒）和缓动：收走、应答、小件、大件、镜头、慢动作；应＝回应用户，掉、抛＝匀加速，挪＝从静止到静止
const T = {snap: 80, ack: 160, small: 320, big: 640, cam: 1500, slow: 2400};
const E = {ack: 'cubic-bezier(.2,.7,.2,1)', fall: 'cubic-bezier(.333,0,.667,.333)', rise: 'cubic-bezier(.333,.667,.667,1)', move: 'cubic-bezier(.3,0,.15,1)', cam: 'cubic-bezier(.45,.05,.2,1)'};
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
// 首页会在鼠标停住时把那一页先在后台打开（预渲染），脚本真的会跑。人还没进来就写记录，等于没去过也算去过：
// 这时写的先放在 held 里，读也先看这里；真的点进来了再一次写进浏览器，没点就什么都不留
const held = new Map();
const save = (k, s) => { try { localStorage.setItem(k, s) } catch (e) {} };
const read = (k, d) => { try { const v = held.has(k) ? held.get(k) : localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch (e) { return d } };
const write = (k, v) => { const s = JSON.stringify(v); if (document.prerendering) held.set(k, s); else { held.delete(k); save(k, s) } };
document.addEventListener('prerenderingchange', () => { held.forEach((s, k) => save(k, s)); held.clear() });
// 首页是本页往上两层的那个目录（site/index.html）
const HOME = new URL('../../', location.href).pathname;
const isHome = e => { try { const p = new URL(e.url); return p.origin === location.origin && p.pathname.replace(/index\.html$/, '') === HOME } catch (_) { return false } };      // e 是浏览器给的一条访问记录；没有记录、别的网站都算不是
const cameFrom = () => window.navigation && navigation.activation && navigation.activation.from;      // 刚才是从哪一页过来的（浏览器记的）
const CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function mount(cfg) {
  const data = cfg.data, slug = data.slug, roster = window.ROSTER || [];
  const g = Object.assign({W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 134, floorH: 40, plankH: 2, underH: .6, hang: 1.4, nearAt: .6}, cfg.wall);
  const W = g.W, H = g.H, VIEW = g.VIEW, SHELF = g.SHELF, FLOOR = g.FLOOR;
  const shelves = [{y: SHELF}].concat(cfg.shelves || []);         // 第 0 层是主架子，整面墙通长；其余可以是一小段 {y, x, w}
  // 挂件的手感：k 越大摆得越快，c 越大停得越快，kick 是被碰到的那件和左右邻居各得多大的力；stand 是立着的被碰到时晃多大（0 不晃）；len 为真时越长的挂件摆得越慢
  const swing = Object.assign({k: 38, c: 1.5, kick: [95, 22, 8], stand: 0, len: false}, cfg.swing);
  const by = Object.fromEntries(data.items.flatMap(i => i.was ? [[i.id, i], [i.was, i]] : [[i.id, i]]));      // was：对照表改过编号的，page.js 里的片名可能还是原来的，两个都认
  const body = document.body;
  let G;                                                  // 下面的函数里会提前用到，放在最前面声明

  // 页面骨架
  document.title = cfg.title || `${data.name.replace(/\s/g, '')}的周边`;
  body.dataset.view = 'wall';
  body.insertAdjacentHTML('afterbegin',
    `<h1 class="vh" lang="ja">${esc(data.name)}</h1>` +
    '<main id="view"><div id="wall"></div><div id="tag"></div><div id="list"><div id="when" hidden></div><div class="sheet"><div id="l"></div><div id="r"></div></div></div></main>' +
    '<nav><div class="idols"></div><div class="tools"><button id="back" hidden>退后</button><a href="../../index.html">首页</a><button id="bw" aria-pressed="true">墙面</button><button id="bl" aria-pressed="false">清单</button></div></nav>');
  const $ = i => document.getElementById(i), wall = $('wall'), tag = $('tag'), view = $('view');
  const tempo = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tempo')) || 1.5;   // 走近、退后的秒数，各页在 page.css 里定
  const visible = () => body.dataset.view === 'wall' && !document.hidden;                                     // 墙看得见：没被清单盖住，页面也在前台

  // 事件：各页用 G.on('名字', fn) 听，G.off 取消
  const subs = {};
  const on = (n, f) => { (subs[n] = subs[n] || []).push(f); return G };
  const off = (n, f) => { const a = subs[n] || [], i = a.indexOf(f); if (i >= 0) a.splice(i, 1); return G };
  const emit = (n, a) => { for (const f of (subs[n] || []).slice()) { try { f(a) } catch (e) { console.error(`[${slug}] ${n}`, e) } } };

  // 墙上的东西。顺序（从后到前）：墙面、地面、签名、back 层、靠后的周边、架子、其余周边、front 层、over 层
  const div = c => { const e = document.createElement('div'); e.className = c; return e };
  const paint = div('paint'), floor = div('floor'), sign = div('sign');
  wall.append(paint, floor, sign);
  if (cfg.sign) sign.innerHTML = cfg.sign.svg;
  const backEnd = document.createComment('back'), frontEnd = document.createComment('front');
  wall.append(backEnd);
  const pieces = [], P = cfg.place || {}, BACK = cfg.back || [];
  let ht, pt, u = 1, ext = 0, near = false, cx = W / 2 + 8, lastKey = null, aim = null;      // aim：走近时镜头竖着对准哪里，空着就是主架子那一带
  let mx = -1, my = -1, tm = -1e9;                       // 鼠标上次真的挪动的位置和时刻

  function piece(k) {
    const spec = P[k], opt = spec[3] || {}, it = by[opt.item || k.split('~')[0]];
    if (!it) { console.error(`[${slug}] place 里的 ${k} 找不到对应的商品`); return }
    // 图用 pics.js 挑的那张小图；没有小图数据的，照旧取原图、等它到了再排
    const b = document.createElement('button'), pic = window.Pics && Pics.take(k), im = pic ? pic.im : new Image();
    im.alt = ''; if (!pic) im.src = opt.img || `img/${k}.webp`; b.append(im); wall.append(b);
    b.setAttribute('aria-label', `${it.kind} ${it.size || ''}`.trim());
    const hang = spec[1] === 'h', stand = spec[1] === 's';
    const o = {k, b, im, it, a: 0, v: 0, hang, stand, shelf: opt.shelf || 0, rot: opt.rot || 0, swing: hang, len: spec[2], quiet: !!(opt.quiet || it.guest), pic};      // quiet：走近时不点头、收齐时不跟着跳（别人的周边本来就是）
    im.style.transformOrigin = stand ? '50% 100%' : '50% 0';      // 立着的绕底边，挂着的、贴在墙上的绕上沿：晃和歪都绕这里，按钮本身不动
    if (o.rot) im.style.rotate = o.rot + 'deg';
    const show = () => {
      tag.innerHTML = `<b>${esc(it.kind)}</b>${esc(it.size || '')}`; tag.style.visibility = 'visible'; spot();
      clearTimeout(pt); pt = setTimeout(() => { if (tag.style.visibility === 'visible' && (b.matches(':hover') || document.activeElement === b)) spot() }, 340);      // 有的页会把这一件拿起来一点：等它到位再对一次
    };
    const spot = () => {                                   // 品名框放哪儿：照图片现在真正在的位置算（被拿起来、歪着的都算进去）
      const r0 = b.getBoundingClientRect(), r1 = im.getBoundingClientRect(), m = view.getBoundingClientRect();
      const r = {left: Math.min(r0.left, r1.left), right: Math.max(r0.right, r1.right), top: Math.min(r0.top, r1.top), bottom: Math.max(r0.bottom, r1.bottom)}; r.width = r.right - r.left;
      // 品名框不盖住这一件：挂着的放在下面，别的放在上面；那一边放不下（走近后顶着画面边）就换到另一边；上下都放不下（比窗口还高）放到旁边
      const tw = tag.offsetWidth, th = tag.offsetHeight, mid = Math.max(8, Math.min(innerWidth - tw - 8, r.left + r.width / 2 - tw / 2));
      const up = r.top - th - 8, down = r.bottom + 8, okUp = up >= m.top + 8, okDown = down + th <= m.bottom - 8;
      let x = mid, y = (hang ? okDown || !okUp : !okUp && okDown) ? down : up;
      if (!okUp && !okDown) { y = Math.max(m.top + 8, Math.min(m.bottom - th - 8, r.top + 16)); x = r.right + 8 + tw <= innerWidth - 8 ? r.right + 8 : r.left - tw - 8 >= 8 ? r.left - tw - 8 : mid }
      tag.style.left = x + 'px'; tag.style.top = y - m.top + 'px';
    };
    const hide = () => { clearTimeout(ht); ht = setTimeout(() => tag.style.visibility = 'hidden', 120) };
    const enter = e => {
      clearTimeout(ht); ht = setTimeout(show, tag.style.visibility === 'visible' ? 0 : 260);
      if (o.swing) push(o, (e.movementX || 6) > 0 ? -1 : 1);      // 鼠标往右扫，挂件下端往右摆：绕上沿转，角度是负的
      else if (o.stand && swing.stand) kick(o, ((e.movementX || 6) > 0 ? 1 : -1) * swing.stand);
      emit('hover', {key: k, piece: o, on: true});
    };
    // 镜头在动、鼠标没动时，东西会自己滑到鼠标底下：这不算碰到，等鼠标真的动了再算
    b.onmouseenter = e => { if (performance.now() - tm > 200) { o.wait = true; return } enter(e) };
    b.onmousemove = e => { if (o.wait && performance.now() - tm < 200) { o.wait = false; enter(e) } };
    b.onfocus = () => {
      clearTimeout(ht);
      if (o.arrive) { o.arrive = false; return }               // 从清单点过来的：镜头已经在路上了，不用再对一次
      if (near && b.matches(':focus-visible') && (lastKey !== k || !inView(o))) {      // 走近以后用键盘走到另一件：镜头对过去（它就成了“刚看的那件”），站定了再出品名
        const once = () => { off('still', once); if (document.activeElement === b) show() };
        go(k); on('still', once);
      } else show();
    };
    b.onmouseleave = () => { if (o.wait) { o.wait = false; return } hide(); emit('hover', {key: k, piece: o, on: false}) };
    b.onblur = () => { b.classList.remove('mf'); hide() };
    b.onclick = e => { b.classList.toggle('mf', !!e.detail); go(k, {pt: e.detail ? cmAt(e.clientX, e.clientY) : null}) };      // mf：鼠标点的。之后按 Escape 退后，这一件外面不冒出键盘的焦点框（core.css）      // 键盘按回车时 detail 是 0，没有“点在哪儿”
    if (!pic) im.onload = layout;
    whole(im);
    pieces.push(o); return o;
  }
  BACK.forEach(piece);
  const planks = shelves.map(() => [div('plank'), div('under')]);
  planks.forEach(p => wall.append(...p));
  Object.keys(P).filter(k => !BACK.includes(k)).forEach(piece);
  wall.append(frontEnd);

  // 给各页放自己的摆设：slot 是 'back'（周边后面）、'front'（周边前面）、'over'（最上面，比如光）
  function layer(el, slot) {
    if (typeof el === 'string') el = div(el);
    if (slot === 'back') wall.insertBefore(el, backEnd); else if (slot === 'over') wall.append(el); else wall.insertBefore(el, frontEnd);
    return el;
  }
  const overlay = el => { if (typeof el === 'string') el = div(el); view.insertBefore(el, tag); return el };   // 不跟着墙缩放的一层
  const put = (e, x, y, w, h) => Object.assign(e.style, {left: x * u + 'px', top: y * u + 'px', width: w * u + 'px', height: h * u + 'px'});
  const topOf = (o, h) => { const sy = shelves[o.shelf].y; return o.stand ? sy - h : o.hang ? sy + g.hang : P[o.k][1] };
  // 宽高比照原图的：小图缩过，零头对不准。sized：知道多大了，可以排、可以晃
  const sized = o => o.pic || o.im.naturalWidth;
  const box = o => { const [x, , h] = P[o.k], w = o.pic ? h * o.pic.w / o.pic.h : h * o.im.naturalWidth / o.im.naturalHeight; return {x, y: topOf(o, h), w, h} };
  const tilt = (o, deg) => { o.rot = deg; o.im.style.rotate = deg ? deg + 'deg' : '' };                         // 把一件歪着摆（或摆正）

  // 弹簧：挂件带阻尼地摆，中途再碰到就从当前角度和速度接着摆；邻近的轻轻跟着动。各页自己的摆设用 G.spring 接进同一个循环
  let raf = 0, last = 0;
  const springs = [];
  const hidden = () => body.classList.contains('covered');                                                     // 墙被清单盖住的时候不收力：各页自己排的定时到点了也推不动，回来不会接着晃
  function start() { if (!raf && !hidden()) { last = performance.now(); raf = requestAnimationFrame(tick) } }
  function push(o, dir) {                                  // 推一件挂件，同一段架子上邻近的跟着动。邻近按从左到右数（不按 place 里写的先后）；隔得比平常远一倍半以上的不带，分堆挂的时候别的堆不会跟着动
    if (calm || !o || hidden()) return;
    const mid = e => { const b = box(e); return b.x + b.w / 2 };
    const row = pieces.filter(e => e.hang && e.shelf === o.shelf && sized(e)).sort((a, b) => mid(a) - mid(b)), n = row.indexOf(o);
    if (n < 0) { o.v += dir * swing.kick[0]; start(); return }
    const gaps = row.slice(1).map((e, i) => mid(e) - mid(row[i])).sort((a, b) => a - b), usual = gaps.length ? Math.min(18, gaps[gaps.length >> 2]) : 0;      // “平常的间隔”取偏小的那一档，最多 18 厘米：整面墙都挂得稀的时候，隔着半面墙的不会被带动
    row.forEach((e, j) => { const d = Math.abs(j - n); if (d < swing.kick.length && (!d || Math.abs(mid(e) - mid(o)) <= usual * 1.6 * d + .5)) e.v += dir * swing.kick[d] });
    start();
  }
  function kick(o, v) { if (calm || !o || hidden()) return; o.v += v; start() }                               // 只推一件：立着的绕底边晃，贴墙的绕上沿晃
  const drawSpring = s => s.apply ? s.apply(s.a, s) : (s.el.style.transform = s.a ? `rotate(${s.a.toFixed(3)}deg)` : '');
  function spring(el, o = {}) {                            // 返回 {a, v, hit(速度), to(目标或函数), set(角度)}；默认把数值当角度转 el，也可以给 apply(数值) 自己用
    const s = {el, a: o.a || 0, v: 0, k: o.k || 38, c: o.c == null ? 1.5 : o.c, goal: o.to || 0, min: o.min, max: o.max, apply: o.apply, g0: 0};
    if (el && o.at) el.style.transformOrigin = o.at;
    s.hit = v => { if (!calm && !hidden()) { s.v += v; start() } return s };
    s.to = t => { s.goal = t; if (calm) { s.a = typeof t === 'function' ? t() : t; s.v = 0; drawSpring(s) } else start(); return s };
    s.set = a => { s.a = a; s.v = 0; drawSpring(s); return s };
    springs.push(s); if (s.a) drawSpring(s); return s;
  }
  function rest() {                                         // 一切晃着的东西立刻停在各自该在的位置
    for (const e of pieces) if (e.a || e.v) { e.a = e.v = 0; e.im.style.transform = '' }
    for (const s of springs) { const goal = typeof s.goal === 'function' ? s.goal() : s.goal; if (s.a !== goal || s.v) { s.a = goal; s.v = 0; s.g0 = goal; drawSpring(s) } }
  }
  const STEP = 1 / 240;                                    // 固定小步：掉帧时不会算飞，60 和 120 赫兹的屏幕手感一致
  function tick(t) {
    if (hidden()) { raf = 0; return }
    const span = Math.min(.064, (t - last) / 1000), n = Math.max(1, Math.round(span / STEP)), dt = span / n; last = t; let live = false;
    for (const e of pieces) if (e.a || e.v) {
      const kk = stiff(e), c = e.hang ? swing.c : swing.c * 5;
      for (let i = 0; i < n; i++) { e.v += (-kk * e.a - c * e.v) * dt; e.a += e.v * dt }
      if (Math.abs(e.a) < .04 && Math.abs(e.v) < .3) e.a = e.v = 0; else live = true;
      e.im.style.transform = e.a ? `rotate(${e.a.toFixed(3)}deg)` : '';
    }
    for (const s of springs) {
      const goal = typeof s.goal === 'function' ? s.goal() : s.goal, moved = goal !== s.g0; s.g0 = goal;
      if (!moved && s.a === goal && !s.v) continue;
      for (let i = 0; i < n; i++) {
        s.v += (-s.k * (s.a - goal) - s.c * s.v) * dt; s.a += s.v * dt;
        if (s.max != null && s.a > s.max) { s.a = s.max; s.v *= -.2 }
        if (s.min != null && s.a < s.min) { s.a = s.min; s.v *= -.2 }
      }
      if (!moved && Math.abs(s.a - goal) < .04 && Math.abs(s.v) < .3) { s.a = goal; s.v = 0 } else live = true;
      drawSpring(s);
    }
    raf = live ? requestAnimationFrame(tick) : 0;
  }
  const reach = (k, c) => { let a = 0, v = 1, m = 0; for (let i = 0; i < 2400; i++) { v += (-k * a - c * v) * STEP; a += v * STEP; if (a > m) m = a; else if (v < 0) break } return m || 1 };      // 推 1 的力，最远摆到多少度
  const stiff = e => (swing.len && e.hang && e.len ? swing.k * 11.5 / e.len : swing.k) * (e.hang ? 1 : 6);       // 立着的、贴墙的比挂着的硬 6 倍
  // 一道浪：从 x0（厘米）起按每秒 speed 厘米依次推过去。v 挂件的力，stand 立着的力，poster 贴墙的力，decay 每隔多少厘米衰减到约三分之一，dir 只往一边（1 右、-1 左）
  function wave(o = {}) {
    const timers = [];
    for (const p of pieces) {
      if (!sized(p)) continue;
      const b = box(p), d = b.x + b.w / 2 - (o.x0 || 0); if (o.dir && d * o.dir < 0) continue;
      const v = (p.hang ? (o.v == null ? 100 : o.v) : p.stand ? (o.stand || 0) : (o.poster || 0)) * Math.exp(-Math.abs(d) / (o.decay || 1e9));
      if (v) timers.push(setTimeout(() => kick(p, v), Math.abs(d) / (o.speed || 400) * 1000 + (o.delay || 0)));
    }
    return () => timers.forEach(clearTimeout);
  }
  // 原地跳一下（立着的用）：上去 cm 厘米再落回，按同一个重力
  function hop(o, cm = 3) {
    if (calm || !o) return;
    const up = 120 * Math.sqrt(cm / 3);
    o.im.animate([{translate: '0 0', easing: E.rise}, {translate: `0 ${-cm * u}px`, easing: E.fall}, {translate: '0 0'}], {duration: up * 2});
    setTimeout(() => kick(o, 60), up * 2);
  }

  // 底部那一排的颜色：接着这面墙的地面。页面在整面墙上盖了一层正片叠底的光（美鈴的窗光），就用 G.ground('那层光的颜色') 告诉这里，跟着变
  // 字用 --ink；地面太深、看不清（对比不到 4.5，手毬的深蓝），换成墙色 --paint
  function ground(light) {
    const s = document.documentElement.style, css = getComputedStyle(document.documentElement), o = new Option(), rgb = c => { o.style.color = c.trim(); return o.style.color.match(/[\d.]+/g).slice(0, 3).map(Number) };
    const f = rgb(css.getPropertyValue('--floor')).map((v, i) => light ? Math.round(v * rgb(light)[i] / 255) : v);
    const lum = c => c.reduce((a, v, i) => a + [.2126, .7152, .0722][i] * ((v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), .05), a = lum(f), b = lum(rgb(css.getPropertyValue('--ink')));
    s.setProperty('--nav-floor', `rgb(${f.join(' ')})`); s.setProperty('--nav-ink', Math.max(a, b) / Math.min(a, b) < 4.5 ? 'var(--paint)' : 'var(--ink)');
  }

  // 排版：一厘米多少像素由窗口定，退后时整面墙正好放进窗口
  function layout() {
    u = Math.min(innerWidth / W, view.clientHeight / VIEW); ext = innerWidth / u;
    planks.forEach(([p, un], i) => {
      const s = shelves[i], x = s.x == null ? -ext : s.x, w = s.w == null ? ext * 3 : s.w;
      put(p, x, s.y, w, g.plankH); put(un, x, s.y + g.plankH, w, g.underH);
    });
    if (cfg.sign) put(sign, ...cfg.sign.box);
    put(floor, -ext, FLOOR, ext * 3, Math.max(g.floorH, view.clientHeight / u)); put(paint, -ext, -H, ext * 3, H * 3);
    if (G) { G.u = u; G.ext = ext }
    emit('layout', u);
    for (const o of pieces) if (sized(o)) { const r = box(o); put(o.b, r.x, r.y, r.w, r.h) }
    apply();
  }
  const pose = () => {                                     // 镜头现在要去的位置：墙的平移和放大
    const vw = innerWidth, vh = view.clientHeight, z = near ? NEAR * Math.min(vw / BASE_W, vh / BASE_VIEW) / u : 1;
    let y = (vh - VIEW * u) * (g.rise == null ? .5 : 1 - g.rise);      // 窗口比墙“高”时多出来的那一截：一半留在墙的上面，一半露出更多地面（原来全堆在上面，墙顶空一大条）
    if (near) { y = aim ? vh * aim.frac + aim.px - aim.cm * u * z : vh * g.nearAt - SHELF * u * z; y = Math.max(y, vh - (FLOOR + g.floorH) * u * z) }
    return {z, x: near ? Math.max(vw - W * u * z, Math.min(0, vw / 2 - cx * u * z)) : (vw - W * u) / 2, y};
  };
  // 走近时镜头竖着怎么对：
  // 整件都在主架子那一带里（四边留 PAD 像素）→ 不动；有一截露在外面、大半还在这一带里 → 只挪到刚好看全；离得远的（高处的海报、地上的东西）→ 对准它的正中；
  // 比窗口还高 → 点在哪儿就看哪儿（没有“点在哪儿”时露出上半截）。
  const PAD = 28;
  const nearScale = () => NEAR * Math.min(innerWidth / BASE_W, view.clientHeight / BASE_VIEW);      // 走近后一厘米多少像素
  const frame = (r, pt) => {
    const vh = view.clientHeight, pc = nearScale(), top = SHELF - vh * g.nearAt / pc, bot = SHELF + vh * (1 - g.nearAt) / pc, pad = PAD / pc, half = (vh / 2 - PAD) / pc;
    if (r.h * pc > vh - PAD * 2 && r.h * pc <= vh - 8) return {cm: r.y + r.h / 2, frac: .5, px: 0};      // 窗口放得下、只是留不出四边的空：居中，整件都看得到
    if (r.h * pc > vh - PAD * 2) return pt ? {cm: Math.max(r.y + half, Math.min(r.y + r.h - half, pt.y)), frac: .5, px: 0} : {cm: r.y, frac: 0, px: PAD};
    if (r.y >= top + pad && r.y + r.h <= bot - pad) return null;
    if (Math.min(r.y + r.h, bot) - Math.max(r.y, top) >= r.h * .5) return r.y < top + pad ? {cm: r.y, frac: 0, px: PAD} : {cm: r.y + r.h, frac: 1, px: -PAD};
    return {cm: r.y + r.h / 2, frac: .5, px: 0};
  };
  const centerOf = (r, pt) => {                            // 横着对准哪里：比窗口宽的，点哪儿看哪儿；其余对准正中
    const half = (innerWidth / 2 - PAD) / nearScale();
    return pt && r.w > half * 2 ? Math.max(r.x + half, Math.min(r.x + r.w - half, pt.x)) : r.x + r.w / 2;
  };
  const cmAt = (px, py) => {                               // 画面上的一个点现在对着墙的第几厘米（镜头还在路上也算得对）
    const m = new DOMMatrix(getComputedStyle(wall).transform), v = view.getBoundingClientRect();
    return {x: (px - v.left - m.e) / (u * m.a), y: (py - v.top - m.f) / (u * m.a)};
  };
  const inView = o => {                                    // 这一件现在是不是整个在画面里
    const r = o.b.getBoundingClientRect(), v = view.getBoundingClientRect();
    return r.left >= v.left && r.right <= v.right && r.top >= v.top && r.bottom <= v.bottom;
  };
  function apply() {
    const p = pose();
    body.classList.toggle('near', near);
    wall.style.transform = `translate(${p.x}px,${p.y}px) scale(${p.z})`; wall.style.setProperty('--z', p.z);      // --z：焦点框按它反过来缩，走近后不会跟着变粗
    $('back').hidden = !near || body.dataset.view === 'list';
    if (G) { G.near = near; G.cx = cx; G.zoom = p.z }
    sharpen(p);
  }
  // 镜头要去的地方，图不够清楚的换成更大的（走近了就是原图）；窗口变大、挪到更细的屏幕上也走这里。
  // 载完之前不换，不和小图抢；后台预先打开的、被清单盖住的也不换。刚点的那一件先取，到了再取它两边的
  let loaded = false;
  function sharpen(p) {
    if (!loaded || document.prerendering || body.dataset.view !== 'wall') return;
    const z = u * p.z, vw = innerWidth, vh = view.clientHeight, m = vw * .25, todo = [];
    for (const o of pieces) {
      if (!o.pic) continue;
      const r = box(o), x = p.x + r.x * z, y = p.y + r.y * z, w = r.w * z, h = r.h * z;
      if (near && (x > vw + m || x + w < -m || y > vh + m || y + h < -m)) continue;
      const i = Pics.which(o.pic.a, h * (devicePixelRatio || 1), near); if (i > o.pic.i) todo.push([o, i, o.k === lastKey ? -1 : Math.abs(x + w / 2 - vw / 2)]);
    }
    todo.sort((a, b) => a[2] - b[2]); if (!todo.length) return;
    const [first, ...rest] = todo; sharper(first[0], first[1]).then(() => rest.forEach(t => sharper(t[0], t[1])));
  }
  function sharper(o, i) {                                 // 先在旁边解好再换上去，换的那一下不闪。没取到就留着小的，下次镜头动了再试
    const was = o.pic.i, im = new Image(); if (i <= was) return Promise.resolve();
    o.pic.i = i; im.src = o.pic.a[i][1];
    return im.decode().then(() => { if (o.pic.i === i) o.im.src = im.src }, () => { if (o.pic.i === i) o.pic.i = was });
  }
  const at = (x, y) => { const p = pose(); return {x: p.x + x * u * p.z, y: p.y + y * u * p.z} };                 // 镜头停稳以后，墙上某个厘米坐标在画面里的像素位置

  // 镜头：走近、退后用各页的 --tempo；已经走近时再点旁边一件，按距离缩短到 0.5～1 秒。画面站定以后发 still，各页的动作听它，不要听 transitionend
  let camEnd = 0, camT, stillT, wt;
  function settle(from, ms) {
    clearTimeout(stillT);
    stillT = setTimeout(() => emit('still', {from, near, key: near ? lastKey : null, view: body.dataset.view}), calm ? 0 : ms);
  }
  function camera(sec, from) {
    camAt = performance.now(); clearTimeout(camT); wall.style.transition = '';
    wall.style.transitionDuration = sec === tempo ? '' : sec + 's';
    apply(); camEnd = performance.now() + (calm ? 0 : sec * 1000);
    camT = setTimeout(() => { wall.style.transitionDuration = '' }, sec * 1000 + 40);
    settle(from, sec * 740);                               // 这条缓动走到 95% 的时刻
  }
  on('still', s => {                                       // 走到跟前，刚点的那一件点一下头：一排长得像的里面，马上知道点的是哪个
    if (s.from !== 'near' || !near) return;
    const o = pieces.find(e => e.k === lastKey), nod = swing.nod == null ? [4, 3] : swing.nod; if (!o || o.quiet) return;         // 别人的周边（摆设）和标了 quiet 的不点头
    const amp = o.hang ? nod[0] : o.stand ? nod[1] : 0; if (amp) kick(o, amp / reach(stiff(o), o.hang ? swing.c : swing.c * 5));
  });
  const hopSec = old => Math.min(1, .5 + .5 * Math.abs(cx - old) / 100);      // 已经走近时从第 old 厘米挪到现在的 cx 用几秒
  function go(k, opt = {}) {                               // opt.level 为真时镜头不竖着跟，只停在主架子那一带
    const o = pieces.find(e => e.k === k); if (!o) return;
    const r = box(o), was = near, old = cx, again = was && lastKey === k && !opt.pt && aim && r.h * nearScale() > view.clientHeight - PAD * 2;
    cx = centerOf(r, opt.pt); near = true; lastKey = k;
    if (again) {                                           // 比窗口高的一件，用键盘再按一次：往下看一屏的六成，到底了回到顶上
      const vh = view.clientHeight, pc = nearScale(), half = (vh / 2 - PAD) / pc, now = aim.frac === .5 ? aim.cm : r.y + half, end = r.y + r.h - half;
      aim = {cm: now >= end - .5 ? r.y + half : Math.min(end, now + vh * .6 / pc), frac: .5, px: 0};
    } else aim = opt.level ? null : frame(r, opt.pt);
    const sec = was && body.dataset.view === 'wall' ? hopSec(old) : tempo;
    set('wall', true); camera(sec, 'near');
    emit('near', {key: k, piece: o, cx});
  }
  function look(x, y) {                                    // 走到墙的第 x 厘米跟前（给各页自己的摆设用）；给了 y 就竖着对准第 y 厘米，不给就是主架子那一带
    const was = near, old = cx; cx = Math.max(0, Math.min(W, x)); near = true; lastKey = null; aim = y == null ? null : {cm: y, frac: .5, px: 0};
    const sec = was && body.dataset.view === 'wall' ? hopSec(old) : tempo;
    set('wall', true); camera(sec, 'near');
    emit('near', {key: null, piece: null, cx});
  }
  // 走近以后用键盘走到各页自己画的摆设（不是周边）：它不在画面里就把镜头对过去。周边自己会跟（piece 里的 onfocus）
  let camAt = 0;
  wall.addEventListener('focusin', e => {
    const el = e.target;
    if (!near || body.dataset.view !== 'wall' || pieces.some(o => o.b === el) || !el.matches(':focus-visible') || performance.now() - camAt < 30) return;      // 这一页自己刚调过 G.look 的不重复
    const r0 = el.getBoundingClientRect(), v = view.getBoundingClientRect(); if (!r0.width) return;
    const r = {left: r0.left, top: r0.top, right: r0.right, bottom: r0.bottom};      // 连它伸到按钮外面的部分一起算（小柜顶上的天线这类）
    for (const k of el.querySelectorAll('*')) { const q = k.getBoundingClientRect(); if (q.width && q.height) { r.left = Math.min(r.left, q.left); r.top = Math.min(r.top, q.top); r.right = Math.max(r.right, q.right); r.bottom = Math.max(r.bottom, q.bottom) } }
    if (r.left >= v.left && r.right <= v.right && r.top >= v.top && r.bottom <= v.bottom) return;
    const a = cmAt(r.left, r.top), c = cmAt(r.right, r.bottom), bx = {x: a.x, y: a.y, w: c.x - a.x, h: c.y - a.y}, old = cx;
    cx = Math.max(0, Math.min(W, centerOf(bx))); lastKey = null; aim = frame(bx);
    camera(hopSec(old), 'near'); emit('near', {key: null, piece: null, cx, el});
  });
  // 等一件摆设真的在画面里、镜头也站定了再做 fn：键盘走到画面外的摆设时，动作不会在看不见的地方演完
  const seen = (el, fn) => {
    const ok = () => { const r = el.getBoundingClientRect(), v = view.getBoundingClientRect(); return r.width > 0 && r.right > v.left + 8 && r.left < v.right - 8 && r.bottom > v.top + 8 && r.top < v.bottom - 8 };
    if (calm) { fn(); return }
    setTimeout(() => {                                     // 晚一拍再看：它只露出一点边的时候，底座这时才决定要不要把镜头对过去；等它决定了再判断
      if (performance.now() >= camEnd && ok()) { fn(); return }
      const f = () => { off('still', f); clearTimeout(t); if (ok()) fn() }, t = setTimeout(f, 2600); on('still', f);
    }, 0);
  };
  function back() { if (!near) return; near = false; aim = null; camera(tempo, 'far'); emit('far', {key: lastKey, piece: pieces.find(e => e.k === lastKey) || null}) }
  let coverT;
  function set(v, quiet) {
    const was = body.dataset.view; if (v === 'list') buildList();
    body.dataset.view = v; $('bw').setAttribute('aria-pressed', v === 'wall'); $('bl').setAttribute('aria-pressed', v === 'list');
    tag.style.visibility = 'hidden'; wall.inert = v === 'list'; apply();
    clearTimeout(coverT);
    if (v === 'list') {
      if (body.classList.contains('boot')) { body.classList.add('covered'); rest() }      // 一打开就是清单（在清单里换的人）：直接盖好，墙不闪出来
      else coverT = setTimeout(() => { body.classList.add('covered'); rest() }, calm ? 0 : 420);      // 清单盖满以后把墙藏起来，墙上的循环也停，没晃完的归位
    } else { body.classList.remove('covered'); start() }
    if (was !== v) { emit('view', v); if (!quiet) settle(was, 400) }
  }
  $('back').onclick = back; $('bw').onclick = () => set('wall'); $('bl').onclick = () => set('list');
  view.addEventListener('wheel', e => {
    if (!near || body.dataset.view === 'list') return;
    cx = Math.max(33, Math.min(W - 33, cx + (e.deltaX + e.deltaY) * .04));
    clearTimeout(wt); clearTimeout(camT);
    if (performance.now() < camEnd) {                      // 镜头还在路上：追过去，不许一帧跳到终点
      wall.style.transition = `transform .24s ${E.ack}`; apply(); camEnd = performance.now() + 240;
      wt = setTimeout(() => { wall.style.transition = ''; wall.style.transitionDuration = '' }, 260);
    } else {                                               // 已经停稳：直接跟手
      wall.style.transition = ''; wall.style.transitionDuration = '0s'; apply();
      wt = setTimeout(() => wall.style.transitionDuration = '', 80);
    }
    emit('pan', cx); settle('pan', 150);
  }, {passive: true});
  addEventListener('keydown', e => {
    if (body.dataset.view !== 'wall') return;              // 清单开着的时候镜头不动
    if (e.key === 'Escape') back();
    const d = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key];
    if (!d || !near || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    if (d[0]) cx = Math.max(33, Math.min(W - 33, cx + d[0] * 14));
    else {                                                 // 竖着挪：只在墙上有东西的那一段里挪（周边和各页走得到的摆设），到头就不动，不会挪到一片空墙、空地上
      const vh = view.clientHeight, p = pose(), mid = (vh / 2 - p.y) / (u * p.z), half = vh / 2 / (u * p.z); let a = 1e9, b = -1e9;
      for (const o of pieces) { const r = box(o); a = Math.min(a, r.y); b = Math.max(b, r.y + r.h) }
      for (const el of wall.querySelectorAll('button, [tabindex], a[href]')) if (!pieces.some(o => o.b === el)) { const r = el.getBoundingClientRect(); if (r.width) { a = Math.min(a, cmAt(r.left, r.top).y); b = Math.max(b, cmAt(r.left, r.bottom).y) } }
      const lo = Math.min(a - 8 + half, (a + b) / 2), hi = Math.max(b + 8 - half, (a + b) / 2);
      aim = {cm: d[1] > 0 ? Math.max(mid, Math.min(hi, mid + 10)) : Math.min(mid, Math.max(lo, mid - 10)), frac: .5, px: 0};
    }
    camera(.32, 'pan'); emit('pan', cx);
  });
  addEventListener('keydown', e => {                       // 清单开着：焦点还在底部按钮上的时候（刚点了“清单”），翻页的键照样翻清单
    if (body.dataset.view !== 'list' || e.altKey || e.ctrlKey || e.metaKey) return;
    const L = $('list'), a = document.activeElement, h = L.clientHeight;
    const d = {PageDown: h * .9, PageUp: -h * .9, ArrowDown: 72, ArrowUp: -72, Home: -1e9, End: 1e9}[e.key] || (e.key === ' ' && (!a || a === body) ? (e.shiftKey ? -1 : 1) * h * .9 : 0);
    if (!d) return; pinned = false;
    if (a && L.contains(a)) return;                        // 焦点在清单里：浏览器自己会滚
    e.preventDefault(); L.scrollBy({top: d, behavior: calm || Math.abs(d) > 1e6 ? 'auto' : 'smooth'});
  });
  addEventListener('resize', layout);

  // 有人在动：鼠标真的挪了 2 像素以上、按键、滚轮、按下。挂件晃动时浏览器补发的“鼠标动了”不算
  addEventListener('pointermove', e => { if (Math.hypot(e.clientX - mx, e.clientY - my) > 2) { mx = e.clientX; my = e.clientY; tm = performance.now(); emit('act', 'move') } }, {passive: true});
  ['keydown', 'wheel', 'pointerdown'].forEach(n => addEventListener(n, () => emit('act', n), {passive: true}));
  function idle(sec, rest, wake) {                        // sec 秒没人动就调 rest()，再有人动调 wake()。只在墙看得见的时候计时
    let t, resting = false;
    const arm = () => { clearTimeout(t); if (visible()) t = setTimeout(() => { resting = true; rest() }, sec * 1000) };
    on('act', () => { if (resting) { resting = false; wake && wake() } arm() });
    on('view', arm); document.addEventListener('visibilitychange', arm); arm();
  }

  // 一段有头有尾的动作。cut：'rush'＝走近、退后、切视图时用 4 倍速赶完（给带结果的动作）；'yield'＝有人一动就从当前位置 0.16 秒退回去（给没人动时的动作）
  function play(el, frames, o = {}) {
    const end = frames[frames.length - 1], keep = o.keep !== false;
    const commit = () => { if (keep) for (const k in end) if (k !== 'offset' && k !== 'easing' && k !== 'composite') el.style[k] = end[k] };
    if (calm || !el.animate) { commit(); o.done && o.done(); return null }
    const an = el.animate(frames, {duration: o.ms == null ? T.small : o.ms, easing: o.ease || E.ack, delay: o.delay || 0, fill: 'both'});
    let back = false;
    const rush = () => { if (an.playState !== 'finished') an.updatePlaybackRate(4) };
    const giveWay = () => { if (back || an.playState === 'finished') return; back = true; const t = Math.max(0, (an.currentTime || 0) - (o.delay || 0)); an.currentTime = (o.delay || 0) + t; an.updatePlaybackRate(-Math.max(1, t / T.ack)) };
    const clean = () => { off('near', rush); off('far', rush); off('view', rush); off('act', giveWay) };
    an.onfinish = () => { if (!back) commit(); an.cancel(); clean(); o.done && o.done(back) };
    an.oncancel = clean;
    if (o.cut === 'rush') { on('near', rush); on('far', rush); on('view', rush) }
    if (o.cut === 'yield') on('act', giveWay);
    return an;
  }

  // 清单：按系列分节，新的在前；勾“有”“想要”，记在浏览器里，全站按商品编号共用。
  // 两栏不是从正中间劈开：每一节接在当时较短的那一栏下面，所以左右两栏在同一屏里是同一段时间，一路往下滚就是从新到旧。
  // 上面一条年份和月份（清单长了才有）：点哪个月就跳到那个月，滚到哪里它跟着标到哪里。
  const marks = read(MARKS, {});
  const mine = data.items.filter(i => !i.guest);
  const rowsBy = {}; for (const i of mine) (rowsBy[i.g] = rowsBy[i.g] || []).push(i);      // 每个系列有哪几件
  const count = () => { let have = 0, want = 0; for (const i of mine) { const m = marks[i.id] || 0; have += m & 1; want += m >> 1 & 1 } return {have, want, total: mine.length} };
  const firstPiece = id => (pieces.find(o => o.it.id === id) || {}).k;
  const ymOf = gr => gr.ym || (((gr.date || '').match(/(\d{4})年(\d{1,2})?/) || []).slice(1, 3).filter(Boolean).map((x, i) => i ? x.padStart(2, '0') : x).join('-'));
  // 第一次要看的时候才建：一千多行是三万多个元素，占整页的 99%，一打开墙面就建等于先白等它。
  // 墙面站定以后趁浏览器空着，一节一节先建在藏着的 #list 里，所以多半点开就有；没建完就点了“清单”，剩下的当场补完。
  // 节和行的先后、cfg.mark 叫的次序不能变：燕的圈按次序换角度和编号
  let making = null, listed = false; const oneCol = matchMedia('(max-width:1000px)');
  const whenFree = window.requestIdleCallback ? f => requestIdleCallback(f) : f => setTimeout(() => { const t = performance.now(); f({timeRemaining: () => 8 - (performance.now() - t)}) }, 60);      // 没有这个功能的浏览器：每 60 毫秒建 4 毫秒
  function buildList(free) {                               // free：浏览器说现在还能空多久；不给就当场建完
    if (listed) return;
    making = making || listMaker();
    do if (making.next().done) { listed = true; return } while (!free || free.timeRemaining() > 4);
    whenFree(buildList);
  }
  function* listMaker() {                                  // 每建好一节停一下
    const ck = (id, [kind, label, bit]) => `<label><input type="checkbox" data-id="${esc(id)}" data-kind="${kind}"${(marks[id] || 0) & bit ? ' checked' : ''}><span class="box">${cfg.mark ? cfg.mark(kind) : CHECK}</span>${label}</label>`;
    const row = i => {
      const k = firstPiece(i.id), im = i.img ? `<img src="${esc(window.Pics ? Pics.thumb(i.img) : i.img)}" alt="" loading="lazy" decoding="async">` : '';
      return `<div class="r${i.size || i.price ? '' : ' nos'}" data-row="${esc(i.id)}">` +
        (k ? `<button class="pic" data-go="${esc(k)}" aria-label="去墙上看${esc(i.kind)}">${im}</button>` : `<span class="pic">${im}</span>`) +
        `<span class="k">${esc(i.kind)}${i.q ? '<span class="q">待核</span>' : ''}${i.name ? `<small lang="ja">${esc(i.name)}</small>` : ''}</span>` +
        `<span class="s"><span class="z">${esc(i.size || '')}</span>${i.price ? `<small>${esc(i.price)}</small>` : ''}</span>${KINDS.map(c => ck(i.id, c)).join('')}</div>`;
    };
    const groups = data.groups.map(gr => ({gr, rows: rowsBy[gr.id] || [], ym: ymOf(gr)})).filter(s => s.rows.length);
    const tall = s => 63 + s.rows.length * 72;             // 一节占的高：标题和节与节之间的空 63，每行 72。和 core.css 里的数一致
    // 屏幕外的节先不画，高度照 contain-intrinsic-size 预留：必须和画出来的一样高（标题 38.4＝行高 22.4＋上下各 8，每行 72；顶上的线另算），差零点几像素，跳到几十节以外就偏出二十多像素
    const sec = s => `<section data-g="${esc(s.gr.id)}" data-ym="${s.ym}" style="--n:${s.rows.length}"><div class="h"><span lang="ja">${esc(s.gr.title)}</span>${s.gr.note ? `<span>${esc(s.gr.note)}</span>` : ''}<span>${esc(s.gr.date || '')}</span></div>${s.rows.map(row).join('')}</section>`;
    const cols = [$('l'), $('r')]; let high = [0, 0];
    const side = s => { const c = oneCol.matches || high[0] <= high[1] ? 0 : 1; high[c] += tall(s); return cols[c] };      // 窄窗口只有一栏：全放左边，从新到旧一路往下
    for (const s of groups) { side(s).insertAdjacentHTML('beforeend', sec(s)); yield }
    oneCol.addEventListener('change', () => {                // 窗口拉宽、拉窄：同一批节重新分到两栏或一栏，勾选不变
      const by = new Map([...cols[0].children, ...cols[1].children].map(e => [e.dataset.g, e])); high = [0, 0];
      for (const s of groups) side(s).append(by.get(s.gr.id));
    });
    buildWhen(groups);
  }
  // 年份和月份：一行。年份都在；正在看的那一年后面跟着它有东西的月份
  let whenT = 0, pinned = false, when = null;               // when：清单建好才有。pinned：刚点了某个月，滚到头了标题也上不到顶的时候，仍然标着点的那个月，直到自己再滚
  function buildWhen(groups) {
    const bar = $('when'), list = $('list'), yms = [...new Set(groups.map(s => s.ym).filter(Boolean))].sort().reverse(), years = [...new Set(yms.map(y => y.slice(0, 4)))];
    if (mine.length < 60 || years.length < 1) { bar.hidden = true; return }
    bar.hidden = false;
    const top = e => e.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop;
    const firstOf = pre => { let best = null; for (const e of list.querySelectorAll('section[data-ym]')) if (e.dataset.ym.startsWith(pre) && (!best || top(e) < top(best))) best = e; return best };
    let now = '';
    const draw = cur => {
      if (cur === now) return; now = cur; const y = cur.slice(0, 4), f = bar.contains(document.activeElement) ? document.activeElement.dataset.ym : '';
      bar.innerHTML = years.map(Y => `<button data-ym="${Y}"${Y === y ? ' aria-current="true"' : ''}>${Y}</button>` +
        (Y === y ? yms.filter(m => m.startsWith(Y) && m.length > 4).map(m => `<button class="m" data-ym="${m}"${m === cur ? ' aria-current="true"' : ''} aria-label="${Y}年${+m.slice(5)}月">${+m.slice(5)}月</button>`).join('') : '')).join('');
      if (f) { const b = bar.querySelector(`[data-ym="${f}"]`) || bar.querySelector(`[data-ym="${f.slice(0, 4)}"]`); if (b) b.focus({preventScroll: true}) }      // 这一行重画以后，键盘的焦点留在原来那个钮上
    };
    const spy = () => {                                    // 现在看到哪儿了：两栏各自压着顶上那条线的一节里，标题离这条线近的那一节（刚滚上来的、刚跳过去的）；一样近就取新的
      whenT = 0; const y0 = list.getBoundingClientRect().top + bar.offsetHeight + 8; let cur = '', near = 1e9;
      for (const col of [$('l'), $('r')]) for (const e of col.children) {
        const r = e.getBoundingClientRect(); if (r.bottom <= y0 + 40) continue;
        const d = Math.max(0, y0 - r.top); if (d < near - 4 || Math.abs(d - near) <= 4 && e.dataset.ym > cur) { near = d; cur = e.dataset.ym } break;
      }
      if (cur) draw(cur);
    };
    bar.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      const t = firstOf(b.dataset.ym); if (!t) return;
      list.scrollTo({top: Math.max(0, top(t) - bar.offsetHeight - 8), behavior: calm ? 'auto' : 'smooth'});
      draw(t.dataset.ym.startsWith(b.dataset.ym) ? (b.dataset.ym.length > 4 ? b.dataset.ym : t.dataset.ym) : t.dataset.ym); pinned = true;
      if (!e.detail && b.dataset.ym.length > 4) { const h = t.querySelector('.h'); h.tabIndex = -1; h.focus({preventScroll: true}) }      // 键盘按的月份：焦点进到那一节，再按 Tab 就是它的第一行
    };
    for (const n of ['wheel', 'touchmove']) list.addEventListener(n, () => { pinned = false }, {passive: true});
    list.addEventListener('pointerdown', e => { if (!e.target.closest('#when')) pinned = false }, {passive: true});
    $('l').parentNode.addEventListener('focusin', e => { if (!e.target.classList.contains('h')) pinned = false });      // 键盘一行一行走下去，清单跟着滚
    when = {now: () => now, jump(ym) {                     // 直接到 ym 那个月（没有就到它之前最近的一个月），不滑动
      const m = yms.find(x => x <= ym) || yms[yms.length - 1], t = m && firstOf(m); if (!t) return;
      list.scrollTop = Math.max(0, top(t) - bar.offsetHeight - 8); draw(t.dataset.ym); pinned = true;
    }};
    list.addEventListener('scroll', () => { if (!whenT && !pinned) whenT = requestAnimationFrame(spy) }, {passive: true});
    draw(yms[0]);
  }
  $('list').onclick = e => {                               // 在清单里点小图：去墙上看这一件。焦点也落到那一件上，接着按 Tab 是它后面的那件，不会跳到底部
    const b = e.target.closest('[data-go]'); if (!b) return;
    go(b.dataset.go); const o = pieces.find(x => x.k === b.dataset.go);
    if (o) { o.b.classList.toggle('mf', !!e.detail); o.arrive = true; o.b.focus({preventScroll: true}) }
  };
  $('list').addEventListener('mouseover', e => {             // 被截断的才给完整文字的提示：系列名、小字、尺寸
    const t = e.target.closest && e.target.closest('.h>:first-child, .k small, .s .z'); if (!t) return;
    if (t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1) t.title = t.textContent; else t.removeAttribute('title');
  });

  // 收齐一个系列：每个系列只庆祝一次（取消再勾不重演；第一次打开时已经齐的直接算庆祝过）
  const rowsOf = gid => rowsBy[gid] || [], full = gid => { const r = rowsOf(gid); return r.length > 1 && r.every(i => (marks[i.id] || 0) & 1) };
  const came = read(`gakumas-${slug}-feted`, null);        // 这一页以前来过没有。第一次来：已经齐的算庆祝过，并且当场记下来，这样以后在别人页面上凑齐的才认得出是新的
  const feted = new Set(came || data.groups.map(x => x.id).filter(full));
  if (!came) write(`gakumas-${slug}-feted`, [...feted]);
  const OWED = `gakumas-${slug}-owed`;
  const queue = (read(OWED, null) || []).filter(id => data.groups.some(gr => gr.id === id));      // 收齐了、还没回到墙面演的系列。存在浏览器里：在清单里收齐、没回墙面就走了的，下次打开接着补
  const owe = () => {                                      // 共有的款是在别人的页面上勾的，凑齐了、这里还没庆祝过：记下来，下次看到这面墙时补上。返回这次有没有新的
    const n = queue.length; for (const gr of data.groups) if (full(gr.id) && !feted.has(gr.id)) { feted.add(gr.id); queue.push(gr.id) }
    if (queue.length === n) return false;
    write(`gakumas-${slug}-feted`, [...feted]); write(OWED, queue); return true;
  };
  owe();
  $('list').onchange = e => {
    const t = e.target, id = t.dataset.id, c = KINDS.find(k => k[0] === t.dataset.kind); if (!id || !c) return;
    const all = read(MARKS, {}), m = t.checked ? (all[id] || 0) | c[2] : (all[id] || 0) & ~c[2];
    if (m) all[id] = marks[id] = m; else { delete all[id]; delete marks[id] }
    write(MARKS, all);
    const cnt = count();
    emit('mark', {id, item: by[id], kind: c[0], on: t.checked, input: t, box: t.nextElementSibling, count: cnt});
    const gid = by[id] && by[id].g;
    if (c[0] === 'have' && t.checked && gid && full(gid) && !feted.has(gid)) {
      feted.add(gid); write(`gakumas-${slug}-feted`, [...feted]);
      const section = t.closest('section'), size = rowsOf(gid).length, done = cnt.have === cnt.total;
      emit('complete', {group: gid, size, all: done, section});
      if (!calm && section) {                              // 当场：这一节的记号从刚勾的那行往两头依次点一下头
        const boxes = [...section.querySelectorAll('input[data-kind=have]+.box')], me = boxes.indexOf(t.nextElementSibling), step = Math.min(30, 600 / boxes.length);
        boxes.forEach((b, i) => b.animate([{translate: '0 0'}, {translate: '0 -4px', easing: E.fall}, {translate: '0 0'}], {duration: 240, delay: Math.abs(i - me) * step, easing: E.rise}));
      }
      if (cfg.cheer && size >= (cfg.minSet || 3)) seats(cfg.cheer({me: roster.findIndex(r => r.slug === slug), n: roster.length, slugs: roster.map(r => r.slug), size, all: done}));
      queue.push(gid); write(OWED, queue);
    }
  };
  // 记号在别处改了（另一个标签页；或者用浏览器的“后退”回到这一页，浏览器拿出来的是旧页面）：照浏览器里记的重新对一遍
  // 清单还没建（或者那一节还没建到）时找不到方框，就只改 marks、不发 mark：各页听 mark 时直接用方框，没有会报错；以后建到那一节，用的就是改过的 marks
  function sync() {
    const all = read(MARKS, {}); let hit = false;
    for (const i of mine) {
      const m = all[i.id] || 0, was = marks[i.id] || 0; if (m === was) continue;
      if (m) marks[i.id] = m; else delete marks[i.id]; hit = true;
      for (const t of $('list').querySelectorAll(`input[data-id="${CSS.escape(i.id)}"]`)) {
        const c = KINDS.find(k => k[0] === t.dataset.kind); if (!c || !((m ^ was) & c[2])) continue;
        t.checked = !!(m & c[2]); emit('mark', {id: i.id, item: i, kind: c[0], on: t.checked, input: t, box: t.nextElementSibling, count: count(), sync: true});
      }
    }
    if (hit && owe()) { clearTimeout(lateT); lateT = setTimeout(() => { if (visible() && !near) celebrate() }, 900) }
  }
  addEventListener('pageshow', e => { if (e.persisted) sync() });
  addEventListener('storage', e => { if (e.key === MARKS) sync() });
  let lateT;
  on('still', s => {                                       // 回到墙面、画面站定：把攒着的演掉。各页的墙上动作听 done，不听 complete
    if (s.view !== 'wall' || near) return;
    if (s.from === 'enter' && queue.length) { clearTimeout(lateT); lateT = setTimeout(() => { if (visible() && !near) celebrate() }, 1800); return }      // 一打开就有攒着的：让进场的动作先演完
    celebrate();
  });
  function celebrate() {
    const c = count(), done = c.total > 0 && c.have === c.total, had = queue.length;
    if (had) {
      const groups = queue.splice(0); write(OWED, []);
      if (!calm) for (const o of pieces) if (groups.includes(o.it.g) && !o.quiet) { if (o.hang) kick(o, 40); else if (o.stand) hop(o, 3) }      // 墙上属于这个系列的几件一起动一下
      emit('done', {groups, all: done});
    }
    if (done && !read(`gakumas-${slug}-finale`, 0)) { write(`gakumas-${slug}-finale`, 1); setTimeout(finale, had ? 1400 : 500) }
  }

  // 全部收齐：银色纸带从墙顶落下来，全站每人只此一次；其中一小截搭住架子边留下来（各页用 tape: 厘米 给一处 4 厘米宽的空当）。纸带是 1.9 厘米宽的镀银薄膜
  const REST = '<svg viewBox="0 0 44 155" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M9 1.5 28 .6 31 18H12Z" fill="#e3e9f1" stroke="#6f7b92" stroke-width=".9" stroke-linejoin="round"/>' +                                     // 搭在架子面上的一小段
    '<path d="M24 92C19 108 13 128 15 146L33 153C33 130 29 108 24 92Z" fill="#9eabc0" stroke="#6f7b92" stroke-width=".9" stroke-linejoin="round"/>' +      // 拧过去以后露出的背面
    '<path d="M12 18H31C32 44 30 72 24 92 16 72 10 44 12 18Z" fill="#f3f6fa" stroke="#6f7b92" stroke-width=".9" stroke-linejoin="round"/>' +                // 垂下来的正面
    '<path d="M16.5 22C15.5 44 18 66 22.6 82" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M27.6 22C28.2 42 27.4 60 25.2 76" fill="none" stroke="#c3ccdb" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M22.6 104C19.6 118 18.4 132 19.6 143" fill="none" stroke="#c6cfdd" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M12 18H31" fill="none" stroke="#8792a8" stroke-width=".9"/></svg>';
  function drape(fall, wait) {                             // fall：从多高（厘米）落下来搭住；不给就是已经搭在那儿了
    if (cfg.tape == null) return null;
    const e = layer('prop silver-rest', 'front'), place = () => put(e, cfg.tape - .2, SHELF + .2, 4.4, 15.5);
    e.innerHTML = REST; on('layout', place); place();
    if (fall && !calm) {                                   // 一小截从上面飘下来，搭住架子边，垂着的那段摆两下停住
      const t1 = 1000 * Math.sqrt(2 * fall / 240);         // 薄膜轻，落得比东西慢
      e.style.transformOrigin = '50% 12%';
      e.animate([{translate: `${fall * u * .05}px ${-fall * u}px`, rotate: '18deg'}, {translate: '0 0', rotate: '-7deg'}], {duration: t1, delay: wait, easing: E.fall, fill: 'backwards'});
      e.animate([{rotate: '-7deg', easing: 'ease-in-out'}, {rotate: '5deg', offset: .3, easing: 'ease-in-out'}, {rotate: '-2.5deg', offset: .62, easing: 'ease-in-out'}, {rotate: '0deg'}], {duration: 1150, delay: wait + t1});
    }
    return e;
  }
  // 落下来的纸带画在一张画布上：每条是一根会弯、会拧的带子。拧到侧面的地方看上去变窄，正面亮、背面暗，拧的位置一路往下走，反光就跟着走。
  // 画布铺满当时的窗口，放在墙里（各页画在墙上的东西前面，所有周边和架子后面），所以不挡商品
  function finale() {
    if (calm || !visible()) { drape(); return }
    const p = pose(), vw = innerWidth, vh = view.clientHeight, dpr = Math.min(2, devicePixelRatio || 1), k = u * p.z;      // k：现在一厘米是多少屏幕像素
    const cv = document.createElement('canvas'); cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = `position:absolute;pointer-events:none;left:${-p.x / p.z}px;top:${-p.y / p.z}px;width:${vw / p.z}px;height:${vh / p.z}px`;
    wall.insertBefore(cv, backEnd);
    const c = cv.getContext('2d'); c.scale(dpr, dpr); c.translate(p.x, p.y); c.scale(k, k);                               // 之后都按墙上的厘米画
    const x0 = -p.x / k, x1 = (vw - p.x) / k, y0 = -p.y / k, y1 = (vh - p.y) / k, R = Math.random, tapes = [];             // 窗口现在露出的是墙的哪一块
    const n = Math.max(7, Math.round((x1 - x0) / 250 * 18));
    for (let i = 0; i < n; i++) tapes.push({x: x0 + (i + .5 + (R() - .5) * .9) * (x1 - x0) / n, len: 36 + R() * 46, v: 56 + R() * 26, t0: R() * .8, A: 2.4 + R() * 3.6, lam: 44 + R() * 40, f: .4 + R() * .45, ph: R() * 6.283, tw: 24 + R() * 30, om: (R() < .5 ? -1 : 1) * (2 + R() * 2.4), ps: R() * 6.283, dx: (R() - .5) * 7});
    const tone = m => { const b = m > 0 ? .68 + .32 * m * m : .36 + .26 * m * m, q = Math.round(b * 16) / 16; return `rgb(${Math.round(111 + 144 * q)},${Math.round(123 + 132 * q)},${Math.round(146 + 109 * q)})` };      // 正面从银灰到白，背面暗一档
    const draw = (t, lead, tt) => {
      const N = Math.ceil(t.len / 1.5), P = [];
      for (let i = 0; i <= N; i++) {
        const s = i * t.len / N;
        P.push([t.x + t.dx * tt + t.A * Math.sin(6.283 * (s / t.lam - t.f * tt) + t.ph) + t.A * .3 * Math.sin(6.283 * (s / (t.lam * .43) + t.f * 1.6 * tt) + t.ph * 2), lead - s, Math.cos(6.283 * s / t.tw + t.om * tt + t.ps)]);
      }
      const L = [], Rr = [];
      for (let i = 0; i <= N; i++) {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(N, i + 1)]; let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const nl = Math.hypot(nx, ny) || 1, w = Math.max(.09, Math.abs(P[i][2])) * .95;
        nx *= w / nl; ny *= w / nl; L.push([P[i][0] - nx, P[i][1] - ny]); Rr.push([P[i][0] + nx, P[i][1] + ny]);
      }
      c.lineWidth = .9 / k; c.lineJoin = 'round';
      for (let i = 0; i < N; i++) {
        c.fillStyle = c.strokeStyle = tone((P[i][2] + P[i + 1][2]) / 2);
        c.beginPath(); c.moveTo(L[i][0], L[i][1]); c.lineTo(Rr[i][0], Rr[i][1]); c.lineTo(Rr[i + 1][0], Rr[i + 1][1]); c.lineTo(L[i + 1][0], L[i + 1][1]); c.closePath(); c.fill(); c.stroke();      // 同色描一圈：相邻两段之间不露缝
      }
      c.strokeStyle = 'rgba(96,108,134,.8)'; c.lineWidth = .7 / k;
      for (const E2 of [L, Rr]) { c.beginPath(); E2.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke() }
    };
    let rate = 1, T = 0, last = performance.now(), id = 0;
    const land = .45 + Math.max(0, SHELF - y0) / 60, fall = Math.max(30, SHELF - y0 + 18), t1 = Math.sqrt(2 * fall / 240);     // 搭在架子边的那一截：和大部分纸带经过架子的时候一起到
    const rest = drape(fall, Math.max(0, land - t1) * 1000);
    const end = () => { cancelAnimationFrame(id); cv.remove(); off('near', fast); off('view', fast); off('layout', end); if (rest) rest.getAnimations().forEach(a => a.finish()) };
    const fast = () => { rate = 8; if (rest) rest.getAnimations().forEach(a => a.updatePlaybackRate(8)) };
    const step = now => {
      T += Math.min(.05, (now - last) / 1000) * rate; last = now; c.clearRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2); let alive = false;
      for (const t of tapes) {
        const tt = T - t.t0; if (tt < 0) { alive = true; continue }
        const lead = y0 - 1 + t.v * tt * Math.min(1, .4 + tt);        // 起步慢一点，半秒以后匀速往下飘
        if (lead - t.len > y1 + 1) continue;
        alive = true; draw(t, lead, tt);
      }
      if (alive) id = requestAnimationFrame(step); else end();
    };
    on('near', fast); on('view', fast); on('layout', end); id = requestAnimationFrame(step);
  }
  if (q.has('finale')) setTimeout(finale, 1200); else if (read(`gakumas-${slug}-finale`, 0)) drape();

  // 底部：圆形挂件切换偶像。这一排也是挂件：鼠标扫过、键盘走到时晃一下，邻近的跟着动
  document.querySelector('.idols').innerHTML = roster.map(r =>
    `<a${r.slug === slug ? ' aria-current="page"' : ''}${r.ready && r.slug !== slug ? ` href="../${r.slug}/index.html"` : ''} aria-label="${esc(r.name)}"><img src="../../core/nav/${r.slug}.webp" alt=""></a>`).join('');
  const charms = [...document.querySelectorAll('.idols a')].map((a, i) => ({a, im: a.firstChild, x: 0, v: 0, slug: roster[i].slug}));
  charms.forEach(c => whole(c.im));
  // 窄窗口里这一排横着滚（core.css）：打开时把当前这位滚到中间；那一头还有挂件就记在 data-more-left、data-more-right 上，边上淡出
  const more = ['to-left', 'to-right'].map((c, i) => {
    const b = document.createElement('button'); b.className = 'more ' + c; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true');
    b.innerHTML = `<svg viewBox="0 0 12 12"><path d="${i ? 'M4.5 2l4 4-4 4' : 'M7.5 2l-4 4 4 4'}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    b.onclick = () => row.scrollBy({left: (i ? .6 : -.6) * row.clientWidth, behavior: calm ? 'auto' : 'smooth'});
    document.querySelector('nav').append(b); return b;
  });
  const row = document.querySelector('.idols'), edges = () => { row.toggleAttribute('data-more-left', row.scrollLeft > 1); row.toggleAttribute('data-more-right', row.scrollLeft < row.scrollWidth - row.clientWidth - 1); more[0].style.left = row.offsetLeft + 'px'; more[1].style.left = row.offsetLeft + row.clientWidth - 28 + 'px' };
  const centre = () => { const a = row.querySelector('[aria-current]'); if (a && row.scrollWidth > row.clientWidth) row.scrollLeft = a.offsetLeft - row.offsetLeft - (row.clientWidth - a.offsetWidth) / 2; edges() };
  row.addEventListener('scroll', edges, {passive: true}); new ResizeObserver(centre).observe(row);      // 窗口变了、走近后多出“退后”，都会让这一排变窄变宽
  let craf = 0, clast = 0;
  const cstep = t => {
    const dt = Math.min(.032, (t - clast) / 1000); clast = t; let live = false;
    for (const c of charms) if (c.x || c.v) {
      c.v += (-60 * c.x - 7 * c.v) * dt; c.x += c.v * dt;          // 比墙上的挂件收得快：一秒多一点停稳
      if (Math.abs(c.x) < .08 && Math.abs(c.v) < .6) c.x = c.v = 0; else live = true;
      c.im.style.transform = c.x ? `rotate(${c.x.toFixed(3)}deg)` : '';
    }
    craf = live ? requestAnimationFrame(cstep) : 0;
  };
  const nudge = (i, dir, kicks = [70, 18, 6]) => {
    if (calm) return;
    charms.forEach((c, j) => { const d = Math.abs(j - i); if (d < kicks.length) c.v += dir * kicks[d] });
    if (!craf) { clast = performance.now(); craf = requestAnimationFrame(cstep) }
  };
  // 换人前先取好下一页：鼠标或键盘焦点在某一位上停 0.15 秒（扫过去的不算），就把那一页的 html 和它自己的样式、脚本取进浏览器的缓存，点下去不用从头等。
  // 照 html 里写的取，不写死文件名（香名江没有 sign.js）；底座的文件已经有了，不取。图照她的 small.js 算出一打开要用的那几张小图，也取。
  // 不用浏览器自带的 speculationrules：它的预取只取 html 这一个文件，键盘焦点也不触发
  const fetched = new Set(); let stayT;
  const get = u => { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.append(l) };
  const stay = a => {
    clearTimeout(stayT); if (!a.href || fetched.has(a.href) || !/^http/.test(location.protocol)) return;
    stayT = setTimeout(() => {
      fetched.add(a.href);
      fetch(a.href, {priority: 'low'}).then(r => r.ok ? r.text() : '').then(t => {
        for (const e of new DOMParser().parseFromString(t, 'text/html').querySelectorAll('link[rel=stylesheet],script[src]')) {
          const u = new URL(e.getAttribute('href') || e.getAttribute('src'), a.href).href; if (!u.startsWith(new URL('.', a.href).href)) continue;
          get(u); if (window.Pics && /\/small\.js$/.test(u)) fetch(u, {priority: 'low'}).then(r => r.text()).then(t => Pics.plan(JSON.parse(t.slice(t.indexOf('{"W"'), t.lastIndexOf(';')))).forEach(p => get(new URL(p, a.href).href))).catch(() => {});
        }
      }).catch(() => {});
    }, 150);
  };
  charms.forEach((c, i) => {
    c.a.addEventListener('mouseenter', e => { nudge(i, (e.movementX || 6) > 0 ? -1 : 1); stay(c.a); emit('seat', {slug: c.slug, on: true}) });
    c.a.addEventListener('mouseleave', () => { clearTimeout(stayT); emit('seat', {slug: c.slug, on: false}) });
    c.a.addEventListener('focus', () => { nudge(i, 1, [40]); stay(c.a); emit('seat', {slug: c.slug, on: true}) });
    c.a.addEventListener('blur', () => { clearTimeout(stayT); emit('seat', {slug: c.slug, on: false}) });
    c.a.addEventListener('click', e => { try { sessionStorage.setItem('gakumas-from', JSON.stringify([slug, Date.now(), body.dataset.view, e.detail ? 0 : 1, body.dataset.view === 'list' && when && $('list').scrollTop > 40 ? when.now() : ''])) } catch (e) {} });
  });
  // 观众席：底部那排挂件跟着节拍跳。节拍是一串 [谁（第几位或罗马字名）, 第几毫秒起跳, 高度像素（负数是往下，像行礼）, 在最高处停多久, 左右摇的角度]，后两个可以不写
  function seats(beats) {
    if (calm || !beats) return;
    for (const [who, at0 = 0, h = 10, hold = 0, ang = 0] of beats) {
      const c = typeof who === 'number' ? charms[who] : charms.find(x => x.slug === who);
      if (!c || c.a.matches(':hover,:focus-visible')) continue;     // 鼠标或键盘正停在上面的那一颗不动
      if (h) {
        const up = 135 * Math.sqrt(Math.abs(h) / 10), dur = up * 2 + hold;      // 跳 10 像素约 0.27 秒，照同一个重力算
        c.im.animate([{translate: '0 0', easing: E.rise}, {translate: `0 ${-h}px`, offset: up / dur, easing: 'linear'}, {translate: `0 ${-h}px`, offset: (up + hold) / dur, easing: E.fall}, {translate: '0 0'}], {duration: dur, delay: at0});
      }
      if (ang) c.im.animate([{rotate: '0deg', easing: 'ease-in-out'}, {rotate: `${-ang}deg`, offset: .25, easing: 'ease-in-out'}, {rotate: `${ang}deg`, offset: .75, easing: 'ease-in-out'}, {rotate: '0deg'}], {duration: hold || 2600, delay: at0});
    }
  }
  // 刚才是从哪一位的页面点过来的（8 秒以内才算）。从首页进来的一律不算：几秒前留下的旧记录会让这一页误以为刚从某一位那儿过来
  let from = '', fromView = '', fromKeys = false, fromYm = '';
  try { const f = JSON.parse(sessionStorage.getItem('gakumas-from') || 'null'); sessionStorage.removeItem('gakumas-from'); if (f && Date.now() - f[1] < 8000 && !isHome(cameFrom())) { from = f[0]; fromView = f[2] === 'list' ? 'list' : ''; fromKeys = !!f[3]; fromYm = fromView && f[4] || '' } } catch (e) {}
  if (q.get('from')) from = q.get('from');                 // 调试：?from=kotone 当作刚从ことね的页面点过来

  G = {
    slug, data, cfg, q, calm, W, H, VIEW, SHELF, FLOOR, wall, view, pieces, u, ext, near, cx, zoom: 1, T, E, swing, from,
    // 把一片画在自己的摆设里（相册的相纸），画成 cm 厘米高、走近了也要清楚，用哪张图。墙上已经换成更大的就跟着用，不另取
    img: (k, cm) => { const o = pieces.find(e => e.k === k); return o.pic ? o.pic.a[Math.max(o.pic.i, Pics.which(o.pic.a, cm * nearScale() * (devicePixelRatio || 1), true))][1] : o.im.getAttribute('src') },
    on, off, layer, overlay, put, box, at, tilt, push, kick, hop, wave, spring, play, seats, go, look, seen, back, set, idle, count, layout, visible, ground,
    feted: () => [...feted],
    owed: () => queue.length,                              // 还有几个系列收齐了、等回到墙面补演（done 还没发）
    piece: k => pieces.find(o => o.k === k),
    mark: id => marks[id] || 0,
    store: {get: (k, d) => read(`gakumas-${slug}-${k}`, d), set: (k, v) => write(`gakumas-${slug}-${k}`, v)},     // 只属于这一页
    shared: {get: (k, d) => read(`gakumas-shared-${k}`, d), set: (k, v) => write(`gakumas-shared-${k}`, v)},      // 几页之间共用
    open: s => { try { sessionStorage.setItem('gakumas-from', JSON.stringify([slug, Date.now()])) } catch (e) {} location.href = `../${s}/index.html` },
    charms, nudge,
  };
  window.Gakumas.page = G;                                // 调试和自测用：在控制台或截图脚本里用 Gakumas.page 拿到这一页的 G
  ground(); if (cfg.setup) cfg.setup(G);

  if (q.has('near')) { near = true; cx = +q.get('near') || 133 }
  body.classList.add('boot'); wall.style.transitionDuration = '0s'; set(q.get('v') || fromView || 'wall', true); layout();
  if (body.dataset.view === 'list' && fromYm && when) when.jump(fromYm);      // 在清单里换的人：接着看刚才那个月
  if (fromKeys) { const me = charms.find(c => c.a.hasAttribute('aria-current')); if (me) { me.a.tabIndex = -1; me.a.focus({preventScroll: true}) } }      // 用键盘换的人：焦点留在底部这一排，再按 Tab 就是下一位
  addEventListener('load', () => {
    loaded = true; layout(); requestAnimationFrame(() => requestAnimationFrame(() => doorHeld.then(() => {
      wall.style.transitionDuration = ''; body.classList.remove('boot');
      // 从教室走进来的：镜头还要走多久。站稳了才算站定，进场的动作不在走动时演
      const lag = Math.max(0, doorEnd - performance.now());
      setTimeout(() => nudge(charms.findIndex(c => c.a.hasAttribute('aria-current')), 1, [46]), lag);
      emit('enter'); settle('enter', Math.max(300, lag));  // 第一次画出来以后再过 0.3 秒，才算站定
      const once = () => { off('still', once); whenFree(buildList) }; on('still', once);      // 站定了再趁空闲建清单
    })));
  });
  return G;
}
// 切换偶像时的跨页过渡如果被打断（连着点、点得太快），浏览器会报一条没人接的错；不影响使用，这里接住，控制台保持干净。
// 从首页（教室）走进来、退回首页：给这次过渡贴一个种类 door-in，样式在 core.css；另一半在 home/door.js。
// 首页离开时存下她那件东西在窗口的哪里（gakumas-door），这里照着推；这一页离开时存下自己的墙色（gakumas-wall），首页退回去时垫在底下。
// 要在 pagereveal 里读，不能提前：后台预先打开的那一页，拿到的是打开那一刻的旧记录，真的进来以后才是新的
// 走进来的过渡什么时候走完（performance.now 的时刻）
let doorEnd = 0;
let drawn = false, doorHeld = Promise.resolve();           // drawn：第一帧画过了；doorHeld：过渡等图等完了没有
requestAnimationFrame(() => requestAnimationFrame(() => { drawn = true }));
// 图没下完先藏着（core.css 的 .late），下完了整张出来；第一帧画过以后才到的，淡进来。不然网慢时大图从上往下一截一截地露，墙上先是一条条细边
function whole(im) {
  if (im.complete) return;
  const show = () => { if (!im.classList.contains('late')) return; im.classList.remove('late'); if (drawn && !calm) im.animate([{opacity: 0}, {}], {duration: T.ack}) };
  im.classList.add('late'); im.addEventListener('load', show, {once: true}); im.addEventListener('error', show, {once: true});
}
// 过渡先停在起点，等墙上的小图到齐再走（最多 0.6 秒）：不然先看见一面空墙，东西过一会儿才冒出来。退回首页那一头也是这样等教室的
function hold(t) {
  for (const i of document.querySelectorAll('img.late')) if (i.complete) i.classList.remove('late');      // 已经在手里的，第一帧就画出来
  const late = document.body.dataset.view === 'list' ? [] : [...document.querySelectorAll('#wall button>img')].filter(i => !(i.complete && i.naturalWidth)); if (!late.length) return;
  doorHeld = t.ready.then(() => {
    const run = document.getAnimations().filter(a => a.effect && /^::view-transition/.test(a.effect.pseudoElement || '')); run.forEach(a => a.pause());
    return Promise.race([Promise.all(late.map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 600))]).then(() => { run.forEach(a => a.play()); if (doorEnd) doorEnd = performance.now() + T.big + 60 });
  }, () => {});
}
const note = k => { try { return JSON.parse(sessionStorage.getItem(k)) } catch (e) { return null } };
const quietly = t => { for (const k of ['ready', 'finished', 'updateCallbackDone']) t[k] && t[k].catch(() => {}) };
// 墙缩着的时候两边会露出来：现在画面里横贯整个窗口的几条（架子、地面、各页自己的横杆）是什么颜色、在多高，照样接出去
function band() {
  const css = getComputedStyle(document.documentElement), H = document.getElementById('view').clientHeight, rows = [`linear-gradient(${css.getPropertyValue('--nav-floor')},${css.getPropertyValue('--nav-floor')}) 0 ${H}px/100% 100% no-repeat`];
  if (document.body.dataset.view === 'list') return '#fff';
  const across = e => { const r = e.getBoundingClientRect(); return r.left <= 0 && r.right >= innerWidth - 1 && r.height > .5 && r.top < H && r.bottom > 0 && r };
  // 香名江的横杆、护墙板是画在 svg 里的，所以连 svg 里横贯的方块一起看
  for (const e of document.getElementById('wall').children) if (e.className !== 'paint' && across(e)) for (const x of [e, ...e.querySelectorAll(':scope > svg rect')]) {
    const r = across(x), c = r && getComputedStyle(x)[x === e ? 'backgroundColor' : 'fill']; if (!r || c === 'none' || c === 'rgba(0, 0, 0, 0)') continue;
    rows.splice(1, 0, `linear-gradient(${c},${c}) 0 ${r.top.toFixed(1)}px/100% ${r.height.toFixed(1)}px no-repeat`);
  }
  return `${rows.join()},${css.getPropertyValue('--paint')}`;
}
addEventListener('pagereveal', e => {
  const t = e.viewTransition; if (!t) return; quietly(t); hold(t);
  const me = window.Gakumas.page && Gakumas.page.slug, d = note('gakumas-door'), hit = d && d.who === me, api = window.navigation && navigation.activation;
  // 有的浏览器不记“从哪儿来”（旧一点的 Safari），就看首页刚刚有没有留条子；用过就撕掉，不然马上换人再换回来会当成又从首页进来
  if (!me || !t.types || !(api ? isHome(cameFrom()) : hit && Date.now() - d.t < 1e4)) return;
  try { sessionStorage.removeItem('gakumas-door') } catch (_) {}
  const s = document.documentElement.style; s.setProperty('--door-band', band());
  for (const k of ['x', 'y', 's', 'tx', 'ty', 'far']) if (hit) s.setProperty('--door-' + k, d[k]); else s.removeProperty('--door-' + k);
  t.types.add('door-in'); doorEnd = performance.now() + T.big + 60;
});
addEventListener('pageswap', e => {
  if (e.viewTransition) quietly(e.viewTransition);
  if (window.Gakumas.page) try { sessionStorage.setItem('gakumas-wall', JSON.stringify({who: Gakumas.page.slug, t: Date.now(), band: band()})) } catch (_) {}
});
addEventListener('unhandledrejection', e => { if (/transition/i.test(String(e.reason && e.reason.message || e.reason))) e.preventDefault() });      // 同一件事的另一种报法（Transition was aborted…）
window.Gakumas = {mount, q, calm, T, E};
})();
