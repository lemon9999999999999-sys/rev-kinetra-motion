window.initNav = function () {
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  let lastY = 0;
  const close = () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  burger.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('a', menu).forEach((a) => a.addEventListener('click', close));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  const bar = $('#progress i');
  addEventListener('scroll', () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('solid', y > 40);
    nav.classList.toggle('hide', y > lastY && y > 500 && !menu.classList.contains('open'));
    lastY = y;
    bar.style.transform = 'scaleX(' + clamp(y / max, 0, 1) + ')';
  }, { passive: true });
  // custom cursor
  const cur = $('#cursor');
  if (cur && !KIN.isTouch) {
    let x = 0, y = 0, tx = 0, ty = 0;
    addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; });
    (function loop() {
      x = lerp(x, tx, 0.22); y = lerp(y, ty, 0.22);
      cur.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', (e) => {
      cur.classList.toggle('big', !!e.target.closest('a,button,input,.tab'));
    });
  }
};
