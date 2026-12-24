// 有村麻央的页面：摆放坐标、签名记号，和她自己的细节：加油棒带头打拍子；小桌上的黑咖啡，和没人看见时才端出来的蛋糕。
// 墙面、走近、清单、挂件晃动都在 ../../core/core.js。小桌、咖啡、蛋糕、挂棒子的木条、小立牌脚下的阶梯台是自己画的，不是商品
const LINE = 'stroke="#4a2c3c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const TABLE = `<svg viewBox="0 0 400 380" aria-hidden="true"><g ${LINE}>
<path d="M186 60C186 118 176 150 176 198C176 236 190 262 190 300L210 300C210 262 224 236 224 198C224 150 214 118 214 60Z" fill="#8e5a55"/>
<path d="M176 198C190 206 210 206 224 198M189 286H211" fill="none"/>
<path d="M190 296C150 300 104 322 72 364L92 372C122 340 160 326 200 326C240 326 278 340 308 372L328 364C296 322 250 300 210 296Z" fill="#7b4b4b"/>
<path d="M8 34V46C8 60 94 70 200 70C306 70 392 60 392 46V34Z" fill="#8e5a55"/>
<ellipse cx="200" cy="34" rx="192" ry="22" fill="#c08e7c"/></g>
<path d="M60 31C100 21 150 18 210 18" fill="none" stroke="#d9b1a0" stroke-width="4" stroke-linecap="round"/></svg>`;
const CUP = `<svg viewBox="0 0 160 105" aria-hidden="true"><g ${LINE}>
<ellipse cx="82" cy="91" rx="66" ry="10" fill="#e9dfec"/><ellipse cx="82" cy="88" rx="66" ry="10" fill="#fff"/><ellipse cx="82" cy="88" rx="30" ry="4.5" fill="#e4d8e8" stroke="none"/>
<g class="c"><path d="M46 42C26 34 14 46 20 60C25 71 42 74 56 68" fill="none" stroke-width="11"/><path d="M46 42C26 34 14 46 20 60C25 71 42 74 56 68" fill="none" stroke="#fff" stroke-width="5"/>
<path d="M40 24C40 56 50 78 62 86C72 90 92 90 102 86C114 78 124 56 124 24Z" fill="#fff"/><path d="M104 34C104 58 98 72 92 82C96 82 98 81 100 80C109 72 116 56 117 34Z" fill="#ece2ee" stroke="none"/>
<path d="M42 40C60 47 104 47 122 40" fill="none" stroke="#8a2c92" stroke-width="3.5"/>
<ellipse cx="82" cy="24" rx="42" ry="8.5" fill="#fff"/><ellipse cx="82" cy="25.5" rx="36" ry="6" fill="#2a1410"/></g></g>
<path d="M58 25C64 22.6 72 21.6 80 21.6" fill="none" stroke="#8b6151" stroke-width="2.4" stroke-linecap="round" class="g"/></svg>`;
const CAKE = `<svg viewBox="0 0 145 112" aria-hidden="true"><g ${LINE}>
<ellipse cx="72" cy="99" rx="68" ry="10" fill="#cdb2d4"/><ellipse cx="72" cy="96" rx="68" ry="10" fill="#efe4f2"/>
<path d="M20 58L118 50V88L20 98Z" fill="#f3cd84"/><path d="M20 58L118 50V57L20 66Z" fill="#fffaf3" stroke="none"/><path d="M20 75L118 66V75L20 84Z" fill="#fffaf3" stroke="none"/>
<path d="M34 74.5A6 5.4 0 0 1 46 73.4L45.6 81.6L34.4 82.6ZM62 72A6 5.4 0 0 1 74 70.9L73.6 79L62.4 80ZM90 69.4A6 5.4 0 0 1 102 68.3L101.6 76.6L90.4 77.6Z" fill="#df4a52" stroke="none"/>
<path d="M20 58L118 50V88L20 98Z" fill="none"/><path d="M20 58C36 48 62 36 84 32C100 32 114 40 118 50Z" fill="#fffdf8"/>
<path d="M66 44C64 37 74 32 85 33C97 33 105 38 102 45C96 50 72 51 66 44Z" fill="#fff"/>
<path d="M84 43C74 38 67 27 71 18C75 11 82 12 85 14C89 11 97 12 99 19C102 28 94 39 84 43Z" fill="#df3a47"/><path d="M85 14C80 13 76 10 74 6C79 5 83 7 85 10C87 6 92 4 96 6C94 11 90 13 85 14Z" fill="#6f9a56" stroke-width="2.4"/></g>
<path d="M78 23v2M86 21v2M92 26v2M82 32v2M89 34v2" stroke="#ffd98a" stroke-width="2.2" stroke-linecap="round"/></svg>`;
// 挂棒子的木条，和官方图上连着两根棒子的那条黑绳（照图描的走向）
const RACK = `<svg viewBox="0 0 270 60" aria-hidden="true"><g ${LINE}><rect x="12" y="8" width="246" height="16" rx="4" fill="#c08e7c"/></g>
<g fill="none" stroke-linecap="round"><path id="rope" d="M56 31C26 24 4 27 5 38C6 48 26 47 56 46M56 32C100 34 156 48 216 54C240 57 262 54 264 46C264 38 240 40 216 47" stroke="#2c2528" stroke-width="6.5"/><path d="M56 31C26 24 4 27 5 38C6 48 26 47 56 46M56 32C100 34 156 48 216 54C240 57 262 54 264 46C264 38 240 40 216 47" stroke="#5a5256" stroke-width="2"/></g></svg>`;
// 谢幕的阶梯台：三级，每级 1.5 厘米，中间最高。STEP 是各级的 [左, 宽]（厘米）
const RISE = 1.5, STEP = [[105.9, 32.2], [112.8, 18.4], [118.6, 6.8]];
const STAGE = `<svg viewBox="-3 -3 650 96" aria-hidden="true"><g ${LINE.replace('"3"', '"2.2"')}>${STEP.map(([x, w], i) => `<path d="M${(x - 105.9) * 20} ${60 - i * 30}h${w * 20}v30h${-w * 20}Z" fill="#e6d8e9"/><path d="M${(x - 105.9) * 20} ${60 - i * 30}h${w * 20}v9h${-w * 20}Z" fill="#fffdff"/>`).join('')}</g></svg>`;
const CROWN = `<svg viewBox="0 0 32 30" aria-hidden="true"><path d="M5.6 24.6L8.2 7.8L14 15.4L18.6 5.4L21.4 14.6L28.4 6.6L25.6 23.4C19 22.4 12 22.8 5.6 24.6Z" fill="#f1cf7a" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

// 三三七拍子：她先抬一下发令，其余十三位从左到右一人一拍，三下、停一拍、三下、停一拍、七下
const BEAT = 190;
const cheer = ({me, n}) => {
  const rest = [...Array(n).keys()].filter(i => i !== me), slot = i => i + (i > 2) + (i > 5);
  return [[me, 0, 4, 30]].concat(rest.map((who, i) => [who, BEAT * (1 + slot(i)), 10]));
};

Gakumas.mount({
  data: IDOL,
  wall: {W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 134},
  // 第 1 段是台子：各个时期的她站成一排，像谢幕。2～4 段宽 0（看不见），是阶梯台三级的台面，小立牌站在上面
  shelves: [{y: 84, x: 74, w: 130}, ...STEP.map((_, i) => ({y: 112 - RISE * (i + 1), x: 0, w: 0}))],
  sign: {box: [117, 10, 43, 23.65], svg: signSVG()},
  mark: () => CROWN,
  swing: {k: 46, c: 4, kick: [95, 26, 8]},
  cheer,
  tape: 240.6,
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数, 可选项]
  // 写的先后就是键盘 Tab 的先后：一排一排来，上面的海报、挂轴和棒子连着台子、主架子、挂件，每一排从左到右
  place: {
    'kuji2-d.mao+rinami': [7, 4, 42], 'kuji3-d.mao': [47, 4, 59], 'kuji6-d.mao': [77, 4, 42], 'kuji4-d.mao+sena+rinami': [171, 4, 42], 'as207225.mao': [210.5, 4, 85],
    'as219792.mao': [3.4, 49.5, 37.1], 'as219809~a': [20, 52, 33.5], 'as219809~b': [35.2, 52, 33.5],
    // Part6 A賞 和最后赏是同一个造型、只差表情：一个在台上，一个在主架子最右头，不挨着
    'as210324.mao': [76.6, 's', 13.65, {shelf: 1}], 'as219708.mao': [88.1, 's', 15.75, {shelf: 1}], 'as201030.mao': [102.1, 's', 17.4, {shelf: 1}], 'kuji6-a.mao': [120, 's', 20, {shelf: 1}], 'as232481.mao': [134.1, 's', 32.35, {shelf: 1}],
    'kuji3-a.mao': [160.4, 's', 21, {shelf: 1}], 'as243312.mao': [174.5, 's', 16.5, {shelf: 1}], 'as205318.mao': [186.4, 's', 16.75, {shelf: 1}], 'as237990.mao': [196, 's', 16.45, {shelf: 1}],
    'kuji7-g.mao~a': [47.2, 's', 29.7], 'kuji7-g.mao~b': [70.6, 's', 10], 'kuji3-g.mao~a': [80.6, 's', 9], 'kuji3-g.mao~b': [88, 's', 9],
    // 小立牌：谢幕的队形，中间高、两边低；两头那两个的手都往外伸
    'kuji1-p.mao': [99.9, 's', 9], 'kuji2-h.mao': [106.7, 's', 9, {shelf: 2}], 'kuji4-i.mao': [113.55, 's', 9, {shelf: 3}], 'kuji6-h.mao': [119.5, 's', 9.5, {shelf: 4}], 'kuji5-g.mao': [126.1, 's', 9, {shelf: 3}], 'kuji3-h.mao': [131.6, 's', 9, {shelf: 2}], 'kuji7-h.mao': [139.6, 's', 9],
    'as252305.mao': [151, 's', 16.5], 'kuji7-e.mao': [168.4, 's', 20], 'kuji1-o.mao': [183, 's', 7], 'kuji2-g.mao': [192.4, 's', 7.5], 'kuji3-f.mao': [202.2, 's', 7.5], 'kuji4-e.mao': [214, 's', 8], 'kuji6-last.mao': [228.4, 's', 20],
    // 挂件：三个、三个、两个
    'kuji7-f.mao': [49, 'h', 11.9], 'kuji3-e.mao': [66, 'h', 13.15], 'kuji2-f.mao': [79, 'h', 11.8], 'kuji4-h.mao': [113, 'h', 10.45], 'kuji1-m.mao': [126.6, 'h', 10.5], 'as219778.mao': [145.6, 'h', 10.3], 'kuji6-g.mao': [188, 'h', 11.7], 'as210450.mao+rinami': [203, 'h', 14],
  },
  back: ['kuji2-d.mao+rinami', 'kuji3-d.mao', 'kuji6-d.mao', 'kuji4-d.mao+sena+rinami', 'as207225.mao'],
  setup(G) {
    const q = G.q, T = G.T, E = G.E, still = [];
    const prop = (name, svg, slot, ...box) => { const e = G.layer('prop ' + name, slot); e.innerHTML = svg; still.push([e, ...box]); return e };
    prop('rack', RACK, 'back', 17.6, 77.8, 27, 6);
    prop('stage', STAGE, 'back', 105.9 - .15, 112 - RISE * 3 - .15, 32.5, 4.8);
    prop('table', TABLE, 'front', 2.4, 99, 40, 38);
    const cake = prop('cake', CAKE, 'front', 24, 91.3, 14.5, 11.2), cup = prop('cup', CUP, 'front', 6.8, 92.9, 16, 10.5);
    G.on('layout', () => still.forEach(a => G.put(...a)));

    // 加油棒：底下握着，顶上相碰。各转 8° 碰响，弹开 3°，每 0.24 秒一下
    const sticks = ['as219809~a', 'as219809~b'].map(G.piece); let knocking = false;
    sticks.forEach(o => o.im.style.transformOrigin = '50% 97%');
    function knock(times) {
      if (knocking) return; knocking = true;
      const HIT = 90, STEP = 240, end = HIT + STEP * (times - 1) + 110 + 220;
      sticks.forEach((o, i) => {
        const s = i ? -1 : 1, f = [{rotate: '0deg', offset: 0, easing: E.fall}];
        for (let n = 0; n < times; n++) {
          const t = HIT + STEP * n;
          f.push({rotate: 8 * s + 'deg', offset: t / end, easing: E.rise}, {rotate: -3 * s + 'deg', offset: (t + 110) / end, easing: n < times - 1 ? E.fall : E.move});
        }
        f.push({rotate: '0deg', offset: 1});
        G.play(o.im, f, {ms: end, ease: 'linear', keep: false, done: i ? () => { knocking = false } : null});
      });
    }
    G.on('hover', e => { if (e.on && sticks.includes(e.piece)) knock(2) });
    sticks.forEach(o => o.b.addEventListener('focus', () => { if (o.b.matches(':focus-visible')) G.seen(o.b, () => knock(2)) }));      // 键盘走到：等镜头到了再敲
    G.on('done', () => setTimeout(() => knock(3), 280));                    // 刚收齐的几件先动完，棒子再相对敲三下

    // 蛋糕：没人动 8 秒，从咖啡杯后面推出来，推到六成停一下，像看看有没有人；一有动静 80 毫秒原路收走，只剩杯子自己晃两下
    // 连着被撞见就等得更久：16、32、64 秒；安静吃到 20 秒，下次又是 8 秒
    const first = +q.get('cake') || 8, HIDE = -16.4; let wait = first, out = false, ate = false, timer, meal, moves = [];
    const mug = G.spring(cup.querySelector('.c'), {k: 300, c: 14, at: '50% 100%'});
    const px = k => `${HIDE * k * G.u}px 0`;
    function bring() {
      if (out) return;                                     // 已经端出来了：切走标签页再回来，不重端一遍
      out = true; ate = false; cake.style.opacity = 1;
      meal = setTimeout(() => { ate = true }, 20000);
      if (G.calm) return;
      moves = [cake.animate([{opacity: 0}, {opacity: 1}], {duration: 300}),
        cake.animate([{translate: px(1), offset: 0, easing: E.move}, {translate: px(.4), offset: .32}, {translate: px(.4), offset: .6, easing: E.move}, {translate: px(0), offset: 1}], {duration: 1250})];
    }
    function whisk() {
      out = false; clearTimeout(meal); wait = ate ? first : Math.min(wait * 2, first * 8);
      if (G.calm) { cake.style.opacity = 0; return }
      const now = getComputedStyle(cake).translate; moves.forEach(a => a.cancel());
      const a = cake.animate([{translate: now === 'none' ? '0 0' : now}, {translate: px(1)}], {duration: T.snap, fill: 'forwards'});
      a.onfinish = () => { cake.style.opacity = 0; a.cancel(); mug.hit(-220) };
      moves = [a];
    }
    G.idle(first, () => { clearTimeout(timer); timer = setTimeout(bring, (wait - first) * 1000) }, () => { clearTimeout(timer); if (out) whisk() });

    // 验收用：?cake=2 两秒就端出来；?knock=3 打开就敲三下；?cheer=1 打开就打一轮三三七拍子
    G.on('still', s => {
      if (s.from !== 'enter') return;
      if (q.has('knock')) knock(+q.get('knock') || 3);
      if (q.has('cheer')) G.seats(cheer({me: G.charms.findIndex(c => c.slug === G.slug), n: G.charms.length}));
    });
  },
});
