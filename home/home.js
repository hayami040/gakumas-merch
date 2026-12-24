/* 首页：照名册搭出十四面墙，标题墙上摆全员款，走近和退后的过渡。图和尺寸由 tools/home_walls.sh 生成（walls/、walls.js） */
(function () {
'use strict';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, q = new URLSearchParams(location.search);
const WALLS = window.WALLS, list = document.getElementById('walls'), goods = document.getElementById('goods');
const html = s => { const t = document.createElement('template'); t.innerHTML = s; return t.content.firstElementChild };

// 十四面墙 --------------------------------------------------------------
// 美鈴的窗光跟着真实时间走，图也按现在几点挑（?t=17 当作 17 点）。其余的各一张
const light = () => { const h = q.has('t') ? +q.get('t') : new Date().getHours() + new Date().getMinutes() / 60; return h < 6 || h >= 18.5 ? 22 : h < 9.5 ? 7 : h < 13 ? 11 : h < 16.8 ? 15 : 17 };
const shotOf = slug => WALLS[slug] ? slug : `${slug}-h${light()}`;
const tiles = {};
function dress(slug) {                                     // 给一格换上图和颜色
  const file = shotOf(slug), w = WALLS[file], a = tiles[slug], im = a.querySelector('img');
  if (a.dataset.shot === file) return; a.dataset.shot = file;
  // 架子和标准墙差不多高的，都对齐到同一条线；不一样的（香名江的墙小、架子高）照她自己页面里的排法居中
  const own = w.V / 2 + 43 * w.W / 250, line = Math.abs(w.S / w.V - 112 / 138) < .03 ? w.S : own, at = y => +(y + (1.4 * w.W * 1532 / 2880 - w.V) / 2).toFixed(3);
  for (const [k, v] of Object.entries({W: w.W, V: w.V, at: at(line), own: at(own), paint: w.paint, floor: w.floor, under: w.under, ink: w.ink})) a.style.setProperty(`--${k}`, v);
  a.classList.toggle('skirt', w.F > w.V);                   // 退后时看不见地面的墙（香名江的护墙板一直到底）：名字底下补一条踢脚线
  im.srcset = `home/walls/${file}-480.webp 480w, home/walls/${file}-960.webp 960w, home/walls/${file}-1440.webp 1440w`;
}
for (const {slug, name} of window.ROSTER) {
  const li = html(`<li class="wall"><a class="tile" href="idols/${slug}/index.html"><div class="view"><img class="shot" alt="" width="1440" height="766" decoding="async" sizes="(max-aspect-ratio: 5/4) 70vw, (max-width: 560px) 70vw, 35vw"></div><span class="name" lang="ja">${name}</span></a></li>`);
  tiles[slug] = li.firstElementChild; list.append(li); dress(slug);
}

// 鼠标在一面墙上停一下，就先把那一页在后台打开：点下去走近时，那边的墙已经是完整的。只给有鼠标的设备：一页约 3 MB，手机上浏览器会自己挑几面先下，费流量。
// 后台打开时那一页的脚本会真的跑，底座在这期间不往浏览器里写记录（core.js 的 write），没点进去就不算来过
if (matchMedia('(hover: hover)').matches) {
  const s = document.createElement('script'); s.type = 'speculationrules';
  s.textContent = JSON.stringify({prerender: [{where: {selector_matches: '.wall a'}, eagerness: 'moderate'}]}); document.head.append(s);
}

// 标题墙 ----------------------------------------------------------------
// 厘米坐标：[图, 左, 上（s＝立在架子上，h＝挂在架子下，数字＝上沿离架子面多高）, 整张图的高度, 品名]。尺寸都是官网写的，依据见 docs/review/home/home.md
const LIGHTS = '学園アイドルマスター The 2nd Period 公式コンサートライト コンプリートセット', PLUSH = '学園アイドルマスター ちびぐるみ～GiGO限定～';
// 玩偶：官网约 11 厘米，按本体（含兔耳）算；图里带着珠链，各张按链子占的比例折成整张图的高
const TALL = {saki: 14.11, temari: 14.02, kotone: 13.91, tsubame: 14.11, mao: 13.99, lilja: 14.02, china: 14.02, sumika: 14.08, hiro: 14.13, sena: 13.7, misuzu: 13.66, ume: 13.17, rinami: 14.01};
const GOODS = [
  ['as229561', 421, -103.5, 90, '学園アイドルマスター 初星音楽祭 公式ブランケット'],
  ['as252304', 14, 's', 40.9, '学園アイドルマスター ポップアップストア 2026 ギアビート・コンチェルト 公式キャラファイングラフ'],
  ['kuji1-last', 51, 's', 18.2, '一番くじ 学園アイドルマスター ラストワン賞 アクリルボード'],
  ...Array.from({length: 14}, (_, i) => [`as232407-${String(i).padStart(2, '0')}`, 104 + i * 5, 's', 20.95, i ? '' : LIGHTS]),
  ['as243305', 199, -43, 40, '学園アイドルマスター LIVE TOUR -標- ファイナル公演 公式タオル'],
  ['as232665', 328, 's', 32.4, '学園アイドルマスター The 2nd Period 公式キャラファイングラフ'],
  ['as219873', 377, 's', 21, '学園アイドルマスター クラス対抗初星大運動会 公式アクリルパネル'],
  ...window.ROSTER.filter(r => TALL[r.slug]).map((r, i) => [`plush-${r.slug}`, 24 + i * 36.5, 'h', TALL[r.slug], `${PLUSH} ${r.name}`]),      // 这一套只有 13 位，没有香名江
];
goods.prepend(html('<div class="floor"></div>'), html('<div class="plank"></div>'), html('<div class="under"></div>'));
const hung = [];
for (const [k, x, y, cm, name] of GOODS) {
  const el = html(`<div class="it${y === 'h' ? ' hang' : ''}"><img src="home/goods/${k}.webp" alt="${name}" decoding="async"></div>`);
  el.style.setProperty('--x', x); el.style.setProperty('--cm', cm); el.style.setProperty('--y', y === 's' ? -cm : y === 'h' ? 1.4 : y);
  goods.append(el); if (y === 'h') hung.push({el, im: el.firstElementChild, a: 0, v: 0});
}

// 挂件扫过会晃：带阻尼的弹簧，中途再碰到就从当前角度和速度接着摆，左右邻居轻轻跟着动。数和 core.js 里的一样
const K = 38, C = 1.5, KICK = [95, 22, 8], STEP = 1 / 240; let raf = 0, last = 0;
function tick(t) {
  const n = Math.max(1, Math.round(Math.min(.064, (t - last) / 1000) / STEP)); last = t; let live = false;
  for (const o of hung) if (o.a || o.v) {
    for (let i = 0; i < n; i++) { o.v += (-K * o.a - C * o.v) * STEP; o.a += o.v * STEP }
    if (Math.abs(o.a) < .04 && Math.abs(o.v) < .3) o.a = o.v = 0; else live = true;
    o.im.style.transform = o.a ? `rotate(${o.a.toFixed(3)}deg)` : '';
  }
  raf = live ? requestAnimationFrame(tick) : 0;
}
if (!calm) hung.forEach((o, i) => o.el.addEventListener('mouseenter', e => {
  const dir = (e.movementX || 6) > 0 ? -1 : 1;             // 鼠标往右扫，下端往右摆：绕上沿转，角度是负的
  hung.forEach((p, j) => { p.v += dir * (KICK[Math.abs(j - i)] || 0) });
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) }
}));

// 走近、退后 --------------------------------------------------------------
const root = new URL('.', location.href).pathname;
const slugOf = url => { try { const m = new URL(url).pathname; return m.startsWith(`${root}idols/`) ? tiles[m.slice(root.length + 6).split('/')[0]] && m.slice(root.length + 6).split('/')[0] : null } catch (e) { return null } };
const store = {get: k => { try { return sessionStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { sessionStorage.setItem(k, v) } catch (e) {} }};
function name(slug) { for (const s in tiles) { const v = tiles[s].firstElementChild; v.style.viewTransitionName = s === slug ? 'wall-zoom' : ''; v.classList.toggle('zoom', s === slug) } }      // 先清掉别的：同一个名字出现两处，整个过渡会被跳过
const settle = t => { for (const k of ['ready', 'finished', 'updateCallbackDone']) if (t[k]) t[k].catch(() => {}); t.finished.then(() => name(null), () => name(null)) };
addEventListener('pageswap', e => { if (e.viewTransition && e.activation) { name(slugOf(e.activation.entry.url)); settle(e.viewTransition) } });
addEventListener('pagereveal', e => { if (e.viewTransition && window.navigation && navigation.activation && navigation.activation.from) { name(slugOf(navigation.activation.from.url)); settle(e.viewTransition) } });

list.addEventListener('click', e => store.set('gakumas-home-keys', e.detail ? '0' : '1'));      // 键盘按回车时 detail 是 0
function arrive() {                                        // 从某一位那里退回来：焦点回到她那一格
  dress('misuzu');
  const act = window.navigation && navigation.activation, s = slugOf(act ? act.from && act.from.url : document.referrer); if (!s) return;
  const a = tiles[s]; a.classList.toggle('quiet', store.get('gakumas-home-keys') !== '1'); a.focus();
}
list.addEventListener('focusout', e => { const a = e.target.closest('a'); if (a) a.classList.remove('quiet') });
addEventListener('pageshow', e => { if (e.persisted) { name(null); arrive() } });       // 从后退缓存里回来的
arrive();
})();
