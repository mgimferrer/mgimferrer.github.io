// Home hero: cartoon animation of an H atom passing from X to Y (X-H···Y → X···H-Y and back).
// Spheres = atoms, orange lens + two electrons = the bond. Purely illustrative, not to scale.
(function () {
  'use strict';
  var host = document.getElementById('hero-anim');
  if (!host) return;

  var XP = 130, YP = 510, BASE = 220, H0 = 255, H1 = 385, T = 12, RX = 54, RY = 54, RH = 23;
  var LIGHT = host.getAttribute('data-theme') === 'light';

  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(v) { v = clamp(v); return v * v * (3 - 2 * v); }
  function state(t) {
    var p = ((t % T) + T) % T, s;
    if (p < 1.8) s = 0; else if (p < 4.8) s = ease((p - 1.8) / 3); else if (p < 7.2) s = 1;
    else if (p < 10.2) s = 1 - ease((p - 7.2) / 3); else s = 0;
    var hx = H0 + (H1 - H0) * s, hy = BASE - 34 * Math.sin(Math.PI * s);
    return { hx: hx, hy: hy, t: t, bX: ease((205 - (hx - XP)) / 70), bY: ease((205 - (YP - hx)) / 70) };
  }
  function caption(st) {
    if (st.bX > 0.75) return 'X-H bond';
    if (st.bY > 0.75) return 'H-Y bond';
    if (st.bX > 0.05 && st.bX >= st.bY) return 'X-H bond breaking';
    if (st.bY > 0.05) return 'H-Y bond forming';
    return 'bond broken';
  }

  var canvas = document.createElement('canvas');
  canvas.width = 1280; canvas.height = 880;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Animation: a hydrogen atom moves from atom X to atom Y; the shared electron pair follows the bond that is present.');
  canvas.className = 'hero-canvas';
  host.appendChild(canvas);
  var x = canvas.getContext('2d');

  var meter = document.createElement('div');
  meter.className = 'hero-meter';
  meter.innerHTML = '<span class="cap"></span><span>X-H</span><span class="bar"><i class="a"></i></span><span>H-Y</span><span class="bar"><i class="b"></i></span><button type="button" class="pp" aria-label="Pause animation">Pause</button>';
  host.appendChild(meter);
  var capEl = meter.querySelector('.cap'), aEl = meter.querySelector('.a'), bEl = meter.querySelector('.b'), btn = meter.querySelector('.pp');

  function halo(px, py, r, rgb, a) {
    var g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(.5, 'rgba(' + rgb + ',' + (a * .4) + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
  function sphere(px, py, r, c1, c2) {
    var g = x.createRadialGradient(px - r * .35, py - r * .4, r * .1, px, py, r);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
  function bond(ax, ay, ra, bx, by, rb, b, t) {
    if (b < .03) return;
    var dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, nx = -uy, ny = ux;
    var sx = ax + ux * ra * .6, sy = ay + uy * ra * .6, ex = bx - ux * rb * .6, ey = by - uy * rb * .6;
    var len = Math.hypot(ex - sx, ey - sy);
    x.save(); x.translate((sx + ex) / 2, (sy + ey) / 2); x.rotate(Math.atan2(dy, dx)); x.scale(len / 2, 14 + 20 * b);
    var g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
    if (LIGHT) { g.addColorStop(0, 'rgba(232,89,12,' + (.38 * b) + ')'); g.addColorStop(1, 'rgba(232,89,12,0)'); }
    else { g.addColorStop(0, 'rgba(255,170,110,' + (.55 * b) + ')'); g.addColorStop(1, 'rgba(255,120,40,0)'); }
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore();
    for (var i = 0; i < 2; i++) { // exactly two electrons
      var u = .5 + .36 * Math.sin(t * 2.4 + i * Math.PI), off = (i ? 1 : -1) * 5 * Math.cos(t * 2.4 + i * Math.PI);
      var px = sx + ux * len * u + nx * off, py = sy + uy * len * u + ny * off;
      if (LIGHT) { halo(px, py, 10, '255,255,255', .9 * b); x.fillStyle = 'rgba(22,33,58,' + (.95 * b) + ')'; }
      else { halo(px, py, 14, '255,210,170', .55 * b); x.fillStyle = 'rgba(255,244,230,' + (.95 * b) + ')'; }
      x.beginPath(); x.arc(px, py, 4.4, 0, 7); x.fill();
    }
  }
  function draw(st) {
    x.setTransform(2, 0, 0, 2, 0, 0); x.globalCompositeOperation = 'source-over';
    var bg = x.createLinearGradient(0, 0, 640, 440);
    if (LIGHT) { bg.addColorStop(0, '#fdeee3'); bg.addColorStop(1, '#faf7f1'); } else { bg.addColorStop(0, '#16213a'); bg.addColorStop(1, '#202f58'); }
    x.fillStyle = bg; x.fillRect(0, 0, 640, 440);
    var pulse = 1 + Math.sin(st.t * 2) * .025;
    if (!LIGHT) x.globalCompositeOperation = 'lighter';
    halo(XP, BASE, 125 * pulse, '86,120,214', LIGHT ? .28 : .5); halo(YP, BASE, 125 * pulse, '96,150,235', LIGHT ? .28 : .5);
    halo(st.hx, st.hy, 66, '232,89,12', LIGHT ? .4 : .6);
    x.globalCompositeOperation = 'source-over';
    bond(XP, BASE, RX, st.hx, st.hy, RH, st.bX, st.t); bond(st.hx, st.hy, RH, YP, BASE, RY, st.bY, st.t);
    sphere(XP, BASE, RX, '#7d9be0', '#1c2a52'); sphere(YP, BASE, RY, '#9bb9f0', '#3f63b5'); sphere(st.hx, st.hy, RH, '#ffc08f', '#e8590c');
    x.textAlign = 'center'; x.fillStyle = 'rgba(255,255,255,.92)';
    x.font = 'italic 28px ui-serif,Georgia,serif'; x.fillText('X', XP, BASE + 10); x.fillText('Y', YP, BASE + 10);
    x.font = 'italic 19px ui-serif,Georgia,serif'; x.fillText('H', st.hx, st.hy + 6.5);
    capEl.textContent = caption(st);
    aEl.style.width = (st.bX * 100) + '%'; bEl.style.width = (st.bY * 100) + '%';
  }

  var t0 = performance.now(), off = 0, raf = 0, paused = false;
  function frame(now) { draw(state((now - t0) / 1000 + off)); if (!paused) raf = requestAnimationFrame(frame); }
  function setPaused(p) {
    if (p) { paused = true; cancelAnimationFrame(raf); off += (performance.now() - t0) / 1000; btn.textContent = 'Play'; btn.setAttribute('aria-label', 'Play animation'); }
    else { paused = false; t0 = performance.now(); btn.textContent = 'Pause'; btn.setAttribute('aria-label', 'Pause animation'); raf = requestAnimationFrame(frame); }
  }
  btn.addEventListener('click', function () { setPaused(!paused); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && !paused) setPaused(true); });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  draw(state(0));
  if (reduce) { paused = true; btn.textContent = 'Play'; btn.setAttribute('aria-label', 'Play animation'); }
  else raf = requestAnimationFrame(frame);
})();
