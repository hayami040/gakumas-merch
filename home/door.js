/* 教室和各位的墙之间的过渡：走进去、退回来，和回来以后焦点落在哪。首页这一半在这里，墙那一半在 core/core.js 的末尾和 core.css。
   首页先把东西和名字都摆好，再调用 Door.open({rect: 名字 => 她那件东西的 DOMRect 或 null, link: 名字 => 黑板上她的 <a>})。
   要在第一帧之前跑完（普通 <script>，放在 #end 前面，<head> 里有 rel="expect"），不然退回来时没有过渡。说明见 core/README.md。 */
(function () {
'use strict';
// 镜头推多近：那件东西最后占到窗口的三分之一上下，最少 2 倍，最多 3 倍。TURN 是一边走近、一边把它带到画面中间的程度，0 原地放大，1 正好带到正中
const NEAREST = 3, LEAST = 2, FILL = .34, TURN = 1;
const root = document.documentElement, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const store = {
  get: k => { try { return JSON.parse(sessionStorage.getItem(k)) } catch (e) { return null } },
  set: (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)) } catch (e) {} },
};
const slugOf = url => { try { const u = new URL(url), m = u.pathname.match(/\/idols\/([\w-]+)\/(?:index\.html)?$/); return u.origin === location.origin && m ? m[1] : '' } catch (e) { return '' } };
let rect = () => null, link = () => null;

// 镜头怎么推，都按窗口的百分之几：x、y 是放大的中心，s 是倍数，tx、ty 是那件东西现在的正中（墙从那里露出来），far 是洞要开到多大（像素）。
// 放大的中心不在东西身上，在它再往外一点：这样它一边变大、一边往画面中间走，像转过身去对着它。中心限制在窗口里面，教室放大以后四边都还盖得住窗口，不会露底
function aim(who) {
  const W = innerWidth, H = innerHeight, seen = r => r && r.width && r.right > 0 && r.left < W && r.bottom > 0 && r.top < H;
  let r = rect(who); if (!seen(r)) { const a = link(who); r = a && a.getBoundingClientRect() }
  const ok = seen(r), s = ok ? clamp(FILL * Math.min(W / r.width, H / r.height), LEAST, NEAREST) : LEAST, tx = ok ? (r.left + r.width / 2) / W : .5, ty = ok ? (r.top + r.height / 2) / H : .5;
  const at = v => clamp((v * s - (v + (.5 - v) * TURN)) / (s - 1), 0, 1), x = at(tx), y = at(ty);
  // 推到跟前时，窗口里离那件东西最远的角有多远（按没放大时的像素），再加一圈 18vmax 的软边：洞开到这么大，教室就全化开了
  const span = (f, v) => Math.max(v - f * (1 - 1 / s), f * (1 - 1 / s) + 1 / s - v), far = Math.hypot(span(x, tx) * W, span(y, ty) * H) + .18 * Math.max(W, H);
  const pc = v => +(v * 100).toFixed(2); return {x: pc(x), y: pc(y), s: +s.toFixed(3), tx: pc(tx), ty: pc(ty), far: Math.round(far)};
}
const leave = who => store.set('gakumas-door', {who, t: Date.now(), ...aim(who)});

// 走进去：离开首页的那一刻把中心存好，那一页到了照着推。点的时候也存一次：有的浏览器 pageswap 不告诉去哪儿
// 连着点会把过渡打断，那不算出错
const quietly = t => { for (const k of ['ready', 'finished', 'updateCallbackDone']) t[k] && t[k].catch(() => {}) };
addEventListener('pageswap', e => { if (e.viewTransition) quietly(e.viewTransition); const s = e.activation && e.activation.entry && slugOf(e.activation.entry.url); if (s) leave(s) });
// 键盘按回车时 detail 是 0
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[data-who]'); if (!a) return; leave(a.dataset.who); store.set('gakumas-home-keys', e.detail ? 0 : 1) });

// 退回来：从谁那里来的。浏览器有记录就看记录，没有就看那一页走之前留的条子（10 秒内才算）
function cameFrom() {
  const act = window.navigation && navigation.activation; if (act) return act.from ? slugOf(act.from.url) : '';
  const w = store.get('gakumas-wall'); return w && Date.now() - w.t < 1e4 ? w.who : slugOf(document.referrer);
}
addEventListener('pagereveal', e => {
  const t = e.viewTransition; if (!t) return; quietly(t);
  const s = cameFrom(); if (!s || !t.types) return;
  const a = aim(s), w = store.get('gakumas-wall');
  for (const k in a) root.style.setProperty('--door-' + k, a[k]);
  if (w && w.who === s) root.style.setProperty('--door-band', w.band);
  t.types.add('door-out');
  // 还在退的时候就点下一件：过渡那一层会把点击吃掉（落在 html 上）。收掉过渡，把这一下补给它底下那件东西
  const early = e => { if (e.target !== root) return; t.skipTransition(); const b = document.elementFromPoint(e.clientX, e.clientY), a = b && b.closest('a'); if (a) a.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, view: window, detail: e.detail, clientX: e.clientX, clientY: e.clientY, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey})) };
  addEventListener('click', early); t.finished.then(() => removeEventListener('click', early), () => removeEventListener('click', early));
  // 先停在她的墙上，等教室那张大图解好、在底下画过两帧再退（最多等 0.6 秒）：不然教室是一块空的底色，图过一会儿才冒出来，刚起步还会卡一下
  const near = i => { const r = i.getBoundingClientRect(); return r.width && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight };
  const drawn = Promise.all([...document.images].filter(near).map(i => i.decode().catch(() => {}))).then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  t.ready.then(() => {
    const run = document.getAnimations().filter(a => a.effect && /^::view-transition/.test(a.effect.pseudoElement || '')); run.forEach(a => a.pause());
    Promise.race([drawn, new Promise(r => setTimeout(r, 600))]).then(() => run.forEach(a => a.play()));
  }, () => {});
});

// 回来以后焦点回到她的名字上。用鼠标进去的不冒出焦点框：名字带着 quiet 这个类，焦点一离开就去掉
function arrive() {
  const s = cameFrom(), a = s && link(s); if (!a) return;
  a.classList.toggle('quiet', store.get('gakumas-home-keys') !== 1);
  a.addEventListener('blur', () => a.classList.remove('quiet'), {once: true}); a.focus({preventScroll: true});
}
// 从后退缓存里回来的，脚本不会重跑
// 等 pagereveal 再认是从谁那里回来的：Safari 发 pageshow 的时候，“从哪来”还是上一次的旧记录。不发 pagereveal 的浏览器，等 0.3 秒自己来
let back = false; const land = () => { if (back) { back = false; arrive() } };
addEventListener('pageshow', e => { if (e.persisted) { back = true; setTimeout(land, 300) } });
addEventListener('pagereveal', land);

const css = document.createElement('style');
css.textContent = `@view-transition{navigation:auto}
@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}
.quiet:focus-visible{outline:none}
/* 退回来，是走进去（底座样式里的 door-in）倒过来：教室从那件东西跟前退到全景，从四边往里合拢；墙在下面往那件东西那边缩，最后收在它身上 */
@property --door-r{syntax:"<length>";inherits:false;initial-value:1px}
@keyframes door-back{from{scale:var(--door-s,2)}}
@keyframes door-close{0%{--door-r:calc(var(--door-far,900)*1px)}62%,100%{--door-r:1px}}
@keyframes door-show{0%{opacity:.01}16%,100%{opacity:1}}
@keyframes door-away{to{scale:.6}}
:active-view-transition-type(door-out)::view-transition{background:var(--door-band,#efe9e6)}
:active-view-transition-type(door-out)::view-transition-old(root){mix-blend-mode:normal;box-sizing:content-box;left:-30vw;padding:0 30vw;background:var(--door-band);transform-origin:calc(30vw + var(--door-x,50)*1vw) calc(var(--door-y,50)*1%);animation:door-away .64s cubic-bezier(.3,.1,.2,1) both}
:active-view-transition-type(door-out)::view-transition-new(root){mix-blend-mode:normal;transform-origin:calc(var(--door-x,50)*1%) calc(var(--door-y,50)*1%);--hole:radial-gradient(circle at calc(var(--door-tx,50)*1%) calc(var(--door-ty,50)*1%),#0000 calc(var(--door-r) - 18vmax),#000 var(--door-r));-webkit-mask-image:var(--hole);mask-image:var(--hole);animation:door-back .64s cubic-bezier(.3,.1,.2,1) both,door-close .64s linear both,door-show .64s linear both}
:active-view-transition-type(door-out)::view-transition-old(nav){animation-duration:.2s}`;
document.head.append(css);

window.Door = {open(o) { rect = o.rect; link = o.link; arrive() }};
})();
