"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUp, AudioLines, Compass, CornerDownRight, EyeOff, Maximize2, Mic, MicOff, Minus, PhoneOff, X } from "lucide-react";
import type { NurReply } from "./brain";
import { BUILD, type LiveState } from "./eesi";
import { NurFace } from "./NurFace";
import { cn } from "@/lib/utils";

const SMALL_LOOK = { accessory: "crescent" };

export interface ChatMessage {
  id: string;
  /** "note": where Nur just took the visitor, shown as a small line. */
  from: "nur" | "you" | "note";
  text?: string;
  reply?: NurReply;
  words: number;
  /** Still arriving from EESI. */
  streaming?: boolean;
}

export interface LiveView {
  state: LiveState;
  caption: string;
  disclosure: string;
  muted: boolean;
  error: string;
}

interface Props {
  open: boolean;
  panelRef: React.RefObject<HTMLDivElement | null>;
  messages: ChatMessage[];
  typing: boolean;
  draft: string;
  setDraft: (v: string) => void;
  onSend: (q: string) => void;
  onClose: () => void;
  onTour: () => void;
  hidden: boolean;
  onHide: () => void;
  onShow: () => void;
  canLive: boolean;
  live: LiveView;
  onStartLive: () => void;
  onEndLive: () => void;
  onMuteLive: () => void;
  /** EESI's recording notice for the text conversation, when connected. */
  notice?: string;
  /**
   * "mini": Nur stands on a slim bar and speaks in her own bubble, so the page
   * stays in view. "full": the whole conversation in a panel.
   */
  view: NurView;
  onView: (view: NurView) => void;
  dockRef: React.RefObject<HTMLDivElement | null>;
  /** What the visitor just said on a call, shown on the bar for a moment. */
  heard: string;
}

export type NurView = "mini" | "full";

const LIVE_LABEL: Record<LiveState, string> = {
  connecting: "Calling Nur…",
  listening: "Listening",
  thinking: "Thinking…",
  speaking: "Nur is speaking",
  off: "",
};

export function NurChat(p: Props) {
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Ready to type on a computer; on a phone the keyboard would cover the page, so wait for a tap.
  useEffect(() => {
    if (!p.open || !window.matchMedia?.("(pointer: fine)").matches) return;
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 120);
    return () => clearTimeout(t);
  }, [p.open, p.view]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [p.messages, p.typing]);

  useEffect(() => {
    if (!p.open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && p.onClose();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [p.open, p.onClose]);

  const lastNur = [...p.messages].reverse().find((m) => m.from === "nur");

  return (
    <>
      {p.hidden && !p.open && (
        <button
          type="button"
          onClick={p.onShow}
          data-nur-ui
          className="glass fixed bottom-4 right-4 z-[61] flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-medium text-ink transition hover:scale-[1.03]"
          aria-label="Bring Nur back"
        >
          <NurFace look={SMALL_LOOK} uid="pill" className="h-8 w-8" />
          Nur
        </button>
      )}

      {p.open && p.view === "mini" && <NurDock {...p} inputRef={inputRef} />}

      {p.open && p.view === "full" && (
        <div
          ref={p.panelRef}
          role="dialog"
          aria-label="Chat with Nur"
          data-nur-ui
          className={cn(
            "fixed z-[59] flex animate-scale-in flex-col overflow-visible",
            "inset-x-2 bottom-2 h-[70dvh] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[min(600px,calc(100dvh-140px))] sm:w-[384px]",
          )}
        >
          <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white/[0.94] shadow-lift ring-1 ring-black/[0.06] backdrop-blur-xl">
            {/* header: Nur stands on its top edge, to the left */}
            <div className="flex items-start justify-between gap-2 border-b border-black/[0.06] py-3.5 pl-[96px] pr-2 sm:pl-[118px] sm:pr-3">
              <div className="min-w-0 pt-0.5">
                <p className="font-display text-[1.05rem] font-semibold tracking-tight text-ink">Nur</p>
                <p className="truncate text-xs text-muted-foreground">{p.live.state !== "off" ? "On a live call" : "Your guide to RG"}</p>
              </div>
              <div className="flex shrink-0 items-center gap-0.5">
                <IconBtn label="Take the tour" onClick={p.onTour}>
                  <Compass className="h-[17px] w-[17px]" />
                </IconBtn>
                <IconBtn label="Hide Nur" onClick={p.onHide}>
                  <EyeOff className="h-[17px] w-[17px]" />
                </IconBtn>
                <IconBtn label="Minimize: just Nur and her replies" onClick={() => p.onView("mini")}>
                  <Minus className="h-[18px] w-[18px]" />
                </IconBtn>
                <IconBtn label="Close" onClick={p.onClose}>
                  <X className="h-[18px] w-[18px]" />
                </IconBtn>
              </div>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {p.messages.length === 0 && !p.typing && (
                <div className="flex h-full flex-col justify-end gap-3 pb-1">
                  <p className="px-1 text-[0.9rem] text-muted-foreground">Ask Nur about Ramadan Giving:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Our highlights", "What's coming up?", "How can I volunteer?", "How do I donate?", "Give me a tour"].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => p.onSend(c)}
                        className="rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-ink ring-1 ring-black/10 transition hover:ring-black/30"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {p.messages.map((m) =>
                m.from === "note" ? (
                  <p key={m.id} className="flex items-center justify-center gap-1.5 text-[12px] font-medium text-muted-foreground">
                    <CornerDownRight className="h-3.5 w-3.5 text-gold-600" aria-hidden />
                    <span className="sr-only">Nur opened </span>
                    {m.text}
                  </p>
                ) : m.from === "you" ? (
                  <div key={m.id} className="flex justify-end">
                    <p dir="auto" className="max-w-[82%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[0.95rem] leading-snug text-white">
                      {m.text}
                    </p>
                  </div>
                ) : (
                  <NurBubble key={m.id} m={m} last={m.id === lastNur?.id} onChip={p.onSend} onClose={p.onClose} />
                ),
              )}
              {p.typing && (
                <div className="flex">
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-[#F3EFE6] px-4 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/50"
                        style={{ animationDelay: `${i * 120}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {p.live.state !== "off" ? (
              <div className="border-t border-black/[0.06] p-3">
                <div className="rounded-[22px] bg-brand-50 p-3 pl-4 text-ink ring-1 ring-brand-600/25">
                  <div className="flex items-center gap-3">
                    <LiveWave state={p.live.state} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold" aria-live="polite">
                        {LIVE_LABEL[p.live.state]}
                      </p>
                      <p className="line-clamp-2 text-[12.5px] leading-snug text-ink/70">
                        {p.live.caption || (p.live.state === "connecting" ? "Allow the microphone to talk." : "Say salam, and ask anything.")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={p.onMuteLive}
                      aria-pressed={p.live.muted}
                      aria-label={p.live.muted ? "Unmute your microphone" : "Mute your microphone"}
                      className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full transition", p.live.muted ? "bg-ink text-white" : "bg-ink/[0.06] text-ink hover:bg-ink/10")}
                    >
                      {p.live.muted ? <MicOff className="h-[18px] w-[18px]" /> : <Mic className="h-[18px] w-[18px]" />}
                    </button>
                    <button
                      type="button"
                      onClick={p.onEndLive}
                      aria-label="End the call"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E5484D] text-white transition hover:bg-[#d23c41]"
                    >
                      <PhoneOff className="h-[18px] w-[18px]" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 px-2 text-center text-[11px] leading-tight text-muted-foreground">
                  {p.live.disclosure || "Live voice by EESI. Speak naturally; you can interrupt Nur anytime."} <BuildStamp />
                </p>
              </div>
            ) : (
            <form
              className="border-t border-black/[0.06] p-3"
              onSubmit={(e) => {
                e.preventDefault();
                p.onSend(p.draft);
              }}
            >
              {p.live.error && <p className="mb-2 px-2 text-center text-[12px] font-medium text-[#B4232A]">{p.live.error}</p>}
              {p.canLive && !p.live.error && p.messages.filter((m) => m.from === "you").length === 0 && (
                <button
                  type="button"
                  onClick={p.onStartLive}
                  className="mb-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-2.5 text-[13.5px] font-semibold text-white shadow-soft transition hover:bg-brand-900"
                >
                  <AudioLines className="h-4 w-4 text-gold-300" /> Talk with Nur, out loud
                </button>
              )}
              <div className="flex items-center gap-2 rounded-full bg-[#F5F2EB] p-1.5 pl-4 ring-1 ring-black/[0.05] focus-within:ring-2 focus-within:ring-gold-400/70">
                <input
                  ref={inputRef}
                  value={p.draft}
                  onChange={(e) => p.setDraft(e.target.value)}
                  placeholder="Ask about events, programs, giving…"
                  className="min-w-0 flex-1 bg-transparent text-[0.95rem] text-ink outline-none placeholder:text-ink/40"
                  aria-label="Your question for Nur"
                  dir="auto"
                  enterKeyHint="send"
                />
                {p.canLive && (
                  <button
                    type="button"
                    onClick={p.onStartLive}
                    aria-label="Talk to Nur, live"
                    title="Talk to Nur, live"
                    className="grid h-9 w-9 place-items-center rounded-full text-ink/60 transition hover:bg-black/5 hover:text-ink"
                  >
                    <Mic className="h-[18px] w-[18px]" />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Send"
                  disabled={!p.draft.trim()}
                  className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition disabled:opacity-30"
                >
                  <ArrowUp className="h-[18px] w-[18px]" />
                </button>
              </div>
              <p className="mt-2 px-2 text-center text-[11px] leading-tight text-muted-foreground">
                {p.notice ? `${p.notice} ` : ""}Nur answers from this site and can make mistakes. For anything personal, or a zakat ruling, ask the
                team: givingramadan@gmail.com <BuildStamp />
              </p>
            </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/**
 * The minimized chat: a slim bar in the corner. Nur stands on its right end and
 * says her replies in her own speech bubble (NurRoot drives that), so the page
 * stays in view. Typing, talking and the whole conversation are one tap away.
 */
function NurDock(p: Props & { inputRef: React.RefObject<HTMLInputElement | null> }) {
  const inCall = p.live.state !== "off";
  const lastNur = [...p.messages].reverse().find((m) => m.from === "nur")?.reply?.say ?? "";
  const round = "grid h-9 w-9 shrink-0 place-items-center rounded-full transition";
  return (
    <div
      ref={p.dockRef}
      role="dialog"
      aria-label={inCall ? "Live call with Nur" : "Ask Nur"}
      data-nur-ui
      className="fixed inset-x-2 bottom-2 z-[59] animate-scale-in sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[384px]"
    >
      <div
        className={cn(
          "overflow-hidden rounded-[26px] text-ink shadow-lift ring-1 backdrop-blur-xl transition-colors duration-300",
          inCall ? "bg-[#F2F9F8]/[0.97] ring-brand-600/30" : "bg-white/[0.96] ring-black/[0.07]",
        )}
      >
        {inCall ? (
          <div className="flex items-center gap-2.5 p-2 pl-2.5">
            <LiveWave state={p.live.state} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold leading-tight">{LIVE_LABEL[p.live.state]}</p>
              <p dir="auto" className="truncate text-[12px] leading-snug text-ink/60">
                {p.heard
                  ? `You: ${p.heard}`
                  : p.live.state === "connecting"
                    ? "Allow the microphone to talk."
                    : p.live.muted
                      ? "Your microphone is off."
                      : "Just talk. You can interrupt her."}
              </p>
            </div>
            <button
              type="button"
              onClick={p.onMuteLive}
              aria-pressed={p.live.muted}
              aria-label={p.live.muted ? "Unmute your microphone" : "Mute your microphone"}
              className={cn(round, p.live.muted ? "bg-ink text-white" : "bg-ink/[0.06] text-ink hover:bg-ink/10")}
            >
              {p.live.muted ? <MicOff className="h-[17px] w-[17px]" /> : <Mic className="h-[17px] w-[17px]" />}
            </button>
            <button type="button" onClick={p.onEndLive} aria-label="End the call" className={cn(round, "bg-[#E5484D] text-white hover:bg-[#d23c41]")}>
              <PhoneOff className="h-[17px] w-[17px]" />
            </button>
            <button
              type="button"
              onClick={() => p.onView("full")}
              aria-label="Open the whole conversation"
              title="Open the whole conversation"
              className={cn(round, "text-ink/55 hover:bg-black/5 hover:text-ink")}
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <form
            className="flex items-center gap-1 p-2 pl-4"
            onSubmit={(e) => {
              e.preventDefault();
              p.onSend(p.draft);
            }}
          >
            <input
              ref={p.inputRef}
              value={p.draft}
              onChange={(e) => p.setDraft(e.target.value)}
              placeholder="Ask Nur anything…"
              className="h-9 min-w-0 flex-1 bg-transparent text-[0.95rem] text-ink outline-none placeholder:text-ink/45"
              aria-label="Your question for Nur"
              dir="auto"
              enterKeyHint="send"
            />
            {p.draft.trim() ? (
              <button type="submit" aria-label="Send" className={cn(round, "bg-ink text-white")}>
                <ArrowUp className="h-[18px] w-[18px]" />
              </button>
            ) : (
              p.canLive && (
                <button
                  type="button"
                  onClick={p.onStartLive}
                  aria-label="Talk to Nur, live"
                  title="Talk to Nur, out loud"
                  className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-ink pl-3 pr-3.5 text-[13px] font-semibold text-white transition hover:bg-brand-900"
                >
                  <AudioLines className="h-4 w-4 text-gold-300" aria-hidden /> Talk
                </button>
              )
            )}
            <button
              type="button"
              onClick={() => p.onView("full")}
              aria-label="Open the whole conversation"
              title="Open the whole conversation"
              className={cn(round, "text-ink/55 hover:bg-black/5 hover:text-ink")}
            >
              <Maximize2 className="h-4 w-4" />
            </button>
            <button type="button" onClick={p.onClose} aria-label="Close" title="Close" className={cn(round, "text-ink/55 hover:bg-black/5 hover:text-ink")}>
              <X className="h-[18px] w-[18px]" />
            </button>
          </form>
        )}
        <p className="truncate px-4 pb-2 text-center text-[10.5px] leading-tight text-muted-foreground">
          {inCall ? (
            p.live.disclosure || "Live voice by EESI."
          ) : p.live.error ? (
            <span className="font-medium text-[#B4232A]">{p.live.error}</span>
          ) : (
            <>
              {p.notice ? `${p.notice} ` : ""}Nur can make mistakes. <BuildStamp />
            </>
          )}
        </p>
      </div>
      {/* Her bubble is drawn by the companion, outside the accessibility tree: say her words here too. */}
      <p className="sr-only" aria-live="polite">
        {inCall ? p.live.caption : lastNur}
      </p>
    </div>
  );
}

/** Which build of the site this is (its commit), so a report of a problem names the code it ran on. */
function BuildStamp() {
  return (
    <span className="whitespace-nowrap text-ink/30" title="The version of this site">
      · v{BUILD}
    </span>
  );
}

function IconBtn({
  label,
  onClick,
  children,
  active,
  gold,
  className,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  active?: boolean;
  gold?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-full text-ink/60 transition hover:bg-black/5 hover:text-ink",
        active && "bg-gold-100 text-gold-700",
        gold && "bg-gold-100 text-gold-700 hover:bg-gold-200 hover:text-gold-700",
        className,
      )}
    >
      {children}
    </button>
  );
}

function NurBubble({
  m,
  last,
  onChip,
  onClose,
}: {
  m: ChatMessage;
  last: boolean;
  onChip: (q: string) => void;
  onClose: () => void;
}) {
  const r = m.reply!;
  const words = r.say.split(/[ \t]+/);
  const done = !m.streaming && m.words >= words.length;
  return (
    <div className="flex flex-col items-start gap-2">
      <div className="max-w-[90%] rounded-2xl rounded-tl-md bg-[#F3EFE6] px-3.5 py-2.5 text-[0.95rem] leading-relaxed text-ink">
        <p dir="auto" className="whitespace-pre-line">
          {words.map((w, i) => (
            <span key={i} className={cn("transition-opacity duration-200", i < m.words ? "opacity-100" : "opacity-0")}>
              <Linked word={w} />{" "}
            </span>
          ))}
          {m.streaming && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-ink/60" aria-hidden />}
        </p>
        {done && r.more && r.more.length > 0 && (
          <ul className="mt-2 animate-fade-in space-y-1.5 text-[0.9rem] text-ink/80">
            {r.more.map((line, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {done && r.actions && r.actions.length > 0 && (
        <div className="flex animate-fade-in flex-wrap gap-1.5">
          {r.actions.map((a) =>
            a.external ? (
              <a
                key={a.label}
                href={a.href}
                target={a.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium text-white transition hover:bg-brand-900"
              >
                {a.label} ↗
              </a>
            ) : (
              <Link
                key={a.label}
                href={a.href}
                onClick={onClose}
                className="rounded-full bg-ink px-3.5 py-2 text-[13px] font-medium text-white transition hover:bg-brand-900"
              >
                {a.label} →
              </Link>
            ),
          )}
        </div>
      )}
      {done && last && r.chips && r.chips.length > 0 && (
        <div className="flex animate-fade-in flex-wrap gap-1.5">
          {r.chips.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onChip(c)}
              className="rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-ink ring-1 ring-black/10 transition hover:ring-black/30"
            >
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** A word from Nur, as a link when it is one (a page, a form, an email). */
function Linked({ word }: { word: string }) {
  const m = word.match(/^(.*?)((?:https?:\/\/|www\.)[^\s]+?|[\w.+-]+@[\w-]+\.[\w.-]+?)([.,;:!?)\]]*)$/);
  if (!m) return <>{word}</>;
  const [, before, target, after] = m;
  const email = target.includes("@") && !target.startsWith("http");
  const href = email ? `mailto:${target}` : target.startsWith("http") ? target : `https://${target}`;
  const internal = !email && /^https?:\/\/(www\.)?ramadangiving\.ca/.test(href);
  const label = internal ? href.replace(/^https?:\/\/(www\.)?ramadangiving\.ca/, "") || "/" : target.replace(/^https?:\/\//, "");
  return (
    <>
      {before}
      <a
        href={internal ? label : href}
        target={email || internal ? undefined : "_blank"}
        rel="noopener noreferrer"
        className="font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-2 [overflow-wrap:anywhere] hover:decoration-brand-700"
      >
        {internal ? `ramadangiving.ca${label === "/" ? "" : label}` : label}
      </a>
      {after}
    </>
  );
}

/** Five bars that move with the call: still while listening, busy while Nur talks. */
function LiveWave({ state }: { state: LiveState }) {
  const busy = state === "speaking";
  const think = state === "thinking" || state === "connecting";
  return (
    <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center gap-[3px] rounded-full bg-brand-600/10">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={cn(
            "w-[3px] rounded-full bg-brand-600",
            busy ? "animate-[nurwave_0.9s_ease-in-out_infinite]" : think ? "animate-pulse" : "",
          )}
          style={{ height: busy ? 18 : think ? 10 : [6, 10, 14, 10, 6][i], animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </span>
  );
}
