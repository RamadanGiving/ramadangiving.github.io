"use client";

/**
 * Nur on ramadangiving.ca: EESI's floating companion, mounted once for the whole
 * site. She waits on the gate, then roams the page corner, offers a tour, says a
 * line when you reach a part of the home page, and opens a conversation when
 * tapped (or from "Ask Nur" in the bar).
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ASIDES, GREETING, TOUR, think, type NurReply } from "./brain";
import { canListen, canSpeak, listen, speak, stopSpeaking, warmVoices } from "./voice";
import { NurChat, type ChatMessage, type LiveView } from "./NurChat";
import { NurText, canTalkLive, eesiConfigured, primeAudio, startLive, type LiveCall } from "./eesi";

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
const tidy = (t: string) => t.replace(/\*\*|__/g, "").replace(/^#{1,6}\s*/gm, "").trim();

const LIVE_OFF: LiveView = { state: "off", caption: "", disclosure: "", muted: false, error: "" };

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
  const [voiceOn, setVoiceOn] = useState(false);
  const [listening, setListening] = useState(false);
  const [draft, setDraft] = useState("");
  const [live, setLive] = useState<LiveView>(LIVE_OFF);
  const liveRef = useRef<LiveCall | null>(null);
  const textRef = useRef<NurText | null>(null);
  const eesiDownUntil = useRef(0);
  const [chatNotice, setChatNotice] = useState("");

  const chatOpenRef = useRef(false);
  const touringRef = useRef(false);
  const offeringRef = useRef(false);
  const voiceRef = useRef(false);
  const stopVoiceRef = useRef<() => void>(() => {});
  const stopListenRef = useRef<() => void>(() => {});
  const gateRef = useRef(true);
  const greetedRef = useRef(false);
  chatOpenRef.current = chatOpen;
  voiceRef.current = voiceOn;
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
      });
      petRef.current = pet;
      setHiddenState(!pet.enabled);
      warmVoices();
      setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  // ── conversation ─────────────────────────────────────────────────────────
  const reply = useCallback(
    (r: NurReply) => {
      const pet = petRef.current;
      const msg: ChatMessage = { id: nextId(), from: "nur", reply: r, words: 0 };
      setMessages((m) => [...m, msg]);
      if (r.mood && pet) pet.mood(r.mood, 1.6);
      if (r.mood === "happy" && pet) pet.hop();
      const total = r.say.split(/\s+/).length;
      const reveal = (count: number) =>
        setMessages((m) => m.map((x) => (x.id === msg.id ? { ...x, words: Math.max(x.words, count) } : x)));
      if (voiceRef.current && canSpeak()) {
        stopVoiceRef.current();
        stopVoiceRef.current = speak(
          r.say,
          (i) => {
            reveal(i + 1);
            pet?.speak(0.55 + Math.random() * 0.4);
            setTimeout(() => pet?.speak(0.15), 110);
          },
          () => {
            reveal(total);
            pet?.speak(0);
          },
        );
      } else {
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
      }
    },
    [],
  );

  const startTourRef = useRef<() => void>(() => {});

  const ask = useCallback(
    (question: string) => {
      const q = question.trim();
      if (!q) return;
      setMessages((m) => [...m, { id: nextId(), from: "you", text: q, words: 0 }]);
      setDraft("");
      petRef.current?.mood("surprised", 0.4);

      // On a live call, a typed question goes into the call.
      if (liveRef.current) {
        liveRef.current.ask(q);
        return;
      }

      const local = think(q);
      const useLocal = () => {
        setTyping(true);
        setTimeout(
          () => {
            setTyping(false);
            reply(local);
            if (local.tour) setTimeout(() => startTourRef.current(), 900);
          },
          380 + Math.min(700, q.length * 12),
        );
      };
      if (local.tour || !eesiConfigured() || Date.now() < eesiDownUntil.current) {
        useLocal();
        return;
      }

      // Nur on EESI: the answer streams in; the local brain adds its buttons.
      setTyping(true);
      const id = nextId();
      let shown = false;
      const pet = petRef.current;
      textRef.current ??= new NurText();
      textRef.current
        .ask(q, (soFar) => {
          const say = tidy(soFar);
          if (!say) return;
          if (!shown) {
            shown = true;
            setTyping(false);
            setMessages((m) => [...m, { id, from: "nur", reply: { intent: "eesi", say }, words: 1e6, streaming: true }]);
          } else {
            setMessages((m) => m.map((x) => (x.id === id ? { ...x, reply: { ...x.reply!, say } } : x)));
          }
          pet?.speak(0.25 + Math.random() * 0.5);
        })
        .then((full) => {
          setTyping(false);
          pet?.speak(0);
          const confident = local.intent !== "fallback";
          const final: NurReply = {
            intent: "eesi",
            say: tidy(full) || local.say,
            actions: confident ? local.actions : undefined,
            chips: confident ? local.chips : ["What's coming up?", "How can I volunteer?", "How do I donate?"],
            mood: local.mood,
          };
          setMessages((m) =>
            shown ? m.map((x) => (x.id === id ? { ...x, reply: final, streaming: false } : x)) : [...m, { id, from: "nur", reply: final, words: 1e6 }],
          );
          if (final.mood === "happy") pet?.hop();
          if (voiceRef.current && canSpeak()) {
            stopVoiceRef.current();
            stopVoiceRef.current = speak(final.say, () => pet?.speak(0.5 + Math.random() * 0.4), () => pet?.speak(0));
          }
        })
        .catch(() => {
          // EESI unreachable: answer from the local brain and try EESI again in a minute.
          eesiDownUntil.current = Date.now() + 60_000;
          setTyping(false);
          pet?.speak(0);
          if (!shown) reply(local);
        });
    },
    [reply],
  );

  // ── live voice on EESI ───────────────────────────────────────────────────
  const endLive = useCallback(() => {
    liveRef.current?.close();
    liveRef.current = null;
  }, []);

  const startingRef = useRef(false);
  const startLiveCall = useCallback(async () => {
    if (liveRef.current || startingRef.current) return;
    startingRef.current = true;
    primeAudio(); // inside the tap, so audio may start
    stopVoiceRef.current();
    stopListenRef.current();
    setListening(false);
    const pet = petRef.current;
    setLive({ ...LIVE_OFF, state: "connecting" });
    try {
      liveRef.current = await startLive({
        state: (state) => {
          setLive((l) => (l.state === state ? l : { ...l, state }));
          pet?.listening(state === "listening");
        },
        caption: (caption) => setLive((l) => ({ ...l, caption })),
        replied: (say) => setMessages((m) => [...m, { id: nextId(), from: "nur", reply: { intent: "eesi-voice", say: tidy(say) }, words: 1e6 }]),
        said: (text) => setMessages((m) => [...m, { id: nextId(), from: "you", text, words: 0 }]),
        level: (v) => pet?.speak(v),
        disclosure: (disclosure) => setLive((l) => ({ ...l, disclosure })),
        ended: () => {
          liveRef.current = null;
          pet?.listening(false);
          pet?.speak(0);
          setLive((l) => ({ ...LIVE_OFF, error: l.state === "connecting" ? "Nur couldn't connect just now. You can still type." : "" }));
        },
      });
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
  }, []);

  const toggleMuteLive = useCallback(() => {
    setLive((l) => {
      const muted = !l.muted;
      liveRef.current?.mute(muted);
      return { ...l, muted };
    });
  }, []);

  const openChat = useCallback(
    (question?: string) => {
      const pet = petRef.current;
      if (pet) {
        pet.offer([], () => {});
        pet.speech("");
      }
      offeringRef.current = false;
      setChatOpen(true);
      if (!greetedRef.current) {
        greetedRef.current = true;
        setTimeout(() => reply(GREETING), 250);
      }
      if (question) setTimeout(() => ask(question), 600);
    },
    [ask, reply],
  );

  const closeChat = useCallback(() => {
    stopVoiceRef.current();
    stopListenRef.current();
    liveRef.current?.close();
    liveRef.current = null;
    textRef.current?.close();
    setListening(false);
    setChatOpen(false);
  }, []);

  // Open the EESI conversation with the panel, so its recording notice shows before the first question.
  useEffect(() => {
    if (!chatOpen || !eesiConfigured() || Date.now() < eesiDownUntil.current) return;
    const text = (textRef.current ??= new NurText());
    text.onDisclosure = (t) => setChatNotice(t);
    if (text.disclosure) setChatNotice(text.disclosure);
    text.warm();
  }, [chatOpen]);

  // Stand on the panel while it's open; back to the corner when it closes.
  useEffect(() => {
    const pet = petRef.current;
    if (!pet || gate) return;
    if (chatOpen) {
      pet.stage(
        () => {
          const r = panelRef.current?.getBoundingClientRect();
          if (!r) return { x: innerWidth - 80, y: innerHeight - 40 };
          return { x: r.left + 62, y: r.top + 10 };
        },
        { size: innerWidth < 640 ? 70 : 86 },
      );
      pet.mood("happy", 1.2);
    } else {
      pet.release();
    }
  }, [chatOpen, gate, ready]);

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

  // ── the guided tour of the home page ─────────────────────────────────────
  const startTour = useCallback(async () => {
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
      if (voiceRef.current) {
        stopVoiceRef.current();
        stopVoiceRef.current = speak(step.line, () => pet.speak(0.5 + Math.random() * 0.4), () => pet.speak(0));
      } else {
        mouth(step.line);
      }
      const choice = await new Promise<string>((resolve) => {
        pet.speech("");
        const ok = pet.offer(last ? ["Donate", "Volunteer", "Ask Nur"] : ["Next", "Stop"], resolve, `${step.line}`);
        if (!ok) resolve("Stop");
      });
      stopVoiceRef.current();
      if (choice === "Stop") break;
      if (last) {
        if (choice === "Donate") router.push("/donate");
        else if (choice === "Volunteer") router.push("/get-involved");
        else openChat();
      }
    }
    pet.offer([], () => {});
    touringRef.current = false;
  }, [mouth, openChat, router]);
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

  // Leaving a page mid-sentence: hush.
  useEffect(() => {
    petRef.current?.speech("");
  }, [pathname]);

  // ── voice ────────────────────────────────────────────────────────────────
  useEffect(() => {
    setVoiceOn(store.get("rg.nur.voice") === "on" && canSpeak());
  }, []);
  const toggleVoice = useCallback(() => {
    setVoiceOn((v) => {
      const next = !v;
      store.set("rg.nur.voice", next ? "on" : "off");
      if (!next) stopSpeaking();
      return next;
    });
  }, []);

  const toggleListen = useCallback(() => {
    const pet = petRef.current;
    if (listening) {
      stopListenRef.current();
      setListening(false);
      pet?.listening(false);
      return;
    }
    stopSpeaking();
    setListening(true);
    pet?.listening(true);
    stopListenRef.current = listen(
      (text, final) => {
        setDraft(text);
        if (final) {
          setListening(false);
          pet?.listening(false);
          ask(text);
        }
      },
      () => {
        setListening(false);
        pet?.listening(false);
      },
    );
  }, [ask, listening]);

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
          voiceOn={voiceOn}
          canVoice={ready && canSpeak()}
          onToggleVoice={toggleVoice}
          listening={listening}
          canListen={ready && canListen()}
          onToggleListen={toggleListen}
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
        />
      )}
    </NurContext.Provider>
  );
}
