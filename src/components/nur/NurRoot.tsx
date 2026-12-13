"use client";

/**
 * Nur on ramadangiving.ca: EESI's floating companion, mounted once for the whole
 * site. She waits on the gate, then floats along the sides of the screen (clear
 * of words and buttons), offers a tour, says a line when you reach a part of the
 * home page, and opens a conversation when tapped (or from "Ask Nur" in the bar).
 *
 * On EESI she can move the page herself (go_to, fill_gift in sitemap.ts), in the
 * chat and on a live call, and she always knows which page and section the
 * visitor is looking at. Her tour is hers too: page by page, in her own words.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ASIDES, TOUR, think, type NurAction, type NurReply } from "./brain";
import { NurChat, type ChatMessage, type LiveView, type NurView } from "./NurChat";
import { NurText, canTalkLive, eesiConfigured, startLive, type LiveCall, type ToolRunner } from "./eesi";
import { GIFT_CAUSES, SITE, pageAt, pageById, placeName, promisedPlace, tourStop, withoutWrittenCalls, writtenCalls } from "./sitemap";
import { zeffyFormFor } from "@/components/donate/zeffy";

export interface PetController {
  stage(at: () => { x: number; y: number }, opts?: { size?: number }): void;
  release(): void;
  show(): void;
  say(text: string, seconds?: number): void;
  speech(text: string): void;
  offer(options: (string | { text: string })[], pick: (text: string) => void, line?: string): boolean;
  speak(level: number): void;
  listening(on: boolean): void;
  mood(mood: string, seconds?: number): void;
  muse(text: string): void;
  hop(): void;
  look(el: Element): void;
  wake(): void;
  onTap(fn: () => void): void;
  onDouble(fn: () => void): void;
  onEnabled(fn: (on: boolean) => void): void;
  setEnabled(on: boolean): void;
  readonly enabled: boolean;
  readonly element: HTMLElement;
}

interface NurApi {
  ready: boolean;
  petRef: React.MutableRefObject<PetController | null>;
  chatOpen: boolean;
  openChat: (question?: string) => void;
  closeChat: () => void;
  startTour: () => void;
  gate: boolean;
  setGate: (on: boolean) => void;
  hidden: boolean;
  setHidden: (hidden: boolean) => void;
}

const NurContext = createContext<NurApi | null>(null);

export function useNur() {
  const ctx = useContext(NurContext);
  if (!ctx) throw new Error("useNur must be used inside <NurRoot>");
  return ctx;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const store = {
  get(k: string) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k: string, v: string) {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* private mode: the choice lasts this visit */
    }
  },
};

let uid = 0;
const nextId = () => `m${++uid}`;

/** EESI writes plain text, but tidy any stray Markdown. */
/** Her words as the visitor reads them: no markdown marks, and no call she wrote out instead of making. */
const tidy = (t: string) => withoutWrittenCalls(t.replace(/\*\*|__/g, "").replace(/^#{1,6}\s*/gm, ""));

const LIVE_OFF: LiveView = { state: "off", caption: "", disclosure: "", muted: false, error: "" };

/** Asking for a tour, in so many words (the local brain's net is wider). */
const TOUR_ASK = /\b(tour|show me around|walk me (through|around))\b|جولة/i;
const TOUR_QUESTION = "Give me a tour";
const TOUR_CHIPS = ["Next stop", "End the tour"];
const AFTER_TOUR_CHIPS = ["How do I donate?", "How can I volunteer?", "What's coming up?"];

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** The empty strip between the edge of the screen and the page's content: how far in Nur may float. */
function pageGutter() {
  const box = document.querySelector("main .container, .container");
  if (!box) return 0;
  return box.getBoundingClientRect().left + (parseFloat(getComputedStyle(box).paddingLeft) || 0);
}

/** Scroll so `el` sits just under the site's bar (or a section's own scroll margin). */
function scrollToEl(el: HTMLElement | null) {
  const behavior: ScrollBehavior = reducedMotion() ? "auto" : "smooth";
  if (!el || el.id === "top") return window.scrollTo({ top: 0, behavior });
  const bar = document.querySelector("[data-site-nav]")?.getBoundingClientRect().height ?? 72;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const offset = Math.max(margin, bar + 16);
  window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset), behavior });
}

/** A gold ring around what Nur is showing: a card, or a big section's heading. */
function spotlight(el: HTMLElement | null) {
  if (!el) return;
  const target = el.offsetHeight > window.innerHeight * 0.9 ? (el.querySelector("h1, h2, h3") as HTMLElement | null) ?? el : el;
  target.classList.remove("nur-spot");
  void target.offsetWidth; // restart the animation
  target.classList.add("nur-spot");
  setTimeout(() => target.classList.remove("nur-spot"), 2700);
}

/** The live note Nur reads: the page and section on screen. */
function placeNote(pathname: string, sectionId: string | null) {
  const page = pageAt(pathname);
  if (!page) {
    const title = document.title.replace(/\s*[|·–-]\s*Ramadan Giving.*$/i, "").trim();
    return `Now showing: ${title || "a page"} (${pathname}), which isn't in the site map.`;
  }
  return `Now showing: ${placeName(page, sectionId)} (page "${page.id}"${sectionId ? `, section "${sectionId}"` : ""}).`;
}

/** The section the visitor is looking at: the innermost one across the upper third of the screen. */
function sectionInView(sections: { id: string }[]) {
  const line = window.innerHeight * 0.35;
  let best: { id: string; h: number } | null = null;
  let lastAbove: string | null = null;
  for (const s of sections) {
    const el = document.getElementById(s.id);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.top <= line) lastAbove = s.id;
    if (r.top <= line && r.bottom > line && (!best || r.height < best.h)) best = { id: s.id, h: r.height };
  }
  return best?.id ?? lastAbove;
}

export function NurRoot({ children }: { children: React.ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const petRef = useRef<PetController | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const [ready, setReady] = useState(false);
  const [gate, setGate] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [hidden, setHiddenState] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [live, setLive] = useState<LiveView>(LIVE_OFF);
  // "mini": Nur on a slim bar, speaking in her own bubble (the default). "full": the whole conversation.
  const [view, setViewState] = useState<NurView>("mini");
  const viewRef = useRef<NurView>("mini");
  viewRef.current = view;
  /** The visitor opened the whole chat themselves: Nur doesn't shrink it on her own (except on a phone, to show a page). */
  const choseFullRef = useRef(false);
  const dockRef = useRef<HTMLDivElement>(null);
  /** What the visitor just said on a call, for the bar. */
  const [heard, setHeard] = useState("");
  const heardTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const liveRef = useRef<LiveCall | null>(null);
  const textRef = useRef<NurText | null>(null);
  const eesiDownUntil = useRef(0);
  const [chatNotice, setChatNotice] = useState("");

  const chatOpenRef = useRef(false);
  const touringRef = useRef(false); // the scripted tour (no EESI) is running
  const tourModeRef = useRef(false); // Nur is giving her tour in the chat
  const offeringRef = useRef(false);
  const gateRef = useRef(true);
  const greetedRef = useRef(false);
  /** Where Nur last took the visitor, during the current reply. */
  const movedRef = useRef<{ page: string; section: string | null; tourNext: string | null | undefined } | null>(null);
  /** "Now showing: …", the live note Nur reads with every turn. */
  const placeRef = useRef("");
  /** A page opened because Nur said she was taking them there, before her own go_to. */
  const keptRef = useRef<{ page: string; section?: string; at: number } | null>(null);
  /** After Nur moves the page, her note stands while it scrolls into place. */
  const holdPlaceUntil = useRef(0);
  chatOpenRef.current = chatOpen;
  gateRef.current = gate;

  // ── her mouth: bounce with each word she says ────────────────────────────
  const mouthTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const mouth = useCallback((text: string) => {
    const pet = petRef.current;
    if (!pet) return;
    if (mouthTimer.current) clearInterval(mouthTimer.current);
    const n = text.split(/\s+/).length;
    let i = 0;
    mouthTimer.current = setInterval(() => {
      pet.speak(i % 2 ? 0.25 : 0.55 + Math.random() * 0.4);
      if (++i > n * 2) {
        pet.speak(0);
        if (mouthTimer.current) clearInterval(mouthTimer.current);
      }
    }, 120);
  }, []);

  // ── her bubble: what she says while the chat is minimized ───────────────
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const askRef = useRef<(q: string) => void>(() => {});
  const mini = useCallback(() => chatOpenRef.current && viewRef.current === "mini" && !!petRef.current, []);

  const hushBubble = useCallback(() => {
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = null;
    const pet = petRef.current;
    if (!pet || !chatOpenRef.current) return;
    pet.speech("");
    pet.offer([], () => {});
  }, []);

  /**
   * Nur's words in her own speech bubble, with up to three things to tap under
   * them: a button the site adds (Donate, a form) first, then follow-ups. It
   * stays until the visitor moves on, or for `lingerMs`.
   */
  const sayBubble = useCallback(
    (words: string, opts: { chips?: string[]; actions?: NurAction[]; lingerMs?: number } = {}) => {
      const pet = petRef.current;
      if (!pet) return;
      if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
      bubbleTimer.current = null;
      const action = opts.actions?.[0];
      const actionLabel = action ? `${action.label} ${action.external ? "↗" : "→"}` : null;
      const choices = [...(actionLabel ? [actionLabel] : []), ...(opts.chips ?? [])].slice(0, 3);
      pet.speech(words);
      pet.offer(
        choices,
        (picked) => {
          pet.speech("");
          if (action && picked === actionLabel) {
            if (action.external) window.open(action.href, action.href.startsWith("mailto:") ? "_self" : "_blank", "noopener");
            else router.push(action.href);
          } else askRef.current(picked);
        },
        words,
      );
      if (opts.lingerMs) bubbleTimer.current = setTimeout(hushBubble, opts.lingerMs);
    },
    [hushBubble, router],
  );

  const setView = useCallback(
    (next: NurView) => {
      choseFullRef.current = next === "full";
      store.set("rg.nur.view", next);
      if (next === "full") hushBubble();
      setViewState(next);
    },
    [hushBubble],
  );

  // The view the visitor left it in.
  useEffect(() => {
    if (store.get("rg.nur.view") !== "full") return;
    choseFullRef.current = true;
    setViewState("full");
  }, []);

  // ── mount the companion ──────────────────────────────────────────────────
  useEffect(() => {
    let alive = true;
    const host = hostRef.current;
    if (!host || host.dataset.mounted) return;
    (async () => {
      const mod = (await import("@/lib/nur/pet/pet.js")) as unknown as {
        mountPet: (host: HTMLElement, opts: Record<string, unknown>) => PetController;
      };
      if (!alive || !host || host.dataset.mounted) return;
      host.dataset.mounted = "1";
      const pet = mod.mountPet(host, {
        containers: "html, body, main, section, footer, [data-pet-free]",
        column: () => null,
        storageKey: "rg.nur.companion",
        dock: () => null,
        topbar: "[data-site-nav]",
        look: { accessory: "rg" },
        // She floats along the sides of the screen, clear of words and buttons.
        float: { gutter: pageGutter },
        hint: "tap me to chat",
      });
      petRef.current = pet;
      setHiddenState(!pet.enabled);
      // The gate and the chat bring her back by staging her: "Bring Nur back" must go when she is.
      pet.onEnabled((on) => setHiddenState(!on));
      setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  // ── moving the page: what Nur's tools do ─────────────────────────────────
  const note = useCallback((text: string) => setMessages((m) => [...m, { id: nextId(), from: "note", text, words: 0 }]), []);

  /** Open a page, wait for it, bring a section into view and point at it. */
  const navigate = useCallback(
    async (pageId: string, sectionId?: string | null, query = "") => {
      const page = pageById(pageId);
      if (!page) return { ok: false, error: `There's no page "${pageId}". Pages: ${SITE.map((p) => p.id).join(", ")}.` };
      const wanted = sectionId && sectionId !== "top" ? sectionId : null;
      const section = wanted ? page.sections.find((s) => s.id === wanted) ?? null : null;
      const onPage = pageAt(window.location.pathname)?.id === page.id;
      if (!onPage || query) router.push(`${page.path}${query}`);

      // Wait for the page (and the section) to be on screen.
      const domId = section?.id ?? (page.id === "home" ? "top" : null);
      let el: HTMLElement | null = null;
      for (let i = 0; i < 45; i++) {
        if (pageAt(window.location.pathname)?.id === page.id) {
          el = domId ? document.getElementById(domId) : null;
          if (!domId || el) break;
        }
        await wait(100);
      }
      if (pageAt(window.location.pathname)?.id !== page.id) return { ok: false, error: `The ${page.title} page didn't open. Try again, or tell the visitor where to find it.` };
      if (!onPage) await wait(250); // let the new page settle
      el = domId ? document.getElementById(domId) : null;
      const shown = section && el ? section : null; // a section in the map that isn't on the page now: its top
      scrollToEl(shown ? el : null);
      // Images above can still be loading: check once more where it landed.
      setTimeout(() => {
        if (!shown || !el?.isConnected) return;
        const top = el.getBoundingClientRect().top;
        if (top < 40 || top > 200) scrollToEl(el);
      }, 1100);
      const pet = petRef.current;
      setTimeout(() => {
        spotlight(el);
        if (el && pet) {
          pet.look(el);
          pet.mood("happy", 1);
        }
      }, 450);
      // Show the page: the chat steps down to Nur and her bubble. Always on a
      // phone, where the whole chat would cover what she just opened.
      if (chatOpenRef.current && viewRef.current === "full" && (!choseFullRef.current || window.innerWidth < 640)) setViewState("mini");

      const where = placeName(page, shown?.id);
      note(where);
      const place = placeNote(window.location.pathname, shown?.id ?? null);
      placeRef.current = place;
      holdPlaceUntil.current = Date.now() + 3000;
      textRef.current?.setContext("page", place);
      liveRef.current?.context("page", place);
      const stop = tourStop(page.id, shown?.id ?? "top");
      movedRef.current = { page: page.id, section: shown?.id ?? null, tourNext: stop?.next };
      return {
        ok: true,
        now_showing: where,
        ...(wanted && !shown
          ? {
              note: section
                ? `The "${wanted}" section isn't on the page right now, so this is the top of ${page.title}.`
                : `There's no "${wanted}" section on ${page.title}, so this is the top of the page. Its sections: ${page.sections.map((s) => s.id).join(", ") || "none"}.`,
            }
          : {}),
        ...(stop ? { tour: stop } : {}),
      };
    },
    [note, router],
  );

  /** The donation form on the Donate page (Zeffy's), with the amount and cause they chose shown above it. */
  const fillGift = useCallback(
    async (args: Record<string, unknown>) => {
      const n = Math.floor(Number(args.amount));
      const amount = n >= 1 && n <= 100000 ? n : undefined;
      const cause = typeof args.cause === "string" && Object.prototype.hasOwnProperty.call(GIFT_CAUSES, args.cause) ? args.cause : undefined;
      const fund = cause ? GIFT_CAUSES[cause] : undefined;
      // Until the Zeffy form is set up, giving is by e-Transfer.
      if (!zeffyFormFor()) {
        const moved = await navigate("donate", "etransfer");
        if (!moved.ok) return moved;
        return { ...moved, note: "Online giving isn't open yet. The visitor sends an Interac e-Transfer from their own bank, to the address for their cause." };
      }
      const q = new URLSearchParams();
      if (amount) q.set("amount", String(amount));
      if (fund) q.set("fund", fund);
      const query = q.toString();
      const onDonate = pageAt(window.location.pathname)?.id === "donate";
      const moved = await navigate("donate", "form", onDonate || !query ? "" : `?${query}`);
      if (!moved.ok) return moved;
      setTimeout(() => window.dispatchEvent(new CustomEvent("rg:donate-prefill", { detail: { amount, fund } })), 200);
      return {
        ...moved,
        shown_above_the_form: { amount_cad: amount ?? null, cause: cause ?? null },
        note: "The form is Zeffy's: the visitor enters the amount, picks the cause and pays there themselves. Zeffy suggests an optional tip for itself; they can choose Other and enter $0.",
      };
    },
    [navigate],
  );

  const runTool = useCallback<ToolRunner>(
    async (name, args) => {
      if (name === "go_to") {
        const pageId = String(args.page ?? "");
        const section = typeof args.section === "string" ? args.section : null;
        // Already there: the page moved when she said she was taking them. Don't move it again,
        // unless she names a section and her words didn't.
        const kept = keptRef.current;
        if (kept && kept.page === pageId && Date.now() - kept.at < 12_000 && (kept.section || !section || section === "top")) {
          keptRef.current = null;
          const page = pageById(pageId)!;
          return { ok: true, now_showing: placeName(page, sectionInView(page.sections)) };
        }
        return navigate(pageId, section);
      }
      if (name === "fill_gift") return fillGift(args);
      return { ok: false, error: `There's no tool called ${name}.` };
    },
    [navigate, fillGift],
  );
  const runToolRef = useRef(runTool);
  runToolRef.current = runTool;
  const navigateRef = useRef(navigate);
  navigateRef.current = navigate;

  /** The text conversation, made on first use with her tools and the visitor's place. */
  const text = useCallback(() => {
    if (!textRef.current) {
      const t = new NurText();
      t.onTool = (name, args) => runToolRef.current(name, args);
      if (placeRef.current) t.setContext("page", placeRef.current);
      textRef.current = t;
    }
    return textRef.current;
  }, []);

  // ── conversation ─────────────────────────────────────────────────────────
  const reply = useCallback((r: NurReply) => {
    const pet = petRef.current;
    const msg: ChatMessage = { id: nextId(), from: "nur", reply: r, words: 0 };
    setMessages((m) => [...m, msg]);
    if (mini()) sayBubble(r.say, { chips: r.chips, actions: r.actions });
    if (r.mood && pet) pet.mood(r.mood, 1.6);
    if (r.mood === "happy" && pet) pet.hop();
    const total = r.say.split(/\s+/).length;
    const reveal = (count: number) =>
      setMessages((m) => m.map((x) => (x.id === msg.id ? { ...x, words: Math.max(x.words, count) } : x)));
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      reveal(i);
      pet?.speak(i % 2 ? 0.6 : 0.2);
      if (i >= total) {
        clearInterval(t);
        pet?.speak(0);
      }
    }, 55);
  }, [mini, sayBubble]);

  const startTourRef = useRef<() => void>(() => {});

  const ask = useCallback(
    (question: string) => {
      const q = question.trim();
      if (!q) return;
      setMessages((m) => [...m, { id: nextId(), from: "you", text: q, words: 0 }]);
      setDraft("");
      petRef.current?.mood("surprised", 0.4);
      // "End the tour" ends it: she answers in words and the page stays where it is.
      const ending = /^(end|stop) the tour/i.test(q);
      if (TOUR_ASK.test(q) && !ending) tourModeRef.current = true;
      if (ending) tourModeRef.current = false;

      // On a live call, a typed question goes into the call.
      if (liveRef.current) {
        liveRef.current.ask(q);
        return;
      }

      const local = think(q);
      // Without an EESI key (a local copy of the site), the built-in answers and tour stand in.
      if (!eesiConfigured()) {
        if (local.tour && !ending) {
          startTourRef.current();
          return;
        }
        setTyping(true);
        setTimeout(
          () => {
            setTyping(false);
            reply(local);
          },
          380 + Math.min(700, q.length * 12),
        );
        return;
      }

      // Nur answers through EESI, moving the page herself when it helps; the
      // site only adds its buttons under her words.
      setTyping(true);
      if (mini()) sayBubble("…");
      movedRef.current = null;
      const id = nextId();
      let shown = false;
      const pet = petRef.current;
      text()
        .ask(q, (soFar) => {
          const say = tidy(soFar);
          if (!say) return;
          if (mini()) pet?.speech(say);
          if (!shown) {
            shown = true;
            setTyping(false);
            setMessages((m) => [...m, { id, from: "nur", reply: { intent: "eesi", say }, words: 1e6, streaming: true }]);
          } else {
            setMessages((m) => m.map((x) => (x.id === id ? { ...x, reply: { ...x.reply!, say } } : x)));
          }
          pet?.speak(0.25 + Math.random() * 0.5);
        }, { still: ending })
        .then(async (full) => {
          setTyping(false);
          pet?.speak(0);
          // She wrote a call into her reply instead of making it: carry it out for her.
          if (!movedRef.current && !ending) {
            for (const call of writtenCalls(full).slice(0, 1)) await runToolRef.current(call.name, call.args);
          }
          // She wrote that she's taking them somewhere without calling go_to: take them.
          const said = movedRef.current || ending ? null : promisedPlace(full);
          if (said) void navigate(said.page, said.section ?? null);
          const moved = movedRef.current ?? (said ? { page: said.page, section: said.section ?? null, tourNext: undefined } : null);
          const confident = local.intent !== "fallback" && !local.tour;
          let chips = confident ? local.chips : ["What's coming up?", "How can I volunteer?", "How do I donate?"];
          const onTour = tourModeRef.current;
          if (ending) chips = AFTER_TOUR_CHIPS;
          if (tourModeRef.current) {
            if (moved && moved.tourNext === null) {
              tourModeRef.current = false; // the last stop
              chips = AFTER_TOUR_CHIPS;
            } else chips = TOUR_CHIPS;
          }
          // She already took them there: keep only the buttons that go somewhere else.
          // On her tour the choices are the next stop or the end, nothing else.
          const actions = confident && !onTour && !ending ? local.actions?.filter((a) => a.external || !moved) : undefined;
          const final: NurReply = { intent: "eesi", say: tidy(full), actions, chips, mood: local.mood };
          if (!final.say) {
            if (ending) final.say = "Of course, we can stop here. What else would you like to know?";
            else if (!moved) throw new Error("empty");
            else final.say = "Here you go.";
          }
          setMessages((m) =>
            shown ? m.map((x) => (x.id === id ? { ...x, reply: final, streaming: false } : x)) : [...m, { id, from: "nur", reply: final, words: 1e6 }],
          );
          if (mini()) sayBubble(final.say, { chips: final.chips, actions: final.actions });
          if (final.mood === "happy") pet?.hop();
        })
        .catch((err: Error) => {
          setTyping(false);
          pet?.speak(0);
          if (err?.message === "superseded" || err?.message === "closed") return;
          if (shown) {
            // What she had written stands; take the caret and the "…" away.
            if (mini()) hushBubble();
            return;
          }
          const sorry = "Sorry, I couldn't connect just now. Please try again in a moment, or write to the team at givingramadan@gmail.com.";
          setMessages((m) => [...m, { id, from: "nur", reply: { intent: "offline", say: sorry, chips: [q] }, words: 1e6 }]);
          if (mini()) sayBubble(sorry, { chips: [q] });
        });
    },
    [hushBubble, mini, navigate, reply, sayBubble, text],
  );
  askRef.current = ask;

  // ── live voice on EESI ───────────────────────────────────────────────────
  const endLive = useCallback(() => {
    liveRef.current?.close();
    liveRef.current = null;
  }, []);

  const startingRef = useRef(false);
  const startLiveCall = useCallback(async () => {
    if (liveRef.current || startingRef.current) return;
    startingRef.current = true;
    const pet = petRef.current;
    setLive({ ...LIVE_OFF, state: "connecting" });
    // A call is for looking at the page while she talks: step down to the bar.
    hushBubble();
    if (!choseFullRef.current) setViewState("mini");
    let was = "connecting";
    try {
      liveRef.current = await startLive(
        {
          state: (state) => {
            setLive((l) => (l.state === state ? l : { ...l, state }));
            pet?.listening(state === "listening");
            if (state === was) return;
            // Her words stay up while she speaks, and a moment after.
            if (state === "speaking" && bubbleTimer.current) {
              clearTimeout(bubbleTimer.current);
              bubbleTimer.current = null;
            } else if (was === "speaking" && mini()) {
              if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
              bubbleTimer.current = setTimeout(hushBubble, 2600);
            }
            was = state;
          },
          caption: (heard) => {
            const caption = withoutWrittenCalls(heard);
            setLive((l) => ({ ...l, caption }));
            if (!caption || !mini()) return;
            // New words: whatever was about to put the last ones away no longer applies.
            if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
            bubbleTimer.current = null;
            pet?.speech(caption);
          },
          replied: (say) => setMessages((m) => [...m, { id: nextId(), from: "nur", reply: { intent: "eesi-voice", say: tidy(say) }, words: 1e6 }]),
          said: (words) => {
            setMessages((m) => [...m, { id: nextId(), from: "you", text: words, words: 0 }]);
            setHeard(words);
            if (heardTimer.current) clearTimeout(heardTimer.current);
            heardTimer.current = setTimeout(() => setHeard(""), 5000);
          },
          level: (v) => pet?.speak(v),
          disclosure: (disclosure) => setLive((l) => ({ ...l, disclosure })),
          tool: (name, args) => runToolRef.current(name, args),
          promised: (place) => {
            keptRef.current = { ...place, at: Date.now() };
            void navigateRef.current(place.page, place.section ?? null);
          },
          ended: () => {
            liveRef.current = null;
            pet?.listening(false);
            pet?.speak(0);
            hushBubble();
            setHeard("");
            setLive((l) => ({ ...LIVE_OFF, error: l.state === "connecting" ? "Nur couldn't connect just now. You can still type." : "" }));
          },
        },
        placeRef.current ? { page: placeRef.current } : {},
      );
    } catch (err) {
      liveRef.current = null;
      pet?.listening(false);
      const denied = (err as Error)?.name === "NotAllowedError" || (err as Error)?.name === "SecurityError";
      setLive({
        ...LIVE_OFF,
        error: denied ? "Nur needs your microphone to talk. You can still type." : "Nur couldn't connect just now. You can still type.",
      });
    } finally {
      startingRef.current = false;
    }
  }, [hushBubble, mini]);

  const toggleMuteLive = useCallback(() => {
    setLive((l) => {
      const muted = !l.muted;
      liveRef.current?.mute(muted);
      return { ...l, muted };
    });
  }, []);

  // Nur's hello, in her own words, streamed in when the chat first opens.
  const greet = useCallback(() => {
    const id = nextId();
    let shown = false;
    const chips = ["Give me a tour", "Our highlights", "What's coming up?", "How can I volunteer?"];
    text()
      .greet((soFar) => {
        const say = tidy(soFar);
        if (!say) return;
        if (!shown) {
          shown = true;
          setMessages((m) => [...m, { id, from: "nur", reply: { intent: "hello", say }, words: 1e6, streaming: true }]);
        } else {
          setMessages((m) => m.map((x) => (x.id === id ? { ...x, reply: { ...x.reply!, say } } : x)));
        }
        if (mini() && !liveRef.current) petRef.current?.speech(say);
        petRef.current?.speak(0.25 + Math.random() * 0.5);
      })
      .then((full) => {
        petRef.current?.speak(0);
        const say = tidy(full);
        if (!say) return;
        if (mini() && !liveRef.current) sayBubble(say, { chips });
        setMessages((m) =>
          shown
            ? m.map((x) => (x.id === id ? { ...x, reply: { intent: "hello", say, chips, mood: "happy" }, streaming: false } : x))
            : [...m, { id, from: "nur", reply: { intent: "hello", say, chips, mood: "happy" }, words: 1e6 }],
        );
      })
      .catch(() => {
        petRef.current?.speak(0);
        // No hello is fine: the suggestions in the empty chat still invite a question.
        setMessages((m) => m.filter((x) => x.id !== id));
        if (mini() && !liveRef.current) sayBubble("Salam! Ask me anything about Ramadan Giving.", { chips: chips.slice(0, 3) });
      });
  }, [mini, sayBubble, text]);

  const openChat = useCallback(
    (question?: string) => {
      const pet = petRef.current;
      if (pet) {
        pet.offer([], () => {});
        pet.speech("");
      }
      offeringRef.current = false;
      // Without the companion there is no bubble to speak in: the whole chat it is.
      if (!pet) setViewState("full");
      chatOpenRef.current = true;
      setChatOpen(true);
      if (!greetedRef.current) {
        greetedRef.current = true;
        if (!question && eesiConfigured()) greet();
        else if (!question && pet && viewRef.current === "mini")
          sayBubble("Salam! Ask me anything about Ramadan Giving.", { chips: ["Our highlights", "What's coming up?", "How can I volunteer?"] });
      }
      if (question) setTimeout(() => ask(question), 400);
    },
    [ask, greet, sayBubble],
  );

  const closeChat = useCallback(() => {
    liveRef.current?.close();
    liveRef.current = null;
    textRef.current?.close();
    tourModeRef.current = false;
    hushBubble();
    setHeard("");
    setChatOpen(false);
  }, [hushBubble]);

  // Open the EESI conversation with the panel, so its recording notice shows before the first question.
  useEffect(() => {
    if (!chatOpen || !eesiConfigured() || Date.now() < eesiDownUntil.current) return;
    const t = text();
    t.onDisclosure = (notice) => setChatNotice(notice);
    if (t.disclosure) setChatNotice(t.disclosure);
    t.warm();
  }, [chatOpen, text]);

  // Stand on the bar or the panel while it's open; back to the corner when it closes.
  useEffect(() => {
    const pet = petRef.current;
    if (!pet || gate) return;
    if (chatOpen) {
      pet.stage(
        () => {
          if (viewRef.current === "mini") {
            // On the right end of the bar, so her bubble opens above it.
            const r = dockRef.current?.getBoundingClientRect();
            return r ? { x: r.right - 46, y: r.top + 8 } : { x: innerWidth - 66, y: innerHeight - 76 };
          }
          const r = panelRef.current?.getBoundingClientRect();
          if (!r) return { x: innerWidth - 80, y: innerHeight - 40 };
          return { x: r.left + 62, y: r.top + 10 };
        },
        { size: view === "mini" ? 68 : innerWidth < 640 ? 70 : 86 },
      );
      pet.mood("happy", 1.2);
    } else {
      pet.release();
    }
  }, [chatOpen, gate, ready, view]);

  // A tap on the page puts her bubble away (the bar stays): the page is what they came to see.
  useEffect(() => {
    if (!chatOpen || view !== "mini") return;
    const away = (e: PointerEvent) => {
      if (liveRef.current) return; // on a call her words follow her voice
      if (e.target instanceof Element && e.target.closest("[data-nur-ui]")) return;
      hushBubble();
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [chatOpen, view, hushBubble]);

  // Tap her to talk.
  useEffect(() => {
    const pet = petRef.current;
    if (!pet) return;
    pet.onTap(() => {
      if (gateRef.current || touringRef.current) return;
      if (!chatOpenRef.current) openChat();
    });
    pet.onDouble(() => {
      if (gateRef.current) return;
      startTourRef.current();
    });
  }, [ready, openChat]);

  // ── the tour ─────────────────────────────────────────────────────────────
  const startTour = useCallback(async () => {
    // On EESI, Nur gives it herself, page by page (in the call, if there is one).
    if (eesiConfigured()) {
      tourModeRef.current = true;
      if (liveRef.current) {
        setMessages((m) => [...m, { id: nextId(), from: "you", text: TOUR_QUESTION, words: 0 }]);
        liveRef.current.ask(TOUR_QUESTION);
      } else if (chatOpenRef.current) ask(TOUR_QUESTION);
      else {
        greetedRef.current = true; // the tour is her hello
        openChat(TOUR_QUESTION);
      }
      return;
    }
    // Without EESI: the scripted walk through the home page.
    const pet = petRef.current;
    if (!pet || touringRef.current) return;
    touringRef.current = true;
    setChatOpen(false);
    pet.show();
    if (window.location.pathname !== "/") {
      router.push("/");
      await wait(1100);
    }
    await wait(250);
    for (let i = 0; i < TOUR.length; i++) {
      const step = TOUR[i];
      const el = document.querySelector(step.target);
      if (!el) continue;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      await wait(900);
      pet.look(el);
      pet.mood("happy", 0.8);
      const last = i === TOUR.length - 1;
      mouth(step.line);
      const choice = await new Promise<string>((resolve) => {
        pet.speech("");
        const ok = pet.offer(last ? ["Donate", "Volunteer", "Ask Nur"] : ["Next", "Stop"], resolve, `${step.line}`);
        if (!ok) resolve("Stop");
      });
      if (choice === "Stop") break;
      if (last) {
        if (choice === "Donate") router.push("/donate");
        else if (choice === "Volunteer") router.push("/get-involved");
        else openChat();
      }
    }
    pet.offer([], () => {});
    touringRef.current = false;
  }, [ask, mouth, openChat, router]);
  startTourRef.current = startTour;

  // ── first visit: offer to show them around ───────────────────────────────
  useEffect(() => {
    if (!ready || gate) return;
    if (store.get("rg.nur.offered.v1")) return;
    const t = setTimeout(() => {
      const pet = petRef.current;
      if (!pet || chatOpenRef.current || touringRef.current || !pet.enabled) return;
      offeringRef.current = true;
      const line = "Salam! I'm Nur 🤍 Want a quick tour of Ramadan Giving?";
      mouth(line);
      pet.offer(
        ["Show me around", "Ask Nur", "Not now"],
        (choice) => {
          offeringRef.current = false;
          store.set("rg.nur.offered.v1", "1");
          if (choice === "Show me around") startTour();
          else if (choice === "Ask Nur") openChat();
          else {
            pet.say("ok! tap me anytime", 2.2);
            pet.mood("happy", 1);
          }
        },
        line,
      );
    }, 6500);
    return () => clearTimeout(t);
  }, [ready, gate, mouth, openChat, startTour]);

  // ── where the visitor is: a live note Nur reads with every turn ─────────
  useEffect(() => {
    if (gate) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const update = () => {
      timer = null;
      const held = holdPlaceUntil.current - Date.now();
      if (held > 0) {
        timer = setTimeout(update, held + 50);
        return;
      }
      const page = pageAt(window.location.pathname);
      const place = placeNote(window.location.pathname, page ? sectionInView(page.sections) : null);
      if (place === placeRef.current) return;
      placeRef.current = place;
      textRef.current?.setContext("page", place);
      liveRef.current?.context("page", place);
    };
    const soon = () => {
      if (!timer) timer = setTimeout(update, 450);
    };
    const first = setTimeout(update, 700);
    window.addEventListener("scroll", soon, { passive: true });
    return () => {
      clearTimeout(first);
      if (timer) clearTimeout(timer);
      window.removeEventListener("scroll", soon);
    };
  }, [pathname, gate]);

  // ── asides: one line as you reach each part of the home page ────────────
  useEffect(() => {
    if (!ready || gate) return;
    let io: IntersectionObserver | null = null;
    const t = setTimeout(() => {
      let seen: string[] = [];
      try {
        seen = JSON.parse(sessionStorage.getItem("rg.nur.asides") || "[]");
      } catch {
        seen = [];
      }
      let last = 0;
      let clearT: ReturnType<typeof setTimeout> | null = null;
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const key = e.target.getAttribute("data-nur-aside") || "";
            const line = ASIDES[key];
            const pet = petRef.current;
            if (!line || !pet || seen.includes(key) || !pet.enabled) continue;
            if (chatOpenRef.current || touringRef.current || offeringRef.current) continue;
            if (Date.now() - last < 14000) continue;
            last = Date.now();
            seen.push(key);
            try {
              sessionStorage.setItem("rg.nur.asides", JSON.stringify(seen));
            } catch {
              /* fine */
            }
            pet.look(e.target);
            pet.speech(line);
            mouth(line);
            if (clearT) clearTimeout(clearT);
            clearT = setTimeout(() => {
              if (!touringRef.current && !offeringRef.current) pet.speech("");
            }, 3800 + line.length * 32);
          }
        },
        { threshold: 0.35 },
      );
      document.querySelectorAll("[data-nur-aside]").forEach((el) => io!.observe(el));
    }, 600);
    return () => {
      clearTimeout(t);
      io?.disconnect();
    };
  }, [ready, gate, pathname, mouth]);

  // On phones, step aside while someone types into a form (not Nur's own chat).
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("input, textarea, select, [contenteditable='true']") && !el.closest("[data-nur-ui]") && el.id !== "gate-pw";
    const on = (e: FocusEvent) => isField(e.target) && document.documentElement.setAttribute("data-field-focus", "");
    const off = (e: FocusEvent) => isField(e.target) && document.documentElement.removeAttribute("data-field-focus");
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => {
      document.removeEventListener("focusin", on);
      document.removeEventListener("focusout", off);
    };
  }, []);

  // Leaving a page mid-remark: hush. Not while a conversation is open: there
  // the page changes because she is taking them somewhere, mid-sentence.
  useEffect(() => {
    if (!chatOpenRef.current) petRef.current?.speech("");
  }, [pathname]);

  const setHidden = useCallback((h: boolean) => {
    petRef.current?.setEnabled(!h);
    setHiddenState(h);
  }, []);

  useEffect(() => {
    const pet = petRef.current;
    if (!pet) return;
    if (gate) pet.offer([], () => {});
  }, [gate]);

  const api = useMemo<NurApi>(
    () => ({ ready, petRef, chatOpen, openChat, closeChat, startTour, gate, setGate, hidden, setHidden }),
    [ready, chatOpen, openChat, closeChat, startTour, gate, hidden, setHidden],
  );

  return (
    <NurContext.Provider value={api}>
      {children}
      <div ref={hostRef} className="pet" aria-hidden="true" data-nur-ui />
      {!gate && (
        <NurChat
          open={chatOpen}
          panelRef={panelRef}
          messages={messages}
          typing={typing}
          draft={draft}
          setDraft={setDraft}
          onSend={ask}
          onClose={closeChat}
          onTour={() => startTour()}
          hidden={hidden}
          onHide={() => {
            closeChat();
            setHidden(true);
          }}
          onShow={() => setHidden(false)}
          canLive={ready && canTalkLive()}
          live={live}
          onStartLive={startLiveCall}
          onEndLive={endLive}
          onMuteLive={toggleMuteLive}
          notice={chatNotice}
          view={view}
          onView={setView}
          dockRef={dockRef}
          heard={heard}
        />
      )}
    </NurContext.Provider>
  );
}
