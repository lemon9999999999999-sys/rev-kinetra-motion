window.initAgent = function () {
  const body = $('#termBody'), term = $('#term');
  if (!body) return;
  const script = [
    ['c', '> brief: 15s launch film, minimal, two products'],
    ['d', 'kinetra.list_presets(category="rings")'],
    ['o', '  found 38 presets'],
    ['d', 'kinetra.add_shot(preset="ring-orbit-07")'],
    ['d', 'kinetra.swap_media(shot=1, files=6)'],
    ['d', 'kinetra.add_type("Spring Drop", font="Grotesk")'],
    ['d', 'kinetra.add_shot(preset="grid-wave-12")'],
    ['d', 'kinetra.set_transition(1, 2, "push")'],
    ['o', '  timeline: 2 shots · 15.0s'],
    ['k', '✓ ready for your review'],
  ];
  let started = false;
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  async function play() {
    for (;;) {
      body.innerHTML = '';
      for (const [kind, line] of script) {
        const row = document.createElement('span');
        row.className = 'ln ' + kind;
        body.appendChild(row);
        for (let i = 1; i <= line.length; i++) {
          row.innerHTML = esc(line.slice(0, i)) + '<u></u>';
          await new Promise((r) => setTimeout(r, kind === 'o' ? 4 : 16));
        }
        row.innerHTML = esc(line);
        await new Promise((r) => setTimeout(r, kind === 'c' ? 700 : 280));
      }
      await new Promise((r) => setTimeout(r, 3500));
    }
  }
  new IntersectionObserver((es, o) => {
    if (es[0].isIntersecting && !started) { started = true; play(); o.disconnect(); }
  }, { threshold: 0.3 }).observe(term);
};
