// 紫雲清夏的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js

// 签名里 u 上的那个笑脸，做清单的记号
const SMILE = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.4 4.4L7.6 8.4M12 3.4L13 7.4M3.6 11.8C6 15.6 14.6 15.6 16.4 10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// 相册（自己画的，不是商品）：一本摊开立在架子上的大相册，1 厘米＝10。左页贴着她官方的照片卡（真商品，摆在 place 里），右页下边一条口袋，插新拍的
const INK = '#4a2a33', CREAM = '#fffaf0';
const BOOK = {x: 199, y: 84, w: 46, h: 28.2};
const BOOKSVG = `<svg viewBox="0 0 460 282" aria-hidden="true"><g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M10 6H450C455 6 458 9 458 14V272C458 277 455 280 450 280H10C5 280 2 277 2 272V14C2 9 5 6 10 6Z" fill="#ef7f9f"/>
<path d="M230 22C190 8 90 8 14 16V270C90 262 190 262 230 274Z" fill="${CREAM}"/><path d="M230 22C270 8 370 8 446 16V270C370 262 270 262 230 274Z" fill="${CREAM}"/></g>
<path d="M224 24C214 20 206 18 198 17V263C208 264 217 267 224 270ZM236 24C246 20 254 18 262 17V263C252 264 243 267 236 270Z" fill="#f3e6d8"/>
<g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round">${[46, 100, 154, 208, 250].map(y => `<path d="M218 ${y}C222 ${y - 9} 238 ${y - 9} 242 ${y}"/>`).join('')}</g>
<g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path stroke="#5aa628" transform="translate(-16 6)" d="M404 56L399 34L413 43L422 27L431 43L445 36L437 60Z"/><path stroke="#f07a2a" d="M276 40C284 24 298 28 293 38C288 48 304 52 316 34C322 26 332 30 328 38"/>
<path stroke="#ec5f93" transform="translate(-20 8)" d="M431 100C412 87 414 73 424 73C429 73 431 79 431 79C431 79 433 73 438 73C448 73 450 87 431 100Z"/><path stroke="#f0a21a" d="M279 66V84M270 75H288"/><path stroke="#5aa628" d="M382 96V108M376 102H388"/>
<path stroke="#f0a21a" d="M116 140L120 149L130 150L122 157L125 167L116 161L107 167L110 157L102 150L112 149Z"/><path stroke="#ec5f93" d="M30 132V146M23 139H37"/></g></svg>`;
const POCKET = `<svg viewBox="0 0 170 125" aria-hidden="true"><path d="M2 88${Array.from({length: 10}, (_, i) => `Q${2 + 16.6 * i + 8.3} 80 ${(2 + 16.6 * (i + 1)).toFixed(1)} 88`).join('')}L166 117C165.800 120.500 164 122.500 160 122.500L10 122.500C6 122.500 4.200 120.500 4 117Z" fill="#f08aa6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
<path d="M30 92L33.500 99.500L41.500 100.500L35.500 106L37 114L30 110L23 114L24.500 106L18.500 100.500L26.500 99.500Z" fill="#ffe27a" stroke="${INK}" stroke-width="1.600" stroke-linejoin="round"/>
<circle cx="85" cy="103" r="12.500" fill="#fff" stroke="${INK}" stroke-width="1.600"/><path d="M81 95.500L82.200 101M88 95L89.200 100.500M77.500 105C80.500 111 90.500 111 93 103" fill="none" stroke="#e0701c" stroke-width="2.600" stroke-linecap="round"/>
<path d="M126 95.500L132.500 103L139 93L143.500 103L151 97L148 114H129Z" fill="#a8d95a" stroke="${INK}" stroke-width="1.600" stroke-linejoin="round"/><path d="M57 96L58.400 101.600L63.500 103L58.400 104.400L57 110L55.600 104.400L50.500 103L55.600 101.600ZM111 97.500L112.200 101.800L116.500 103L112.200 104.200L111 108.500L109.800 104.200L105.500 103L109.800 101.800Z" fill="#fff"/></svg>`;
// 相纸白边上手画的几样：王冠和十字光照她官方照片卡（Part4 G賞）边上的涂鸦来画，只画在白边里
const DOODLE = [
  '<g stroke="#5aa628"><path d="M35 81.500L33.500 73.500L38 77L41.500 71.500L44.500 77L49 74.500L46.500 82.500Z"/></g><path stroke="#f07a2a" d="M6 80C10 72 15 74 13 78C11 82 17 83 23 76"/>',
  '<path stroke="#ec5f93" d="M41.500 82C35 77.500 35.500 72 39 72C40.800 72 41.500 74 41.500 74C41.500 74 42.500 72 44.300 72C47.800 72 48 77.500 41.500 82Z"/><path stroke="#5aa628" d="M10 72V81M5.500 76.500H14.500M19 74.500V78.500M17 76.500H21"/>',
  '<path stroke="#f0a21a" d="M11 71L12.800 75L17 75.500L13.800 78.500L14.800 82.700L11 80.500L7.200 82.700L8.200 78.500L5 75.500L9.200 75Z"/><path stroke="#ec5f93" d="M38.500 72V75M44 71.500V74.500M35.500 77.500C38 82.500 45.500 82 47 76.500"/>',
];

Gakumas.mount({
  data: IDOL,
  wall: {W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 134},
  shelves: [{y: 98, x: 86, w: 43}],
  sign: {box: [72, 50, 34, 22.2], svg: signSVG()},
  mark: () => SMILE,
  swing: {k: 46, c: 2, kick: [100, 70, 45]},
  tape: 129.6,
  // 观众席：两人一组，从左到右，一下长一下短
  cheer: ({n}) => Array.from({length: n}, (_, i) => { const p = i >> 1, long = p % 2 === 0; return [i, Math.ceil(p / 2) * 240 + Math.floor(p / 2) * 130, long ? 14 : 6] }),
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数]
  place: {
    'kuji1-g.sumika': [3, 2.5, 100], 'kuji2-d.lilja+sumika': [71, 4, 42], 'kuji6-d.sumika': [104, 4, 42], 'kuji3-d.sumika': [136.2, 4, 59],
    'kuji6-f.sumika': [177.5, 3, 70.7], 'as243364.sumika': [160, 48.5, 42], 'kuji7-g.sumika~a': [111, 50, 29.7], 'kuji7-g.sumika~b': [119, 's', 10],
    'kuji1-o.sumika': [6, 's', 7], 'kuji2-g.sumika': [16, 's', 7.5], 'kuji3-f.sumika': [26.4, 's', 7.5], 'as210455.lilja+sumika': [36.8, 's', 7.5], 'kuji4-e.sumika': [105.6, 's', 8], 'kuji5-f.sumika': [49, 's', 6.4],
    'kuji7-last.sumika': [70.4, 's', 23],                                             // 和 B 賞那个只差表情：一个在小架子左边，一个在右边，不挨着
    'kuji1-p.sumika': [87, 's', 9, {shelf: 1}], 'kuji2-h.sumika': [93.2, 's', 9, {shelf: 1}], 'kuji3-h.sumika': [99, 's', 9, {shelf: 1}], 'kuji4-i.sumika': [105.2, 's', 9, {shelf: 1}], 'kuji5-g.sumika': [111, 's', 9, {shelf: 1}], 'kuji6-h.sumika': [117, 's', 9.5, {shelf: 1}], 'kuji7-h.sumika': [123.6, 's', 9, {shelf: 1}],
    'kuji4-g.sumika~a': [88, 's', 11.3],
    'kuji3-b.sumika': [133.6, 's', 23], 'kuji7-b.sumika': [145.4, 's', 23], 'as252305.sumika': [160.6, 's', 16.5],
    'kuji7-e.sumika': [175.5, 's', 20], 'as240989.sumika': [188, 91.4, 19.9],
    'kuji4-g.sumika~b': [203, 87.6, 9, {rot: -5}], 'kuji3-g.sumika~a': [213.2, 87, 9, {rot: 4}], 'kuji3-g.sumika~b': [203.8, 99.4, 9, {rot: 4}], 'kuji4-g.sumika~c': [213.4, 99, 9, {rot: -4}],
    'kuji1-m.sumika': [12, 'h', 10.5], 'kuji2-f.sumika': [45, 'h', 11.4], 'kuji3-e.sumika': [77, 'h', 13.1], 'kuji4-h.sumika': [107, 'h', 10.55], 'kuji6-e.sumika': [142, 'h', 14.3], 'kuji6-g.sumika': [180, 'h', 11.95], 'kuji7-f.sumika': [215, 'h', 12],
  },
  back: ['kuji1-g.sumika', 'kuji2-d.lilja+sumika', 'kuji6-d.sumika', 'kuji3-d.sumika', 'kuji6-f.sumika', 'kuji7-g.sumika~a', 'as243364.sumika'],

  setup(G) {
    const {T, E, q, calm} = G, AW = 17, AH = 12.5, AX = BOOK.x + 34 - AW / 2, BASE = BOOK.y + BOOK.h - 3.6, AY = BASE - AH;      // 口袋和那一摞在右页上的位置；BASE 是口袋的底边
    const REST = .8, LIP = 4.3, UP = LIP - REST;                                      // 相片插到底时底边离口袋底多高；口袋边多高；插进去之前要抬多高才整张露在口袋外
    const PH = 8.6, up = cm => `0 ${(-cm / PH * 100).toFixed(2)}%`;                   // 拍立得相纸 5.4×8.6 厘米；挪动写成相纸自己高度的百分比，窗口大小变了也对
    const tempo = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tempo')) || 1.1) * 1000;
    const TILT = [-3, 2, -1];

    // 一张相纸：那一件拍近了放进取景框，背后是这面墙，立着的脚下有架子，白边上有涂鸦。
    // 插进口袋以后只露出取景框上面 44/62，所以主体都摆在这一截里：方的、横的整件放进去；竖的顶着上边放，露出上面六七成（人像到腰、到膝），脚在口袋里
    const FOCUS = {                                                                   // 主体在图里的哪一块（左、上、右、下，占整张图的几成）；不写就是整张图。挂件只取本体，链子伸出画面
      'kuji2-f.sumika': [0, .42, 1, 1], 'kuji3-e.sumika': [0, .3, 1, .66], 'kuji4-h.sumika': [0, .46, 1, 1], 'kuji6-e.sumika': [0, .34, 1, 1], 'kuji6-g.sumika': [0, .44, 1, 1], 'kuji7-f.sumika': [0, .34, 1, 1],
      'as240989.sumika': [0, .3, 1, 1], 'kuji5-f.sumika': [0, .19, .69, 1], 'kuji7-e.sumika': [.19, 0, 1, .76],
    };
    function paper(k, n, blank) {
      const o = G.piece(k); if (!o) return '';
      const [x0, y0, x1, y1] = FOCUS[k] || [0, 0, 1, 1], r = (o.im.naturalWidth || 1) * (x1 - x0) / ((o.im.naturalHeight || 1) * (y1 - y0));
      const h = r >= .8 ? Math.min(41, 43 / r) : Math.min(43 / r, Math.max(66, 32 / r)), w = h * r, top = r >= .8 ? 23 - h / 2 : 2;
      const iw = w / (x1 - x0), ih = h / (y1 - y0), f = v => v.toFixed(2), foot = top + h;
      const bar = o.stand && foot < 60 ? `<path fill="#fdfefa" d="M0 ${f(foot)}H46V${f(foot + 3)}H0Z"/><path fill="#b3c98c" d="M0 ${f(foot + 3)}H46V${f(foot + 4)}H0Z"/>` : '';
      return `<svg viewBox="0 0 54 86" aria-hidden="true"><rect x=".5" y=".5" width="53" height="85" rx="1.500" fill="#fff" stroke="#4a4038"/>` +
        `<svg x="4" y="5" width="46" height="62" viewBox="0 0 46 62"><rect width="46" height="62" fill="#dbe8bd"/>${bar}<image href="${o.im.getAttribute('src')}" x="${f(23 - w / 2 - x0 * iw)}" y="${f(top - y0 * ih)}" width="${f(iw)}" height="${f(ih)}" preserveAspectRatio="none"/>` +
        `<rect class="milk" width="46" height="62" fill="#f6f4ee"${blank ? '' : ' opacity="0"'}/></svg>` +
        `<g fill="none" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round">${DOODLE[n % 3]}</g></svg>`;
    }

    // 相册：整本都能碰、能点（按钮和书一样大，口袋和那一摞在里面的 .stack 里）。最底下那张本来就是リーリヤ（她官方照片卡的商品图）
    const album = document.createElement('button');
    album.className = 'prop album'; album.setAttribute('aria-label', '相册');
    album.innerHTML = `<span class="stack"><span class="shot lilja"><svg viewBox="0 0 57 90" aria-hidden="true"><image href="img/kuji4-g.lilja.webp" width="57" height="90" preserveAspectRatio="none"/><rect x=".5" y=".5" width="56" height="89" rx="1" fill="none" stroke="#4a4038"/></svg></span>${POCKET}</span>`;
    G.layer(album, 'front');
    const book = G.layer('prop book', 'back'); book.innerHTML = BOOKSVG;
    const stack = album.firstElementChild, lilja = album.querySelector('.lilja'), pocket = stack.lastElementChild;
    const CARDS = ['kuji4-g.sumika~b', 'kuji3-g.sumika~a', 'kuji3-g.sumika~b', 'kuji4-g.sumika~c'].map(G.piece);
    for (const o of CARDS) o.b.style.zIndex = 1;                                       // 左页贴着的照片卡在相册上面，照样能点
    const flash = G.layer('prop flash', 'over');
    G.on('layout', u => { G.put(book, BOOK.x, BOOK.y, BOOK.w, BOOK.h); G.put(album, BOOK.x, BOOK.y, BOOK.w, BOOK.h); G.put(stack, AX - BOOK.x, AY - BOOK.y, AW, AH); flash.style.borderWidth = 1.5 * u + 'px'; flash.style.borderRadius = 2 * u + 'px' });

    // 拍立得卡套挂在相册旁边墙上的一颗钉上（挂在架子下面会太长，走近时看不全）。碰到它就照挂件的手感晃；收齐一个系列时也晃一下
    const HOLD = 'as240989.sumika', holder = G.piece(HOLD), pin = G.layer('prop pin', 'back');
    pin.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17.500C3.500 12.500 1.500 9.500 1.500 6.500C1.500 3.500 3.700 1.800 6 1.800C8 1.800 9.300 3 10 4.300C10.700 3 12 1.800 14 1.800C16.300 1.800 18.500 3.500 18.500 6.500C18.500 9.500 16.500 12.500 10 17.500Z" fill="#f08aa6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></svg>`;
    G.on('layout', () => { const b = G.box(holder); if (b.w > 0) G.put(pin, b.x + b.w / 2 - 1.1, b.y - .7, 2.2, 2.2) });
    holder.im.style.transformOrigin = '50% 3%';
    const sway = G.spring(holder.im, {k: G.swing.k, c: G.swing.c, apply: a => { holder.im.style.rotate = a ? a.toFixed(3) + 'deg' : '' }});
    let dir = 1; addEventListener('pointermove', e => { if (e.movementX) dir = e.movementX > 0 ? 1 : -1 }, {passive: true});
    G.on('hover', h => { if (h.on && h.key === HOLD) sway.hit(-48 * dir) });                        // 往右扫，下端往右摆（绕上沿转，角度是负的）
    G.on('still', s => { if (s.from === 'near' && s.key === HOLD) sway.hit(30) });

    // 一摞：最近 3 张，新的在最上面。每张记着是哪一件、涂鸦和歪的角度排第几
    let pile = [], open = false, flying = null, landing = false, showT;                 // landing：正往口袋里插、或正把旧的抽上来，这一下不接别的动作
    const save = () => G.store.set('shots', pile.map(p => [p.k, p.n]));
    // 收拢时各自歪一点，リーリヤ从左边露出一角；摊开时绕下端扇开，她在最左边
    const home = p => p === 'lilja' ? {rotate: '-9deg', translate: '-17% -3%'} : {rotate: TILT[p.n % 3] + 'deg', translate: '0 0'};
    function spread(p, i, n) {                                                         // 从下往上第 i 张，一共 n 张：沿着口袋一张张错开，每张都露出大半；リーリヤ那张最靠左，抽高一截露出脸
      if (n === 1) return {rotate: '-5deg', translate: '-4% -12%'};
      const j = i - (n - 1) / 2;
      return {rotate: (j * 9).toFixed(1) + 'deg', translate: `${(j * 50 + 4).toFixed(1)}% ${p === 'lilja' ? -24 : 0}%`};
    }
    const each = f => [{el: lilja, p: 'lilja'}, ...pile.map(p => ({el: p.el, p}))].forEach((c, i, a) => f(c.el, c.p, i, a.length));
    function pose(fan, ms = 0, gap = 0) {
      each((el, p, i, n) => {
        const to = fan ? spread(p, i, n) : home(p), cs = getComputedStyle(el), from = {rotate: cs.rotate === 'none' ? '0deg' : cs.rotate, translate: cs.translate === 'none' ? '0 0' : cs.translate};
        (el.moves || []).forEach(a => a && a.cancel());                                // 中途改主意：从眼前的位置接着走
        if (!ms) { Object.assign(el.style, to); return }
        Object.assign(el.style, from); el.moves = [G.play(el, [from, to], {ms, ease: E.ack, delay: i * gap})];
      });
    }
    function fan(on) {
      if (on === open) return;
      open = on; pose(on, on ? T.small : T.ack, on ? 30 : 0);
    }
    const touch = on => { clearTimeout(showT); if (on && (flying || landing)) return; fan(on) };
    // 碰到整本书的哪儿都算（左页的照片卡也算）。镜头自己把书带到鼠标底下的不算，要鼠标真的动了
    const parts = [album, ...CARDS.map(o => o.b)]; let onBook = false, moved = -1e9;
    G.on('act', t => { if (t === 'move') moved = performance.now() });
    for (const e of parts) {
      e.addEventListener('mousemove', () => { if (!onBook && !flying && !landing && performance.now() - moved < 200) { onBook = true; touch(true) } });
      e.addEventListener('mouseleave', ev => { if (onBook && !parts.includes(ev.relatedTarget)) { onBook = false; touch(false) } });
    }
    // 键盘走到：等镜头到了、那一摞真的在画面里才摊开（走近后相册可能在画面外，底座会把镜头对过来）
    album.onfocus = () => { if (album.matches(':focus-visible')) G.seen(stack, () => { if (document.activeElement === album) touch(true) }) }; album.onblur = () => touch(false);
    // 点相册：走到它跟前看；那一摞已经整个在眼前时，键盘和触屏点一下是摊开、收拢
    album.onclick = e => {
      const r = stack.getBoundingClientRect(), v = G.view.getBoundingClientRect();
      if (!G.near || r.left < v.left || r.right > v.right || r.top < v.top || r.bottom > v.bottom) { G.look(BOOK.x + BOOK.w / 2, BOOK.y + BOOK.h / 2); touch(true) }
      else if (e.detail === 0 || !matchMedia('(hover:hover)').matches) touch(!open);
    };

    function add(k, n, blank) {
      const el = document.createElement('span'); el.className = 'shot'; el.innerHTML = paper(k, n, blank);
      stack.insertBefore(el, pocket); const p = {k, n, el}; pile.push(p); Object.assign(el.style, home(p)); return p;
    }
    const trim = () => { while (pile.length > 3) pile.shift().el.remove() };
    const develop = p => { const m = p.el.querySelector('.milk'); if (m) G.play(m, [{opacity: 1}, {opacity: 0}], {ms: T.slow, ease: 'ease-in-out'}) };       // 相纸是白的，插进相册以后慢慢显影

    let shotN = 0;
    function land(k, n, drop) {                                                        // 插进相册：从口袋上方往下插到底
      const p = add(k, n, true); save(); develop(p);
      landing = drop && !calm;
      if (landing) p.el.moves = [G.play(p.el, [{translate: up(UP)}, {translate: '0 0'}], {ms: T.ack, ease: E.fall, done: () => { trim(); save(); next() }})];
      else { trim(); save(); next() }
    }

    const cam = t => { let a = 0, b = 1, q; for (let i = 0; i < 24; i++) { q = (a + b) / 2; const x = 3 * q * (1 - q) ** 2 * .45 + 3 * q * q * (1 - q) * .2 + q ** 3; x < t ? a = q : b = q } return 3 * q * (1 - q) ** 2 * .05 + 3 * q * q * (1 - q) + q ** 3 };      // 镜头那条缓动（E.cam）走到 t 时到了几成

    // 退后的那一下：快门一闪，出一张相纸，跟镜头一起停在相册口上，插进去
    function shoot(o, rect) {
      const n = shotN++;
      G.store.set('n', shotN);
      if (calm || !rect) { land(o.k, n, false); return }
      const b = G.box(o), m = G.view.getBoundingClientRect(), zn = rect.width / (b.w * G.u);
      G.put(flash, b.x - 1.5, b.y - 1.5, b.w + 3, b.h + 3);
      flash.animate([{opacity: 0}, {opacity: 1, offset: 30 / 160}, {opacity: 0}], {duration: 160});
      const w = 5.4 * G.u * zn, h = PH * G.u * zn, end = G.at(AX + AW / 2, BASE - LIP);
      const clamp = (v, a, z) => Math.max(a, Math.min(z, v));
      const sx = clamp(rect.left + rect.width / 2 - m.left, w, m.width - w), sy = clamp(rect.top + rect.height / 2 - m.top + h / 2, h + 48, m.height - 24);       // 起点：那一件的中间；一半在画面外的大海报取看得见的地方
      const el = G.overlay('shot fly'), card = document.createElement('span'); el.append(card); card.className = 'card'; card.innerHTML = paper(o.k, n, true);
      Object.assign(el.style, {width: w + 'px', height: h + 'px', left: end.x - w / 2 + 'px', top: end.y - h + 'px'});
      let lift = Math.min(1.1, Math.abs(sx - end.x) * .0016);                          // 往上抛多高（相纸自己高度的几成）；不许抛出窗口上边：一路上每个时刻都给头顶留 16 像素
      for (let t = .04; t < 1; t += .04) { const c = cam(t), tall = h * (1 + (1 / zn - 1) * c); lift = Math.min(lift, ((sy + (end.y - sy) * c - 16 - w * .05) / tall - 1) / (1 - (2 * t - 1) ** 2)) }
      const at = `${sx - end.x}px ${sy - end.y}px`, arc = `0 ${(-Math.max(0, lift) * 100).toFixed(1)}%`, wait = 150, ms = tempo - wait, tilt = TILT[n % 3];
      const over = () => { if (!flying) return; const f = flying; flying = null; off(); f.moves.forEach(a => a && a.cancel()); el.remove(); land(o.k, n, !f.cut) };
      flying = {moves: [
        G.play(el, [{translate: at, scale: '1'}, {translate: '0 0', scale: String(1 / zn)}], {ms, delay: wait, ease: E.cam, done: over}),
        G.play(card, [{translate: '0 0', easing: E.rise}, {translate: arc, offset: .5, easing: E.fall}, {translate: '0 0'}], {ms, delay: wait, ease: 'linear'}),      // 往上抛一点再落向相册口
        G.play(card, ['0deg', '-5deg', '5deg', '-5deg', '5deg', tilt + 'deg'].map((rotate, i) => ({rotate, offset: [0, .26, .43, .6, .77, 1][i], easing: 'ease-in-out'})), {ms, delay: wait, ease: 'linear'}),      // 路上甩两下
        G.play(el, [{opacity: 0}, {opacity: 1}], {ms: 60, delay: wait - 30, ease: 'linear'}),
      ]};
      // 被打断（又走近、切清单）：终点已经不对了，不追，直接入册
      const cut = () => { if (flying) { flying.cut = true; over() } }, off = () => { G.off('near', cut); G.off('view', cut) };
      G.on('near', cut); G.on('view', cut);
    }
    // 同一件再看一次：不闪，把那张抽出来放到最上面
    function pull(p) {
      if (pile[pile.length - 1] === p) return next();
      const top = () => { pile = pile.filter(x => x !== p).concat(p); stack.insertBefore(p.el, pocket); save() };
      if (calm) { top(); return next() }
      landing = true;
      G.play(p.el, [{translate: '0 0'}, {translate: up(UP + 1)}], {ms: 120, ease: E.rise, done: () => { top(); G.play(p.el, [{translate: up(UP + 1)}, {translate: '0 0'}], {ms: 130, ease: E.fall, done: next}) }});
    }
    // 一次只演一出：收齐系列的摊开等相纸插好再演
    const waiting = []; const next = () => { landing = false; const f = waiting.shift(); if (f) f() };
    let again = null;
    // 退后时，那一件还在画面里才拍：露出四分之一以上，或者占着画面四分之一以上（大毛毯走近了放不下整件）
    const inShot = r => { const v = G.view.getBoundingClientRect(), w = Math.min(r.right, v.right) - Math.max(r.left, v.left), h = Math.min(r.bottom, v.bottom) - Math.max(r.top, v.top); return w > 0 && h > 0 && w * h * 4 >= Math.min(r.width * r.height, v.width * v.height) };
    let last = null, seen = null;                                                      // 减少动态时镜头是一下子到的，等 far 发出来已经量不到走近时的位置：每次站到新的地方先记下
    const note = () => { if (calm && G.near) seen = last && last.b.getBoundingClientRect() };
    G.on('near', e => { last = e.piece; note() }); G.on('pan', note); addEventListener('resize', note);
    G.on('far', ({piece: o}) => {
      again = null; if (open) { fan(false); onBook = false }                             // 退后就收拢，不管拍不拍
      if (!o || !o.im.naturalWidth) return;
      const r = calm ? seen : o.b.getBoundingClientRect(); if (!r || !inShot(r)) return;
      const had = pile.find(p => p.k === o.k);
      if (had) again = had; else shoot(o, r);
    });
    G.on('still', s => { if (s.from === 'far' && again) { const p = again; again = null; if (pile.includes(p)) pull(p) } });
    G.on('done', () => {                                                               // 收齐一个系列、回到墙面：把相册摊开给大家看一眼，再收拢
      const show = () => { fan(true); sway.hit(48); clearTimeout(showT); showT = setTimeout(() => { if (!onBook && !album.matches(':focus-visible')) fan(false) }, calm ? 1600 : T.small + 900) };
      if (flying || landing) waiting.push(show); else show();
    });

    // 打开页面：上次留下的照片原样在里面。相片要用墙上那件的图，等图都到了再排
    G.on('enter', () => {
      const demo = ['kuji6-h.sumika', 'kuji7-f.sumika', 'kuji6-d.sumika'];
      const ask = q.get('shots'), names = ask == null ? null : /^\d+$/.test(ask) ? demo.slice(0, +ask) : ask.replace(/ /g, '+').split(',');
      const old = names ? names.map((k, i) => [k, i]) : G.store.get('shots', []);
      shotN = G.store.get('n', old.length);
      for (const [k, n] of old) if (G.piece(k)) add(k, n, false);
      trim();
    });
    Object.assign(lilja.style, home('lilja'));
    // 调试：?snap=片名 自动走近那一件再退后；?fan=1 相册一直摊着；?shots=3 先放三张（也可以写片名，逗号隔开，最后一个在最上面：?shots=kuji4-e.sumika,kuji5-f.sumika）
    G.on('still', s => {
      if (s.from !== 'enter') return;
      if (q.has('fan')) fan(true);
      const k = q.get('snap'); if (k) { const o = G.piece(k) ? k : 'kuji6-h.sumika'; G.go(o); setTimeout(G.back, tempo + 500) }
    });
  },
});
