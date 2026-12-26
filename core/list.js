/* 共用底座——清单模块：惰性分帧渲染、单双栏重排、年份月份跳转栏、截断提示。由 core.js 调用。 */
(function () {
'use strict';

window.GakumasList = function createList(ctx) {
  const {data, cfg, mine, rowsBy, marks, pieceByItem, calm, esc, KINDS, CHECK, $, go, onGo} = ctx;
  const ymOf = gr => gr.ym || (((gr.date || '').match(/(\d{4})年(\d{1,2})?/) || []).slice(1, 3).filter(Boolean).map((x, i) => i ? x.padStart(2, '0') : x).join('-'));

  // 第一次要看的时候才建：一千多行是三万多个元素，占整页的 99%，一打开墙面就建等于先白等它。
  // 墙面站定以后趁浏览器空着，一节一节先建在藏着的 #list 里，所以多半点开就有；没建完就点了“清单”，剩下的当场补完。
  // 节和行的先后、cfg.mark 叫的次序不能变：燕的圈按次序换角度和编号
  let making = null, listed = false, whenT = 0, pinned = false, when = null;
  const oneCol = matchMedia('(max-width:1000px)');
  const whenFree = window.requestIdleCallback ? f => requestIdleCallback(f) : f => setTimeout(() => { const t = performance.now(); f({timeRemaining: () => 8 - (performance.now() - t)}) }, 60);

  function build(free) {
    if (listed) return;
    making = making || listMaker();
    do if (making.next().done) { listed = true; return } while (!free || free.timeRemaining() > 4);
    whenFree(build);
  }

  function* listMaker() {
    const ck = (id, [kind, label, bit]) => `<label><input type="checkbox" data-id="${esc(id)}" data-kind="${kind}"${(marks[id] || 0) & bit ? ' checked' : ''}><span class="box">${cfg.mark ? cfg.mark(kind) : CHECK}</span>${label}</label>`;
    const row = i => {
      const k = pieceByItem.get(i.id), im = i.img ? `<img src="${esc(window.Pics ? Pics.thumb(i.img) : i.img)}" alt="" loading="lazy" decoding="async">` : '';
      return `<div class="r${i.size || i.price ? '' : ' nos'}" data-row="${esc(i.id)}">` +
        (k ? `<button class="pic" data-go="${esc(k)}" aria-label="去墙上看${esc(i.kind)}">${im}</button>` : `<span class="pic">${im}</span>`) +
        `<span class="k">${esc(i.kind)}${i.q ? '<span class="q">待核</span>' : ''}${i.name ? `<small lang="ja">${esc(i.name)}</small>` : ''}</span>` +
        `<span class="s"><span class="z">${esc(i.size || '')}</span>${i.price ? `<small>${esc(i.price)}</small>` : ''}</span>${KINDS.map(c => ck(i.id, c)).join('')}</div>`;
    };
    const groups = data.groups.map(gr => ({gr, rows: rowsBy[gr.id] || [], ym: ymOf(gr)})).filter(s => s.rows.length);
    const tall = s => 63 + s.rows.length * 72;             // 一节占的高：标题和节与节之间的空 63，每行 72。和 core.css 里的数一致
    const sec = s => `<section data-g="${esc(s.gr.id)}" data-ym="${esc(s.ym)}" style="--n:${s.rows.length}"><div class="h"><span lang="ja">${esc(s.gr.title)}</span>${s.gr.note ? `<span>${esc(s.gr.note)}</span>` : ''}<span>${esc(s.gr.date || '')}</span></div>${s.rows.map(row).join('')}</section>`;
    const cols = [$('l'), $('r')], made = new Map(); let high = [0, 0];      // made：已经建好的节
    const side = s => { const c = oneCol.matches || high[0] <= high[1] ? 0 : 1; high[c] += tall(s); return cols[c] };
    // 窗口拉宽、拉窄、平板横过来：同一批节照先后重新分到两栏或一栏，勾选不变。
    // 要在开建之前就听着：建到一半才变宽窄的，已经建好的先重排，后面的接着新的排法走。等建完再听的话，前面分在右栏的那些（最新的几十个系列）会一直排在最末尾
    oneCol.addEventListener('change', () => { high = [0, 0]; for (const s of groups) if (made.has(s)) side(s).append(made.get(s)) });
    for (const s of groups) { const c = side(s); c.insertAdjacentHTML('beforeend', sec(s)); made.set(s, c.lastElementChild); yield }
    buildWhen(groups);
  }

  function buildWhen(groups) {
    const bar = $('when'), list = $('list'), yms = [...new Set(groups.map(s => s.ym).filter(Boolean))].sort().reverse(), years = [...new Set(yms.map(y => y.slice(0, 4)))];
    if (mine.length < 60 || years.length < 1) { bar.hidden = true; return }
    bar.hidden = false;
    // 把 list 的基准位置提到循环外，避免 firstOf 在遍历所有 section 时重复计算 list.getBoundingClientRect()
    const topOf = (e, base) => e.getBoundingClientRect().top - base;
    const firstOf = pre => {
      const base = list.getBoundingClientRect().top - list.scrollTop;
      let best = null, bestTop = 1e9;
      for (const e of list.querySelectorAll('section[data-ym]')) {
        if (!e.dataset.ym.startsWith(pre)) continue;
        const t = topOf(e, base);
        if (t < bestTop) { best = e; bestTop = t }
      }
      return best;
    };
    let now = '';
    const draw = cur => {
      if (cur === now) return; now = cur; const y = cur.slice(0, 4), f = bar.contains(document.activeElement) ? document.activeElement.dataset.ym : '';
      bar.innerHTML = years.map(Y => `<button data-ym="${Y}"${Y === y ? ' aria-current="true"' : ''}>${Y}</button>` +
        (Y === y ? yms.filter(m => m.startsWith(Y) && m.length > 4).map(m => `<button class="m" data-ym="${m}"${m === cur ? ' aria-current="true"' : ''} aria-label="${Y}年${+m.slice(5)}月">${+m.slice(5)}月</button>`).join('') : '')).join('');
      if (f) { const b = bar.querySelector(`[data-ym="${f}"]`) || bar.querySelector(`[data-ym="${f.slice(0, 4)}"]`); if (b) b.focus({preventScroll: true}) }
    };
    const spy = () => {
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
      const base = list.getBoundingClientRect().top - list.scrollTop;
      list.scrollTo({top: Math.max(0, topOf(t, base) - bar.offsetHeight - 8), behavior: calm ? 'auto' : 'smooth'});
      draw(t.dataset.ym.startsWith(b.dataset.ym) ? (b.dataset.ym.length > 4 ? b.dataset.ym : t.dataset.ym) : t.dataset.ym); pinned = true;
      if (!e.detail && b.dataset.ym.length > 4) { const h = t.querySelector('.h'); h.tabIndex = -1; h.focus({preventScroll: true}) }
    };
    for (const n of ['wheel', 'touchmove']) list.addEventListener(n, () => { pinned = false }, {passive: true});
    list.addEventListener('pointerdown', e => { if (!e.target.closest('#when')) pinned = false }, {passive: true});
    $('l').parentNode.addEventListener('focusin', e => { if (!e.target.classList.contains('h')) pinned = false });
    when = {now: () => now, jump(ym) {
      const m = yms.find(x => x <= ym) || yms[yms.length - 1], t = m && firstOf(m); if (!t) return;
      const base = list.getBoundingClientRect().top - list.scrollTop;
      list.scrollTop = Math.max(0, topOf(t, base) - bar.offsetHeight - 8); draw(t.dataset.ym); pinned = true;
    }};
    list.addEventListener('scroll', () => { if (!whenT && !pinned) whenT = requestAnimationFrame(spy) }, {passive: true});
    draw(yms[0]);
  }

  $('list').onclick = e => {
    const b = e.target.closest('[data-go]'); if (!b) return;
    go(b.dataset.go); onGo(b.dataset.go, !!e.detail);
  };
  $('list').addEventListener('mouseover', e => {
    const t = e.target.closest && e.target.closest('.h>:first-child, .k small, .s .z'); if (!t) return;
    if (t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1) t.title = t.textContent; else t.removeAttribute('title');
  });

  return {
    build,
    schedule: () => whenFree(build),
    unpin: () => { pinned = false },
    now: () => when ? when.now() : '',
    jump: ym => { if (when) when.jump(ym) },
  };
};
})();
