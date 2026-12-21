/* Standalone decorative atmosphere for the presentation site. */
(() => {
  'use strict';
  const canvas = document.querySelector('#stars');
  const g = canvas?.getContext('2d');
  if (!g) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fog = new Image();
  fog.src = new URL('./assets/nebula.webp', document.currentScript.src).href;
  const depth = [
    { count: 125, speed: 2.1, parallax: .05, radius: .60, alpha: .37 },
    { count: 90, speed: 7.1, parallax: .13, radius: .94, alpha: .57 },
    { count: 40, speed: 15, parallax: .26, radius: 1.28, alpha: .79 },
  ];
  let width, height, dpr, layers = [], frame = 0, last = 0, age = 0;
  let yNow = 0, resizeTimer, inView = true;
  const mod = (a, n) => ((a % n) + n) % n;
  const clampScroll = () => Math.min(scrollY, innerHeight * 4);
  function paint() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, width, height);
    if (fog.complete && fog.naturalWidth) {
      const w = Math.max(width * 1.29, height * 2.02), h = w * 0.65;
      for (let i = 0; i < 3; i++) {
        const shift = age * (.08 + i * .028) + i * 2.7;
        g.globalAlpha = [.82, .56, .38][i];
        g.drawImage(fog, (width - w) / 2 + Math.sin(shift) * (width * .11 + i * 24),
          (height - h) / 2 + Math.cos(shift * .68) * (height * .14 + i * 39)
          - Math.min(height * .47, yNow * depth[i].parallax), w, h);
      }
    }
    g.fillStyle = '#e5ebf0';
    for (const [i, layer] of layers.entries()) {
      const d = depth[i];
      for (const s of layer) {
        const x = s.x * width;
        const y = mod(s.y * height - age * d.speed - yNow * d.parallax, height);
        const t = mod(age + s.phase, s.period);
        const glimmer = !reduce.matches && s.twinkle && t < 1.9 ? Math.sin(Math.PI * t / 1.9) ** 2 : 0;
        g.globalAlpha = Math.min(1, s.alpha + glimmer * .44);
        g.beginPath();
        g.arc(x, y, s.radius + glimmer * .54, 0, 2 * Math.PI);
        g.fill();
      }
    }
    g.globalAlpha = 1;
  }
  function tick(now) {
    frame = 0;
    if (document.hidden || !inView || reduce.matches) return;
    if (!last || now - last >= 31) {
      const dt = last ? Math.min((now - last) / 1000, .065) : 0;
      last = now;
      age += dt;
      yNow += (clampScroll() - yNow) * Math.min(1, dt * 13);
      paint();
    }
    frame = requestAnimationFrame(tick);
  }
  function start() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    if (document.hidden || !inView) return;
    if (reduce.matches) yNow = 0;
    paint();
    if (!reduce.matches) frame = requestAnimationFrame(tick);
  }
  function resize() {
    width = Math.max(1, canvas.clientWidth || innerWidth);
    height = Math.max(1, canvas.clientHeight || innerHeight);
    dpr = Math.min(devicePixelRatio || 1, 1.25, Math.sqrt(1400000 / (width * height)));
    canvas.width = Math.ceil(width * dpr);
    canvas.height = Math.ceil(height * dpr);
    let state = 70817;
    const random = () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
    layers = depth.map((d, i) => Array.from(
      { length: Math.round(d.count * Math.max(.40, Math.min(1.35, width * height / 950000))) },
      (_, j) => ({ x: random(), y: random(), radius: d.radius * (.45 + .85 * random()),
        alpha: d.alpha * (.45 + .55 * random()), twinkle: i === 2 && j % 6 === 0,
        phase: 24 * random(), period: 10 + 16 * random() })));
    start();
  }
  fog.addEventListener('load', start, { once: true });
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 120); }, { passive: true });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) resize();
    }).observe(canvas);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      start();
    }).observe(canvas);
  }
  document.addEventListener('visibilitychange', start);
  reduce.addEventListener('change', start);
  resize();
})();
