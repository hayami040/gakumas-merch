/* 共用底座——全部收齐的银色纸带效果（Canvas 飘落 + 架边留存的一截）。由 core.js 调用。 */
(function () {
'use strict';

const REST = '<svg viewBox="0 0 44 155" preserveAspectRatio="none" aria-hidden="true">' +
  '<path d="M9 1.5 28 .6 31 18H12Z" fill="#e3e9f1" stroke="#6f7b92" stroke-width=".9" stroke-linejoin="round"/>' +                                     // 搭在架子面上的一小段
  '<path d="M24 92C19 108 13 128 15 146L33 153C33 130 29 108 24 92Z" fill="#9eabc0" stroke="#6f7b92" stroke-width=".9" stroke-linejoin="round"/>' +      // 拧过去以后露出的背面
  '<path d="M12 18H31C32 44 30 72 24 92 16 72 10 44 12 18Z" fill="#f3f6fa" stroke="#6f7b92" stroke-width=".9" stroke-linejoin="round"/>' +                // 垂下来的正面
  '<path d="M16.5 22C15.5 44 18 66 22.6 82" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
  '<path d="M27.6 22C28.2 42 27.4 60 25.2 76" fill="none" stroke="#c3ccdb" stroke-width="2.2" stroke-linecap="round"/>' +
  '<path d="M22.6 104C19.6 118 18.4 132 19.6 143" fill="none" stroke="#c6cfdd" stroke-width="2.4" stroke-linecap="round"/>' +
  '<path d="M12 18H31" fill="none" stroke="#8792a8" stroke-width=".9"/></svg>';

window.GakumasFinale = function createFinale(ctx) {
  const {cfg, SHELF, wall, backEnd, view, calm, E, layer, put, on, off, pose, visible, getU} = ctx;

  function drape(fall, wait) {                             // fall：从多高（厘米）落下来搭住；不给就是已经搭在那儿了
    if (cfg.tape == null) return null;
    const e = layer('prop silver-rest', 'front'), place = () => put(e, cfg.tape - .2, SHELF + .2, 4.4, 15.5);
    e.innerHTML = REST; on('layout', place); place();
    if (fall && !calm) {                                   // 一小截从上面飘下来，搭住架子边，垂着的那段摆两下停住
      const u = getU(), t1 = 1000 * Math.sqrt(2 * fall / 240);         // 薄膜轻，落得比东西慢
      e.style.transformOrigin = '50% 12%';
      e.animate([{translate: `${fall * u * .05}px ${-fall * u}px`, rotate: '18deg'}, {translate: '0 0', rotate: '-7deg'}], {duration: t1, delay: wait, easing: E.fall, fill: 'backwards'});
      e.animate([{rotate: '-7deg', easing: 'ease-in-out'}, {rotate: '5deg', offset: .3, easing: 'ease-in-out'}, {rotate: '-2.5deg', offset: .62, easing: 'ease-in-out'}, {rotate: '0deg'}], {duration: 1150, delay: wait + t1});
    }
    return e;
  }

  // 落下来的纸带画在一张画布上：每条是一根会弯、会拧的带子。放在各页 back 层前面、所有周边和架子后面，不挡商品
  function play() {
    if (calm || !visible()) { drape(); return }
    const p = pose(), u = getU(), vw = innerWidth, vh = view.clientHeight, dpr = Math.min(2, devicePixelRatio || 1), k = u * p.z;
    const cv = document.createElement('canvas'); cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = `position:absolute;pointer-events:none;left:${-p.x / p.z}px;top:${-p.y / p.z}px;width:${vw / p.z}px;height:${vh / p.z}px`;
    wall.insertBefore(cv, backEnd);
    const c = cv.getContext('2d'); c.scale(dpr, dpr); c.translate(p.x, p.y); c.scale(k, k);
    const x0 = -p.x / k, x1 = (vw - p.x) / k, y0 = -p.y / k, y1 = (vh - p.y) / k, R = Math.random, tapes = [];
    const n = Math.max(7, Math.round((x1 - x0) / 250 * 18));
    for (let i = 0; i < n; i++) tapes.push({x: x0 + (i + .5 + (R() - .5) * .9) * (x1 - x0) / n, len: 36 + R() * 46, v: 56 + R() * 26, t0: R() * .8, A: 2.4 + R() * 3.6, lam: 44 + R() * 40, f: .4 + R() * .45, ph: R() * 6.283, tw: 24 + R() * 30, om: (R() < .5 ? -1 : 1) * (2 + R() * 2.4), ps: R() * 6.283, dx: (R() - .5) * 7});
    const tone = m => { const b = m > 0 ? .68 + .32 * m * m : .36 + .26 * m * m, q = Math.round(b * 16) / 16; return `rgb(${Math.round(111 + 144 * q)},${Math.round(123 + 132 * q)},${Math.round(146 + 109 * q)})` };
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
        c.beginPath(); c.moveTo(L[i][0], L[i][1]); c.lineTo(Rr[i][0], Rr[i][1]); c.lineTo(Rr[i + 1][0], Rr[i + 1][1]); c.lineTo(L[i + 1][0], L[i + 1][1]); c.closePath(); c.fill(); c.stroke();
      }
      c.strokeStyle = 'rgba(96,108,134,.8)'; c.lineWidth = .7 / k;
      for (const E2 of [L, Rr]) { c.beginPath(); E2.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke() }
    };
    let rate = 1, elapsed = 0, prev = performance.now(), id = 0;
    const land = .45 + Math.max(0, SHELF - y0) / 60, fall = Math.max(30, SHELF - y0 + 18), t1 = Math.sqrt(2 * fall / 240);
    const ribbon = drape(fall, Math.max(0, land - t1) * 1000);
    const end = () => { cancelAnimationFrame(id); cv.remove(); off('near', fast); off('view', fast); off('layout', end); if (ribbon) ribbon.getAnimations().forEach(a => a.finish()) };
    const fast = () => { rate = 8; if (ribbon) ribbon.getAnimations().forEach(a => a.updatePlaybackRate(8)) };
    const step = now => {
      elapsed += Math.min(.05, (now - prev) / 1000) * rate; prev = now; c.clearRect(x0 - 1, y0 - 1, x1 - x0 + 2, y1 - y0 + 2); let alive = false;
      for (const t of tapes) {
        const tt = elapsed - t.t0; if (tt < 0) { alive = true; continue }
        const lead = y0 - 1 + t.v * tt * Math.min(1, .4 + tt);
        if (lead - t.len > y1 + 1) continue;
        alive = true; draw(t, lead, tt);
      }
      if (alive) id = requestAnimationFrame(step); else end();
    };
    on('near', fast); on('view', fast); on('layout', end); id = requestAnimationFrame(step);
  }

  return {drape, play};
};
})();
