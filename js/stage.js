window.initStage = function () {
  const view = $('#stageView'), stage = $('#stage'), nameEl = $('#stageName');
  const N = 12, imgs = KIN.images;
  const cards = [];
  for (let i = 0; i < N; i++) {
    const el = document.createElement('div');
    el.className = 'sc';
    el.innerHTML = '<img alt="Preset frame ' + (i + 1) + '" src="' + imgs[i % imgs.length] + '">';
    view.appendChild(el);
    cards.push({ el, s: { x: 0, y: 0, z: -800, rx: 0, ry: 0, rz: 0, sc: .4, o: 0 }, seed: [Math.sin(i * 91.7) , Math.cos(i * 37.3), Math.sin(i * 12.9 + 1)] });
  }
  let mode = 'ring', drag = false, lx = 0, vel = 0, pos = 0, mx = 0, my = 0, tmx = 0, tmy = 0, t = 0;
  const names = { ring: 'Ring / 12 frames', carousel: 'Carousel / infinite', grid: 'Grid / depth wave', roll: 'Roll / cylinder', field: 'Field / parallax' };

  const modes = {
    ring(i) {
      const th = ((i / N) * 360 + pos * 0.5) * Math.PI / 180, R = Math.min(stage.clientWidth * 0.6, 560);
      const deg = ((th * 180 / Math.PI + 180) % 360 + 360) % 360 - 180;
      return { x: Math.sin(th) * R, y: my * -20, z: Math.cos(th) * R - R, ry: deg, rx: 0, rz: 0, sc: 1, o: 1 };
    },
    carousel(i) {
      const gap = Math.min(stage.clientWidth * 0.34, 300);
      let d = ((i - pos / 90) % N + N * 1.5) % N - N / 2;
      return { x: d * gap, y: 0, z: -Math.abs(d) * 70, ry: -d * 18, rx: 0, rz: 0, sc: 1.25 - Math.min(Math.abs(d), 3) * 0.12, o: Math.abs(d) > 3.4 ? 0 : 1 };
    },
    grid(i) {
      const cols = innerWidth < 700 ? 3 : 4, rows = Math.ceil(N / cols);
      const cw = Math.min(stage.clientWidth / (cols + 0.6), 190), gx = cw * 1.12, gy = cw * 1.5;
      const cx = (i % cols - (cols - 1) / 2) * gx, cy = (Math.floor(i / cols) - (rows - 1) / 2) * gy;
      const d = Math.hypot(cx - mx * stage.clientWidth * 0.5, cy - my * stage.clientHeight * 0.5);
      const k = Math.max(0, 1 - d / 320);
      return { x: cx, y: cy + Math.sin(t * 1.5 + i) * 6, z: k * 160, ry: mx * 14, rx: -my * 14, rz: 0, sc: 0.78 + k * 0.28, o: 1 };
    },
    roll(i) {
      const th = ((i / N) * 360 + pos * 0.6) * Math.PI / 180, R = Math.min(stage.clientHeight * 0.95, 560);
      const deg = ((th * 180 / Math.PI + 180) % 360 + 360) % 360 - 180;
      return { x: mx * 40, y: Math.sin(th) * R * 0.7, z: Math.cos(th) * R - R, rx: -deg, ry: 0, rz: 0, sc: 1, o: 1 };
    },
    field(i) {
      const [a, b, c] = cards[i].seed, depth = ((c + 1) / 2 + pos * 0.0012 + 10) % 1;
      const z = -1400 + depth * 1500;
      return { x: a * stage.clientWidth * 0.55 - mx * 90 * depth, y: b * stage.clientHeight * 0.5 - my * 70 * depth, z, rx: 0, ry: a * 20, rz: a * 6, sc: 1, o: clamp(Math.min(depth * 6, (1 - depth) * 5), 0, 1) };
    }
  };

  function frame() {
    t += 0.016;
    mx = lerp(mx, tmx, 0.08); my = lerp(my, tmy, 0.08);
    if (!drag) { vel = lerp(vel, 0, 0.05); }
    const auto = KIN.reduce ? 0 : (mode === 'field' ? 2.2 : 0.5);
    pos += vel + auto;
    cards.forEach((c, i) => {
      const g = modes[mode](i), s = c.s, k = 0.1;
      for (const key in g) s[key] = lerp(s[key], g[key], k);
      c.el.style.opacity = s.o.toFixed(3);
      c.el.style.transform = 'translate3d(' + s.x.toFixed(1) + 'px,' + s.y.toFixed(1) + 'px,' + s.z.toFixed(1) + 'px) rotateX(' + s.rx.toFixed(1) + 'deg) rotateY(' + s.ry.toFixed(1) + 'deg) rotateZ(' + s.rz.toFixed(1) + 'deg) scale(' + s.sc.toFixed(3) + ')';
      c.el.style.zIndex = Math.round(1000 + s.z);
    });
    requestAnimationFrame(frame);
  }
  const w = () => Math.min(stage.clientWidth * 0.22, 190);
  const setW = () => view.style.setProperty('--w', Math.max(w(), 110) + 'px');
  setW(); addEventListener('resize', setW);

  stage.addEventListener('pointerdown', (e) => { drag = true; lx = e.clientX; });
  addEventListener('pointerup', () => { drag = false; });
  addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    tmx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    tmy = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    if (drag) { vel = (e.clientX - lx) * 0.9; lx = e.clientX; }
  });
  addEventListener('wheel', (e) => {
    const r = stage.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) vel += e.deltaY * 0.01;
  }, { passive: true });

  $$('.tab', $('#tabs')).forEach((b) => b.addEventListener('click', () => {
    $$('.tab', $('#tabs')).forEach((x) => x.classList.toggle('on', x === b));
    mode = b.dataset.mode; nameEl.textContent = names[mode]; pos = 0;
  }));
  requestAnimationFrame(frame);
};
