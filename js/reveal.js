window.initReveal = function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach((el) => io.observe(el));

  // sticky steps: highlight the step closest to the viewport centre
  const steps = $$('.step');
  if (steps.length) {
    const shots = $$('.shot');
    const sio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const idx = steps.indexOf(e.target);
        steps.forEach((s, i) => s.classList.toggle('on', i === idx));
        shots.forEach((s, i) => s.classList.toggle('on', i === idx));
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach((s) => sio.observe(s));
  }

  // count-up numbers
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, to = parseFloat(el.dataset.count), suffix = el.dataset.suffix || '';
      const t0 = performance.now();
      (function tick(now) {
        const p = clamp((now - t0) / 1600, 0, 1), v = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(to * v).toLocaleString('en-US') + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$('[data-count]').forEach((el) => cio.observe(el));
};
