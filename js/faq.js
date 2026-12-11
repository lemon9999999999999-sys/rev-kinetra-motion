window.initFaq = function () {
  const acc = $('#acc');
  if (!acc) return;
  const all = $$('details', acc);
  all.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) all.forEach((o) => { if (o !== d) o.open = false; });
  }));
};
