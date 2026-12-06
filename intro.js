/* Intro: particle sphere -> swirl -> portrait -> scan reveal -> iris into the portfolio.
   Plays once per browser tab. Add ?intro to the address to replay it, or type "intro" in the terminal.
   Colour: change --ia (r,g,b) on #intro in style.css. */
(function () {
  'use strict';
  var de = document.documentElement, root = document.getElementById('intro');
  function bail() { de.classList.add('no-intro', 'site-in'); if (root) root.remove(); }
  if (de.classList.contains('no-intro')) { de.classList.add('site-in'); if (root) root.remove(); return; }
  if (!root || !window.INTRO_IMG) { bail(); return; }
  window.__introOK = true;
  try { run(); } catch (e) { console.error(e); bail(); }

  function run() {
    const q = s => root.querySelector(s);
    const cv = q('.ic'), ctx = cv.getContext('2d'), img = q('.iimg'), pho = q('.ip'), clipEl = q('.iclip'), aura = q('.ia'),
      scan = q('.iscan'), hook = q('.ih'), cap = q('.icap'), nameEl = q('.iname'), tagEl = q('.itag'), enter = q('.ienter'), skip = q('.iskip');
    const ac = new AbortController(), sig = {signal: ac.signal};
    const acc = (getComputedStyle(root).getPropertyValue('--ia') || '183,148,255').split(',').map(Number);
    const mix = k => acc.map(c => Math.round(c + (255 - c) * k)).join(',');
    const PC = 'rgb(' + mix(.55) + ')', HI = 'rgb(' + mix(.85) + ')', TINT = acc.map(c => Math.round(c * .47));
    const T = {sph: 700, swirl: 2800, asm: 4800, asmEnd: 7200, scan0: 7200, scan1: 8600, name: 8200, tag: 9500, btn: 10100};
    const N = innerWidth < 700 ? 6500 : 11000, F = n => new Float32Array(n);
    const sx = F(N), sy = F(N), sz = F(N), rn = F(N), dl = F(N), tx = F(N), ty = F(N), PX = F(N), PY = F(N), ox = F(N), oy = F(N);
    const ZB = new Uint8Array(N), col = new Array(N);
    let W, H, dpr, R, cx, cy, rect, start = 0, skipped = 0, leaving = 0, decoded = false, raf = 0;
    let mx = -9999, my = -9999, mtx = -9999, mty = -9999, tiltX = 0, tiltY = 0, wv = null, fx = 0, ix = 0, iy = 0;
    const clamp = x => x < 0 ? 0 : x > 1 ? 1 : x;
    const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    for (let i = 0; i < N; i++) {
      const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), p = i * 2.39996;
      sx[i] = Math.cos(p) * r; sy[i] = y; sz[i] = Math.sin(p) * r; rn[i] = Math.random(); dl[i] = Math.random();
    }
    const d0 = new Date(), hr = d0.getHours() % 12 || 12;
    const HOOK = hr + ':' + String(d0.getMinutes()).padStart(2, '0') + (d0.getHours() < 12 ? ' am' : ' pm') + '. Someone is building something unnecessary.';

    function fail() { cancelAnimationFrame(raf); ac.abort(); bail(); }

    function layout() {
      W = root.clientWidth; H = root.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const h = Math.min(H * .66, W * .94 * 624 / 528), w = h * 528 / 624;
      rect = {x: (W - w) / 2, y: Math.max(24, (H - (h * .8 + 170)) / 2), w: w, h: h};
      const b = pho.style; b.left = rect.x + 'px'; b.top = rect.y + 'px'; b.width = w + 'px'; b.height = h + 'px';
      const a = aura.style, s = Math.max(w, h) * 1.5;
      a.width = a.height = s + 'px'; a.left = (W - s) / 2 + 'px'; a.top = rect.y + h * .45 - s / 2 + 'px';
      scan.style.left = rect.x - 24 + 'px'; scan.style.width = w + 48 + 'px';
      cap.style.top = rect.y + h * .78 + 'px';
      R = Math.min(W, H) * .2; cx = W / 2; cy = rect.y + h * .42; ix = cx; iy = rect.y + h * .4;
      hook.style.top = cy + R + 32 + 'px';
    }

    function buildTargets() {
      const w = Math.max(2, Math.round(rect.w)), h = Math.max(2, Math.round(rect.h));
      const oc = document.createElement('canvas'); oc.width = w; oc.height = h;
      const o = oc.getContext('2d', {willReadFrequently: true}); o.drawImage(img, 0, 0, w, h);
      const d = o.getImageData(0, 0, w, h).data;
      for (let i = 0; i < N; i++) {
        let x = 0, y = 0, k = 0, ok = false;
        for (let n = 0; n < 50 && !ok; n++) {
          x = Math.random() * w | 0; y = Math.random() * h | 0; k = (y * w + x) * 4;
          ok = d[k + 3] > 140 && Math.random() < 1 - clamp((y / h - .78) / .2);
        }
        tx[i] = rect.x + x; ty[i] = rect.y + y;
        col[i] = 'rgb(' + (.55 * d[k] + TINT[0] | 0) + ',' + (.55 * d[k + 1] + TINT[1] | 0) + ',' + (.55 * d[k + 2] + TINT[2] | 0) + ')';
      }
    }

    function decode() {
      const sp = [].slice.call(nameEl.querySelectorAll('span')), fin = 'VIVEK', pool = '01<>/{}#$%&', t0 = performance.now();
      nameEl.classList.add('on');
      const id = setInterval(() => {
        const el = performance.now() - t0; let done = 0;
        sp.forEach((s, i) => { if (el > 450 + i * 170) { s.textContent = fin[i]; done++; } else s.textContent = pool[Math.random() * pool.length | 0]; });
        if (done === 5) clearInterval(id);
      }, 55);
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      try { step(now); } catch (e) { console.error(e); fail(); }
    }

    function step(now) {
      mx += (mtx - mx) * .2; my += (mty - my) * .2;
      if (leaving) { burst(now); iris(now); return; }
      const t = now - start + skipped;
      hook.textContent = HOOK.slice(0, Math.floor(clamp((t - 300) / 1700) * HOOK.length));
      hook.classList.toggle('out', t > 3000);
      if (t > T.name && !decoded) { decoded = true; decode(); }
      if (t > T.tag) tagEl.classList.add('on');
      if (t > T.btn) { enter.classList.add('on'); skip.style.display = 'none'; }
      const p = clamp((t - T.scan0) / (T.scan1 - T.scan0)), sy0 = rect.y + ease(p) * rect.h;
      if (p > 0) {
        pho.style.opacity = 1; aura.classList.add('on');
        clipEl.style.clipPath = 'inset(0 0 ' + Math.max(0, rect.h - (sy0 - rect.y)) + 'px 0)';
        scan.style.top = sy0 + 'px'; scan.style.opacity = p < 1 ? 1 : 0; scan.style.transition = p < 1 ? 'none' : 'opacity .6s ease';
      }
      if (p >= 1) {
        /* hover effects exist only while the pointer is over the photo */
        const over = mtx > rect.x && mtx < rect.x + rect.w && mty > rect.y && mty < rect.y + rect.h;
        tiltX += ((over ? (mx - rect.x - rect.w / 2) / rect.w * 9 : 0) - tiltX) * .08;
        tiltY += ((over ? -(my - rect.y - rect.h / 2) / rect.h * 7 : 0) - tiltY) * .08;
        pho.style.transform = 'perspective(900px) rotateY(' + tiltX + 'deg) rotateX(' + tiltY + 'deg)';
        pho.classList.toggle('hov', over);
      }
      draw(t, p, sy0);
      if (fx) fxDraw(now);
    }

    function draw(t, p, scanY) {
      ctx.clearRect(0, 0, W, H);
      if (p >= 1) return;
      const a0 = clamp((t - T.sph) / 1200), s = ease(clamp((t - T.swirl) / 1300)), au = clamp((t - T.asm) / (T.asmEnd - T.asm));
      const th = t * .0007, c = Math.cos(th), sn = Math.sin(th), push = t > T.sph, wage = wv ? performance.now() - wv.t : 1e9;
      for (let i = 0; i < N; i++) {
        const x = sx[i] * c + sz[i] * sn, z = -sx[i] * sn + sz[i] * c;
        let px = x * R, py = sy[i] * R;
        if (s > 0) {
          const ang = s * s * (5 + rn[i] * 5) + (t - T.swirl) * .0004 * s, rm = 1 + s * (.8 + rn[i] * 2.6), ca = Math.cos(ang), sa = Math.sin(ang), qx = (px * ca - py * sa) * rm;
          py = (px * sa + py * ca) * rm; px = qx;
        }
        let X = cx + px, Y = cy + py;
        if (au > 0) {
          const e = ease(clamp((au - dl[i] * .45) / .55)), k = (1 - e) * e * 90;
          X += (tx[i] - X) * e + Math.sin(i) * k; Y += (ty[i] - Y) * e + Math.cos(i) * k;
        }
        let gx = 0, gy = 0;
        if (push) {
          const dx = X - mx, dy = Y - my, d2 = dx * dx + dy * dy;
          if (d2 < 14400 && d2 > 1) { const d = Math.sqrt(d2), f = 1 - d / 120; gx = dx / d * f * f * 80; gy = dy / d * f * f * 80; }
        }
        if (wage < 1300) {
          const dx = X - wv.x, dy = Y - wv.y, d = Math.hypot(dx, dy) + .01, w = Math.abs(d - wage * .55);
          if (w < 70) { const f = (1 - w / 70) * (1 - wage / 1300) * 90; gx += dx / d * f; gy += dy / d * f; }
        }
        ox[i] += (gx - ox[i]) * .14; oy[i] += (gy - oy[i]) * .14;
        PX[i] = X + ox[i]; PY[i] = Y + oy[i]; ZB[i] = z < -.33 ? 0 : z < .33 ? 1 : 2;
      }
      if (au <= 0) {
        ctx.fillStyle = PC;
        for (let b = 0; b < 3; b++) { ctx.globalAlpha = (.28 + b * .3) * a0; for (let i = 0; i < N; i++) if (ZB[i] === b) ctx.fillRect(PX[i], PY[i], 1.4, 1.4); }
      } else {
        ctx.globalAlpha = .95;
        for (let i = 0; i < N; i++) {
          const dd = ty[i] - scanY;
          if (p > 0 && dd < 0) continue;
          const hot = p > 0 && dd < 26; ctx.fillStyle = hot ? HI : col[i]; ctx.fillRect(PX[i], PY[i], hot ? 2.4 : 1.6, hot ? 2.4 : 1.6);
        }
      }
      ctx.globalAlpha = 1;
    }

    /* tap or click on the photo: dots burst across the whole screen, behind the portrait */
    function fxDraw(now) {
      const a = (now - fx) / 1900;
      if (a >= 1) { fx = 0; return; }
      const e = 1 - Math.pow(1 - a, 3), reach = Math.hypot(W, H) * .75;
      ctx.fillStyle = PC;
      for (let i = 0; i < N; i++) {
        const an = i * 2.399 + rn[i], d = e * reach * (.25 + rn[i] * .75), z = 1.2 + dl[i] * 2.2;
        ctx.globalAlpha = (1 - a) * (.35 + .65 * dl[i]);
        ctx.fillRect(ix + Math.cos(an) * d, iy + Math.sin(an) * d, z, z);
      }
      ctx.globalAlpha = 1;
    }

    /* Enter: portrait bursts into particles, then a soft circle opens from behind you onto the portfolio */
    function burst(now) {
      const b = clamp((now - leaving) / 900), e = b * b * (3 - 2 * b);
      ctx.clearRect(0, 0, W, H); ctx.globalAlpha = 1 - e;
      for (let i = 0; i < N; i++) {
        ctx.fillStyle = col[i];
        ctx.fillRect(tx[i] + (tx[i] - cx) * e * 2.2 + Math.cos(i * 1.7) * e * 130, ty[i] + (ty[i] - cy) * e * 2.2 + Math.sin(i * 2.3) * e * 130, 1.8, 1.8);
      }
      ctx.globalAlpha = 1;
    }
    function iris(now) {
      const k = clamp((now - leaving - 600) / 1200); if (k <= 0) return;
      root.style.pointerEvents = 'none';
      const r = -120 + ease(k) * (Math.hypot(W, H) + 240);
      root.style.webkitMaskImage = root.style.maskImage = 'radial-gradient(circle at ' + ix + 'px ' + iy + 'px, transparent ' + Math.max(0, r) + 'px, #000 ' + Math.max(0, r + 120) + 'px)';
      if (k >= 1) {
        cancelAnimationFrame(raf); ac.abort(); root.remove(); de.classList.add('intro-done');
        try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
      }
    }
    function leave() {
      if (leaving) return; leaving = performance.now();
      try { sessionStorage.setItem('intro', 1); } catch (e) {}
      cap.style.opacity = 0; aura.style.opacity = 0; skip.style.display = 'none'; pho.style.transform = '';
      pho.style.transition = 'opacity .35s ease'; pho.style.opacity = 0;
      setTimeout(() => de.classList.add('site-in'), 650);
    }
    function toEnd() { if (!leaving) skipped = T.btn + 800 - (performance.now() - start); }

    root.addEventListener('pointermove', e => { mtx = e.clientX; mty = e.clientY; if (mx < -9000) { mx = mtx; my = mty; } }, sig);
    root.addEventListener('pointerleave', () => { mtx = mty = -9999; }, sig);
    root.addEventListener('pointerup', e => { if (e.pointerType === 'touch') mtx = mty = -9999; }, sig);
    root.addEventListener('pointerdown', e => {
      if (leaving || !start || e.target.closest('.ienter,.iskip')) return;
      const t = performance.now() - start + skipped;
      const inR = e.clientX > rect.x && e.clientX < rect.x + rect.w && e.clientY > rect.y && e.clientY < rect.y + rect.h;
      if (t > T.scan1 + 300) { if (inR) { fx = performance.now(); clipEl.classList.remove('pop'); void clipEl.offsetWidth; clipEl.classList.add('pop'); } }
      else if (t > T.sph) wv = {x: e.clientX, y: e.clientY, t: performance.now()};
    }, sig);
    enter.addEventListener('click', leave, sig);
    skip.addEventListener('click', toEnd, sig);
    addEventListener('keydown', e => { if (e.key === 'Escape') toEnd(); else if (e.key === 'Enter' && enter.classList.contains('on')) leave(); }, sig);
    let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (leaving) return; layout(); buildTargets(); }, 150); }, sig);

    layout();
    img.onload = () => { try { buildTargets(); start = performance.now(); raf = requestAnimationFrame(frame); } catch (e) { console.error(e); fail(); } };
    img.onerror = fail;
    img.src = window.INTRO_IMG;
  }
})();
