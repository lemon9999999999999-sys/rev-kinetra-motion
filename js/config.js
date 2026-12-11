window.KIN = {
  images: ['img/c1.jpg','img/c2.jpg','img/c3.jpg','img/c4.jpg','img/c5.jpg','img/c6.jpg','img/c7.jpg','img/c8.jpg'],
  ring: { count: 14, radiusDesktop: 620, radiusMobile: 330, spin: 0.06 },
  title: { minWidth: 75, maxWidth: 124, reach: 240 },
  pricing: { monthly: 15, yearlyDiscount: 0.33 },
  presets: ['ring', 'carousel', 'grid', 'roll', 'field', 'reveal', 'trail'],
  isTouch: matchMedia('(hover:none)').matches,
  reduce: matchMedia('(prefers-reduced-motion:reduce)').matches
};
window.$ = (s, r = document) => r.querySelector(s);
window.$$ = (s, r = document) => [...r.querySelectorAll(s)];
window.clamp = (v, a, b) => Math.min(b, Math.max(a, v));
window.lerp = (a, b, t) => a + (b - a) * t;
