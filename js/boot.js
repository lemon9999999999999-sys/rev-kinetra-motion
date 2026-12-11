(async function () {
  await KIN_LOAD.promise;
  const steps = [window.initNav, window.initHero, window.initStage, window.initReveal,
    window.initDistort, window.initAgent, window.initPricing, window.initFaq];
  steps.forEach((fn) => {
    try { if (fn) fn(); } catch (e) { console.error('init failed', fn && fn.name, e); }
  });
  await KIN_LOADER.finish();
})();
