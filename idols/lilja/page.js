// 葛城リーリヤ的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 细节：墙边关着的小柜，只露出一角天线。走到跟前先开一条缝，停一停，再一下子全打开，像把痛包摊开给人看；走开就轻轻关上。
// 柜子里全是自己画的图形，不是商品，也不照任何现成作品画
const LINE = '#33424f', NAVY = '#22314a';
const gs = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><g stroke="${LINE}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`, g3 = s => gs(280, 390, s);
const star = (x, y, r, k = .45) => 'M' + Array.from({length: 10}, (_, i) => { const a = (i * 36 - 90) * Math.PI / 180, q = i % 2 ? r * k : r; return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}` }).join('L') + 'Z';
// 柜身：立在架子前面的小木柜，四条腿，里面铺深蓝的布，绣着小星；顶上只有前面一道线脚，后面是敞开的
const INSIDE = g3(`<path d="M20 326H46L41 388H27ZM234 326H260L253 388H239Z" fill="#c08a52"/><path d="M3 10H277V330H3Z" fill="#dcae76"/><path d="M14 12H266V300H14Z" fill="#2a3c5a"/><g stroke="none" fill="#5f7ba3">${[[70, 70], [70, 122], [70, 176], [70, 232], [210, 70], [210, 122], [210, 176], [210, 232], [98, 98], [182, 98], [124, 60], [140, 124], [98, 150], [186, 150]].map(([x, y]) => `<path d="${star(x, y, 3.8, .4)}"/>`).join('')}</g><path d="M14 12L26 22V290L14 300M266 12L254 22V290L266 300M26 290H254" fill="none" stroke="#1b2940" stroke-width="2.2"/>`);
const RIM = g3(`<path d="M3 300H277V330H3Z" fill="#dcae76"/><path d="M12 315H268" stroke="#b98549" stroke-width="2.2"/><path d="M-9 -2H289L279 14H1Z" fill="#e8c08c"/>`);
// 关门时夹在门缝外面的一截缎带
const RIBBON = g3(`<path d="M22 214C12 208 2 212 -10 206L-6 217L-14 226C-2 230 10 226 22 222Z" fill="#ff8fab" stroke-width="2.8"/>`);
// 最大的那只机器人：一只手叉腰，一只手举起来。灯亮以前是暗处的一个黑影，天线一直接在它头上
const BOT = g3(`<g fill="#e3f0f6"><g transform="translate(-22.5 80.3) scale(1.3)" stroke-width="2.7"><path d="M101 169V160C101 153 105 150 112 150H120V169ZM130 169V150H138C145 150 149 153 149 160V169Z"/><path d="M106 132H120V151H106ZM130 132H144V151H130Z"/><path d="M96 97C92 100 86 106 82 116L92 128L100 120" fill="none" stroke-width="15"/><path d="M96 97C92 100 86 106 82 116L92 128L100 120" fill="none" stroke="#e3f0f6" stroke-width="9"/><path d="M152 100C160 98 166 90 166 74" fill="none" stroke-width="15"/><path d="M152 100C160 98 166 90 166 74" fill="none" stroke="#e3f0f6" stroke-width="9"/><path d="M157 66C156 58 160 54 166 54C173 54 177 58 176 66C175 72 171 75 166 75C161 75 158 72 157 66Z"/><path d="M98 92C98 88 101 86 105 86H145C149 86 152 88 152 92L147 128C146 132 144 134 140 134H110C106 134 104 132 103 128Z"/><circle cx="125" cy="107" r="9" fill="#f5c451"/><path d="M112 125H138" stroke-width="2.4"/><path d="M117 80H133V87H117Z" fill="#9db8c8"/><path d="M94 54H102V70H94C91 70 89 67 89 62C89 57 91 54 94 54ZM156 54H148V70H156C159 70 161 67 161 62C161 57 159 54 156 54Z" fill="#9db8c8"/><path d="M101 52C101 46 105 43 111 43H139C145 43 149 46 149 52V73C149 78 145 81 139 81H111C105 81 101 78 101 73Z"/><path d="M107 56C107 53 109 52 112 52H138C141 52 143 53 143 56V65C143 68 141 69 138 69H112C109 69 107 68 107 65Z" fill="${NAVY}"/><path d="M117 57V64M133 57V64" stroke="#ffe08a" stroke-width="5"/></g></g>`);
const ANT = g3(`<path d="M155 134L163 -40" stroke-width="9"/><path d="M155 134L163 -40" stroke="#e3f0f6" stroke-width="3.4"/><path d="M153 -10L168 -14M154 -19L168 -23" stroke-width="3"/><circle cx="163.5" cy="-45" r="10.5" fill="#ec6a50"/><path d="M159 -50C160.5 -51.5 162 -52 163.5 -52" stroke="#ffd9cf" stroke-width="2.6"/><path d="M144 137C144 129 149 126 155 126C161 126 166 129 166 137Z" fill="#9db8c8"/>`);
const DOOR = gs(252, 284, `<path d="M2 2H250V282H2Z" fill="#f3dcb4"/><path d="M36 26H216V150H36ZM36 172H216V258H36Z" fill="#e6c088"/><path d="M36 26L46 36M216 26L206 36M36 150L46 140M216 150L206 140M46 36H206V140H46ZM36 172L46 182M216 172L206 182M36 258L46 248M216 258L206 248M46 182H206V248H46Z" fill="none" stroke="#a87c45" stroke-width="2.2"/><path d="M64 62C96 58 128 66 188 61M62 88C104 94 140 84 190 90M64 114C100 110 140 118 188 113M64 202C96 206 132 198 188 203M64 227C104 222 140 230 188 225" fill="none" stroke="#cf9f60" stroke-width="2.2"/><path d="M228 40H247V70H228ZM228 214H247V244H228Z" fill="#8fa2ae"/><circle cx="19" cy="160" r="10" fill="#ec6a50"/><path d="M14.5 155.5C16 154 17.5 153.5 19 153.5" fill="none" stroke="#ffd9cf" stroke-width="2.4"/>`);
const DOORBACK = gs(252, 284, `<path d="M2 2H250V282H2Z" fill="#dcb67f"/><path d="M20 20H232V264H20Z" fill="#cc9f63"/><path d="M52 44H200V200H52Z" fill="#fbfdfe" stroke-width="3"/><g stroke="#5a86a6" stroke-width="2.8" fill="none"><path d="M100 88H152V120H100ZM92 128H160L152 168H100ZM112 168V186M140 168V186M92 134L72 158M160 134L180 110M118 88V72"/><circle cx="118" cy="67" r="4.5"/><path d="M112 104H122M131 104H141"/></g><g stroke="none" fill="#ec8fa6"><path d="${star(74, 66, 11)}"/><path d="${star(178, 178, 11)}"/><path d="${star(126, 233, 13)}"/></g>`);
// 徽章：三种机器人、三种魔法少女，同一个图形可以别好几枚
const F = NAVY, pinSVG = (c, s) => `<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="18" fill="#fdfefe" stroke="${LINE}" stroke-width="1.6"/><circle r="15.6" fill="${c}"/>${s(c)}</svg>`;
const HEAD = c => `<g fill="${F}"><path d="M-9 -4C-9 -7 -7 -8 -5 -8H5C7 -8 9 -7 9 -4V6C9 9 7 10 5 10H-5C-7 10 -9 9 -9 6Z"/><path d="M-12 -2H-10V5H-12ZM10 -2H12V5H10Z"/><circle cx="-6" cy="-12.5" r="1.7"/><circle cx="6" cy="-12.5" r="1.7"/></g><path d="M-6 -12L-4 -8M6 -12L4 -8" stroke="${F}" stroke-width="1.5"/><path d="M-6.5 -3.5H6.5V2.5H-6.5Z" fill="${c}"/><circle cx="-3" cy="-.5" r="1.6" fill="${F}"/><circle cx="3" cy="-.5" r="1.6" fill="${F}"/><path d="M-4 6H4" stroke="${c}" stroke-width="1.6"/>`;
const WALKER = c => `<g fill="${F}"><path d="M-4.5 -13.5H4.5V-6.5H-4.5Z"/><path d="M-7.5 -5.5H7.5L5.5 4H-5.5Z"/><path d="M-13 -6H-8.5V2H-13ZM8.5 -6H13V-1L13 3H8.5Z"/><circle cx="-10.7" cy="4" r="2.8"/><circle cx="10.7" cy="5" r="2.8"/><path d="M-6 5H-1V11H.2V13.5H-8V11H-6ZM1.5 5H6.2V11H8.4V13.5H1.5Z"/></g><path d="M-2.8 -10H2.8" stroke="${c}" stroke-width="1.8"/><circle cy="-1.5" r="1.9" fill="${c}"/>`;
const FLYER = c => `<g transform="rotate(38)"><g fill="${F}"><path d="M-3.6 -8.5C-3.6 -12 -2 -14 0 -14C2 -14 3.6 -12 3.6 -8.5Z"/><path d="M-4.5 -7.5H4.5L3.8 5H-3.8Z"/><path d="M-5 -4L-13.5 5V8L-5 4.5ZM5 -4L13.5 5V8L5 4.5Z"/><path d="M-3.5 5.8H-.6V8.5H-3.5ZM.6 5.8H3.5V8.5H.6Z"/></g><path d="M-3.3 9.3H-.8L-2 14ZM.8 9.3H3.3L2 14Z" fill="#fff"/><path d="M-2 -10.5H2" stroke="${c}" stroke-width="1.7"/></g>`;
const GIRL = c => `<g fill="${F}"><circle cx="-1" cy="-7" r="4.2"/><path d="M-4 -10C-9 -13 -13.5 -9 -12.5 -4C-12 -1 -13 1 -14.5 2C-10.5 2.5 -8.5 0 -8.5 -3C-8.5 -5 -7 -6 -4.8 -6.5ZM2 -10C5 -13 10 -11 10 -6C10 -3 11 -1 12.5 0C9 1 6.5 -1 6 -3.5C5.7 -5 4.6 -6 2.8 -6.5Z"/><path d="M-3 -3H1.2L2 0C5 2 7 5 8 8.5L5.2 7.6L3 9.3L0 7.9L-3 9.3L-5.3 7.6L-8.3 8.5C-7.5 5 -6 2 -3.6 0Z"/><path d="M-3.6 8.5H-1.6L-2 14H-4.4ZM1.2 8.5H3.2L5.2 13.3L3 14.2Z"/></g><path d="M1 -2L6.5 -6.5L8.5 -9.5" fill="none" stroke="${F}" stroke-width="1.9" stroke-linecap="round"/><path d="M-3 -2L-7 1.5L-4 3.3" fill="none" stroke="${F}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="${star(9.6, -11.6, 4.2)}" fill="#fff"/>`;
const WAND = c => `<path d="M-10 13L1 -.5" stroke="${F}" stroke-width="2.8" stroke-linecap="round"/><circle cx="-10" cy="13" r="2.3" fill="${F}"/><circle cx="5" cy="-5.5" r="7.6" fill="${c}" stroke="${F}" stroke-width="2.6"/><path d="${star(5, -5.5, 6.2, .48)}" fill="${F}"/><path d="M-.5 2.2L-9 -1.2L-7.8 4.8ZM-.5 2.2L4.8 9.6L-1.2 10Z" fill="${F}"/><circle cx="-.7" cy="2" r="1.9" fill="#fff"/><path d="M-13 -8L-12 -5.6L-9.6 -4.6L-12 -3.6L-13 -1.2L-14 -3.6L-16.4 -4.6L-14 -5.6Z" transform="translate(3 -4)" fill="#fff"/>`;
const BUST = c => `<g fill="${F}"><path d="M-1 -11.5C5 -11.5 8 -7.5 8 -3C8 3 12 5 11 10C10 14 5 14.5 3 12.5H-4C-7 14.5 -12 13 -11.5 8.5C-11 4 -9 3 -9 -3C-9 -8 -6 -11.5 -1 -11.5Z"/><path d="M-2 -10C-6 -15.5 -11.5 -14.5 -11.5 -10.5C-11.5 -7.5 -6.5 -7 -2 -10ZM0 -10C3 -15.5 9 -15 9.2 -11C9.3 -8 4.5 -7 0 -10Z"/></g><path d="M-6 -4C-3 -4 -1 -6 0 -8C1.5 -5.5 3 -4.5 5 -4V-1C5 2.5 2.5 4.5 -.5 4.5C-3.5 4.5 -6 2.5 -6 -1Z" fill="${c}"/><path d="M-5.5 13C-5 9 -3 7 -.5 7C2 7 4 9 4.5 13Z" fill="${c}"/><path d="${star(-.5, 10.3, 2.8)}" fill="${F}"/>`;
const PINS = [[HEAD, '#ffd45e'], [GIRL, '#ff9db4'], [WAND, '#c3a7f0'], [WALKER, '#7fd3c0'], [BUST, '#8ec9f5'], [FLYER, '#ffac7a'], [GIRL, '#ffe07a'], [HEAD, '#ff9db4'], [FLYER, '#9ddf9a'], [WAND, '#ffb3a0'], [WALKER, '#b9b4f5'], [BUST, '#ffd45e']];
const SPOT = [[43, 202], [237, 202], [43, 148], [237, 148], [43, 256], [237, 256], [43, 94], [237, 94], [43, 40], [237, 40], [97, 40], [196, 40]];     // 从机器人身边往外、往上排
const CAT = () => '<svg viewBox="0 0 28 28" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 7.5C8.5 7.5 5 11.5 5 16.5C5 21.5 8.5 24.5 14 24.5C19.5 24.5 23 21.5 23 16.5C23 11.5 19.5 7.5 14 7.5Z"/><path d="M6.5 11.5C6 7.5 6.8 4.5 8.5 3.5C10.5 4 11.5 6 11.8 7.7M21.5 11.5C22 7.5 21.2 4.5 19.5 3.5C17.5 4 16.5 6 16.2 7.7"/><path d="M10.8 16.5C10.8 18.5 13.7 18.6 14 16.9C14.3 18.6 17.2 18.5 17.2 16.5"/><path d="M1.5 15.5L4.6 16M1.5 19L4.8 18.6M26.5 15.5L23.4 16M26.5 19L23.2 18.6"/></g></svg>';

const CAB = {x: 213, y: 99, w: 28, h: 39}, MID = CAB.x + CAB.w / 2;     // 小柜的位置和大小（厘米），柜腿落在地上

Gakumas.mount({
  data: IDOL,
  wall: {W: 258, H: 150, VIEW: 142, SHELF: 116, FLOOR: 138, hang: .7},
  sign: {box: [6, 8, 34, 26.6], svg: signSVG()},
  mark: CAT,
  swing: {k: 44, c: 3, kick: [55, 40, 28, 18, 9]},               // 幅度小，传得最远
  tape: 1.2,
  // 收齐一个系列：先只有清夏跳一下，停一停，然后从清夏往两边一口气全跳起来
  cheer: ({slugs}) => { const s = slugs.indexOf('sumika'); return [[s, 0, 12]].concat(slugs.map((_, i) => [i, 770 + Math.abs(i - s) * 25, 14])) },
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数]
  place: {
    'p14056-6.lilja': [44, 5, 84.1], 'as219764.lilja': [8, 42, 42], 'kuji6-d.lilja': [167.5, 5, 42], 'as229520.lilja': [171.8, 51, 29.7], 'kuji3-d.lilja': [201, 5, 59], 'kuji2-d.lilja+sumika': [226, 5, 42], 'as219792.lilja': [234.3, 51, 36.9],
    // 架上从左到右写（底座按这个顺序排 Tab 和左右邻居）。A 赏和最后赏的手办只差表情，隔着大半个架子放
    'kuji4-a.lilja': [5, 's', 22], 'kuji7-a.lilja': [17, 's', 22],
    // 小立牌两个两个结伴站，每对之间空开；第七个挨着玩偶
    'kuji2-h.lilja': [32.5, 's', 9], 'kuji6-h.lilja': [37.7, 's', 9.5], 'kuji4-i.lilja': [47.3, 's', 9], 'kuji5-g.lilja': [51.9, 's', 9], 'kuji1-p.lilja': [60.6, 's', 9], 'kuji3-h.lilja': [65.2, 's', 9], 'kuji7-h.lilja': [74.7, 's', 9], 'as252305.lilja': [79.8, 's', 16.5],
    'kuji1-o.lilja': [97, 's', 7], 'kuji2-g.lilja': [105, 's', 7.5], 'kuji3-f.lilja': [113.5, 's', 7.5],
    'kuji4-g.lilja~a': [125, 's', 9], 'kuji3-g.lilja': [139, 's', 9], 'kuji4-last.lilja': [155, 's', 22], 'kuji7-e.lilja': [168, 's', 20], 'kuji7-g.lilja~a': [180, 's', 29.7], 'kuji7-g.lilja~b': [203, 's', 10],
    'kuji1-m.lilja': [10, 'h', 10.6], 'kuji6-g.lilja': [26, 'h', 11.9], 'kuji3-e.lilja': [52, 'h', 13.1], 'as229481.lilja': [63, 'h', 6.9], 'kuji2-f.lilja': [74.5, 'h', 11.1], 'kuji7-f.lilja': [108, 'h', 12], 'kuji6-e.lilja': [126, 'h', 14.5], 'kuji4-h.lilja': [164, 'h', 10.4], 'as199325.lilja': [179, 'h', 10.8],
  },
  back: ['p14056-6.lilja', 'as219764.lilja', 'kuji6-d.lilja', 'as229520.lilja', 'kuji3-d.lilja', 'kuji2-d.lilja+sumika', 'as219792.lilja'],
  setup(G) {
    const q = G.q, E = G.E;
    // 小柜
    const cab = document.createElement('button'); cab.className = 'prop cab'; cab.setAttribute('aria-label', '小柜');
    cab.innerHTML = `<span class="in">${INSIDE}</span>` + SPOT.map(([x, y], i) => `<span class="pin" style="left:${((x - 20) / 2.8).toFixed(2)}%;top:${((y - 20) / 3.9).toFixed(2)}%">${pinSVG(PINS[i][1], PINS[i][0])}</span>`).join('') +
      `<span class="bot"><span class="dark">${BOT}</span><span class="body">${BOT}</span><span class="ant">${ANT}</span></span><span class="rim">${RIM}</span><span class="rim">${RIBBON}</span><span class="door"><span class="face">${DOOR}</span><span class="back">${DOORBACK}</span></span>`;
    G.layer(cab, 'front');
    const $ = s => cab.querySelector(s), door = $('.door'), bot = $('.bot'), body = $('.body'), ant = $('.ant'), pins = [...cab.querySelectorAll('.pin')];
    G.on('layout', u => { G.put(cab, CAB.x, CAB.y, CAB.w, CAB.h); cab.style.perspective = 240 * u + 'px' });

    // 柜里排几枚跟着清单走：4 枚起，全收齐 12 枚
    const many = () => { if (q.has('pins')) return +q.get('pins'); const c = G.count(); return 4 + Math.floor(8 * c.have / Math.max(1, c.total)) };
    let shown = 0, runs = [];
    function reveal() {                                    // 门过 60°：一格一格别上去，最大的机器人压轴。已经开着又多了几枚时，只补新的
      const n = many(), from = shown; if (n <= from) return; shown = n;
      const up = [{opacity: 0, translate: `0 ${G.u}px`}, {opacity: 1, translate: '0 0'}];
      runs.push(...pins.slice(from, n).map((p, i) => G.play(p, up, {ms: 160, delay: i * 45})));
      if (!from) runs.push(G.play(body, [{opacity: 0}, {opacity: 1}], {ms: 160, delay: n * 45 + 120}), G.play(bot, [{translate: `0 ${G.u * .8}px`}, {translate: '0 0'}], {ms: 160, delay: n * 45 + 120}));
    }
    function conceal() { shown = 0; runs.forEach(r => r && r.cancel()); runs = []; [...pins, body].forEach(e => e.style.opacity = 0);
      if (bot.style.translate) G.play(bot, [{translate: bot.style.translate}, {translate: `0 ${G.u * .8}px`}], {ms: 320, ease: E.move, done: () => { if (!shown) bot.style.translate = '' }}); }

    // 门：角度只由一根弹簧管，任何时候改主意都从当前的角度和速度接着走
    const hinge = G.spring(door, {k: 140, c: 17, min: 0, apply(a) {
      door.style.transform = a ? `rotateY(${a.toFixed(3)}deg)` : ''; door.classList.toggle('turned', a > 90);
      if (a > 60 && !shown) reveal(); else if (a < 2 && shown) conceal();
    }});
    const swing = (k, c, to) => { hinge.k = k; hinge.c = c; hinge.to(to) };
    const feel = G.spring(ant, {k: 170, c: 6, min: -14, max: 14});       // 露在外头的天线
    let at = 'shut', brave = false, timers = [];
    const later = (ms, f) => timers.push(setTimeout(f, ms)), stop = () => { timers.forEach(clearTimeout); timers = [] };
    const wide = () => { at = 'open'; brave = true; swing(140, 17, 112) };
    function open() {
      if (at === 'open') return reveal();
      stop(); if (G.calm || hinge.a > 12.5) return wide();           // 正关到一半又回来：不用再犹豫，直接打开
      later(150, () => { at = 'crack'; swing(1600, 80, 12); later(200 + (brave ? 100 : 450), wide) });
    }
    function shut() { stop(); if (at === 'crack') swing(3600, 120, 0); else if (at === 'open') swing(60, 16, 0); at = 'shut' }
    const away = cx => Math.abs(cx - MID);
    const seen = () => { const y = G.at(MID, CAB.y + 15).y; return y > 0 && y < G.view.clientHeight };      // 镜头也会抬上去看高处的海报：柜子在画面里才开
    G.on('still', s => { if (s.view !== 'wall' || !s.near) return; if (!seen()) shut(); else if (away(G.cx) < 30) open() });
    G.on('pan', cx => { if (away(cx) > 38) shut() });          // 开用 30 厘米、关用 38 厘米，停在边界上门不会反复开合
    G.on('near', e => { if (away(e.cx) > 38) shut() });
    G.on('far', shut);

    // 远处碰到柜子，天线抖一下；点它就走过去
    const twitch = () => { if (at === 'shut') feel.hit(130) };
    cab.addEventListener('mouseenter', twitch);
    cab.addEventListener('focus', () => {
      if (G.near && cab.matches(':focus-visible')) return G.look(MID);      // 走近后键盘走到：和点它看到的一样（底座按柜身对镜头，会把柜顶的天线切出画面）。到了门自己会开，天线不抖，开缝那半秒要完全静止
      setTimeout(() => G.seen(cab, () => { if (!G.near) twitch() }));       // 远处走到：镜头停稳、柜子在画面里再抖
    });
    cab.addEventListener('click', () => { if (G.near && away(G.cx) < 30) feel.hit(130); else G.look(MID) });

    // 收齐一个系列回到墙面：站在远处，她只肯开一条缝，天线探高一点看看，又轻轻合上
    function peek() {
      if (G.calm || G.near || at !== 'shut') return;
      stop(); at = 'crack'; swing(1600, 80, 12);
      const h = -1.6 * G.u; G.play(ant, [{translate: '0 0', easing: E.ack}, {translate: `0 ${h}px`, offset: .2, easing: 'linear'}, {translate: `0 ${h}px`, offset: .62, easing: E.move}, {translate: '0 0'}], {ms: 1500, ease: 'linear', cut: 'rush'});
      later(1000, () => { at = 'open'; shut() });
    }
    G.on('done', peek);

    // 越碰越放得开：8 秒里每再碰一件，力度加半倍，到 2.5 倍为止；8 秒没碰又怯回去
    const shy = G.swing.kick.slice(); let dare = 1, cool;
    const setDare = v => { dare = v; G.swing.kick = shy.map(x => x * v) };
    G.on('hover', e => { if (!e.on || !e.piece.hang) return; setDare(Math.min(2.5, dare + .5)); clearTimeout(cool); cool = setTimeout(() => setDare(1), 8000) });

    // 调试：?cab=open 或 crack 直接摆成那个样子，?pins=12 柜里排几枚，?peek=1 看收齐时探头，?cheer=1 看观众席
    G.on('still', s => {
      if (s.from !== 'enter') return;
      if (q.get('cab') === 'open') { stop(); brave = true; at = 'open'; hinge.set(112).to(112) }
      if (q.get('cab') === 'crack') { stop(); at = 'crack'; hinge.set(12).to(12) }
      if (q.has('peek')) setTimeout(peek, 400);
      if (q.has('cheer')) setTimeout(() => G.seats(G.cfg.cheer({slugs: ROSTER.map(r => r.slug)})), 400);
    });
  },
});
