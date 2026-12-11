window.initPricing = function () {
  const bill = $('#bill'), price = $('#proPrice'), per = $('#proPer');
  if (!bill) return;
  const m = KIN.pricing.monthly, y = +(m * (1 - KIN.pricing.yearlyDiscount)).toFixed(2);
  let shown = m;
  function animateTo(v) {
    const from = shown, t0 = performance.now();
    (function tick(now) {
      const p = clamp((now - t0) / 600, 0, 1), e = 1 - Math.pow(1 - p, 3);
      shown = from + (v - from) * e;
      price.textContent = '$' + (Number.isInteger(v) ? Math.round(shown) : shown.toFixed(2));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  $$('button', bill).forEach((b) => b.addEventListener('click', () => {
    $$('button', bill).forEach((x) => x.classList.toggle('on', x === b));
    bill.dataset.mode = b.dataset.p;
    const yearly = b.dataset.p === 'y';
    animateTo(yearly ? y : m);
    per.textContent = yearly ? '/ month · billed yearly' : '/ month · billed monthly';
  }));
};
