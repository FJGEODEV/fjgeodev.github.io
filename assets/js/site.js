/* jiangfan.us — small, dependency-free interactions.
   1. Hero: a denoising-diffusion animation — thousands of particles are denoised (DDPM marginal,
      cosine schedule) into a synthetic seismic interpretation; the cursor acts as guidance.
   2. Theme toggle, scroll progress, reveal-on-scroll, counting stats.
   3. Figure lightbox, publication search/filter. */
(() => {
  "use strict";
  document.documentElement.classList.add("js");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── theme ─────────────────────────────────────────────────────────────── */
  const tt = $("#theme-toggle");
  if (tt) tt.addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
  });

  /* ── scroll progress + header shadow ───────────────────────────────────── */
  const bar = $("#progress"), header = $(".site-header");
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    if (bar) bar.style.transform = `scaleX(${p})`;
    header.classList.toggle("scrolled", h.scrollTop > 8);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ── reveal on scroll + counters ───────────────────────────────────────── */
  const countUp = el => {
    const end = +el.dataset.count || 0;
    if (reduceMotion || !end) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1400;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); });
  } else $$(".reveal").forEach(el => el.classList.add("in"));
  $$("[data-count]").forEach(countUp);

  /* ── lightbox ──────────────────────────────────────────────────────────── */
  const lb = $("#lightbox");
  if (lb) {
    const img = $("img", lb), cap = $("figcaption", lb);
    let gal = [], idx = 0, title = "";
    const show = () => {
      img.src = gal[idx];
      cap.textContent = gal.length > 1 ? `${title} — ${idx + 1} / ${gal.length}` : title;
      $(".lb-prev", lb).hidden = $(".lb-next", lb).hidden = gal.length < 2;
    };
    const open = (g, t, i = 0) => { gal = g; title = t; idx = i; show(); lb.hidden = false; document.body.style.overflow = "hidden"; };
    const close = () => { lb.hidden = true; document.body.style.overflow = ""; img.src = ""; };
    const go = d => { idx = (idx + d + gal.length) % gal.length; show(); };
    $$(".hl-fig[data-gallery]").forEach(b => b.addEventListener("click", () => open(JSON.parse(b.dataset.gallery), b.dataset.title)));
    $$(".page img").forEach(im => {                     // any other content image → zoomable
      if (im.closest(".hl-fig, .hero, a")) return;
      im.classList.add("zoomable");
      im.addEventListener("click", () => open([im.currentSrc || im.src], im.alt || ""));
    });
    $(".lb-close", lb).onclick = close;
    $(".lb-prev", lb).onclick = e => { e.stopPropagation(); go(-1); };
    $(".lb-next", lb).onclick = e => { e.stopPropagation(); go(1); };
    lb.addEventListener("click", e => { if (e.target === lb || e.target.tagName === "FIGURE") close(); });
    addEventListener("keydown", e => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    });
    let sx = null;
    lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50 && gal.length > 1) go(dx < 0 ? 1 : -1);
    });
  }

  /* ── publications search / filter ──────────────────────────────────────── */
  const search = $("#pub-search");
  if (search) {
    let type = "all";
    const apply = () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      $$(".pub-section").forEach(sec => {
        const okType = type === "all" || sec.dataset.type === type;
        let n = 0;
        $$(".pub", sec).forEach(li => {
          const hit = okType && (!q || li.textContent.toLowerCase().includes(q));
          li.hidden = !hit; if (hit) n++;
        });
        $$(".tl-year", sec).forEach(y => { y.hidden = !$$(".pub", y).some(li => !li.hidden); });
        sec.hidden = n === 0; shown += n;
      });
      $("#pub-empty").hidden = shown > 0;
    };
    search.addEventListener("input", apply);
    $$(".chip").forEach(c => c.addEventListener("click", () => {
      $$(".chip").forEach(x => x.classList.toggle("active", x === c));
      type = c.dataset.filter; apply();
    }));
  }

  /* ── hero: denoising-diffusion animation ───────────────────────────────────
     Each particle i has a clean "data" position x0_i, sampled from a synthetic
     seismic interpretation (horizons with a fault offset + a salt body), and a
     Gaussian noise vector eps_i. The DDPM forward marginal is applied directly:
         x_t = sqrt(abar_t) * x0 + sqrt(1 - abar_t) * eps,   abar = cosine schedule
     so running t from T → 0 is the reverse (denoising) process. The cursor acts as
     guidance: it locally lowers t, revealing structure early. Click = new sample. */
  const cv = $("#seismic");
  if (!cv) return;
  const hero = $("#hero"), ctx = cv.getContext("2d");
  const hud = $("#hero-hud"), hudT = hud && $(".hud-t", hud), hudPhase = hud && $(".hud-phase", hud),
        hudBar = hud && $(".hud-bar i", hud);
  const T = 1000;
  const DUR = { reverse: 7000, hold: 3200, forward: 2600 };
  const CLASS_COL = {           // segmentation palette (r,g,b)
    h0: [96, 200, 255], h1: [140, 160, 255], fault: [255, 150, 70], salt: [235, 90, 210], saltEdge: [255, 140, 235],
  };
  const NOISE_COL = [170, 200, 235];
  let W = 0, H = 0, DPR = 1, P = [], horizons = [], phase = "reverse", phaseT0 = 0, sampleId = 0;
  const pointer = { x: -1e4, y: -1e4, on: false };
  const pulses = [];

  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random();
                        return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); };
  const abar = s => { const f = Math.cos(((s + 0.008) / 1.008) * Math.PI / 2); return f * f; };  // s = t/T ∈ [0,1]
  const ease = k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  // t at which sqrt(abar) == v  (inverse of the cosine schedule) → visual clarity grows linearly with v
  const tForClarity = v => { const c = Math.acos(Math.min(1, Math.max(0, Math.sqrt(Math.max(1e-6, v))))) * 2 / Math.PI; return T * Math.max(0, Math.min(1, c * 1.008 - 0.008)); };

  /* Sample a new synthetic interpretation (the "data distribution"). */
  function sampleData() {
    sampleId++;
    const nH = 8 + Math.floor(Math.random() * 3);
    const faultX = W * (0.52 + Math.random() * 0.3), faultSlope = 0.25 + Math.random() * 0.35, thr = H * (0.04 + Math.random() * 0.06);
    const salt = { cx: W * (0.62 + Math.random() * 0.25), base: H * 0.97, w: W * (0.10 + Math.random() * 0.07), h: H * (0.42 + Math.random() * 0.2) };
    const saltTop = x => {                                   // dome-shaped top surface
      const u = (x - salt.cx) / salt.w; if (Math.abs(u) >= 1) return Infinity;
      return salt.base - salt.h * Math.pow(1 - u * u, 0.7) * (1 + 0.08 * Math.sin(u * 9 + sampleId));
    };
    const inSalt = (x, y) => y > saltTop(x);
    const faultAt = y => faultX + (y - H * 0.5) * faultSlope;
    const L = [];
    for (let k = 0; k < nH; k++) L.push({
      y: H * (0.08 + (k + 0.3 * Math.random()) / nH * 0.95), amp: H * (0.012 + Math.random() * 0.035),
      wl: W * (0.35 + Math.random() * 0.6), ph: Math.random() * 6.28, dip: (Math.random() - 0.5) * 0.12,
      cls: k % 2 ? "h1" : "h0",
    });
    const horizonY = (Lk, x) => {
      let y = Lk.y + Lk.dip * (x - W / 2) + Lk.amp * Math.sin(x / Lk.wl * 6.283 + Lk.ph);
      // drape horizons over the salt flank (pull-up), and offset across the fault
      const st = saltTop(x); if (st < Infinity && y > st - H * 0.25) y -= (y - (st - H * 0.25)) * 0.35;
      if (x > faultAt(y)) y += thr;
      return y;
    };
    horizons = L.map(() => []);
    const n = P.length;
    for (let i = 0; i < n; i++) {
      const p = P[i], r = i / n;
      let x, y, cls, hk = -1;
      if (r < 0.70) {                                         // horizons
        for (let tries = 0; tries < 6; tries++) {
          hk = Math.floor(Math.random() * L.length); x = Math.random() * W; y = horizonY(L[hk], x) + gauss() * 1.4;
          if (!inSalt(x, y)) break;
        }
        cls = L[hk].cls;
        if (inSalt(x, y)) { cls = "salt"; hk = -1; }
      } else if (r < 0.78) {                                  // fault plane
        y = Math.random() * H; x = faultAt(y) + gauss() * 1.2; cls = "fault";
        if (inSalt(x, y)) { y = H * 0.1 * Math.random(); x = faultAt(y); }
      } else {                                                // salt body: edge + interior
        const u = Math.random() * 2 - 1; x = salt.cx + u * salt.w;
        const top = saltTop(x);
        if (Math.random() < 0.55) { y = top + Math.abs(gauss()) * 2; cls = "saltEdge"; }
        else { y = top + Math.random() * Math.max(0, salt.base - top); cls = "salt"; }
      }
      p.x0 = x; p.y0 = y; p.cls = cls; p.hk = hk; p.col = CLASS_COL[cls];
      p.size = cls === "salt" ? 1.3 : 1.8;
      if (hk >= 0) horizons[hk].push(p);
    }
    horizons.forEach(h => h.sort((a, b) => a.x0 - b.x0));
  }

  function build() {
    const r = hero.getBoundingClientRect();
    DPR = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = W * DPR; cv.height = H * DPR;
    cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.round(Math.min(3200, Math.max(1100, W * H / 230)));
    P = Array.from({ length: n }, () => ({ ex: gauss(), ey: gauss(), sx: 0, sy: 0 }));
    sampleData();
  }

  function currentT(now) {
    const el = now - phaseT0;
    if (phase === "reverse") { const k = Math.min(1, el / DUR.reverse); if (k >= 1) { phase = "hold"; phaseT0 = now; } return tForClarity(Math.pow(ease(k), 1.0)); }
    if (phase === "hold") { if (el >= DUR.hold) { phase = "forward"; phaseT0 = now; } return 0; }
    const k = Math.min(1, el / DUR.forward);
    if (k >= 1) { phase = "reverse"; phaseT0 = now; sampleData(); }
    return tForClarity(1 - ease(k));
  }

  function draw(now, t) {
    // fade previous frame → soft motion trails
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,0.34)"; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    const cx = W * 0.6, cy = H * 0.52, sx = W * 0.3, sy = H * 0.3;
    const drift = now * 0.00004;
    const g2 = 2 * 150 * 150;
    let cleanSum = 0;
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      // Ornstein-Uhlenbeck jitter keeps the noise alive
      p.ex += (-p.ex * 0.004 + gauss() * 0.02); p.ey += (-p.ey * 0.004 + gauss() * 0.02);
      let s = t / T;
      if (pointer.on) {                                      // guidance: denoise near the cursor
        const dx = p.sx - pointer.x, dy = p.sy - pointer.y;
        s *= 1 - 0.92 * Math.exp(-(dx * dx + dy * dy) / g2);
      }
      const a = abar(s), sa = Math.sqrt(a), sn = Math.sqrt(1 - a);
      const x0 = p.x0 + (p.hk >= 0 ? Math.sin(drift * 6 + p.hk * 0.9) * 6 : 0);
      p.sx = sa * x0 + sn * (cx + p.ex * sx);
      p.sy = sa * p.y0 + sn * (cy + p.ey * sy);
      const m = a * a;                                       // colour emerges as noise disappears
      const c = p.col;
      const rr = NOISE_COL[0] + (c[0] - NOISE_COL[0]) * m, gg = NOISE_COL[1] + (c[1] - NOISE_COL[1]) * m, bb = NOISE_COL[2] + (c[2] - NOISE_COL[2]) * m;
      const alpha = 0.32 + 0.5 * a;
      ctx.fillStyle = `rgba(${rr | 0},${gg | 0},${bb | 0},${alpha.toFixed(2)})`;
      const z = p.size * (0.8 + 0.6 * (1 - a));
      ctx.fillRect(p.sx - z / 2, p.sy - z / 2, z, z);
      cleanSum += a;
    }
    // once nearly clean, connect horizon particles into interpreted surfaces
    const g = abar(t / T);
    const resid = Math.sqrt(1 - g) * W * 0.3;                // remaining noise displacement in px
    if (resid < 6) {
      const al = (1 - resid / 6) * 0.6;
      ctx.lineWidth = 1.2;
      horizons.forEach(h => {
        if (h.length < 2) return;
        const c = h[0].col;
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${al.toFixed(2)})`;
        const BIN = 14, pts = [];
        let bx = -1, ax = 0, ay = 0, an = 0;
        for (const q of h) {                                   // h is sorted by x0
          const b = Math.floor(q.x0 / BIN);
          if (b !== bx && an) { pts.push([ax / an, ay / an, bx]); ax = ay = an = 0; }
          bx = b; ax += q.sx; ay += q.sy; an++;
        }
        if (an) pts.push([ax / an, ay / an, bx]);
        ctx.beginPath();
        for (let j = 0; j < pts.length; j++) {
          const [x, y, b] = pts[j], pr = pts[j - 1];
          if (!pr || b - pr[2] > 3 || Math.abs(y - pr[1]) > H * 0.03) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    }
    // click pulses
    for (let i = pulses.length - 1; i >= 0; i--) {
      const q = pulses[i], k = (now - q.t0) / 900;
      if (k >= 1) { pulses.splice(i, 1); continue; }
      ctx.beginPath(); ctx.arc(q.x, q.y, 10 + k * 160, 0, 6.283);
      ctx.strokeStyle = `rgba(255,170,90,${(0.7 * (1 - k)).toFixed(2)})`; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.globalCompositeOperation = "source-over";
    // HUD
    if (hud) {
      hudT.textContent = String(Math.round(t)).padStart(4, "\u2007");
      hudPhase.textContent = phase === "forward" ? "forward diffusion · adding noise" :
                             phase === "hold" ? `sample #${sampleId} · x₀ generated` : "reverse diffusion · denoising";
      hudBar.style.transform = `scaleX(${(1 - t / T).toFixed(3)})`;
    }
  }

  let running = false, visible = true;
  const fixedT = new URLSearchParams(location.search).get("hero_t");   // e.g. ?hero_t=0 freezes the frame (for previews)
  const loop = now => {
    if (!running) return;
    let t = currentT(now);
    if (fixedT !== null) { t = Math.max(0, Math.min(T, +fixedT || 0)); phase = t === 0 ? "hold" : "reverse"; phaseT0 = now; }
    draw(now, t); requestAnimationFrame(loop);
  };
  const start = () => { if (!running && visible && !document.hidden && !reduceMotion) { running = true; requestAnimationFrame(loop); } };
  const stop = () => { running = false; };
  const setPointer = e => { const r = cv.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.on = true; };
  hero.addEventListener("pointermove", setPointer);
  hero.addEventListener("pointerleave", () => { pointer.on = false; });
  hero.addEventListener("pointerdown", e => {
    if (e.target.closest("a,button")) return;
    setPointer(e);
    pulses.push({ x: pointer.x, y: pointer.y, t0: performance.now() });
    phase = "forward"; phaseT0 = performance.now() - DUR.forward * 0.55;    // quickly re-noise → new sample
  });

  build();
  phaseT0 = performance.now();
  if (reduceMotion) { ctx.globalCompositeOperation = "source-over"; for (let i = 0; i < 4; i++) draw(performance.now(), 0); }
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); }, 150); });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  start();
})();
