window.initDistort = function () {
  const range = $('#amount'), out = $('#amountOut'), pic = $('#distortPic');
  const map = $('#warpMap'), noise = $('#warpNoise');
  if (!range) return;
  let target = 0, cur = 0, t = 0;
  range.addEventListener('input', () => { target = +range.value; out.textContent = range.value + '%'; });
  (function loop() {
    t += 0.012;
    cur = lerp(cur, target, 0.12);
    const k = cur / 100;
    map.setAttribute('scale', (k * 150).toFixed(1));
    noise.setAttribute('baseFrequency', (0.006 + k * 0.01).toFixed(4) + ' ' + (0.012 + Math.sin(t) * 0.004 + k * 0.012).toFixed(4));
    pic.style.filter = k > 0.01 ? 'url(#warp) saturate(' + (1 + k * 0.6) + ')' : 'none';
    pic.style.transform = 'scale(' + (1 + k * 0.12) + ') rotate(' + (k * 2.5) + 'deg)';
    requestAnimationFrame(loop);
  })();
  $$('button', $('#swatch')).forEach((b) => b.addEventListener('click', () => {
    $$('button', $('#swatch')).forEach((x) => x.classList.toggle('on', x === b));
    pic.src = b.dataset.src;
  }));
};
