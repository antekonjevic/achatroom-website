// The home page's door, and the panic-wipe button that puts the lights out.
(() => {
  const set = document.querySelector('.set');
  if (!set) return;
  const scene = set.parentElement;
  const $ = (s) => set.querySelector(s);
  const talk = [...set.querySelectorAll('.talk span')];
  const between = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
  const smooth = (x) => x * x * (3 - 2 * x);

  // p runs 0..1 while the scene is pinned: messages arrive, the two leave, the door shuts.
  function update() {
    const p = between(-scene.getBoundingClientRect().top, 0, scene.offsetHeight - set.offsetHeight);
    set.style.setProperty('--c', smooth(between(p, 0.4, 0.72)).toFixed(4));
    set.style.setProperty('--l', (1 - between(p, 0.56, 0.75)).toFixed(3));
    set.style.setProperty('--p', (1 - between(p, 0.33, 0.45)).toFixed(3));
    talk.forEach((el, n) => {
      const gone = p > 0.33 + n * 0.015;
      el.classList.toggle('on', p >= [0, 0.07, 0.15][n] && !gone);
      el.classList.toggle('gone', gone);
    });
    $('.say-1').classList.toggle('off', p > 0.48);
    $('.say-2').classList.toggle('off', p > 0.53);
    $('.say-3').classList.toggle('off', p < 0.7);
    $('.payoff').classList.toggle('off', p < 0.74);
    $('.intro').classList.toggle('off', p > 0.3);
    $('.enter').classList.toggle('off', p > 0.2);
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();

  // Hold for 3 seconds: the page goes dark, then comes back.
  const hold = document.querySelector('.wipe-try');
  if (!hold) return;
  const root = document.documentElement;
  let since = 0, frame = 0;
  const stop = () => { since = 0; cancelAnimationFrame(frame); hold.style.setProperty('--held', '0%'); };
  const step = () => {
    const done = (performance.now() - since) / 3000;
    hold.style.setProperty('--held', `${Math.min(100, done * 100)}%`);
    if (done < 1) { frame = requestAnimationFrame(step); return; }
    stop();
    root.classList.add('wiped');
    setTimeout(() => root.classList.remove('wiped'), 2400);
  };
  const start = () => { if (!since && !root.classList.contains('wiped')) { since = performance.now(); step(); } };
  hold.addEventListener('pointerdown', start);
  hold.addEventListener('contextmenu', (e) => e.preventDefault());
  for (const e of ['pointerup', 'pointerleave', 'pointercancel', 'keyup', 'blur']) hold.addEventListener(e, stop);
  hold.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); start(); } });
})();
