// 氷渡香名江的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 她只有 4 件周边，墙就小：一面收拾得整整齐齐的墙。挂钩每 12 厘米一个，格子、护墙板、每件东西的正中都对着挂钩，歪了的因此一眼看得出
const W = 88, VIEW = 48.6, SHELF = 30, PEG = 12, RAIL = 8.4, HANG = 10, COL = n => 2 + n * PEG;     // HANG：法被的上沿。六列：掸子 1、手办 2、みてぬい 3、法被 4、ちびぐるみ 5、会员证 6
const HAPPI = 'as255400.kanae', MITE = 'as255398.kanae', CHIBI = 'p20443-1.kanae~a', FIG = 'p20363-1.kanae';
const LINE = '#2c5f4e';                                                         // 自己画的摆设都用这条深绿的轮廓线

// 墙：细格子（她法被上的那种格子）、挂钩的木条、架子下面的护墙板、架子边的花边。都是自己画的，不是商品
const span = (from, to, step, f) => { let s = ''; for (let x = from; x <= to + 1e-6; x += step) s += f(+x.toFixed(2)); return s };
const ROOM = `<svg viewBox="${-W} -60 ${W * 3} 150" preserveAspectRatio="none" aria-hidden="true">
<path d="${span(COL(-8), W * 2, 3, x => `M${x} -60V${SHELF}`)}${span(-60, SHELF, 3, y => `M${-W} ${y}H${W * 2}`)}" stroke="#f6fbf8" stroke-width=".14" fill="none"/>
<rect x="${-W}" y="${SHELF}" width="${W * 3}" height="60" fill="#c6dfd3"/>
${span(COL(-7), W * 2, PEG * 2, x => `<path d="M${x - 10} ${SHELF + 6.4}h20v40h-20z" fill="none" stroke="#a9cbbc" stroke-width=".45"/><path d="M${x - 8.9} ${SHELF + 7.5}h17.8v38h-17.8z" fill="#cfe5da" stroke="#e4f1ea" stroke-width=".28"/>`)}
<rect x="${-W}" y="${RAIL - 1.4}" width="${W * 3}" height="2.8" fill="#fbfdfc"/><path d="M${-W} ${RAIL - 1.4}h${W * 3}M${-W} ${RAIL + 1.4}h${W * 3}" stroke="${LINE}" stroke-width=".16"/>
<path d="M${-W} ${SHELF + 2.2}H${W * 2}V${SHELF + 3}${span(0, W * 3 - 2, 2, x => `q-1 2 -2 0`)}Z" fill="#fff" stroke="#8fb9a7" stroke-width=".14" stroke-linejoin="round"/>
<g fill="#a9cbbc">${span(-W + 1, W * 2, 2, x => `<circle cx="${x}" cy="${SHELF + 3.15}" r=".2"/>`)}</g></svg>`;
const knob = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ee8a3a" stroke="${LINE}" stroke-width=".18"/><path d="M${x - r * .5} ${y - r * .3}a${r * .62} ${r * .62} 0 0 1 ${r * .5} ${-r * .34}" fill="none" stroke="#ffd2a6" stroke-width=".2" stroke-linecap="round"/>`;
const PEGS = `<svg viewBox="${-W} 0 ${W * 3} 90" preserveAspectRatio="none" aria-hidden="true">${span(COL(-8), W * 2, PEG, x => knob(x, RAIL, .8))}${knob(COL(5), SHELF + 1.45, .9)}</svg>`;
// 鸡毛掸子：她的特长是家务（官方人物页）
const feather = (deg, len, w, fill) => `<g transform="translate(40 108) rotate(${-deg})"><path d="M0 0C${-w * .55} ${len * .25} ${-w} ${len * .55} ${-w * .82} ${len * .82}C${-w * .6} ${len * 1.02} ${w * .6} ${len * 1.02} ${w * .82} ${len * .82}C${w} ${len * .55} ${w * .55} ${len * .25} 0 0Z" fill="${fill}"/><path d="M0 ${len * .42}V${len * .84}" fill="none" stroke="#a9bfb5"/></g>`;
const DUSTER = `<svg viewBox="0 0 80 210" aria-hidden="true"><g stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M40 26C30 16 32 3 40 3C48 3 50 16 40 26Z" fill="none"/><path d="M36.5 24h7L45 104h-10Z" fill="#e2a468"/>
${[-40, 40, -27, 27, -13, 13, 0].map(d => feather(d, 98 - Math.abs(d) * .55, 13, '#eef3f0')).join('')}${[-30, 30, -15, 15, 0].map(d => feather(d, 70 - Math.abs(d) * .4, 12, '#f8fbf9')).join('')}${[-20, 20, 0].map(d => feather(d, 44, 10, '#fff')).join('')}
<path d="M33 98h14l2.5 13h-19Z" fill="#ee8a3a"/></g></svg>`;
// 倉本千奈粉丝俱乐部的会员证：手工做的，只写着 9。夹子不动，证件在夹子下面摆
const CARD = `<svg viewBox="0 0 54 88" aria-hidden="true"><g stroke="${LINE}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M5 2.500L49 2C51 2 52 3 52 5L51.600 82C51.600 84 50 85.400 48 85.300L6 86C4 86 2.700 84.600 2.700 82.500L2 5.500C2 3.500 3 2.500 5 2.500Z" fill="#fffaf0"/><path d="M5 2.500L49 2C51 2 52 3 52 5L51.900 18L2.100 18.400L2 5.500C2 3.500 3 2.500 5 2.500Z" fill="#ee8a3a"/></g>
<path d="M12 25.500h30v26h-30z" fill="#dcebe3" stroke="${LINE}" stroke-width="1.300"/><path d="M15.500 51C16 45.500 20.500 43 27 43C33.500 43 38 45.500 38.500 51Z" fill="#2f7fa6"/><path d="M19 43C16.500 38 17 29.500 27 29.300C37 29.500 37.500 38 35 43C31 45 23 45 19 43Z" fill="#a9aaa0"/><path d="M21.500 36.500C23 35 31 35 32.500 36.500C33 41 30.500 43.300 27 43.300C23.500 43.300 21 41 21.500 36.500Z" fill="#fbe3d3"/><path d="M20 34.500C21.500 31 32.500 31 34 34.500" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-dasharray=".1 2.700"/>
<path d="M34.500 62.500C33 58.500 27.500 57.200 23.800 59.800C20 62.500 20 67.800 23.800 69.800C27.800 71.900 33.800 69.300 34.500 63.500C34.700 70 33 76.500 28.500 80.500" fill="none" stroke="#1b7558" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CLIP = `<svg viewBox="0 0 34 26" aria-hidden="true"><g stroke="${LINE}" stroke-width="1.700" stroke-linejoin="round"><path d="M11 13L13 3.500C14 1.500 20 1.500 21 3.500L23 13Z" fill="#dfe7e3"/><path d="M4 12h26l2 11.500H2Z" fill="#8fb9a7"/></g><path d="M7 16.500h20" stroke="#dff0e8" stroke-width="1.500" stroke-linecap="round"/></svg>`;
// 挂法被的小木衣架：铁钩绕在挂钩上，木头的两肩藏在领子后面，只露出领口上沿那一小截。坐标是厘米，(0, 0) 是挂钩的正中，歪的时候和法被一起绕这里转
const HANGER = `<svg viewBox="-4 -2 8 6" aria-hidden="true"><path d="M0 1.55V1.32C0 1.12 1.06 .86 1.06 0A1.06 1.06 0 1 0 -.95 .47" fill="none" stroke="${LINE}" stroke-width=".2" stroke-linecap="round"/>
<path d="M-.32 1.5Q0 1.3 .32 1.5L2.2 2.12Q2.6 2.3 2.4 2.7L-2.6 2.7Q-2.8 2.3 -2.4 2.12Z" fill="#e2a468" stroke="${LINE}" stroke-width=".14" stroke-linejoin="round"/></svg>`;
// 清单的记号：一件小法被
const HAPPI_MARK = () => `<svg viewBox="0 0 24 20" aria-hidden="true"><path d="M8 1.500L1 4L2.200 9.500L6 8.700V18.500H18V8.700L21.800 9.500L23 4L16 1.500L12 8Z" fill="#12805f" stroke="#0d5a43" stroke-width="1" stroke-linejoin="round"/><path d="M8 1.500L12 8.500V18.500M16 1.500L12 8.500" fill="none" stroke="#f08a34" stroke-width="2.400" stroke-linejoin="round"/></svg>`;

Gakumas.mount({
  data: IDOL,
  wall: {W, H: 60, VIEW, SHELF, FLOOR: 88, hang: 2},
  mark: HAPPI_MARK,
  swing: {k: 60, c: 7, kick: [80, 0, 0]},
  minSet: 2,
  tape: COL(4) - 1.5,
  // 观众席不跳，行礼：从千奈开始往两边依次低一下头，她自己最后，低得最深
  cheer({me, slugs}) {
    const c = slugs.indexOf('china'), far = Math.max(...slugs.map((s, i) => i === me ? 0 : Math.abs(i - c)));
    return slugs.map((s, i) => i === me ? [i, (far + 2) * 60, -8, 160] : [i, Math.abs(i - c) * 60, -5, 60]);
  },
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数, {rot: 歪几度}]
  place: {
    [HAPPI]: [COL(4) - 5.7, HANG, 7.7, {rot: 6}],
    [FIG]: [COL(2) - 1.63, 's', 5],
    [MITE]: [COL(3) - 5.65, 's', 15.5, {rot: -3.6}],
    [CHIBI]: [COL(5) - 4, 'h', 11.96, {rot: -4.4}],                             // 官网约 11cm 是玩偶本体；图里带一截珠链，折算成 11.96
  },
  back: [HAPPI],
  setup(G) {
    const q = G.q, T = G.T, E = G.E, room = G.layer('prop', 'back'), pegs = G.layer('prop', 'front'), duster = G.layer('prop duster', 'back'), hanger = G.layer('prop hanger', 'back');
    for (const e of [duster, hanger]) G.wall.insertBefore(e, G.piece(HAPPI).b);      // 挪到墙纸和法被之间：全部收齐时银色纸带从墙纸前面落，不许落在掸子和衣架前面
    room.innerHTML = ROOM; pegs.innerHTML = PEGS; duster.innerHTML = DUSTER; hanger.innerHTML = HANGER;
    const card = document.createElement('button'); card.className = 'prop card'; card.setAttribute('aria-label', '会员证'); card.innerHTML = `<i>${CARD}</i><b>${CLIP}</b>`; G.layer(card, 'front');
    G.on('layout', () => { G.put(room, -W, -60, W * 3, 150); G.put(pegs, -W, 0, W * 3, 90); G.put(duster, COL(1) - 3, RAIL - .4, 6, 15.75); G.put(hanger, COL(4) - 4, RAIL - 2, 8, 6); G.put(card, COL(6) - 2.7, RAIL + .2, 5.4, 10.6) });
    G.piece(CHIBI).im.style.transformOrigin = '45.7% 0';                          // 挂点在两股珠链的正中，不在图的正中

    // 法被和衣架都绕挂钩的正中转，歪着、摆正、抻的时候都挂在钩上
    G.piece(HAPPI).im.style.transformOrigin = `50% ${((RAIL - HANG) / 7.7 * 100).toFixed(2)}%`;
    const rack = hanger.firstChild; rack.style.rotate = G.piece(HAPPI).rot + 'deg';

    // 会员证：碰到就在夹子下摆，约 9 度
    const sway = G.spring(card.firstChild, {k: 60, c: 3.2, at: '50% 4%'});
    const touch = e => sway.hit(((e && e.movementX) || 6) > 0 ? -95 : 95);
    card.onmouseenter = touch; card.onfocus = () => G.seen(card, () => touch()); card.onclick = () => touch();

    // 没人动的时候，歪了的东西从左到右一件一件扶正。她自己的法被夹在中间，她每次都走过去，不管它
    const cm = v => (v * G.u).toFixed(2) + 'px', set = (t, r) => t.o ? G.tilt(t.o, r) : t.el.style.rotate = r ? r + 'deg' : '';
    const pick = k => ({o: G.piece(k), el: G.piece(k).im, r: G.piece(k).rot, x: () => { const b = G.box(G.piece(k)); return b.x + b.w / 2 }});
    const crooked = [{el: duster.firstChild, r: 5, x: () => COL(1)}, pick(MITE), pick(CHIBI)];
    set(crooked[0], 5);
    let now = null, timer = 0;                                                  // now：手上正在扶的那一件
    const seen = t => { const p = G.at(t.x(), SHELF).x; return p > 0 && p < innerWidth };
    function fix(t, then) {
      const r = t.r, d = v => v.toFixed(2) + 'deg', all = 620;                  // 捏起、往下拽着转正四成、停下看一眼、扶到位；不过头，不回弹
      now = t; if (t.o) t.o.rot = 0;
      t.an = G.play(t.el, [
        {translate: '0px 0px', rotate: d(r), easing: E.ack}, {translate: `0px ${cm(-.3)}`, rotate: d(r), offset: 120 / all, easing: E.move},
        {translate: '0px 0px', rotate: d(r * .6), offset: 240 / all, easing: 'linear'}, {translate: '0px 0px', rotate: d(r * .6), offset: 340 / all, easing: E.move},
        {translate: '0px 0px', rotate: '0deg'}], {ms: all, ease: 'linear', done: () => { now = null; t.ok = true; then() }});
    }
    const step = () => {
      const t = crooked.find(c => !c.ok && seen(c)); if (!t || !G.visible()) return;
      fix(t, () => {
        if (crooked.every(c => c.ok)) return G.seats([['china', 0, 6]]);        // 都扶正了：观众席里只有千奈跳一下
        if (walking) timer = setTimeout(step, 600);                             // 走到下一件跟前
      });
    };
    let walking = false;
    G.idle(+q.get('idle') || 12, () => { walking = true; step() }, () => {      // 有人动：手上这件 0.1 秒摆完就停手，剩下的下次接着
      walking = false; clearTimeout(timer);
      const an = now && now.an; if (an && an.playState === 'running') an.updatePlaybackRate(Math.max(1, (620 - an.currentTime) / 100));
    });

    // 她自己的法被：等你来扶。碰到它，像抻一下衣襟：上提、下拽过头一点、归位，停在正中
    const happi = G.piece(HAPPI); let tugging = false;
    function tug() {
      if (tugging) return; tugging = true;
      const r = happi.rot + 'deg'; happi.rot = 0;
      G.play(happi.im, [{translate: '0px 0px', rotate: r, easing: E.ack}, {translate: `0px ${cm(-.8)}`, rotate: r, offset: .32, easing: E.move}, {translate: `0px ${cm(.3)}`, rotate: '0deg', offset: .7, easing: E.ack}, {translate: '0px 0px', rotate: '0deg'}],
        {ms: 500, ease: 'linear', done: () => { tugging = false }});
      G.play(rack, [{rotate: r, easing: E.ack}, {rotate: r, offset: .32, easing: E.move}, {rotate: '0deg', offset: .7, easing: E.ack}, {rotate: '0deg'}], {ms: 500, ease: 'linear'});      // 衣架跟着一起正过来
    }
    G.on('hover', e => { if (e.on && e.key === HAPPI) tug() });
    // 法被的品名框放到下面：底座默认放在上面，正好盖住衣架的钩子，“挂在钩上被抻一下”就看不全了
    const tag = document.getElementById('tag'), hb = happi.b; let over = null;                          // over：鼠标正停在哪一件上；没停在任何一件上时看键盘焦点
    G.on('hover', e => { over = e.on ? e.key : over === e.key ? null : over });
    new MutationObserver(() => {
      if (tag.style.visibility !== 'visible' || !(over ? over === HAPPI : document.activeElement === hb)) return;
      const v = G.view.getBoundingClientRect(), y = hb.getBoundingClientRect().bottom - v.top + 14, top = y.toFixed(1) + 'px';
      if (y + tag.offsetHeight <= v.height - 8 && tag.style.top !== top) tag.style.top = top;
    }).observe(tag, {attributes: true, attributeFilter: ['style']});
    G.on('still', s => { if (s.from === 'near' && s.key === HAPPI && happi.rot) tug() });      // 键盘走过去的也算碰到
    // 收齐一个系列、回到墙面：等架子上那几件跳完，法被也低一下，像行礼。只低半厘米：再低就从衣架上脱开了
    const bow = () => { if (!tugging) G.play(happi.im, [{translate: '0px 0px', easing: E.move}, {translate: `0px ${cm(.5)}`, offset: .28, easing: 'linear'}, {translate: `0px ${cm(.5)}`, offset: .64, easing: E.move}, {translate: '0px 0px'}], {ms: 960, ease: 'linear', delay: 300, cut: 'rush'}) };
    G.on('done', bow);

    // 调试：?idle=2 两秒没人动就开始扶；?done=1 直接看收齐一个系列时的观众席和法被
    if (q.has('done')) G.on('still', s => { if (s.from === 'enter') { G.seats(G.cfg.cheer({me: ROSTER.findIndex(r => r.slug === G.slug), slugs: ROSTER.map(r => r.slug)})); G.hop(G.piece(MITE), 3); bow() } });
  },
});
