/* 首页：碰到一件东西，黑板上她的名字换成彩色粉笔；碰到名字，她的东西也动一下。点哪个都走进她的墙（过渡在 door.js）。 */
(function () {
'use strict';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, mouse = matchMedia('(hover: hover)').matches, room = document.getElementById('room');
const pair = {}; for (const a of room.querySelectorAll('[data-who]')) (pair[a.dataset.who] = pair[a.dataset.who] || []).push(a);
const thing = s => pair[s].find(a => a.classList.contains('thing')), link = s => pair[s].find(a => !a.classList.contains('thing'));

// 挂着的、插着的东西碰到会晃：带阻尼的弹簧，中途再碰到就从当前角度和速度接着摆。数和各位墙上的挂件一样
const SWING = {swing: [38, 1.5, 62], sway: [60, 5, 26], flutter: [70, 4.2, 34]}, STEP = 1 / 240, moving = new Map(); let raf = 0, last = 0;
function tick(t) {
  const n = Math.max(1, Math.round(Math.min(.064, (t - last) / 1000) / STEP)); last = t;
  for (const [a, o] of moving) {
    for (let i = 0; i < n; i++) { o.v += (-o.k * o.a - o.c * o.v) * STEP; o.a += o.v * STEP }
    if (Math.abs(o.a) < .05 && Math.abs(o.v) < .4) { a.style.removeProperty('--r'); a.classList.remove('busy'); moving.delete(a) } else a.style.setProperty('--r', o.a.toFixed(3) + 'deg');
  }
  raf = moving.size ? requestAnimationFrame(tick) : 0;
}
function push(a, dir) {
  const m = SWING[a.dataset.move]; if (!m || calm || !document.documentElement.classList.contains('live')) return;
  const o = moving.get(a) || {a: 0, v: 0, k: m[0], c: m[1]}; o.v += dir * m[2]; moving.set(a, o); a.classList.add('busy');
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) }
}

// 东西和名字是一对 --------------------------------------------------------
const who = e => { const a = e.target.closest && e.target.closest('[data-who]'); return a && a.dataset.who };
let over = null, focus = null, going = null;
function show() { for (const s in pair) { const on = s === over || s === focus || s === going; for (const a of pair[s]) a.classList.toggle('on', on) } }
room.addEventListener('pointerover', e => { const s = who(e); if (s === over) return; over = s || null; show(); if (s) push(thing(s), (e.movementX || 1) > 0 ? -1 : 1) });
room.addEventListener('pointerleave', () => { over = null; show() });
room.addEventListener('focusin', e => { const s = who(e), a = s && link(s); focus = a && a.matches(':focus-visible') && !a.classList.contains('quiet') ? s : null; show(); if (focus) push(thing(s), 1) });
room.addEventListener('focusout', () => { focus = null; show() });
// 点下去到走进墙的那一瞬间一直亮着（手指一抬起来就算移开了，不留住的话手机上只闪一下）。新标签页打开的不算
room.addEventListener('click', e => { const s = who(e); if (!s || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; going = s; show(); setTimeout(() => { going = null; show() }, 2500) });
addEventListener('pageshow', e => { if (e.persisted) { over = going = null; show() } });      // 从后退缓存里回来的，脚本不会重跑

// 鼠标停一下，就先把那一页在后台打开：点下去时那边的墙已经是完整的。只给有鼠标的设备：一页 0.4～0.9 MB，手机上费流量。
// 后台打开期间那一页的脚本会真的跑，底座在这期间不往浏览器里写记录，没点进去就不算来过
if (mouse) { const s = document.createElement('script'); s.type = 'speculationrules'; s.textContent = JSON.stringify({prerender: [{where: {selector_matches: 'a[data-who]'}, eagerness: 'moderate'}]}); document.head.append(s) }

// 光里的浮尘、咖啡的热气：摆在哪由画定（room.css 里的 .motes、.steam）
function life() {
  if (calm) return;
  const R = (a, b) => a + Math.random() * (b - a), u = n => `calc(${n.toFixed(1)}*var(--u))`, m = room.querySelector('.motes'); let h = '';
  for (let i = 0; i < 26; i++) { const x = R(0, 100), s = R(1.4, 3.4); h += `<b style="left:${x.toFixed(1)}%;top:${(R(-14, 62) + x * .42).toFixed(1)}%;width:${u(s)};height:${u(s)};--a:${R(.35, .85).toFixed(2)};--mx:${R(20, 70).toFixed(0)};--my:${R(-26, 22).toFixed(0)};--t:${R(9, 19).toFixed(1)}s;--d:${R(-19, 0).toFixed(1)}s"></b>` }
  m.innerHTML = h; room.querySelector('.steam').innerHTML = '<b></b><b></b>';
}

// 整张画先到，单独的那几层等空下来再取，不和它抢。手指点没有“停在上面”这回事，手机不取那几层，省流量
const idle = window.requestIdleCallback || (f => setTimeout(f, 300)), live = () => idle(() => { if (mouse) document.documentElement.classList.add('live'); life() });
if (document.readyState === 'complete') live(); else addEventListener('load', live);

if (window.Door) Door.open({rect: s => pair[s] ? thing(s).getBoundingClientRect() : null, link: s => pair[s] ? link(s) : null});
})();
