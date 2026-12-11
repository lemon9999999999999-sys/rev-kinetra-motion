window.KIN_LOAD = (function () {
  const nodes = [...document.querySelectorAll('[data-include]')];
  let done = 0;
  const total = nodes.length;
  const listeners = [];
  const promise = Promise.all(nodes.map(async (n) => {
    try {
      const res = await fetch(n.dataset.include);
      n.outerHTML = await res.text();
    } catch (e) {
      console.warn('include failed', n.dataset.include, e);
    }
    done++;
    listeners.forEach((fn) => fn(done / total));
  }));
  return { promise, onProgress: (fn) => listeners.push(fn), total };
})();
