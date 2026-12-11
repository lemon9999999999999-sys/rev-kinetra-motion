window.initHero = function () {
  const title = $('#heroTitle');
  let n = 0;
  $$('[data-split]', title).forEach((el) => {
    const txt = el.textContent;
    el.textContent = '';
    [...txt].forEach((c) => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c === ' ' ? '\u00a0' : c;
      s.style.setProperty('--i', n++);
      s.style.setProperty('--w', '100%');
      el.appendChild(s);
    });
  });
  setTimeout(() => title.classList.add('in'), 150);
  setTimeout(() => title.classList.add('live'), 150 + n * 40 + 1200);

  // letters swell/shrink in width depending on pointer distance
  const chars = $$('.ch', title);
  let px = -9999, py = -9999, t = 0;
  addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; });
  addEventListener('pointerleave', () => { px = py = -9999; });
  const { minWidth, maxWidth, reach } = KIN.title;
  (function loop() {
    t += 0.016;
    chars.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
      const near = clamp(1 - d / reach, 0, 1);
      const idle = KIN.isTouch || px < -999 ? (Math.sin(t * 1.4 + i * 0.55) + 1) / 2 * 0.55 : 0;
      const k = Math.max(near, idle);
      c.style.setProperty('--w', (minWidth + (maxWidth - minWidth) * k).toFixed(1) + '%');
      c.style.setProperty('--wt', (700 + 150 * k).toFixed(0));
    });
    requestAnimationFrame(loop);
  })();

  // 3D ring of cards
  const ring = $('#ring'), wrap = $('#ringWrap');
  const count = KIN.ring.count;
  const mobile = innerWidth < 700;
  const R = mobile ? KIN.ring.radiusMobile : KIN.ring.radiusDesktop;
  const cw = mobile ? 120 : 210;
  ring.style.setProperty('--cw', cw + 'px');
  for (let i = 0; i < count; i++) {
    const d = document.createElement('div');
    d.className = 'card3d';
    d.style.transform = 'rotateY(' + (360 / count) * i + 'deg) translateZ(' + R + 'px)';
    d.innerHTML = '<img alt="" src="' + KIN.images[i % KIN.images.length] + '" loading="eager">';
    ring.appendChild(d);
  }
  let angle = 0, vel = 0, drag = false, lx = 0, scrollAdd = 0;
  wrap.style.touchAction = 'pan-y';
  wrap.addEventListener('pointerdown', (e) => { drag = true; lx = e.clientX; });
  addEventListener('pointerup', () => { drag = false; });
  addEventListener('pointermove', (e) => { if (drag) { vel = (e.clientX - lx) * 0.22; lx = e.clientX; } });
  addEventListener('scroll', () => { scrollAdd = scrollY * 0.08; }, { passive: true });
  (function spin() {
    if (!drag) vel = lerp(vel, KIN.reduce ? 0 : KIN.ring.spin * 8, 0.04);
    angle += vel * 0.12;
    const tilt = -8 + Math.sin(angle * 0.02) * 2;
    ring.style.transform = 'translateZ(-' + R + 'px) rotateX(' + tilt + 'deg) rotateY(' + (angle + scrollAdd) + 'deg)';
    requestAnimationFrame(spin);
  })();
};
