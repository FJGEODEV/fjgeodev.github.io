/* jiangfan.us — small, dependency-free interactions.
   1. Seismic hero: synthetic wiggle-trace section (dipping layers + a fault) drawn on a canvas;
      the pointer launches circular wavefronts that propagate through the traces.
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

  /* ── seismic hero ──────────────────────────────────────────────────────── */
  const cv = $("#seismic");
  if (!cv) return;
  const hero = $("#hero"), ctx = cv.getContext("2d");
  let W = 0, H = 0, DPR = 1, layers = [], fault = null;
  const SP = 10; let DY = 2;                              // trace spacing / sample step (CSS px); DY adapts to speed
  const ripples = [];
  const ricker = u => { const a = u * u; return (1 - 2 * a) * Math.exp(-a); };
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  function build() {
    const r = hero.getBoundingClientRect();
    DPR = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = W * DPR; cv.height = H * DPR;
    cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    seed = 7; layers = [];
    const n = Math.max(18, Math.round(H / 22));
    for (let k = 0; k < n; k++) layers.push({
      y: (0.02 + (k + rnd() * 0.5) / n * 1.04) * H,
      dip: (rnd() - 0.5) * 0.08,
      amp: (8 + rnd() * 26) * (0.4 + k / n),
      wl: 380 + rnd() * 520,
      ph: rnd() * 6.28,
      sp: 0.00012 + rnd() * 0.00018,
      r: (rnd() < 0.5 ? -1 : 1) * (0.35 + rnd() * 0.65),
    });
    fault = { x0: W * 0.64, slope: 0.42, throw: H * 0.07 };
  }

  function draw(now) {
    const dark = document.documentElement.dataset.theme === "dark";
    ctx.clearRect(0, 0, W, H);
    // expanding wavefront glow
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i], R = (now - rp.t0) * 0.32;
      if (R > Math.hypot(W, H)) { ripples.splice(i, 1); continue; }
      rp.R = R;
      const a = rp.amp * Math.exp(-R / 520) * 0.5;
      ctx.beginPath(); ctx.arc(rp.x, rp.y, R, 0, 6.283);
      ctx.strokeStyle = `rgba(255,170,90,${a.toFixed(3)})`; ctx.lineWidth = 2; ctx.stroke();
    }
    const stroke = dark ? "rgba(150,200,255,0.22)" : "rgba(170,215,255,0.26)";
    const fill = dark ? "rgba(90,165,255,0.42)" : "rgba(115,185,255,0.46)";
    const zs = new Float32Array(layers.length);
    const xs = [], ys = [];
    for (let tx = SP / 2; tx < W; tx += SP) {
      // layer depths at this trace (fault throw applies right of the fault line)
      for (let k = 0; k < layers.length; k++) {
        const L = layers[k];
        let z = L.y + L.dip * tx + L.amp * Math.sin(tx / L.wl * 6.283 + L.ph + now * L.sp);
        const fx = fault.x0 + (z - H * 0.5) * fault.slope;
        if (tx > fx) z += fault.throw;
        zs[k] = z;
      }
      xs.length = 0; ys.length = 0;
      for (let y = 0; y <= H; y += DY) {
        let v = 0;
        for (let k = 0; k < zs.length; k++) {
          const u = (y - zs[k]) / 7;
          if (u > -3.2 && u < 3.2) v += layers[k].r * ricker(u);
        }
        for (const rp of ripples) {
          const u = (Math.hypot(tx - rp.x, y - rp.y) - rp.R) / 9;
          if (u > -4 && u < 4) v += rp.amp * Math.exp(-rp.R / 520) * ricker(u) * 1.6;
        }
        v = Math.max(-1.4, Math.min(1.4, v));
        xs.push(tx + v * SP * 0.95); ys.push(y);
      }
      // variable-area fill (positive lobes)
      ctx.beginPath(); ctx.moveTo(tx, 0);
      for (let i = 0; i < xs.length; i++) ctx.lineTo(Math.max(tx, xs[i]), ys[i]);
      ctx.lineTo(tx, H); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
      // wiggle
      ctx.beginPath(); ctx.moveTo(xs[0], ys[0]);
      for (let i = 1; i < xs.length; i++) ctx.lineTo(xs[i], ys[i]);
      ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke();
    }
  }

  let running = false, visible = true, lastAuto = 0, lastMove = 0;
  const loop = now => {
    if (!running) return;
    if (now - lastAuto > 4200 && ripples.length < 2) {            // idle: occasional "shot"
      ripples.push({ x: W * (0.15 + Math.random() * 0.7), y: H * (0.2 + Math.random() * 0.5), t0: now, amp: 0.7, R: 0 });
      lastAuto = now;
    }
    const t = performance.now();
    draw(now);
    const dt = performance.now() - t;                              // keep it smooth on slow devices
    if (dt > 18 && DY < 5) DY++; else if (dt < 6 && DY > 2) DY--;
    requestAnimationFrame(loop);
  };
  const start = () => { if (!running && visible && !document.hidden && !reduceMotion) { running = true; requestAnimationFrame(loop); } };
  const stop = () => { running = false; };
  const shoot = (e, amp) => {
    const r = cv.getBoundingClientRect(), now = performance.now();
    if (ripples.length > 7) ripples.shift();
    ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: now, amp, R: 0 });
    lastAuto = now;
  };
  hero.addEventListener("pointermove", e => {
    const now = performance.now();
    if (now - lastMove > 260) { shoot(e, 0.55); lastMove = now; }
  });
  hero.addEventListener("pointerdown", e => shoot(e, 1.2));

  build(); draw(performance.now());
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); draw(performance.now()); }, 150); });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  start();
})();
