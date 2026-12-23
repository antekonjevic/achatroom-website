// Scroll story: the picture follows the step being read.
// Each element inside the stage says which states it is shown in (data-from / data-to).
//
// Three layouts, chosen by window width (see story.css):
//   wide    - a phone on each side and the words between them. The picture is pinned
//             while the page scrolls past .track; each step's words fade in and out.
//   stacked - the picture sticks to the top and the steps scroll under it.
//   beside  - a phone held sideways: stacked, but with the picture left of the steps.
(() => {
  const story = document.querySelector('.story');
  if (!story) return;
  const grid = story.querySelector('.story-grid');
  const wrap = story.querySelector('.stage-wrap');
  const stage = story.querySelector('.stage');
  const inner = stage.querySelector('.stage-inner');
  const track = story.querySelector('.track');
  const steps = [...story.querySelectorAll('.step')];
  const stepsBox = story.querySelector('.steps');
  const railBox = story.querySelector('.rail');
  const rail = railBox.querySelector('i');
  const pips = [...stage.querySelectorAll('.pips i')];
  const wide = matchMedia('(min-width: 1000px)');
  const beside = matchMedia('(max-width: 999px) and (max-height: 520px) and (orientation: landscape)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // The drawing has a fixed size in each layout and is scaled to fit.
  const SIZE = { wide: [1200, 680], stacked: [680, 660] };
  // Wide layout: the share of a step spent fading its words in (and out), and how far
  // they travel while doing so, in drawing pixels.
  const EDGE = 0.14, RISE = 28;

  // Every state of the picture, in order. A step is split into phases by how far
  // through it the reader has scrolled.
  const ORDER = ['0a', '1a', '1b', '2a', '2b', '3a', '3b', '3c', '3d', '4a', '4b', '5a', '5b', '5c'];
  const PHASES = [
    [[1, '0a']],
    [[0.5, '1a'], [1, '1b']],
    [[0.55, '2a'], [1, '2b']],
    [[0.25, '3a'], [0.5, '3b'], [0.75, '3c'], [1, '3d']],
    [[0.6, '4a'], [1, '4b']],
    [[0.3, '5a'], [0.8, '5b'], [1, '5c']],
  ];
  const MINUTES = { '2b': 60, '3a': 59, '3b': 57, '3c': 55, '3d': 52, '4a': 49, '4b': 48, '5a': 47, '5b': 47 };

  const parts = [...stage.querySelectorAll('[data-from]')].map((el) => ({
    el,
    from: ORDER.indexOf(el.dataset.from),
    to: ORDER.indexOf(el.dataset.to || el.dataset.from),
  }));
  const minuteLabels = [...stage.querySelectorAll('[data-mins]')];

  let scale = 1, pinTop = 64, railTop = 0, railLength = 1;

  function fit() {
    const [W, H] = wide.matches ? SIZE.wide : SIZE.stacked;
    // The drawing is as wide as the page's column, like every other section.
    const availW = wide.matches || beside.matches ? wrap.clientWidth : stepsBox.offsetWidth;
    const availH = wide.matches ? wrap.clientHeight - 24 : beside.matches ? wrap.clientHeight - 10 : innerHeight * 0.46;
    scale = Math.max(0.3, Math.min(availW / W, availH / H, wide.matches ? 1.5 : 1.1));
    inner.style.transform = `scale(${scale})`;
    stage.style.width = `${W * scale}px`;
    stage.style.height = `${H * scale}px`;
    story.style.setProperty('--k', scale.toFixed(4));
    pinTop = parseFloat(getComputedStyle(wrap).top) || 0;
    if (wide.matches) return;
    for (const s of steps) { s.style.opacity = ''; s.style.transform = ''; }
    // The progress line runs from the first step's dot to the last one's.
    const centre = (s) => s.offsetTop + s.offsetHeight / 2;
    railTop = centre(steps[0]);
    railLength = Math.max(1, centre(steps[steps.length - 1]) - railTop);
    railBox.style.top = `${railTop}px`;
    railBox.style.height = `${railLength}px`;
  }

  // Stacked layout: the line on screen that decides which step is being read.
  function focusLine() {
    if (beside.matches) return innerHeight * 0.58;
    const bottom = wrap.getBoundingClientRect().bottom;
    return bottom + (innerHeight - bottom) * 0.45;
  }

  // How much of the page has to scroll by for the whole story, in the wide layout.
  const trackSpan = () => Math.max(1, track.offsetHeight - wrap.offsetHeight);

  // Where the reader is, counted in steps: 2.5 is half way through the third step.
  // Below 0 before the story, steps.length or more after it.
  function position() {
    if (wide.matches) {
      return ((pinTop - grid.getBoundingClientRect().top) / trackSpan()) * steps.length;
    }
    const f = focusLine();
    const first = steps[0].getBoundingClientRect();
    const last = steps[steps.length - 1].getBoundingClientRect();
    if (f <= first.top) return -1;
    if (f >= last.bottom) return steps.length;
    for (let n = 0; n < steps.length; n++) {
      const r = steps[n].getBoundingClientRect();
      if (f >= r.top && f < r.bottom) return n + (f - r.top) / r.height;
    }
    return 0;
  }

  const smooth = (x) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };

  // Wide layout: one step's words are on screen at a time. They rise in at the start
  // of their step and rise out at its end; the first and last simply stay.
  function placeWords(p) {
    const last = steps.length - 1;
    const rise = calm.matches ? 0 : RISE * scale;
    steps.forEach((s, n) => {
      const u = p - n;
      const coming = n === 0 ? 1 : smooth(u / EDGE);
      const going = n === last ? 1 : smooth((1 - u) / EDGE);
      s.style.opacity = Math.min(coming, going).toFixed(3);
      s.style.transform = `translateY(${((1 - coming) * rise - (1 - going) * rise).toFixed(1)}px)`;
    });
  }

  let shown = '';
  function update() {
    const p = position();
    const q = Math.min(steps.length - 1e-6, Math.max(0, p));
    const i = Math.floor(q), t = q - i;
    const state = PHASES[i].find(([upTo]) => t <= upTo)[1];

    steps.forEach((s, n) => {
      s.classList.toggle('active', n === i);
      s.classList.toggle('done', n < i);
    });
    if (wide.matches) {
      placeWords(p);
      pips.forEach((el, n) => {
        el.classList.toggle('active', n === i);
        el.style.setProperty('--t', n < i ? '1' : n === i ? t.toFixed(3) : '0');
      });
    } else {
      const along = (focusLine() - stepsBox.getBoundingClientRect().top - railTop) / railLength;
      rail.style.transform = `scaleY(${Math.min(1, Math.max(0, along))})`;
    }

    // How far the messages have dissolved: 0 at the start of 5b, 1 at its end.
    stage.style.setProperty('--d', i === steps.length - 1 ? Math.min(1, Math.max(0, (t - 0.3) / 0.5)).toFixed(3) : '0');
    if (state === shown) return;
    shown = state;
    stage.dataset.state = state;
    const at = ORDER.indexOf(state);
    for (const part of parts) part.el.classList.toggle('on', at >= part.from && at <= part.to);
    if (MINUTES[state]) for (const el of minuteLabels) el.textContent = MINUTES[state];
  }

  let queued = false;
  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  }
  const refit = () => { fit(); update(); };

  refit();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', refit);
  addEventListener('load', refit);

  // For checking a state without scrolling by hand: index.html?at=3.5 opens at
  // step 3, half way through; &scheme=light or dark forces the colour scheme.
  const query = new URLSearchParams(location.search);
  if (query.get('scheme')) document.documentElement.style.colorScheme = query.get('scheme');
  const at = Number(query.get('at'));
  if (at) {
    const n = Math.min(steps.length, Math.max(1, Math.floor(at))) - 1;
    const t = at % 1;
    if (wide.matches) {
      // Here ?at=0.5 and ?at=7.2 also work: just before and just after the story.
      scrollTo(0, scrollY + grid.getBoundingClientRect().top - pinTop + trackSpan() * ((at - 1) / steps.length));
    } else {
      // Three passes: the focus line moves once the picture is pinned.
      for (let pass = 0; pass < 3; pass++) {
        const r = steps[n].getBoundingClientRect();
        scrollTo(0, scrollY + r.top + r.height * t - focusLine());
      }
    }
    update();
  }
})();
