// 藤田ことね的页面：摆放坐标和她自己的细节。墙面、走近、清单、挂件晃动都在 ../../core/core.js
// 存钱罐是官方的“ピッグドリーム貯金箱ぬいぐるみ”（商品照片）；硬币和おひねり（包着硬币抛上台的纸包）是自己画的，不是商品
const COIN=`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#f6bf3a" stroke="#5f3c10" stroke-width="3"/><circle cx="20" cy="20" r="12.6" fill="#ffdc78" stroke="#c98a1c" stroke-width="1.8"/><path d="M20 27.5C15 23.6 12.8 21 12.8 18.2C12.8 15.9 14.5 14.4 16.5 14.4C18 14.4 19.3 15.2 20 16.6C20.7 15.2 22 14.4 23.5 14.4C25.5 14.4 27.2 15.9 27.2 18.2C27.2 21 25 23.6 20 27.5Z" fill="#c98a1c"/></svg>`;
// 纸包分左右两半画，落地以后各往一边翻开；硬币在中间，平时被纸盖着
const EDGE='M31 9L26 3L21 10L14 5L11 14C17 16 22 19 25 23C12 26 5 34 6 42C7 51 18 55 31 55';
const HALF=`<path d="${EDGE}Z" fill="#fffdf8"/><path d="${EDGE}" fill="none" stroke="#5b4a33" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M21 11C23 15 25 19 27 22M31 12V22M25 24C17 30 14 37 15 45M29 25C25 32 24 40 26 49" fill="none" stroke="#b9ab93" stroke-width="2" stroke-linecap="round"/>`;
const WRAP=`<svg viewBox="0 0 62 58" aria-hidden="true"><g class="wl">${HALF}</g><g class="wr"><g transform="translate(62 0) scale(-1 1)">${HALF}</g></g></svg>`;

const PIG='p17873-1a.kotone';
const claps=({n})=>{const b=[];for(let k=0;k<4;k++)for(let i=0;i<n;i++)if(i%2===k%2)b.push([i,k*160,10]);return b};   // 单数位、双数位轮流跳，四拍，像拍手

Gakumas.mount({
  data: IDOL,
  wall: {W: 250, H: 146, VIEW: 138, SHELF: 112, FLOOR: 134},
  sign: {box: [8, 54, 23.6, 23.4], svg: signSVG()},
  mark: kind => kind === 'have' ? COIN : WRAP,
  swing: {k: 70, c: 2.6, kick: [120, 44, 18]},
  cheer: claps,
  tape: 204.5,                                              // 两摞立牌中间那段空架子，正下方也没有挂件
  // 厘米坐标：[左, 上（s＝立在架子上，h＝挂在架子下）, 图片高度对应的厘米数]
  place: {
    'kuji6-d.kotone': [5, 5, 42], 'as204776.kotone': [40, 4, 85], 'as218674.kotone': [79.5, 8, 74], 'kuji1-c.kotone': [181.5, 1.6, 100],   // 毛毯下沿 101.6，和下面 9.5 厘米的立牌之间留 0.9
    // 架上和架下合在一起，按正中从左到右写：键盘 Tab 照这个先后走，走近以后镜头一路往右，不回头
    // 小立牌像数钱：三个一摞、三个一摞、零头一个；摞里挨着（隔 0.4），摞和摞之间空 9 厘米
    // 挂件（h）不按期数排，有疏有密。图高按本体（不含链、挂耳）最长的一边等于官网的数折算
    'as204897.kotone': [4.5, 's', 29.7], 'kuji7-f.kotone': [10, 'h', 11.9], 'kuji2-f.kotone': [24.5, 'h', 11.4], 'kuji7-e.kotone': [27, 's', 20], 'as252305.kotone': [37.4, 's', 16.5], 'as251553.kotone': [50.4, 's', 15],
    'kuji1-o.kotone': [62.6, 's', 7], 'kuji1-m.kotone': [60, 'h', 10.5], 'kuji2-g.kotone': [70.4, 's', 7.5], 'kuji3-e.kotone': [76.5, 'h', 13.1],
    'kuji2-c.kotone': [82, 's', 22], 'p19373-9.kotone': [94.6, 's', 23.5], [PIG]: [114.6, 's', 20], 'as199322.kotone': [118, 'h', 10.4],
    'as229481.kotone': [140, 's', 5.6], 'p14057-3.kotone': [148.6, 's', 25], 'kuji4-f.kotone': [160, 'h', 13.2], 'kuji5-c.kotone': [163, 's', 21], 'kuji3-f.kotone': [174.4, 's', 7.5], 'kuji4-h.kotone': [174, 'h', 10.5],
    'kuji1-p.kotone': [186, 's', 9], 'kuji2-h.kotone': [191.7, 's', 9], 'kuji3-h.kotone': [196.7, 's', 9],
    'kuji4-i.kotone': [211.2, 's', 9], 'kuji5-g.kotone': [215.3, 's', 9], 'kuji6-h.kotone': [219.6, 's', 9.5], 'kuji6-g.kotone': [224, 'h', 11.7], 'kuji7-h.kotone': [233.8, 's', 9],
  },
  back: ['kuji6-d.kotone', 'as204776.kotone', 'as218674.kotone', 'kuji1-c.kotone'],
  setup(G) {
    const {T, E, SHELF} = G, pig = G.piece(PIG), g = 417;     // g：和底座的 hop 同一个重力，厘米每秒平方
    pig.b.classList.add('pig');                              // 前后靠 page.css 的 z-index：别的周边 → 飞着的硬币、纸包 → 小猪
    const fly = cm => Math.sqrt(2 * Math.max(0, cm) / g) * 1000;
    const haveIds = () => G.data.items.filter(i => !i.guest && G.mark(i.id) & 1).map(i => i.id);

    // 卫衣挂在一个衣架上，只看得见领口上面的钩子
    const hook = G.layer('prop hook', 'back'); hook.innerHTML = '<svg viewBox="0 0 40 60" aria-hidden="true"><circle cx="20" cy="7" r="4.5" fill="#fffdf7" stroke="#5b4a33" stroke-width="3"/><path d="M29 14C30 5 11 4 11 15C11 24 20 22 20 33V60" fill="none" stroke="#5b4a33" stroke-width="3.4" stroke-linecap="round"/></svg>';
    G.on('layout', () => G.put(hook, 123.4, 3.2, 4.8, 7.2));

    // 小猪旁边搁着一个おひねり和一枚硬币，碰到会晃
    const rest = G.layer('prop ohineri', 'front'); rest.innerHTML = WRAP + `<i class="c">${COIN}</i>`;
    const rock = G.spring(rest, {k: 120, c: 6, at: '50% 100%', max: 16, min: -16});
    rest.onmouseenter = e => rock.hit((e.movementX || 6) > 0 ? 170 : -170);
    G.on('layout', () => G.put(rest, 109, SHELF - 4.1, 4.4, 4.12));

    // 小猪：每进一枚歪一下，绕脚底，连着来就叠加
    const sway = G.spring(null, {k: 160, c: 9, min: -8, max: 8, apply: a => pig.im.style.rotate = a ? a.toFixed(2) + 'deg' : ''});

    let show = null;                                          // 正在演的这一场；同一时刻只演一场
    G.on('near', () => show && (show.rate = 4)).on('far', () => show && (show.rate = 4)).on('view', () => show && (show.rate = 4));   // 有人走开：没演完的用 4 倍速赶完，结果照算
    const prop = (cls, html) => { const e = document.createElement('div'); e.className = 'prop ' + cls; e.innerHTML = html; G.wall.insertBefore(e, pig.b); return e };
    // 一段抛物线：横着匀速，竖着先减速往上、再加速往下。外层管横，里层管竖，再里层翻个儿
    function toss(html, cls, size, from, to, peak, o) {
      const up = o.up || fly(from.y - peak), down = o.down || fly(to.y - peak), ms = (up + down) / show.rate, e = prop(cls, `<div class="y"><div class="s">${html}</div></div>`), y = e.firstChild, s = y.firstChild, u = G.u, delay = (o.delay || 0) / show.rate;
      G.put(e, from.x - size / 2, from.y - size / 2, size, size);
      e.style.visibility = 'hidden'; const t0 = setTimeout(() => e.style.visibility = '', delay);
      G.play(y, [{translate: '0 0', easing: E.rise}, {translate: `0 ${(peak - from.y) * u}px`, offset: up / (up + down), easing: E.fall}, {translate: `0 ${(to.y - from.y) * u}px`}], {ms, delay, ease: 'linear', cut: 'rush'});
      G.play(s, [{rotate: 'x 0deg'}, {rotate: o.spin || 'x 720deg'}], {ms, delay, ease: 'linear', cut: 'rush'});
      G.play(e, [{translate: '0 0'}, {translate: `${(to.x - from.x) * u}px 0`}], {ms, delay, ease: 'linear', cut: 'rush', done: () => { clearTimeout(t0); e.style.visibility = ''; o.done(e) }});
      return ms + delay;
    }
    const slot = () => { const b = G.box(pig); return {x: b.x + b.w * .49, y: b.y + 4.8, top: b.y + 1.2} };    // 投币口在背面靠上：掉到这里已经整个被小猪挡住
    const clink = (e, dir) => { e.remove(); sway.hit(75 * dir) };
    const launch = (k, i) => {                               // 从墙上那一件的正中抛出来；不在墙上的从画面下沿抛
      const o = G.pieces.find(p => p.it.id === k && p !== pig && p.im.naturalWidth), s = slot();
      if (o) { const b = G.box(o); return {x: b.x + b.w / 2, y: Math.min(b.y + b.h / 2, 122)} }
      return {x: s.x + [-34, 28, -18, 40, -46, 14, -26, 50][i % 8], y: G.VIEW + 3};
    };
    function run(ids, wrap, commit) {
      if (show || !ids.length) return;
      if (G.calm) { commit(); return }
      const list = ids.slice(0, 8), n = list.length, s = slot(); let left = n, t = 0;
      show = {rate: 1};
      const end = () => { if (--left) return; show = null; commit(); };
      const from = list.map(launch), dir = Math.sign(from.reduce((a, p) => a + s.x - p.x, 0)) || 1;
      list.forEach((id, i) => {
        if (wrap && i === n - 1) { ohineri(t + 60, dir, end); return }
        const f = from[i], peak = Math.min(f.y - 6 - (i * 5 % 7), s.top - 7);
        toss(COIN, 'coin', 4.2, f, s, peak, {delay: t, done: e => { clink(e, dir); end() }});
        t += n > 1 ? 220 - 130 * i / (n - 1) : 0;
      });
    }
    // 收齐一个系列：最后一枚换成纸包，从台下高高抛上来，落在小猪旁边，纸往两边一翻，硬币自己跳进去
    function ohineri(delay, dir, end) {
      const s = slot(), spot = {x: 136.4, y: SHELF - 2.1};
      toss(`<i class="c">${COIN}</i>` + WRAP, 'packet', 4.4, {x: 152, y: G.VIEW + 3}, spot, 68, {delay, up: 470, down: 330, spin: '-360deg', done: e => {
        const r = show ? show.rate : 1, [l, h] = [e.querySelector('.wl'), e.querySelector('.wr')], c = e.querySelector('.c');
        G.play(c, [{opacity: 0}, {opacity: 1}], {ms: 60 / r, ease: 'linear', cut: 'rush'});
        const open = a => [{rotate: '0deg', opacity: 1}, {rotate: a * .75 + 'deg', opacity: 1, offset: .55}, {rotate: a + 'deg', opacity: 0}];
        G.play(l, open(-80), {ms: 250 / r, ease: 'linear', cut: 'rush'});
        G.play(h, open(80), {ms: 250 / r, ease: 'linear', cut: 'rush', done: () => {
          e.remove();
          toss(COIN, 'coin', 4.2, spot, s, s.top - 9, {done: x => { clink(x, -1); end() }});
        }});
      }});
    }

    // 记账：已经掉进去的是哪几件。第一次打开时已经勾着的直接算进去；取消了的从账上去掉，不演
    if (G.store.get('coins', null) == null) G.store.set('coins', haveIds());
    // due：刚从清单回来，等画面站定就演。full：这一批里有收齐的系列，最后一枚换成纸包
    let due = false, full = false;
    G.on('view', v => { if (v === 'wall') due = true });
    function settle() {
      due = false; const now = haveIds(), old = new Set(G.store.get('coins', [])), fresh = now.filter(i => !old.has(i)), wrap = full; full = false;
      if (!fresh.length) { G.store.set('coins', now); return }
      setTimeout(() => {
        if (G.near || !G.visible()) { due = true; full = wrap; return }      // 这 0.1 秒里又走开了：留到下次回到墙面再演
        run(fresh.reverse(), wrap, () => G.store.set('coins', now));
      }, 100);
    }
    G.on('still', st => { if (st.view === 'wall' && !G.near && due && !show) settle() });
    // 收齐多半是在清单里，done 紧跟着上面那个 still 之前来，留给它演。在别的页面上凑齐的，底座打开页面后单独补发一次 done，后面没有 still，就在这里演
    G.on('done', () => { full = true; if (due) return; if (show || G.near) due = true; else settle() });
    // 勾“想要”：那一行的小图蹦两下，藏不住高兴
    G.on('mark', m => {
      if (m.kind !== 'want' || !m.on || G.calm) return;
      const im = m.input.closest('.r').querySelector('.pic img'); if (!im) return;
      im.animate([{translate: '0 0', easing: E.rise}, {translate: '0 -6px', offset: .32, easing: E.fall}, {translate: '0 0', offset: .64, easing: E.rise}, {translate: '0 -2px', offset: .82, easing: E.fall}, {translate: '0 0'}], {duration: 330});
    });

    // 调试：?coins=5 掉五枚，再加 &wrap=1 最后一枚换成纸包；?cheer=1 看观众席。都不动真的账
    const demo = (n, wrap) => run(G.pieces.filter(p => p !== pig).map(p => p.it.id).filter((_, i) => i % 3 === 1).concat('x', 'x').slice(0, n), wrap, () => {});
    G.coins = demo;
    if (G.q.has('coins') || G.q.has('wrap') || G.q.has('cheer')) G.on('still', s => { if (s.from !== 'enter') return; if (G.q.has('cheer')) G.seats(claps({n: G.charms.length})); else demo(+G.q.get('coins') || 1, G.q.has('wrap')) });
  },
});
