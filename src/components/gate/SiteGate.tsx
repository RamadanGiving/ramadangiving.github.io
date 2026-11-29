"use client";

/**
 * The private-preview gate: a night sky, the crescent, Nur standing on the card,
 * and one password. Nothing of the site renders (on the server or here) until
 * the password is right.
 */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock } from "lucide-react";
import { GATE_HASH, GATE_KEY, GATE_SALT, SITE_SEALED } from "@/config/gate";
import { sha256Hex } from "@/lib/sha256";
import { useNur } from "@/components/nur/NurRoot";
import { Crescent, Sparkle, Starfield } from "@/components/site/ornaments";
import { cn } from "@/lib/utils";

type State = "checking" | "locked" | "opening" | "open";

function readToken() {
  try {
    return localStorage.getItem(GATE_KEY) || sessionStorage.getItem(GATE_KEY);
  } catch {
    return null;
  }
}

export function SiteGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(SITE_SEALED ? "checking" : "open");
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { petRef, ready, setGate } = useNur();

  useEffect(() => {
    if (!SITE_SEALED) {
      setGate(false);
      return;
    }
    const open = readToken() === GATE_HASH;
    setState(open ? "open" : "locked");
    setGate(!open);
  }, [setGate]);

  // Nur waits on the card while the gate is up.
  useEffect(() => {
    const pet = petRef.current;
    if (!pet || !ready) return;
    if (state === "locked") {
      pet.stage(
        () => {
          const r = cardRef.current?.getBoundingClientRect();
          if (!r) return { x: innerWidth / 2, y: innerHeight / 2 };
          return { x: r.left + r.width / 2, y: r.top + 8 };
        },
        { size: innerWidth < 640 ? 104 : 132 },
      );
      const t = setTimeout(() => {
        pet.say("salam!", 2);
        pet.mood("happy", 1.4);
      }, 900);
      return () => clearTimeout(t);
    }
  }, [state, ready, petRef]);

  useEffect(() => {
    if (state === "locked") setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 300);
  }, [state]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !value) return;
    setBusy(true);
    const hash = await sha256Hex(GATE_SALT + value);
    const pet = petRef.current;
    if (hash === GATE_HASH) {
      try {
        (remember ? localStorage : sessionStorage).setItem(GATE_KEY, GATE_HASH);
      } catch {
        /* storage blocked: open for this page view */
      }
      setError(false);
      pet?.mood("happy", 2.2);
      pet?.hop();
      pet?.say("ahlan wa sahlan!", 2.2);
      setState("opening");
      setTimeout(() => {
        setState("open");
        setGate(false);
        window.scrollTo(0, 0);
      }, 1100);
    } else {
      setError(true);
      setBusy(false);
      pet?.mood("meh", 1.6);
      pet?.say(["hmm, not quite", "try again?", "nope 🙈"][Math.floor(Math.random() * 3)], 1.8);
      setTimeout(() => setError(false), 600);
    }
  }

  if (state === "open") return <>{children}</>;

  return (
    <>
      {state === "opening" && children}
      <div
        className={cn(
          "night fixed inset-0 z-[55] flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 transition-[opacity,filter] duration-1000",
          state === "opening" && "pointer-events-none opacity-0 blur-sm",
        )}
      >
        <div className="pattern-khatam pattern-fade absolute inset-0 opacity-[0.18]" />
        <Starfield count={120} seed={21} />
        <Crescent className="absolute -right-16 -top-10 h-72 w-72 rotate-[18deg] opacity-90 sm:right-[8%] sm:top-[6%] sm:h-56 sm:w-56" />
        <Sparkle className="absolute left-[12%] top-[22%] h-5 w-5 animate-twinkle text-gold-300" />
        <Sparkle className="absolute bottom-[18%] right-[16%] h-4 w-4 animate-twinkle text-gold-300 [animation-delay:1.2s]" />
        <Sparkle className="absolute bottom-[30%] left-[20%] h-3 w-3 animate-twinkle text-gold-200 [animation-delay:2.1s]" />

        <div
          ref={cardRef}
          className={cn(
            "glass-dark relative mt-28 w-full max-w-[440px] rounded-[32px] px-7 pb-7 pt-12 text-center sm:px-9",
            "transition-opacity duration-500",
            error && "animate-shake",
            state === "checking" && "opacity-0",
          )}
        >
          <div className="mx-auto mb-5 flex items-center justify-center gap-3">
            <Image src="/assets/images/logo.jpg" alt="" width={44} height={44} className="rounded-full ring-1 ring-white/20" priority />
            <span className="eyebrow text-gold-300">Private preview · 2027</span>
          </div>
          <h1 className="display text-[2.6rem] leading-[0.95] text-white sm:text-[3rem]">
            Ramadan <span className="serif-accent gold-text">Giving</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[34ch] text-[0.98rem] leading-relaxed text-white/70">
            Our new home is sealed for the RG family while we get it ready. Enter the password to come in.
          </p>

          <form onSubmit={submit} className="mt-7 space-y-3 text-left">
            <label htmlFor="gate-pw" className="sr-only">
              Password
            </label>
            <div
              className={cn(
                "flex items-center gap-2 rounded-full bg-white/[0.07] p-1.5 pl-4 ring-1 ring-white/15 transition focus-within:ring-2 focus-within:ring-gold-300/70",
                error && "ring-2 ring-red-400/70",
              )}
            >
              <Lock className="h-4 w-4 shrink-0 text-white/50" />
              <input
                id="gate-pw"
                ref={inputRef}
                type={show ? "text" : "password"}
                autoComplete="current-password"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  const pet = petRef.current;
                  if (pet && inputRef.current) pet.look(inputRef.current);
                }}
                placeholder="Password"
                className="min-w-0 flex-1 bg-transparent py-2 text-[1rem] text-white outline-none placeholder:text-white/40"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="grid h-9 w-9 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
              <button type="submit" disabled={busy || !value} className="btn-gold btn-sm h-10 px-5 disabled:opacity-50" aria-label="Unlock">
                Enter <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-between px-2 text-[13px] text-white/55">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#C9A54E]"
                />
                Remember this device
              </label>
              <span aria-live="polite" className={cn("transition", error ? "text-red-300" : "text-transparent")}>
                That&apos;s not it.
              </span>
            </div>
          </form>
        </div>

        <p className="relative mt-8 text-center text-sm text-white/45">
          Humans for humans · <span className="font-arabic text-base">الناس للناس</span>
        </p>
        <p className="relative mt-1 text-center text-xs text-white/35">Questions? givingramadan@gmail.com</p>
      </div>
    </>
  );
}
