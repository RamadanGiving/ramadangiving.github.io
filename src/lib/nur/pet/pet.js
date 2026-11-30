// The companion: a small creature that keeps the reader company.
//
// On wide screens it roams the margins: it drifts up and down the left and
// right sides of the page, rests where there is room, and now and then dips
// under the bottom of the screen to come up on the other side. It never
// settles on text or a figure; when content scrolls under it, it moves. On
// narrow screens it stands in full view in a bottom corner, on top of Nur's
// dock when there is one, and switches corners now and then.
//
// It breathes, blinks, glances at figures, follows the pointer with its eyes,
// has the odd thought, nods while you read, reacts to what figures do (they
// call signal() in core/dom.js), and falls asleep when nobody is around.
//
// It is also a toy: pick it up and it wobbles after the pointer; throw it and
// it floats off and bounces off the edges of the screen (hard enough and it is
// dizzy). Stroke it and it purrs; wiggle the pointer over it and it giggles.
// Double-click (or double-tap) sends it back to roaming.
//
// It is also Nur's body. When Nur is on (nur/guide.js), the controller
// returned by mountPet() holds it on the login card while Nur welcomes the
// reader, bounces gently with Nur's voice (the drawing itself never changes),
// shows Nur's words in a speech bubble and stays in view while it talks,
// offers answers to tap in that bubble when Nur asks something, shows when it
// is listening or muted, and hands double-taps to the guide.
//
// On Ramadan Giving there is no text column to roam beside, so it floats
// (the `float` option): along the two sides of the screen, as far in as the
// page's own gutter, resting where it covers no words and nothing to tap, and
// drifting off when the page scrolls some under it. To change sides it sinks
// under the bottom of the screen and comes up on the other one. On a phone it
// keeps to the bottom of the screen.
//
// The drawing is the platform's own pet (skin-svg.js over drawing.js, built
// from packages/ui); this file only decides where the companion is, where it
// looks and how it feels.

import { tick, Spring, prefersReducedMotion, onReducedMotionChange, onScroll, clamp, easeInOut } from '../core/motion.js';
import { h, clear, onSignal } from '../core/dom.js';
import { createSvgSkin } from './skin-svg.js';

const KEY_ON = 'rg.nur.companion';
const PHRASES = ['salam!', 'hi!', 'oh!', 'hm?', 'yes?', '🤍'];
const THOUGHTS = ['…', 'hm', 'mm-hm', '!', 'humans for humans', 'lunch bags…', 'what if…', 'nice'];
const SLEEP_AFTER = 55; // seconds without the reader doing anything
const AIR = 2.2; // drag while floating after a throw, per second
const BOUNCE = 0.56; // restitution at the edges of the screen
const DIZZY = 1500; // px/s: an impact this hard leaves it dizzy
// Page elements that are only frames around the content: resting over their
// empty space is fine.
const CONTAINERS = 'html, body, main, article, .memo, .flow, .sec, .hero';
// Floating (Ramadan Giving): what it must not rest on, and what it would rather not.
const TAPPABLE = 'a, button, input, select, textarea, label, summary, [role="button"], [role="link"], [role="tab"], [tabindex]:not([tabindex="-1"])';
const PICTURES = 'img, picture, video, canvas, iframe, svg';
// What it would be covering: open space, a picture, words, something to tap.
const [PICTURE, WORDS, TAP] = [1, 2, 3];

const store = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage blocked: the choice lasts for this visit */
    }
  },
};

const nowSec = () => performance.now() / 1000;
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Another page can borrow it (eesi.ai/manifesto): `containers` is that page's
// frames around its content, `column` its text column, `storageKey` where the
// reader's show/hide choice is kept. The memo passes nothing.
//
// Nur for Chrome (apps/extension) borrows it onto any page, from inside a
// shadow root: there `column` and `dock` are functions returning an element or
// a rect (or null), `topbar` is null, and `storageKey` is null (the extension
// keeps the choice, not the page's own storage).
export function mountPet(
  host,
  {
    containers = CONTAINERS,
    column = '[data-text-column]',
    storageKey = KEY_ON,
    dock = '.dock',
    topbar = '.topbar',
    look = undefined,
    // Ramadan Giving: float along the sides of the screen instead of roaming a
    // text column's margins. `gutter()` is how far in the page's content starts.
    float = null,
    // What it says the first time a pointer comes over it.
    hint = 'drag me!',
  } = {},
) {
  const skin = createSvgSkin(look);
  const tilt = h('div', { class: 'pet__tilt' }, skin.el);
  const bubble = h('div', { class: 'pet__bubble', 'aria-hidden': 'true' });
  const think = h('div', { class: 'pet__think', 'aria-hidden': 'true' }, h('span', {}));
  const zzz = h('div', { class: 'pet__z', 'aria-hidden': 'true' }, h('span', {}, 'z'), h('span', {}, 'z'));
  // Nur's words as it says them (the guide announces them to screen readers),
  // and answers the reader can tap when Nur asks something.
  const speechText = h('span', { class: 'pet__speech-text', 'aria-hidden': 'true' });
  const choices = h('div', { class: 'pet__choices', role: 'group', 'aria-label': 'Answer Nur', hidden: true });
  const speech = h('div', { class: 'pet__speech' }, speechText, choices);
  // A tap on an answer is not a grab of the companion.
  for (const type of ['pointerdown', 'dblclick']) choices.addEventListener(type, (e) => e.stopPropagation());
  const body = h('div', { class: 'pet__body' }, tilt, bubble, think, zzz, speech);
  const shadow = h('div', { class: 'pet__shadow' });
  // A little stardust behind it while it floats from place to place.
  const dust = h('div', { class: 'pet__dust' });
  host.append(dust, shadow, body);

  // (x, y) is the bottom-centre of the body, in viewport pixels.
  let x = innerWidth - 80;
  let y = innerHeight + 140;
  let vx = 0;
  let vy = 0;
  // roam: drifting between resting spots · dock: corner peek (narrow screens)
  // held: being dragged · free: thrown, floating wherever it lands
  let mode = 'roam';
  let path = null; // the current trip: a quadratic curve from here to there
  let restUntil = 0;
  let freeUntil = 0;
  let nextCheck = 0;
  let corner = 'right';
  let nextCorner = nowSec() + 40;
  let nextDodge = 0; // floating: not before this, so it doesn't hop from spot to spot
  let settling = false; // floating: just let go of (the gate's card, Nur's bar), it finds a place on its own side first
  let nextDust = 0;
  let safeBottom = 0; // the phone's own bar at the bottom of the screen
  let gutter = { at: -1, px: 0 };
  let onEnabled = null;

  const lag = new Spring(0, { stiffness: 140, damping: 15 });
  const hop = new Spring(0, { stiffness: 230, damping: 14 });
  const lean = new Spring(0, { stiffness: 110, damping: 11 });
  const squash = new Spring(1, { stiffness: 300, damping: 13 });
  const lookX = new Spring(0, { stiffness: 85, damping: 14 });
  const lookY = new Spring(0, { stiffness: 85, damping: 14 });
  const blush = new Spring(0, { stiffness: 50, damping: 13 });
  const dilate = new Spring(0, { stiffness: 70, damping: 13 });
  const springs = [lag, hop, lean, squash, lookX, lookY, blush, dilate];

  const st = { mood: 'neutral', blink: 0, lookX: 0, lookY: 0, blush: 0, dilate: 0, talk: 0 };
  let size = 104;
  let stageAt = null; // () => {x, y}: where to stand while staged
  let stageSize = 0; // its size there, or 0 for one that fits the window
  let talkTarget = 0;
  let onDouble = null;
  let onTap = null; // Ramadan Giving: a tap opens the conversation
  let clock = 0;
  let lastInput = nowSec();
  let lastPlay = 0;
  let moodUntil = 0;
  let sleeping = false;
  let hovering = false;
  let hinted = false;
  let nextBlink = nowSec() + 2;
  let blinkT = -1;
  let nextGlance = nowSec() + 3;
  let nextFidget = nowSec() + 14;
  let nextThought = nowSec() + 16;
  let glance = null;
  let pointer = null;
  let focus = null;
  let focusUntil = 0;
  let watch = null;
  let scrollV = 0;
  let lastScrollY = scrollY;
  let lastScrollT = performance.now();
  let lastScrollSec = 0;
  let travelled = 0;
  let lastNod = 0;
  let sayTimer = 0;
  let thinkTimer = 0;
  let talking = false; // Nur's speech bubble is up: stay in view
  let offering = false; // answers are waiting in it: stay put
  let speechWidth = 0;
  let speechHeight = 0;
  let lastTap = 0;
  let lastDouble = 0;
  let stopTick = null;
  // Held still while the page shows a Nur of its own (see hold() below).
  let held = false;
  let grab = null;
  let rub = null;
  let enabled = !storageKey || store.get(storageKey) !== 'off';
  let reduced = prefersReducedMotion();
  const watched = new Set();

  // ── where it may go ──────────────────────────────────────────────────────
  const navH = () => (topbar ? document.querySelector(topbar)?.offsetHeight || 54 : 8);
  // A selector, or a function that returns an element or a rect.
  const box = (which) => {
    const found = typeof which === 'function' ? which() : document.querySelector(which);
    if (!found) return null;
    return typeof found.getBoundingClientRect === 'function' ? found.getBoundingClientRect() : found;
  };
  // Inside a shadow root, the page's hit test answers with the shadow's host.
  const own = (node) => host.contains(node) || node === host.getRootNode().host;

  function measure() {
    // Floating: where the page leaves a gutter it can fit in whole, it is sized to that
    // (never smaller than 76), so it floats beside the page instead of over its edge.
    if (float) gutter = { at: nowSec(), px: float.gutter ? float.gutter() || 0 : 0 };
    const fit = Math.floor((gutter.px - edgeInset() - SWAY) / (0.5 + REACH));
    size = stageAt
      ? stageSize || Math.round(clamp(Math.min(innerWidth, innerHeight) * 0.26, 120, 200))
      : float
        ? innerWidth >= 1000 ? (fit >= 76 ? Math.min(96, fit) : innerWidth >= 1280 ? 96 : 88) : innerWidth >= 640 ? 76 : 66
        : innerWidth >= 1280 ? 104 : innerWidth >= 1000 ? 96 : 76;
    host.style.setProperty('--pet-size', `${size}px`);
    // The host's bottom padding is the screen's safe area (see the stylesheet).
    safeBottom = parseFloat(getComputedStyle(host).paddingBottom) || 0;
    if (stageAt) return;
    const room = lanes().length > 0;
    if (!room && mode === 'roam') mode = 'dock';
    if (room && mode === 'dock') mode = 'roam';
  }

  // Floating: the two sides of the screen, as ranges for the bottom-centre. It
  // may come in as far as the page's own gutter is wide. On a phone it keeps
  // to the bottom of the screen, where a thumb expects it.
  const onPhone = () => innerWidth < 640;
  const edgeInset = () => (onPhone() ? 8 : 6); // from the edge of the screen to its box
  const REACH = 0.38; // how far each side of its middle its body goes, as a share of its box (the rest is air)
  const SWAY = 4; // it drifts this far from side to side where it rests
  function edges(reach = 64) {
    const phone = onPhone();
    const sec = nowSec();
    if (sec - gutter.at > 3) gutter = { at: sec, px: float.gutter ? float.gutter() || 0 : 0 };
    const inset = edgeInset() + size / 2;
    // It may come in from the edge as far as it stays clear of the page's column; where
    // the gutter is too narrow for it, it keeps to the edge.
    const slack = gutter.px - inset - size * REACH - SWAY;
    const band = phone ? 10 : slack >= 0 ? Math.min(slack, 190) : 10;
    const bottom = innerHeight - safeBottom - (phone ? 24 : 44);
    const top = navH() + 22 + size * 0.94;
    const y0 = phone ? Math.max(top, bottom - reach) : top;
    if (bottom - y0 < size * 0.5 || innerWidth < size * 2.6) return [];
    return [
      { side: 'left', x0: inset, x1: inset + band, y0, y1: bottom },
      { side: 'right', x0: innerWidth - inset - band, x1: innerWidth - inset, y0, y1: bottom },
    ];
  }

  // The margins beside the text column, as ranges for the bottom-centre.
  function lanes() {
    if (float) return edges();
    const r = box(column);
    if (!r) return [];
    // The contents only count once they are showing (past the title).
    const toc = document.querySelector('.toc');
    const tocStyle = toc && getComputedStyle(toc);
    const tocBox = tocStyle && tocStyle.display !== 'none' && tocStyle.visibility !== 'hidden' ? toc.getBoundingClientRect() : null;
    const top = navH() + 24 + size * 0.94;
    const bottom = innerHeight - 12;
    const out = [];
    const left = {
      side: 'left',
      x0: 14 + size / 2,
      x1: r.left - 20 - size / 2,
      y0: Math.max(top, tocBox && tocBox.height ? tocBox.bottom + 20 + size * 0.94 : top),
      y1: bottom,
    };
    const right = { side: 'right', x0: r.right + 28 + size / 2, x1: innerWidth - 14 - size / 2, y0: top, y1: bottom };
    for (const lane of [left, right]) if (lane.x1 >= lane.x0 && lane.y1 - lane.y0 > size * 0.6) out.push(lane);
    return out;
  }

  // Floating: what it would cover with its bottom-centre at (px, py): open
  // space (0), a PICTURE, WORDS, or something to TAP. A wrapper's padding and
  // the gaps between things are open space; a line of text counts only where
  // its letters are.
  const letters = document.createRange();
  function wordsUnder(el, l, t, r, b) {
    const hit = (q) => q.right > l && q.left < r && q.bottom > t && q.top < b;
    for (let n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType !== 3 || !n.nodeValue.trim()) continue;
      if (el.namespaceURI !== 'http://www.w3.org/1999/xhtml') return hit(el.getBoundingClientRect());
      letters.selectNodeContents(n);
      for (const q of letters.getClientRects()) if (hit(q)) return true;
    }
    return false;
  }
  function coverAt(px, py) {
    const l = px - size * REACH;
    const r = px + size * REACH;
    const t = py - size * 0.9;
    const b = Math.min(innerHeight - 2, py - 2);
    const seen = new Set();
    let cover = 0;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 4; j++) {
        const qx = l + ((r - l) * i) / 2;
        const qy = t + ((b - t) * j) / 3;
        if (qx < 0 || qy < 0 || qx > innerWidth || qy > innerHeight) continue;
        for (const el of document.elementsFromPoint(qx, qy)) {
          if (own(el) || el.closest('[data-nur-ui]')) continue;
          if (el.matches(containers)) break; // the page's own frame: nothing behind it counts
          if (seen.has(el)) continue;
          seen.add(el);
          if (el.matches(TAPPABLE)) return TAP;
          if (cover < WORDS && wordsUnder(el, l, t, r, b)) cover = WORDS;
          else if (!cover && el.matches(PICTURES)) cover = PICTURE;
        }
      }
    }
    return cover;
  }
  // What makes it move on. A phone has no empty space to speak of, so there
  // it rests over the ends of lines like any helper in a corner, and only
  // gets out of the way of what can be tapped.
  const tooMuch = () => (onPhone() ? TAP : WORDS);

  // Is there content under the companion if its bottom-centre sits at (px, py)?
  function blockedAt(px, py) {
    if (float) return coverAt(px, py) >= tooMuch();
    const l = px - size * 0.42;
    const r = px + size * 0.42;
    const t = py - size * 0.86;
    const b = Math.min(innerHeight - 2, py - 6);
    const pts = [[l, t], [r, t], [px, (t + b) / 2], [l, b], [r, b]];
    return pts.some(([qx, qy]) => {
      if (qx < 0 || qy < 0 || qx > innerWidth || qy > innerHeight) return false;
      const el = document.elementsFromPoint(qx, qy).find((node) => !own(node));
      return el ? !el.matches(containers) : false;
    });
  }

  // Floating: the next place to rest. `dodge` when the page has scrolled
  // something under it that it must not cover (the nearest clear spot,
  // quickly); otherwise a slow wander up or down its side, and now and then
  // across to the other one.
  function planFloat(dodge) {
    const all = lanes();
    if (!all.length) return false;
    const sec = nowSec();
    const phone = onPhone();
    // From the middle of the screen (the gate's card) it heads right, to its usual corner.
    const side = x < innerWidth * 0.42 ? 'left' : 'right';
    const mine = all.find((l) => l.side === side) || all[0];
    const other = all.find((l) => l !== mine) || mine;
    // On a phone it may go higher up its side to get off a button, no further.
    const higher = phone && dodge ? edges(300).find((l) => l.side === side) || mine : mine;
    const rising = y > innerHeight; // coming up from under the screen
    const homeOf = (lane) => ({ lane, tx: lane.side === 'right' ? lane.x1 : lane.x0, ty: lane.y1 });
    const cross = !dodge && !rising && !talking && !settling && Math.random() < 0.26;
    settling = false;
    const weight = phone ? [0, 2, 3, 30] : [0, 10, 20, 30];
    let best = null;
    for (let k = 0; k < 12 && !(rising && best); k++) {
      // Its own side first; the other one is a last resort (never mid-sentence), unless that is the plan.
      const lane = cross ? other : k < 5 ? mine : k < 9 || talking ? higher : other;
      const u = Math.random();
      // It comes up in its corner, where a helper is expected; after that anywhere, more often low.
      const spot = rising ? homeOf(lane) : { lane, tx: lane.x0 + Math.random() * (lane.x1 - lane.x0), ty: lane.y0 + (1 - u * u) * (lane.y1 - lane.y0) };
      const dist = Math.hypot(spot.tx - x, spot.ty - y);
      const cover = coverAt(spot.tx, spot.ty);
      let cost = weight[cover] + Math.random();
      cost += dodge ? dist / 260 : Math.abs(dist - 340) / 420;
      if (!dodge && !cross && dist < 110 && lane.y1 - lane.y0 > 240) cost += 4; // not worth the trip
      if (lane.side !== side && !cross) cost += 3;
      // Not under the visitor's hand.
      if (pointer && sec - pointer.t < 4 && Math.hypot(pointer.x - spot.tx, pointer.y - (spot.ty - size / 2)) < 150) cost += 6;
      if (!best || cost < best.cost) best = { ...spot, cost, cover, dist };
    }
    // Nowhere clear: its corner, unless that is where it is.
    if (best.cover >= tooMuch() && !rising) {
      const home = homeOf(mine);
      best = { ...home, dist: Math.hypot(home.tx - x, home.ty - y) };
      if (best.dist < 48) return false;
    }
    const { tx, ty, dist } = best;
    if (best.lane.side !== side) {
      // Straight down under the screen on its own side. Out of sight it changes
      // sides (`then`, see integrate), and comes up in the other corner.
      const under = innerHeight + size * 1.3;
      path = { x0: x, y0: y, cx: x, cy: (y + under) / 2, x1: x, y1: under, t0: sec, dur: clamp((under - y) / 300, 1.3, 2.4), then: homeOf(best.lane).tx };
    } else {
      const bend = rising ? 0 : (Math.random() - 0.5) * Math.min(70, dist * 0.3);
      path = {
        x0: x,
        y0: y,
        cx: clamp((x + tx) / 2 + bend, size / 2 + 4, innerWidth - size / 2 - 4),
        cy: (y + ty) / 2,
        x1: tx,
        y1: ty,
        t0: sec,
        dur: rising ? 1.9 : dodge ? clamp(dist / 230, 1.1, 2.8) : clamp(dist / 120, 2.2, 6.5),
      };
    }
    return true;
  }

  function planTrip(preferOther) {
    if (float) return planFloat(false);
    const all = lanes();
    if (!all.length) return false;
    const here = all.find((l) => x >= l.x0 - size && x <= l.x1 + size);
    const order = preferOther && all.length > 1 && here ? [...all.filter((l) => l !== here), here] : [here || all[0], ...all.filter((l) => l !== (here || all[0]))];
    for (let k = 0; k < 14; k++) {
      const lane = k < 7 || talking ? order[0] : order[k % order.length];
      const tx = lane.x0 + Math.random() * (lane.x1 - lane.x0);
      const ty = lane.y0 + Math.random() * (lane.y1 - lane.y0);
      if (blockedAt(tx, ty)) continue;
      const crossing = !!here && lane.side !== here.side;
      const dist = Math.hypot(tx - x, ty - y);
      path = {
        x0: x,
        y0: y,
        cx: crossing ? (x + tx) / 2 : (x + tx) / 2 + (Math.random() - 0.5) * 70,
        cy: crossing ? innerHeight + size * 1.4 : (y + ty) / 2,
        x1: tx,
        y1: ty,
        t0: nowSec(),
        dur: clamp(dist / (crossing ? 420 : 170), 1.8, crossing ? 3.6 : 5),
      };
      return true;
    }
    return false;
  }

  function pathPoint(sec) {
    const u = clamp((sec - path.t0) / path.dur);
    const e = easeInOut(u);
    const a = (1 - e) * (1 - e);
    const b = 2 * (1 - e) * e;
    const c = e * e;
    return { u, px: a * path.x0 + b * path.cx + c * path.x1, py: a * path.y0 + b * path.cy + c * path.y1 };
  }

  // Narrow screens: standing on Nur's dock (nur/dock.js) at one end, or in a
  // bottom corner when there is no dock; always in full view.
  function dockSpot() {
    const r = box(dock);
    const edge = size * 0.5 + 8;
    if (r && r.width) {
      return {
        px: corner === 'right' ? Math.min(innerWidth - edge, r.right - size * 0.4) : Math.max(edge, r.left + size * 0.4),
        py: r.top + 4,
      };
    }
    return { px: corner === 'right' ? innerWidth - edge : edge, py: innerHeight - 14 };
  }

  function measureSpeech() {
    speechWidth = speech.offsetWidth;
    speechHeight = speech.offsetHeight;
  }

  const eyePoint = () => ({
    x: x - size / 2 + size * skin.eyeCenter.x,
    y: y + lag.x + hop.x - size * 0.94 * (1 - skin.eyeCenter.y),
  });

  function centerOf(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, visible: r.bottom > 0 && r.top < innerHeight };
  }

  // ── moods and small gestures ─────────────────────────────────────────────
  function setMood(mood, seconds = 0) {
    st.mood = mood;
    moodUntil = seconds ? nowSec() + seconds : 0;
  }

  function wake(startle) {
    lastInput = nowSec();
    if (!sleeping) return;
    sleeping = false;
    host.classList.remove('is-asleep');
    setMood(startle ? 'surprised' : 'neutral', startle ? 0.7 : 0);
    if (startle && !reduced) hop.kick(-120);
  }

  function sleep() {
    sleeping = true;
    host.classList.add('is-asleep');
    setMood('sleepy');
  }

  function say(text, seconds = 1.5) {
    bubble.textContent = text;
    bubble.classList.remove('is-on');
    void bubble.offsetWidth;
    bubble.classList.add('is-on');
    clearTimeout(sayTimer);
    sayTimer = setTimeout(() => bubble.classList.remove('is-on'), seconds * 1000);
  }

  function muse(text) {
    think.firstChild.textContent = text;
    think.classList.add('is-on');
    clearTimeout(thinkTimer);
    thinkTimer = setTimeout(() => think.classList.remove('is-on'), 2600);
  }

  function nod() {
    if (reduced) return;
    squash.kick(-1.6);
    lean.kick(28);
    lastNod = nowSec();
  }

  function wiggle(times = 3, strength = 60) {
    if (reduced) return;
    for (let i = 0; i < times; i++) setTimeout(() => lean.kick(i % 2 ? -strength : strength), i * 110);
  }

  function poke() {
    wake(false);
    lastPlay = nowSec();
    setMood('happy', 1.4);
    if (!reduced) hop.kick(-260);
    say(pick(PHRASES));
  }

  function giggle() {
    lastPlay = nowSec();
    setMood('happy', 1.6);
    say(pick(['hehe', 'hihi', 'haha', 'that tickles']));
    wiggle(4, 70);
    blush.kick(3);
  }

  function purr() {
    lastPlay = nowSec();
    setMood('happy', 2.2);
    say(pick(['mmm', '♡', 'purr']));
    blush.kick(2);
    if (!reduced) squash.kick(-0.8);
  }

  function fidget(sec) {
    nextFidget = sec + 11 + Math.random() * 12;
    if (reduced || sleeping || mode === 'held' || sec - lastInput < 5) return;
    const r = Math.random();
    if (r < 0.3) {
      hop.kick(-200);
      squash.kick(1.4);
    } else if (r < 0.55) {
      wiggle(3, 45);
    } else if (r < 0.8) {
      glance = { dir: [-0.9, -0.1], until: sec + 0.7 };
      setTimeout(() => (glance = { dir: [0.9, -0.1], until: nowSec() + 0.7 }), 700);
    } else {
      squash.kick(2.6);
      setMood('happy', 0.8);
    }
  }

  // ── motion ───────────────────────────────────────────────────────────────
  function integrate(dt, sec) {
    let tx = x;
    let ty = y;
    let k = 60;
    let c = 13;
    if (mode === 'roam' && path) {
      const p = pathPoint(sec);
      tx = p.px;
      ty = p.py;
      k = 95;
      c = 17;
      if (p.u >= 1) {
        if (path.then !== undefined) {
          // Under the screen, out of sight: over to the other side, to come up there.
          x = tx = path.then;
          y = ty = path.y1;
          vx = vy = 0;
          restUntil = 0;
          nextCheck = 0;
        } else {
          restUntil = sec + (float ? 9 + Math.random() * 11 : 4 + Math.random() * 6);
        }
        path = null;
      }
    } else if (mode === 'dock') {
      const d = dockSpot();
      tx = d.px;
      ty = d.py;
    } else if (mode === 'stage' && stageAt) {
      const p = stageAt();
      tx = p.x;
      ty = p.y;
      k = 70;
      c = 14;
    }
    const n = Math.max(1, Math.ceil(dt * 240));
    const h1 = dt / n;
    for (let i = 0; i < n; i++) {
      if (mode === 'held' && grab) {
        if (reduced) {
          x = grab.tx;
          y = grab.ty;
          vx = vy = 0;
          continue;
        }
        vx += ((grab.tx - x) * 420 - vx * 30) * h1;
        vy += ((grab.ty - y) * 420 - vy * 30) * h1;
      } else if (mode === 'free') {
        const air = Math.exp(-AIR * h1);
        vx *= air;
        vy *= air;
      } else if (reduced) {
        x = tx;
        y = ty;
        vx = vy = 0;
        continue;
      } else {
        vx += ((tx - x) * k - vx * c) * h1;
        vy += ((ty - y) * k - vy * c) * h1;
      }
      x += vx * h1;
      y += vy * h1;
      if (mode === 'free') collide();
    }
  }

  function collide() {
    const minX = size * 0.5 + 4;
    const maxX = innerWidth - size * 0.5 - 4;
    const minY = navH() + size * 0.94 + 6;
    const maxY = innerHeight - 4;
    let side = 0;
    let floor = 0;
    if (x < minX) {
      x = minX;
      if (vx < 0) {
        side = -vx;
        vx = -vx * BOUNCE;
      }
    } else if (x > maxX) {
      x = maxX;
      if (vx > 0) {
        side = vx;
        vx = -vx * BOUNCE;
      }
    }
    if (y < minY) {
      y = minY;
      if (vy < 0) {
        floor = -vy;
        vy = -vy * BOUNCE;
      }
    } else if (y > maxY) {
      y = maxY;
      if (vy > 0) {
        floor = vy;
        vy = -vy * BOUNCE;
        vx *= 0.86;
      }
    }
    const impact = Math.max(side, floor);
    if (impact < 150 || reduced) return;
    squash.kick((side > floor ? 1 : -1) * Math.min(7, impact / 240));
    if (impact > DIZZY) {
      setMood('dizzy', 1.8);
      say(pick(['whoa', 'oof', '@_@']));
    } else if (impact > 650 && st.mood !== 'dizzy') {
      setMood('surprised', 0.5);
    }
  }

  // ── the frame ────────────────────────────────────────────────────────────
  function frame(dt) {
    clock += dt;
    const sec = nowSec();
    if (moodUntil && sec > moodUntil) setMood(sleeping ? 'sleepy' : 'neutral');
    if (!sleeping && !reduced && mode !== 'held' && sec - lastInput > SLEEP_AFTER) sleep();

    // Decide where to go next.
    if (sec > nextCheck) {
      nextCheck = sec + 0.4;
      if (mode === 'free' && sec > freeUntil && Math.hypot(vx, vy) < 20 && stageAt) {
        mode = 'stage';
      } else if (mode === 'free' && sec > freeUntil && Math.hypot(vx, vy) < 20 && lanes().length) {
        mode = 'roam';
        path = null;
        restUntil = 0;
      }
      if (mode === 'roam' && float) {
        if (!lanes().length) mode = 'dock';
        else if (!path && !reduced) {
          const under = y > innerHeight + 4;
          // Words have scrolled under it: once the page is still, it drifts clear.
          const covered = !under && sec > nextDodge && sec - lastScrollSec > 0.45 && blockedAt(x, y);
          const idle = sec > restUntil && !talking && !sleeping;
          if (under || ((covered || idle) && !hovering && !offering)) {
            if (planFloat(covered)) nextDodge = sec + path.dur + (path.then === undefined ? 1.2 : 6);
            else {
              // Nowhere better than here: stay a while.
              nextDodge = sec + 4;
              restUntil = sec + 6 + Math.random() * 6;
            }
          }
        }
      } else if (mode === 'roam') {
        if (!lanes().length) mode = 'dock';
        else if (!path && !reduced) {
          const stuck = blockedAt(x, y) || y > innerHeight + 4;
          if ((stuck || sec > restUntil) && !sleeping && !hovering && !offering) {
            // While Nur talks it keeps to its side of the page (crossing dips
            // under the screen) and stays up even over content.
            if (!planTrip(!stuck && !talking && Math.random() < 0.45) && stuck && y <= innerHeight && !talking) {
              // Nowhere free right now: wait just below the edge of the screen.
              path = { x0: x, y0: y, cx: x, cy: innerHeight + size * 0.6, x1: x, y1: innerHeight + size * 0.5, t0: sec, dur: 1.2 };
            }
          }
        }
      } else if (mode === 'dock') {
        if (lanes().length) {
          mode = 'roam';
          path = null;
        } else {
          if (sec > nextCorner && !sleeping && !reduced && !talking && !offering) {
            corner = corner === 'right' ? 'left' : 'right';
            nextCorner = sec + 35 + Math.random() * 25;
          }
        }
      }
    }
    integrate(dt, sec);

    if (float && !reduced && mode === 'roam' && path && sec > nextDust && y < innerHeight && Math.hypot(vx, vy) > 45 && dust.childElementCount < 14) {
      nextDust = sec + 0.11 + Math.random() * 0.13;
      const mote = h('i', {
        style: `left:${(x + (Math.random() - 0.5) * size * 0.56).toFixed(1)}px;top:${(y - size * (0.18 + Math.random() * 0.56)).toFixed(1)}px;--s:${(6 + Math.random() * 6).toFixed(1)}px;--d:${(1.2 + Math.random() * 0.7).toFixed(2)}s`,
      });
      mote.addEventListener('animationend', () => mote.remove(), { once: true });
      dust.append(mote);
    }

    // Gaze.
    const eye = eyePoint();
    let target = null;
    let gx = 0;
    let gy = 0;
    const speed = Math.hypot(vx, vy);
    if (mode === 'held' || speed > 140) {
      if (speed > 60) {
        gx = clamp(vx / 700, -1, 1);
        gy = clamp(vy / 700, -1, 1);
      }
    } else {
      if (pointer && sec - pointer.t < 2.5 && Math.hypot(pointer.x - eye.x, pointer.y - eye.y) < 520) target = pointer;
      else if (watch && centerOf(watch).visible) target = centerOf(watch);
      else if (focus && sec < focusUntil) target = centerOf(focus);
      else if (glance && sec < glance.until && glance.el) target = centerOf(glance.el);
      if (target) {
        const dx = target.x - eye.x;
        const dy = target.y - eye.y;
        const d = Math.hypot(dx, dy) || 1;
        const m = clamp(d / 220, 0.3, 1);
        gx = (dx / d) * m;
        gy = (dy / d) * m;
      } else if (glance && sec < glance.until && glance.dir) {
        [gx, gy] = glance.dir;
      }
      if (!target && Math.abs(scrollV) > 500) gy = clamp(scrollV / 2200, -0.8, 0.8);
    }
    if (sleeping || reduced) {
      gx = 0;
      gy = sleeping ? 0.3 : 0;
    }
    lookX.target = gx;
    lookY.target = gy;
    if (!reduced && sec > nextGlance) scheduleGlance(sec);
    if (sec > nextFidget) fidget(sec);
    if (!reduced && !sleeping && sec > nextThought) {
      nextThought = sec + 18 + Math.random() * 20;
      if (mode !== 'held' && sec - lastPlay > 3 && y < innerHeight) muse(pick(THOUGHTS));
    }

    // Blinks, now and then a double.
    if (!reduced && !sleeping && st.mood !== 'dizzy') {
      if (blinkT < 0 && sec > nextBlink) blinkT = 0;
      if (blinkT >= 0) {
        blinkT += dt;
        const d = 0.17;
        st.blink = blinkT < d / 2 ? blinkT / (d / 2) : Math.max(0, 1 - (blinkT - d / 2) / (d / 2));
        if (blinkT >= d) {
          blinkT = -1;
          st.blink = 0;
          nextBlink = sec + (Math.random() < 0.18 ? 0.2 : 2.4 + Math.random() * 4.2);
        }
      }
    } else {
      st.blink = 0;
    }

    // Lean into travel and stretch with speed; otherwise sway, and lean toward
    // a pointer that comes close.
    const near = pointer && sec - pointer.t < 1.5 ? Math.hypot(pointer.x - eye.x, pointer.y - eye.y) : Infinity;
    if (mode === 'held' || speed > 60) {
      lean.target = clamp(vx * 0.018, -28, 28);
      squash.target = 1 + clamp(Math.abs(vy) / 4200 - Math.abs(vx) / 9000, -0.06, 0.12);
    } else {
      lean.target = near < 180 && !reduced ? clamp((pointer.x - eye.x) / 55, -1, 1) * 5 : reduced ? 0 : Math.sin(clock * 0.7) * 3;
      squash.target = 1 + clamp(Math.abs(scrollV) / 9000, 0, 0.05) + st.talk * 0.06;
    }
    dilate.target = (near < 170 || hovering) && !sleeping ? 1 : 0;
    blush.target = hovering || st.mood === 'happy' ? 1 : 0;

    // A reader who scrolled a little and stopped is reading: sometimes nod.
    if (!reduced && !sleeping && sec - lastScrollSec > 1.2 && travelled > 60) {
      if (travelled < 1100 && sec - lastNod > 14 && sec - lastPlay > 4 && Math.random() < 0.3) nod();
      travelled = 0;
    }
    scrollV *= Math.pow(0.04, dt);

    if (reduced) springs.forEach((sp) => sp.snap());
    else springs.forEach((sp) => sp.step(dt));

    // Draw.
    const breathe = reduced ? 0 : Math.sin(clock * (sleeping ? 1.05 : 1.7)) * (sleeping ? 0.024 : 0.013);
    const floating = mode === 'roam' || mode === 'free';
    const bob = reduced || mode === 'held' ? 0 : Math.sin(clock * 1.15) * (sleeping ? 0.6 : floating ? 5 : 2.2);
    // Floating, it also drifts a little from side to side: a slow figure, never the same twice over.
    const sway = float && floating && !reduced && !sleeping && mode !== 'held' ? Math.sin(clock * 0.62 + 1.1) * (SWAY - 0.5) : 0;
    const left = x - size / 2 + sway;
    const top = y - size * 0.94 + lag.x + hop.x + bob;
    body.style.transform = `translate3d(${left.toFixed(1)}px,${top.toFixed(1)}px,0)`;
    tilt.style.transform = `rotate(${lean.x.toFixed(2)}deg) scale(${(2 - squash.x - breathe * 0.4).toFixed(4)},${(squash.x + breathe).toFixed(4)})`;
    const lift = clamp(-(hop.x + bob + lag.x) / 50, 0, 1);
    const shadowFade = (mode === 'held' ? 0.35 : floating ? 0.55 : 1) * (y > innerHeight ? 0 : 1);
    shadow.style.transform = `translate3d(${(x + sway - size * 0.34).toFixed(1)}px,${(y - size * 0.05).toFixed(1)}px,0) scale(${(1 - lift * 0.45).toFixed(3)})`;
    shadow.style.opacity = ((0.95 - lift * 0.5) * shadowFade).toFixed(3);
    host.classList.toggle('is-left', x < innerWidth / 2);
    // Without room above for the speech bubble it opens below; it opens
    // toward the middle of the screen and never past its edges.
    host.classList.toggle('is-high', y - size * 0.94 - navH() - 12 < Math.max(120, speechHeight));
    if (talking || offering) {
      const want = x < innerWidth / 2 ? x - size * 0.38 : x + size * 0.38 - speechWidth;
      const at = clamp(want, 8, Math.max(8, innerWidth - 8 - speechWidth));
      speech.style.left = `${(at - left).toFixed(1)}px`;
    }

    st.talk += (talkTarget - st.talk) * clamp(dt * (talkTarget > st.talk ? 28 : 12));
    if (reduced) st.talk = 0;
    st.lookX = lookX.x;
    st.lookY = lookY.x;
    st.blush = clamp(blush.x);
    st.dilate = clamp(dilate.x);
    skin.render(st);
  }

  function scheduleGlance(sec) {
    nextGlance = sec + 3.5 + Math.random() * 5.5;
    const onScreen = [...watched];
    const r = Math.random();
    if (onScreen.length && r < 0.55) {
      glance = { el: onScreen[Math.floor(Math.random() * onScreen.length)], until: sec + 1.6 + Math.random() };
    } else if (r < 0.75) {
      glance = { dir: [0, 0], until: sec + 1.5 };
    } else {
      glance = { dir: [Math.random() * 2 - 1, Math.random() * 1.1 - 0.7], until: sec + 1 + Math.random() };
    }
  }

  // ── pointer: look, grab, throw, pet, tickle ──────────────────────────────
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      pointer = { x: e.clientX, y: e.clientY, t: nowSec() };
      wake(true);
    },
    { passive: true },
  );
  addEventListener('keydown', () => wake(true), { passive: true });

  body.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    body.setPointerCapture(e.pointerId);
    wake(false);
    lastPlay = nowSec();
    grab = {
      id: e.pointerId,
      ox: x - e.clientX,
      oy: y - e.clientY,
      tx: x,
      ty: y,
      sx: e.clientX,
      sy: e.clientY,
      moved: 0,
      samples: [{ x: e.clientX, y: e.clientY, t: performance.now() }],
      was: mode,
    };
    mode = 'held';
    path = null;
    host.classList.add('is-held');
    setMood('surprised', 0.4);
    if (!reduced) squash.kick(1.6);
  });

  body.addEventListener('pointermove', (e) => {
    if (!grab || e.pointerId !== grab.id) {
      rubbed(e);
      return;
    }
    grab.tx = e.clientX + grab.ox;
    grab.ty = e.clientY + grab.oy;
    grab.moved = Math.max(grab.moved, Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy));
    const t = performance.now();
    grab.samples.push({ x: e.clientX, y: e.clientY, t });
    while (grab.samples.length > 2 && t - grab.samples[0].t > 90) grab.samples.shift();
    if (grab.moved > 40 && Math.hypot(vx, vy) > 1100 && st.mood !== 'happy') {
      setMood('happy', 0.8);
      say(pick(['wheee', 'woo']), 1);
    }
  });

  function release(e) {
    if (!grab || e.pointerId !== grab.id) return;
    const g = grab;
    grab = null;
    host.classList.remove('is-held');
    lastPlay = nowSec();
    if (g.moved < 6) {
      mode = g.was === 'held' ? (stageAt ? 'stage' : 'roam') : g.was;
      vx = vy = 0;
      restUntil = nowSec() + 6;
      const at = nowSec();
      if (e.pointerType !== 'mouse' && at - lastTap < 0.4) {
        lastTap = 0;
        doubled();
        return;
      }
      lastTap = at;
      poke();
      if (onTap) onTap();
      return;
    }
    const a = g.samples[0];
    const b = g.samples[g.samples.length - 1];
    const dtS = Math.max(0.016, (b.t - a.t) / 1000);
    const recent = performance.now() - b.t < 120;
    vx = recent && !reduced ? clamp((b.x - a.x) / dtS, -4200, 4200) : 0;
    vy = recent && !reduced ? clamp((b.y - a.y) / dtS, -4200, 4200) : 0;
    mode = 'free';
    // Put down somewhere, it stays there a good while before it floats off again.
    freeUntil = nowSec() + (float ? 30 : 12);
  }
  body.addEventListener('pointerup', release);
  body.addEventListener('pointercancel', release);
  function doubled() {
    // A touch double-tap can also arrive as a dblclick: once is enough.
    if (nowSec() - lastDouble < 0.6) return;
    lastDouble = nowSec();
    if (onDouble) {
      onDouble();
      return;
    }
    mode = lanes().length ? 'roam' : 'dock';
    path = null;
    restUntil = 0;
    setMood('happy', 1);
    say('off I go');
  }
  body.addEventListener('dblclick', (e) => {
    e.preventDefault();
    doubled();
  });

  body.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch') return;
    hovering = true;
    if (!hinted && !grab) {
      hinted = true;
      if (hint) say(hint, 1.8);
    }
    if (mode === 'roam' && !path) restUntil = Math.max(restUntil, nowSec() + 4);
  });
  body.addEventListener('pointerleave', () => {
    hovering = false;
    rub = null;
  });

  // Slow strokes purr; fast back-and-forth tickles.
  function rubbed(e) {
    if (e.pointerType === 'touch' || grab) return;
    const t = nowSec();
    if (!rub || t - rub.t0 > 1.4) rub = { t0: t, dist: 0, flips: 0, lastDx: 0, lx: e.clientX, ly: e.clientY };
    const dx = e.clientX - rub.lx;
    const dy = e.clientY - rub.ly;
    rub.lx = e.clientX;
    rub.ly = e.clientY;
    rub.dist += Math.hypot(dx, dy);
    if (Math.abs(dx) > 2) {
      if (rub.lastDx && Math.sign(dx) !== Math.sign(rub.lastDx)) rub.flips += 1;
      rub.lastDx = dx;
    }
    const span = t - rub.t0;
    if (rub.flips >= 5 && span < 1.4) {
      giggle();
      rub = null;
    } else if (rub.dist > 280 && span > 0.9 && rub.flips < 3) {
      purr();
      rub = null;
    }
  }

  // ── scrolling ────────────────────────────────────────────────────────────
  onScroll(() => {
    const now = performance.now();
    const dy = scrollY - lastScrollY;
    const dtS = Math.max(16, now - lastScrollT) / 1000;
    lastScrollY = scrollY;
    lastScrollT = now;
    if (!dy) return;
    const v = dy / dtS;
    scrollV = scrollV * 0.5 + v * 0.5;
    lastScrollSec = nowSec();
    travelled += Math.abs(dy);
    nextCheck = Math.min(nextCheck, nowSec() + 0.15);
    wake(true);
    if (!reduced && mode !== 'held') lag.kick(-clamp(v, -3500, 3500) * 0.02);
  });

  // ── what the figures say ─────────────────────────────────────────────────
  onSignal(({ kind, target }) => {
    if (!enabled) return;
    wake(false);
    const sec = nowSec();
    if (target && kind !== 'unwatch') {
      focus = target;
      focusUntil = sec + 2.4;
    }
    if (mode === 'held') return;
    if (kind === 'startle') {
      setMood('surprised', 0.9);
      if (!reduced) hop.kick(-190);
    } else if (kind === 'happy') {
      setMood('happy', 1.3);
      if (!reduced) hop.kick(-150);
    } else if (kind === 'nod') {
      nod();
    } else if (kind === 'meh') {
      setMood('meh', 1.8);
    } else if (kind === 'watch') {
      watch = target;
    } else if (kind === 'unwatch') {
      if (!target || target === watch) watch = null;
    }
  });

  const seen = new IntersectionObserver(
    (entries) => entries.forEach((e) => (e.isIntersecting ? watched.add(e.target) : watched.delete(e.target))),
    { threshold: 0.4 },
  );
  document.querySelectorAll('[data-pet-watch]').forEach((el) => seen.observe(el));

  let resizeQueued = false;
  addEventListener('resize', () => {
    if (resizeQueued) return;
    resizeQueued = true;
    requestAnimationFrame(() => {
      resizeQueued = false;
      measure();
      path = null;
      restUntil = 0;
    });
  });
  onReducedMotionChange((v) => {
    reduced = v;
  });

  // ── on / off ─────────────────────────────────────────────────────────────
  function start() {
    measure();
    const all = lanes();
    mode = all.length ? 'roam' : 'dock';
    const lane = all.find((l) => l.side === 'right') || all[0];
    x = lane ? (float ? lane.x1 : (lane.x0 + lane.x1) / 2) : innerWidth - size * 0.5 - 8;
    y = innerHeight + size * 1.2;
    vx = vy = 0;
    path = null;
    restUntil = 0;
    if (reduced) {
      if (lane && planTrip(false)) {
        x = path.x1;
        y = path.y1;
        path = null;
      } else {
        y = dockSpot().py;
      }
      restUntil = Infinity;
    }
    stopTick?.();
    stopTick = held ? null : tick(frame);
  }

  function setEnabled(on) {
    enabled = on;
    if (storageKey) store.set(storageKey, on ? 'on' : 'off');
    host.hidden = !on;
    onEnabled?.(on);
    document.querySelectorAll('[data-companion-toggle]').forEach((btn) => {
      // The toggle may name it (data-companion-toggle="Nur"); the memo's doesn't.
      const who = btn.dataset.companionToggle || 'the companion';
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? `Hide ${who}` : `Show ${who}`;
    });
    if (on) start();
    else {
      stopTick?.();
      stopTick = null;
    }
  }

  document.querySelectorAll('[data-companion-toggle]').forEach((btn) => {
    btn.hidden = false;
    btn.addEventListener('click', () => setEnabled(!enabled));
  });
  setEnabled(enabled);

  // ── Nur ──────────────────────────────────────────────────────────────────
  return {
    // Still while the page shows a Nur of its own and this one rests out of sight: hidden, it went on
    // measuring the page and drawing itself on every frame. Let go, it carries on from where it was.
    hold(on) {
      held = on;
      if (on) {
        stopTick?.();
        stopTick = null;
      } else if (enabled && !stopTick) {
        stopTick = tick(frame);
      }
    },
    // Hold the companion at a spot (bottom-centre, viewport pixels), bigger
    // unless a size is given.
    stage(at, { size: fixed = 0 } = {}) {
      stageAt = at;
      stageSize = fixed;
      if (!enabled) setEnabled(true);
      mode = 'stage';
      path = null;
      measure();
      host.classList.add('is-staged');
    },
    // Let it go back to roaming the margins.
    release() {
      stageAt = null;
      stageSize = 0;
      host.classList.remove('is-staged');
      measure();
      mode = lanes().length ? 'roam' : 'dock';
      path = null;
      restUntil = 0;
      settling = true;
      // Reduced motion has no roaming animation to move it off the welcome
      // card. Place it in the margin before showing the suggested questions.
      if (reduced && enabled) start();
    },
    // Bring it back if the reader hid it: Nur is about to talk through it.
    show() {
      if (!enabled) setEnabled(true);
    },
    // The page changed under it (the memo was just opened): look again for
    // figures to watch and margins to roam.
    refresh() {
      document.querySelectorAll('[data-pet-watch]').forEach((el) => seen.observe(el));
      measure();
    },
    speak(level) {
      talkTarget = clamp(level);
      if (level > 0.05) wake(false);
    },
    listening(on) {
      host.classList.toggle('is-listening', !!on);
    },
    // Someone is talking to it (the waitlist's recording): it stays awake.
    wake() {
      wake(false);
    },
    muted(on) {
      host.classList.toggle('is-muted', !!on);
    },
    say,
    // Nur's words while it talks, in a speech bubble beside it ('' hides it).
    speech(text) {
      talking = !!text;
      if (text && text !== speechText.textContent) {
        speechText.textContent = text;
        measureSpeech();
      }
      host.classList.toggle('is-talking', talking);
      if (talking) wake(false);
    },
    // Answers to tap under Nur's words (strings, or { text, lang }), with a
    // line to show until Nur says its own; pick(text) gets the one tapped.
    // offer([]) takes them away. False when the companion is hidden.
    offer(options, pick, line = '') {
      clear(choices);
      offering = options.length > 0;
      for (const option of options) {
        const text = option.text || option;
        const b = h('button', { type: 'button', class: 'pet__choice', lang: option.lang || null }, text);
        b.addEventListener('click', () => {
          this.offer([]);
          pick(text);
        });
        choices.append(b);
      }
      choices.hidden = !offering;
      // The body is decorative, but the suggested questions are controls.
      host.setAttribute('aria-hidden', String(!offering));
      if (offering && line && !talking) speechText.textContent = line;
      host.classList.toggle('is-offering', offering);
      measureSpeech();
      if (offering) wake(false);
      return !host.hidden;
    },
    muse,
    mood: setMood,
    hop() {
      if (!reduced) hop.kick(-200);
    },
    look(el) {
      focus = el;
      focusUntil = nowSec() + 2.4;
    },
    onDouble(fn) {
      onDouble = fn;
    },
    onTap(fn) {
      onTap = fn;
    },
    // Told whenever it is shown or hidden, whoever asked (staging it shows it).
    onEnabled(fn) {
      onEnabled = fn;
    },
    setEnabled(on) {
      setEnabled(on);
    },
    get enabled() {
      return enabled;
    },
    get staged() {
      return mode === 'stage';
    },
    get element() {
      return body;
    },
  };
  return { setEnabled };
}
