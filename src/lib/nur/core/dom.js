// DOM helpers, a deterministic random source, and the page's signal bus.

export const SVG_NS = 'http://www.w3.org/2000/svg';

// h('div', { class: 'x', onclick: fn }, child, 'text') → HTMLElement
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  setAttrs(el, attrs);
  for (const child of children.flat()) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

// s('path', { d: '…' }, parent) → SVGElement (appended when parent given)
export function s(tag, attrs = {}, parent) {
  const el = document.createElementNS(SVG_NS, tag);
  setAttrs(el, attrs);
  if (parent) parent.append(el);
  return el;
}

function setAttrs(el, attrs) {
  for (const [key, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2), value);
    } else if (key === 'text') {
      el.textContent = value;
    } else {
      el.setAttribute(key, value === true ? '' : value);
    }
  }
}

export function clear(el) {
  while (el.firstChild) el.firstChild.remove();
  return el;
}

// ── seeded randomness, so every drawing is identical on every visit ────────
export function hash(str) {
  let x = 2166136261;
  for (let i = 0; i < str.length; i++) {
    x ^= str.charCodeAt(i);
    x = Math.imul(x, 16777619);
  }
  return x >>> 0;
}

export function rng(seed) {
  let a = typeof seed === 'string' ? hash(seed) : seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── signal bus: figures tell the companion what just happened ──────────────
// kinds: look · startle · nod · happy · meh · watch · unwatch
export function signal(kind, target, extra = {}) {
  document.dispatchEvent(new CustomEvent('memo:signal', { detail: { kind, target, ...extra } }));
}

export function onSignal(fn) {
  const handler = (e) => fn(e.detail);
  document.addEventListener('memo:signal', handler);
  return () => document.removeEventListener('memo:signal', handler);
}

// ── formatting ─────────────────────────────────────────────────────────────
export function formatTime(t) {
  const clamped = Math.max(0, t);
  const m = Math.floor(clamped / 60);
  const sec = clamped - m * 60;
  return `${String(m).padStart(2, '0')}:${sec.toFixed(1).padStart(4, '0')}`;
}

// A segmented control (radio-like buttons) with arrow-key movement.
export function segmented(options, value, onChange, label) {
  const group = h('div', { class: 'segctl', role: 'radiogroup', 'aria-label': label });
  const buttons = options.map((opt) =>
    h(
      'button',
      {
        type: 'button',
        class: 'segctl__btn',
        role: 'radio',
        'data-value': opt.value,
        'aria-checked': String(opt.value === value),
        tabindex: opt.value === value ? '0' : '-1',
        onclick: () => select(opt.value, true),
      },
      opt.label,
    ),
  );
  group.append(...buttons);
  group.addEventListener('keydown', (e) => {
    const i = buttons.indexOf(document.activeElement);
    if (i < 0) return;
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = buttons[(i + step + buttons.length) % buttons.length];
    next.focus();
    select(next.dataset.value, true);
  });
  function select(v, fire) {
    buttons.forEach((b) => {
      const on = b.dataset.value === String(v);
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    if (fire) onChange(v);
  }
  group.set = (v) => select(v, false);
  return group;
}
