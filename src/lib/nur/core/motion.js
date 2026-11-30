// Motion primitives shared by every figure and the companion: one frame loop
// for the whole page, a spring, scroll scheduling, and the reduced-motion
// switch that everything animated must consult.

const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = motionQuery.matches;
const reducedListeners = new Set();
motionQuery.addEventListener('change', (e) => {
  reduced = e.matches;
  reducedListeners.forEach((fn) => fn(reduced));
});

export const prefersReducedMotion = () => reduced;
export function onReducedMotionChange(fn) {
  reducedListeners.add(fn);
  return () => reducedListeners.delete(fn);
}

// ── frame loop ──────────────────────────────────────────────────────────────
// Subscribers get (dt seconds, now ms) and return false to unsubscribe. The
// loop only runs while someone needs a frame; browsers already pause
// animation frames in background tabs, and dt is capped so a tab coming back
// does not jump.
const frameSubs = new Set();
let rafId = 0;
let lastFrame = 0;

function frame(now) {
  const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 1 / 60;
  lastFrame = now;
  for (const fn of [...frameSubs]) {
    if (fn(dt, now) === false) frameSubs.delete(fn);
  }
  if (frameSubs.size) {
    rafId = requestAnimationFrame(frame);
  } else {
    rafId = 0;
    lastFrame = 0;
  }
}

export function tick(fn) {
  frameSubs.add(fn);
  if (!rafId) rafId = requestAnimationFrame(frame);
  return () => frameSubs.delete(fn);
}

// ── scroll + resize, batched to one callback per frame ──────────────────────
const scrollSubs = new Set();
let scrollQueued = false;
function flushScroll() {
  scrollQueued = false;
  scrollSubs.forEach((fn) => fn());
}
function queueScroll() {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(flushScroll);
  }
}
addEventListener('scroll', queueScroll, { passive: true });
addEventListener('resize', queueScroll, { passive: true });

export function onScroll(fn) {
  scrollSubs.add(fn);
  fn();
  return () => scrollSubs.delete(fn);
}

// Resize observation with the callback deferred to the next frame, so a
// burst of layout changes renders once.
export function onResize(el, fn) {
  let queued = false;
  let lastW = -1;
  let lastH = -1;
  const ro = new ResizeObserver((entries) => {
    const box = entries[0].contentRect;
    if (Math.round(box.width) === lastW && Math.round(box.height) === lastH) return;
    lastW = Math.round(box.width);
    lastH = Math.round(box.height);
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      fn(lastW, lastH);
    });
  });
  ro.observe(el);
  return () => ro.disconnect();
}

// Runs fn(true/false) as el enters or leaves the viewport (plus a margin).
export function whileVisible(el, fn, margin = '120px') {
  const io = new IntersectionObserver((entries) => fn(entries[entries.length - 1].isIntersecting), {
    rootMargin: `${margin} 0px`,
  });
  io.observe(el);
  return () => io.disconnect();
}

// ── a damped spring (semi-implicit Euler with fixed sub-steps) ─────────────
export class Spring {
  constructor(value = 0, { stiffness = 170, damping = 26, mass = 1, precision = 0.0005 } = {}) {
    this.x = value;
    this.v = 0;
    this.target = value;
    this.k = stiffness;
    this.c = damping;
    this.m = mass;
    this.precision = precision;
  }
  get settled() {
    return Math.abs(this.v) < this.precision && Math.abs(this.x - this.target) < this.precision;
  }
  step(dt) {
    const n = Math.max(1, Math.ceil(dt * 240));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      const a = (-this.k * (this.x - this.target) - this.c * this.v) / this.m;
      this.v += a * h;
      this.x += this.v * h;
    }
    if (this.settled) {
      this.x = this.target;
      this.v = 0;
    }
    return this.x;
  }
  snap(value = this.target) {
    this.x = this.target = value;
    this.v = 0;
  }
  kick(velocity) {
    this.v += velocity;
  }
}

// ── small maths ─────────────────────────────────────────────────────────────
export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const remap = (v, a, b) => clamp((v - a) / (b - a));
export const smooth = (t) => t * t * (3 - 2 * t);
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
