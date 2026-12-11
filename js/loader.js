window.KIN_LOADER = (function () {
  const num = document.getElementById('loaderNum');
  const bar = document.getElementById('loaderBar');
  const el = document.getElementById('loader');
  let shown = 0, target = 0;
  const set = (p) => { target = Math.max(target, p); };
  function frame() {
    shown += (target - shown) * 0.12;
    if (target >= 1 && shown > 0.995) shown = 1;
    num.textContent = Math.round(shown * 100);
    bar.style.transform = 'scaleX(' + shown + ')';
    if (shown < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  KIN_LOAD.onProgress((p) => set(p * 0.6));
  const preload = KIN.images.map((src) => new Promise((ok) => {
    const im = new Image();
    im.onload = im.onerror = () => { set(0.6 + 0.4 * (++preload.n / KIN.images.length)); ok(); };
    im.src = src;
  }));
  preload.n = 0;
  async function finish() {
    await Promise.all([KIN_LOAD.promise, ...preload]);
    set(1);
    await new Promise((r) => setTimeout(r, 650));
    el.classList.add('done');
    document.body.classList.remove('is-loading');
    setTimeout(() => el.remove(), 1100);
  }
  return { finish };
})();
