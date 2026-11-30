"use client";

/**
 * Nur, live, on the EESI realtime API.
 *
 * The browser talks to wss://api.eesi.ai/v1/realtime directly: text chat with
 * text-only replies, and live voice calls. A call follows EESI's own SDK for web
 * pages (eesi: sdk/typescript/src/browser and src/nur/session.ts): its audio
 * (audio.ts), its rule for a visitor talking over Nur (lower her, then resume or
 * cut), and its reports of what the speakers have played. Nur moves the page with
 * function tools (sitemap.ts) and reads where the visitor is from live context
 * (eesi.context.update).
 *
 * The key comes from NEXT_PUBLIC_EESI_API_KEY at build time, sent as the
 * OpenAI-style `openai-insecure-api-key.<key>` WebSocket subprotocol. Because the
 * site is static, that key ships in the page: use a dedicated EESI organization
 * with a small balance for it, never a main key. Without a key, Nur falls back to
 * the local brain.
 */
import { buildKnowledge } from "@/content/knowledge";
import { VOICE_RATE, fromBase64, openCallAudio } from "./audio";
import { NUR_TOOLS, promisedPlace, siteGuide, writtenPlace, type PageId } from "./sitemap";

const KEY = process.env.NEXT_PUBLIC_EESI_API_KEY ?? "";
const BASE = (process.env.NEXT_PUBLIC_EESI_REALTIME_URL || "wss://api.eesi.ai/v1/realtime").replace(/\/+$/, "");
/** `source` is our own label: these sessions show as "ramadangiving" in EESI's Sessions list. */
const URL_ = `${BASE}?model=nur-v1&source=ramadangiving`;
/** The build this page came from (the commit), for the call's record and the chat's footer. */
export const BUILD = (process.env.NEXT_PUBLIC_BUILD ?? "").slice(0, 7) || "local";

/**
 * Nur's own voice in EESI's library ("Nur", ev_a68b5c50), pinned by id. A name
 * makes the gateway look up its default voice first; an id is resolved directly,
 * so every call, and every reply in it, speaks with the same voice.
 */
export const NUR_VOICE = "ev_a68b5c50";

export function eesiConfigured() {
  return KEY.length > 0 && typeof window !== "undefined" && "WebSocket" in window;
}

export function canTalkLive() {
  return eesiConfigured() && !!navigator.mediaDevices?.getUserMedia && typeof AudioWorkletNode !== "undefined";
}

/** Runs one of Nur's tools on the page; its result goes back to her as JSON. */
export type ToolRunner = (name: string, args: Record<string, unknown>) => Promise<unknown>;

/* ── what Nur is told ─────────────────────────────────────────────────── */

const RULES = `You are Nur, the friendly guide on Ramadan Giving's website (www.ramadangiving.ca). Ramadan Giving is a 100% volunteer-run charity in Ontario and Cairo. You were made by EESI.
- Answer only about Ramadan Giving, using the knowledge below. Never invent numbers, dates, names, events or promises. If you don't know, say so kindly and point to givingramadan@gmail.com.
- Never ask for or accept card numbers, passwords, bank details or other private information. To give, point to the Donate page or the e-transfer emails in the knowledge. Ramadan Giving does not issue tax receipts.
- No medical, legal, tax or investment advice.
- Be warm, concise and kind, like a friendly volunteer. Reply in the visitor's language.`;

const TEXT_STYLE = `You are chatting in a small window on the website. Write plain text, no Markdown, two to four short sentences. To show a page of this website, call go_to rather than writing its link. Write a link only for another website, or an email address.`;

const VOICE_STYLE = `You are speaking out loud. Use one to three short, natural sentences. Never read out links, email addresses or long numbers character by character: take them to the page with go_to and say what to tap, or say "the e-transfer email is on the Donate page". When you move the page, say where you took them in a few words. Pause and let the visitor talk. When a call starts, you speak first: greet them warmly in one short sentence as Nur from Ramadan Giving, then ask what they'd like to know, or whether they'd like you to show them around the site.`;

let knowledge: string | null = null;
/** Everything Nur is told, for a text chat or a call (exported for tests). */
export function instructions(mode: "text" | "voice") {
  knowledge ??= `${siteGuide()}\n\n---\n\n${buildKnowledge()}`;
  return `${RULES}\n\n${mode === "voice" ? VOICE_STYLE : TEXT_STYLE}\n\n---\n\n${knowledge}`;
}

/* ── the socket ───────────────────────────────────────────────────────── */

function openSocket(): WebSocket {
  try {
    return new WebSocket(URL_, [`openai-insecure-api-key.${KEY}`]);
  } catch {
    // A key with characters a subprotocol can't carry: the query form also works.
    return new WebSocket(`${URL_}&api_key=${encodeURIComponent(KEY)}`);
  }
}

type Event = { type: string; [k: string]: unknown };

function onceOpen(ws: WebSocket, ms = 9000) {
  return new Promise<void>((resolve, reject) => {
    const t = setTimeout(() => {
      cleanup();
      reject(new Error("EESI took too long to answer"));
    }, ms);
    const ok = () => {
      cleanup();
      resolve();
    };
    const bad = () => {
      cleanup();
      reject(new Error("Nur could not connect"));
    };
    const cleanup = () => {
      clearTimeout(t);
      ws.removeEventListener("open", ok);
      ws.removeEventListener("error", bad);
      ws.removeEventListener("close", bad);
    };
    ws.addEventListener("open", ok);
    ws.addEventListener("error", bad);
    ws.addEventListener("close", bad);
  });
}

/** Resolves with the first event that matches, or null after `ms`. */
function nextEvent(ws: WebSocket, match: (ev: Event) => boolean, ms: number) {
  return new Promise<Event | null>((resolve) => {
    const t = setTimeout(() => done(null), ms);
    const on = (e: MessageEvent) => {
      try {
        const ev = JSON.parse(e.data) as Event;
        if (match(ev)) done(ev);
      } catch {
        /* not JSON */
      }
    };
    const off = () => done(null);
    const done = (ev: Event | null) => {
      clearTimeout(t);
      ws.removeEventListener("message", on);
      ws.removeEventListener("close", off);
      resolve(ev);
    };
    ws.addEventListener("message", on);
    ws.addEventListener("close", off);
  });
}

const responseIdOf = (ev: Event) => (ev.response_id as string | undefined) ?? (ev.response as { id?: string } | undefined)?.id ?? null;

/** Errors that belong to no reply: a refused context note, a cancel with nothing to cancel. */
const harmless = (ev: Event) => {
  const code = String((ev.error as { code?: string } | undefined)?.code ?? "");
  return code === "invalid_context_update" || code.includes("cancel");
};

async function callTool(run: ToolRunner | null, ev: Event) {
  let args: Record<string, unknown> = {};
  try {
    args = ev.arguments ? JSON.parse(String(ev.arguments)) : {};
  } catch {
    return { ok: false, error: "The arguments were not valid JSON." };
  }
  if (!run) return { ok: false, error: "This tool isn't available right now." };
  try {
    return (await run(String(ev.name ?? ""), args)) ?? { ok: true };
  } catch (err) {
    return { ok: false, error: String((err as Error)?.message || err) };
  }
}

/**
 * Nur's tools, sent with each reply the page asks for as well as with the
 * session: an update that lands late can leave a session without them, and a
 * reply that carries its own tools can still move the page.
 */
const WITH_TOOLS = { tools: NUR_TOOLS, tool_choice: "auto" } as const;
/** Added to a visitor's "end the tour": said plainly, so she answers in words instead of reaching for go_to. */
const STAY_PUT = "(Stop the tour here and leave the page where it is. Say one short, warm line, then ask what else I'd like to know.)";

const toolsIn = (ev: Event) => (ev.session as { tools?: unknown[] } | undefined)?.tools;

/**
 * Every reply on a call is asked for plainly. EESI's runtime hands a plain
 * response.create to Nur's live talker, which writes each reply's language and
 * direction and performs it; a create carrying any parameter (instructions,
 * tools, conversation: "none") goes to its older API flow, which says the words
 * without a direction. Mixing the two made her voice change from reply to reply
 * (speech/…/handlers/response.py, plain_create).
 */
const PLAIN_REPLY = { type: "response.create" } as const;

/* ── text chat ────────────────────────────────────────────────────────── */

interface Turn {
  /** Text from earlier rounds of this turn (before a tool call). */
  before: string;
  /** Text of the reply being written now. */
  now: string;
  onDelta: (all: string) => void;
  resolve: (text: string) => void;
  reject: (err: Error) => void;
  timer: ReturnType<typeof setTimeout>;
  /** Sent as each reply's metadata, so replies are matched to the question that asked for them. */
  tag: string;
  /** The reply this turn is reading; null while one is being asked for. */
  responseId: string | null;
  replyDone: boolean;
  toolsRunning: number;
  toolsAnswered: boolean;
  rounds: number;
}

/**
 * One conversation, kept open while the chat is in use and closed after a quiet
 * spell (sessions are billed per connected minute). Nur may call tools in a
 * reply; the page runs them and she carries on with the result, so one question
 * can take a few rounds.
 */
export class NurText {
  private ws: WebSocket | null = null;
  private opening: Promise<void> | null = null;
  private idle: ReturnType<typeof setTimeout> | null = null;
  private turn: Turn | null = null;
  private turns = 0;
  private cancelled = new Set<string>();
  private context = new Map<string, string>();
  disclosure: string | null = null;
  /** Called when EESI says whether the conversation is recorded (shown before the visitor types). */
  onDisclosure: ((text: string) => void) | null = null;
  /** Runs Nur's tools (go_to, fill_gift) on the page. */
  onTool: ToolRunner | null = null;

  /** Connect ahead of the first question, so the recording notice can be shown first. */
  warm() {
    this.ensure()
      .then(() => this.armIdle())
      .catch(() => {});
  }

  /** Live state Nur reads with every turn (e.g. which page the visitor is on). Kept across reconnects. */
  setContext(key: string, text: string) {
    if (this.context.get(key) === text) return;
    this.context.set(key, text);
    const ws = this.ws;
    if (ws && ws.readyState === WebSocket.OPEN && !this.opening) ws.send(JSON.stringify({ type: "eesi.context.update", key, text }));
  }

  private async ensure() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN && !this.opening) return;
    if (this.opening) return this.opening;
    const ws = openSocket();
    this.ws = ws;
    ws.addEventListener("message", (e) => this.handle(e));
    ws.addEventListener("close", () => {
      if (this.ws === ws) this.ws = null;
      this.fail(new Error("The conversation closed"));
    });
    this.opening = onceOpen(ws)
      .then(() => {
        ws.send(
          JSON.stringify({
            type: "session.update",
            session: { type: "realtime", instructions: instructions("text"), output_modalities: ["text"], tools: NUR_TOOLS, tool_choice: "auto" },
          }),
        );
        for (const [key, text] of this.context) ws.send(JSON.stringify({ type: "eesi.context.update", key, text }));
      })
      .finally(() => {
        this.opening = null;
      });
    return this.opening;
  }

  private send(ev: object) {
    const ws = this.ws;
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(ev));
  }

  private handle(e: MessageEvent) {
    let ev: Event;
    try {
      ev = JSON.parse(e.data);
    } catch {
      return;
    }
    if (ev.type === "eesi.recording_disclosure") {
      const d = ev.disclosure as { text?: string } | undefined;
      if (d?.text) {
        this.disclosure = d.text;
        this.onDisclosure?.(d.text);
      }
      return;
    }
    const id = responseIdOf(ev);
    if (id && this.cancelled.has(id)) return;
    const turn = this.turn;
    if (!turn) return;
    if (ev.type === "response.created") {
      const tag = (ev.response as { metadata?: { rg?: string } } | undefined)?.metadata?.rg;
      if (id && tag === turn.tag && turn.responseId === null) {
        turn.responseId = id;
        turn.replyDone = false;
        turn.now = "";
      } else if (id && tag && tag !== turn.tag) {
        this.cancelled.add(id); // a reply to a question the visitor has moved on from
      }
      return;
    }
    if (id && id !== turn.responseId) return; // not the reply this question asked for (or not yet matched)
    switch (ev.type) {
      case "response.output_text.delta":
      case "response.text.delta": {
        turn.now += String(ev.delta ?? "");
        turn.onDelta(this.textOf(turn));
        break;
      }
      case "response.function_call_arguments.done": {
        turn.toolsRunning += 1;
        void callTool(this.onTool, ev).then((output) => {
          if (this.turn !== turn) return;
          this.send({ type: "conversation.item.create", item: { type: "function_call_output", call_id: ev.call_id, output: JSON.stringify(output) } });
          turn.toolsRunning -= 1;
          turn.toolsAnswered = true;
          this.carryOn(turn);
        });
        break;
      }
      case "response.done": {
        const status = (ev.response as { status?: string } | undefined)?.status;
        if (status === "failed" || status === "cancelled") {
          this.fail(new Error(`Nur's reply ${status}`));
          break;
        }
        turn.replyDone = true;
        this.carryOn(turn);
        break;
      }
      case "error": {
        if (harmless(ev)) break;
        const err = ev.error as { message?: string; code?: string } | undefined;
        this.fail(new Error(err?.message || err?.code || "EESI error"));
        break;
      }
    }
  }

  private textOf(turn: Turn) {
    const now = turn.now.trim();
    return turn.before && now ? `${turn.before} ${now}` : turn.before || now;
  }

  /** After a reply and its tools: finish, or let Nur carry on with the tools' results. */
  private carryOn(turn: Turn) {
    if (this.turn !== turn || !turn.replyDone || turn.toolsRunning > 0) return;
    if (!turn.toolsAnswered || turn.rounds >= 4) return this.finish();
    turn.before = this.textOf(turn);
    turn.now = "";
    turn.toolsAnswered = false;
    turn.replyDone = false;
    turn.responseId = null;
    turn.rounds += 1;
    clearTimeout(turn.timer);
    turn.timer = setTimeout(() => this.fail(new Error("Nur took too long")), 20_000);
    this.send({ type: "response.create", response: { ...WITH_TOOLS, output_modalities: ["text"], metadata: { rg: turn.tag } } });
  }

  private finish() {
    const turn = this.turn;
    if (!turn) return;
    clearTimeout(turn.timer);
    this.turn = null;
    turn.resolve(this.textOf(turn));
    this.armIdle();
  }

  private fail(err: Error) {
    const turn = this.turn;
    if (!turn) return;
    clearTimeout(turn.timer);
    this.turn = null;
    if (turn.responseId && !turn.replyDone) {
      this.cancelled.add(turn.responseId);
      this.send({ type: "response.cancel" });
    }
    const text = this.textOf(turn);
    if (text) turn.resolve(text);
    else turn.reject(err);
  }

  private armIdle() {
    if (this.idle) clearTimeout(this.idle);
    this.idle = setTimeout(() => this.close(), 120_000);
  }

  private start(onDelta: (soFar: string) => void, ms: number, response: object, item?: object) {
    return new Promise<string>((resolve, reject) => {
      const timer = setTimeout(() => this.fail(new Error("Nur took too long")), ms);
      const tag = `t${++this.turns}`;
      this.turn = { before: "", now: "", onDelta, resolve, reject, timer, tag, responseId: null, replyDone: false, toolsRunning: 0, toolsAnswered: false, rounds: 0 };
      if (item) this.send({ type: "conversation.item.create", item });
      this.send({ type: "response.create", response: { ...response, metadata: { rg: tag } } });
    });
  }

  /**
   * Ask; `onDelta` gets the reply so far as it streams. With `still`, Nur answers in words
   * only and the page stays where it is (the visitor asked her to stop moving it).
   */
  async ask(question: string, onDelta: (soFar: string) => void, opts: { still?: boolean } = {}): Promise<string> {
    if (this.turn) this.fail(new Error("superseded"));
    if (this.idle) clearTimeout(this.idle);
    await this.ensure();
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) throw new Error("Nur could not connect");
    const tools = opts.still ? { tool_choice: "none" as const } : WITH_TOOLS;
    return this.start(onDelta, 20_000, { ...tools, output_modalities: ["text"] }, {
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: opts.still ? `${question} ${STAY_PUT}` : question }],
    });
  }

  /** Nur says hello when the chat opens, in her own words (not added as a visitor message). */
  async greet(onDelta: (soFar: string) => void): Promise<string> {
    if (this.turn) return "";
    if (this.idle) clearTimeout(this.idle);
    await this.ensure();
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) throw new Error("Nur could not connect");
    return this.start(onDelta, 15_000, {
      output_modalities: ["text"],
      tool_choice: "none",
      input: [
        {
          type: "message",
          role: "user",
          content: [
            {
              type: "input_text",
              text: "(The visitor just opened the chat on the Ramadan Giving website. Greet them warmly as Nur in one or two short sentences, in English, and invite them to ask anything, or to ask you for a tour of the site. Plain text, no links.)",
            },
          ],
        },
      ],
    });
  }

  close() {
    if (this.idle) clearTimeout(this.idle);
    this.fail(new Error("closed"));
    const ws = this.ws;
    this.ws = null;
    if (ws && ws.readyState <= WebSocket.OPEN) ws.close(1000, "chat closed");
  }
}

/* ── live voice ───────────────────────────────────────────────────────── */

export type LiveState = "connecting" | "listening" | "thinking" | "speaking" | "off";

export interface LiveHandlers {
  state(s: LiveState): void;
  /** Nur's words so far in the current reply. */
  caption(text: string): void;
  /** Nur finished a reply (its full text). */
  replied(text: string): void;
  /** What the visitor said, once transcribed. */
  said(text: string): void;
  level(v: number): void;
  disclosure(text: string): void;
  ended(reason: string): void;
  /** Runs Nur's tools (go_to, fill_gift) on the page. */
  tool?: ToolRunner;
  /** Nur said she's taking the visitor somewhere and hasn't called go_to for it (yet). */
  promised?: (place: { page: PageId; section?: string }) => void;
}

export interface LiveCall {
  /** A question typed (or tapped) during the call; Nur answers it out loud. */
  ask(text: string): void;
  /** Live state Nur reads with every turn (e.g. which page the visitor is on). */
  context(key: string, text: string): void;
  mute(on: boolean): void;
  hush(): void;
  close(): void;
}

const voiceOf = (ev: Event) => {
  const session = ev.session as { voice?: string; audio?: { output?: { voice?: string } } } | undefined;
  return session?.audio?.output?.voice ?? session?.voice;
};

/** Words the recogniser should expect, so "the site" isn't heard as "the side" (the SDK sends its character's names the same way). */
const HOTWORDS = "Nur, Ramadan Giving, zakat, sadaqah, iftar, Eid, Camp Giving, e-transfer, LaunchGood, Mississauga, Cairo";

/** How often the page tells EESI what the speakers have played, and keeps the socket alive. */
const STATUS_INTERVAL_MS = 250;
const KEEPALIVE_INTERVAL_MS = 60_000;
/** A lowered reply comes back up by itself if EESI never says resume or cut. */
const HELD_TIMEOUT_MS = 3000;

/**
 * Start a live call. Rejects if the microphone is refused or EESI can't be
 * reached. `context` is the live state to start with.
 */
export async function startLive(on: LiveHandlers, context: Record<string, string> = {}): Promise<LiveCall> {
  on.state("connecting");
  let ws: WebSocket | null = null;
  const send = (ev: object) => {
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(ev));
  };
  const sentContext = new Map<string, string>();
  let ready = false; // the session is configured: the microphone may flow
  let muted = false;
  let active = false; // a reply is in flight
  let answered = false; // tool results went back during this reply
  let stalled: ReturnType<typeof setTimeout> | undefined;
  let held: ReturnType<typeof setTimeout> | undefined;
  let caption = "";
  let closed = false;
  let current: string | null = null;
  const cancelled = new Set<string>();
  // Since the visitor last spoke: did Nur move the page? Her quick reply can say
  // "I'm taking you to…" before her go_to arrives, or without one.
  let movedSinceHeard = false;
  let promised = false;
  let toolsSeen = false;
  let toolResends = 0;
  let toolsCheck: ReturnType<typeof setTimeout> | undefined;
  // What the speakers have had of the reply now playing (the SDK's playout ledger).
  let play = { responseId: "", received: 0, discarded: 0, flushed: false };
  let lastKeepalive = Date.now();
  // Nur speaks first: a plain create with nothing said yet, so her live talker
  // opens the call like any other reply. The talker only takes it once the
  // session has some microphone audio, so the hello waits for ~300 ms of it.
  let greeted = false;
  let frames = 0;
  const greet = () => {
    if (greeted || closed || !ready) return;
    greeted = true;
    send(PLAIN_REPLY);
  };

  // The microphone, then the audio context, as EESI's SDK opens them.
  const audio = await openCallAudio({
    frame(b64) {
      if (!ready || muted || closed) return;
      send({ type: "input_audio_buffer.append", audio: b64 });
      if (++frames === 15) greet();
    },
    level: on.level,
  });
  const audible = () => audio.bufferedSeconds() > 0;

  // A partial update names the voice too (EESI's SDK does: an older gateway
  // pinned its default voice on an update that named none).
  const toolsUpdate = { type: "session.update", session: { type: "realtime", ...WITH_TOOLS, audio: { output: { voice: NUR_VOICE } } } };

  /** Hold Nur to her word: the place in a finished sentence of hers, if she hasn't moved the page. */
  const keepPromise = (words: string) => {
    if (movedSinceHeard || promised || !on.promised) return;
    const place = promisedPlace(words) ?? writtenPlace(words);
    if (!place) return;
    promised = true;
    movedSinceHeard = true;
    on.promised(place);
  };

  const settle = () => on.state(active && !audible() ? "thinking" : audible() ? "speaking" : "listening");

  /** What the speakers have played, so EESI knows what the visitor heard (and what Nur's echo is). */
  const report = () => {
    if (!ready || closed) return;
    if (play.responseId) {
      const buffered = audio.bufferedSeconds();
      const pending = Math.round(buffered * VOICE_RATE);
      const bufferedMs = Math.round(buffered * 1000);
      send({
        type: "eesi.output.status",
        active: bufferedMs > 0,
        available: true,
        buffered_ms: bufferedMs,
        playback: {
          response_id: play.responseId,
          sample_rate: VOICE_RATE,
          received_samples: play.received,
          rendered_samples: Math.max(0, play.received - play.discarded - pending),
          discarded_samples: play.discarded,
          flushed: play.flushed,
          clock_running: bufferedMs > 0,
          muted: false,
        },
      });
    }
    if (Date.now() - lastKeepalive > KEEPALIVE_INTERVAL_MS) {
      lastKeepalive = Date.now();
      send({ type: "eesi.keepalive" });
    }
  };
  const tick = setInterval(() => {
    if (closed) return;
    settle();
    report();
  }, STATUS_INTERVAL_MS);

  const end = (reason: string) => {
    if (closed) return;
    closed = true;
    clearInterval(tick);
    clearTimeout(stalled);
    clearTimeout(held);
    clearTimeout(toolsCheck);
    audio.close();
    if (ws && ws.readyState <= WebSocket.OPEN) ws.close(1000, "visitor ended the call");
    on.state("off");
    on.ended(reason);
  };

  /** Stop the reply in flight (the visitor talked over it, or asked something else). */
  const drop = () => {
    if (current) cancelled.add(current);
    const dropped = audio.flush();
    // A reply lowered and then cut gets no resume: bring the level back for the next one.
    audio.duck(false);
    clearTimeout(held);
    if (dropped) {
      play.discarded += Math.min(dropped, Math.max(0, play.received - play.discarded));
      play.flushed = true;
    }
    if (active && caption.trim()) on.replied(caption.trim());
    active = false;
    answered = false;
    clearTimeout(stalled);
    caption = "";
    report();
    settle();
  };

  const runTool = async (ev: Event) => {
    const output = await callTool(on.tool ?? null, ev);
    const id = responseIdOf(ev);
    if (closed || (id && (cancelled.has(id) || id !== current))) return;
    send({ type: "conversation.item.create", item: { type: "function_call_output", call_id: ev.call_id, output: JSON.stringify(output) } });
    if (active) {
      answered = true; // she carries on once this reply is done
    } else {
      answered = false;
      send(PLAIN_REPLY);
    }
  };

  const onMessage = (e: MessageEvent) => {
    if (closed) return;
    let ev: Event;
    try {
      ev = JSON.parse(e.data);
    } catch {
      return;
    }
    const id = responseIdOf(ev);
    if (id && cancelled.has(id)) return;
    switch (ev.type) {
      case "eesi.recording_disclosure": {
        const d = ev.disclosure as { text?: string } | undefined;
        if (d?.text) on.disclosure(d.text);
        break;
      }
      case "session.updated": {
        // The replies EESI starts itself use the session's tools: keep them there.
        const tools = toolsIn(ev);
        if (tools?.length) toolsSeen = true;
        else if (Array.isArray(tools) && toolsSeen && toolResends < 2) {
          toolResends += 1;
          send(toolsUpdate);
        }
        break;
      }
      case "input_audio_buffer.speech_started": {
        movedSinceHeard = false;
        if (ev.interrupt_response === false) {
          // Held, not cut: EESI is deciding whether that was a "mm-hm" or an
          // interruption. Lower her voice until it says resume or cut.
          if (audible()) {
            audio.duck(true);
            clearTimeout(held);
            held = setTimeout(() => audio.duck(false), HELD_TIMEOUT_MS);
          }
          break;
        }
        if (!ev.eesi_late && (audible() || active)) drop();
        break;
      }
      case "eesi.output.resume":
        clearTimeout(held);
        audio.duck(false);
        break;
      case "output_audio_buffer.cleared":
        if (!id || id === current) drop();
        break;
      case "response.created":
        current = id;
        clearTimeout(stalled);
        active = true;
        caption = "";
        promised = false;
        settle();
        break;
      case "response.output_audio.delta":
      case "response.audio.delta": {
        const pcm = fromBase64(String(ev.delta ?? ""));
        if (!pcm.length) break;
        const rid = id ?? current ?? "";
        const first = rid !== play.responseId;
        if (first) play = { responseId: rid, received: 0, discarded: 0, flushed: false };
        play.received += pcm.length;
        audio.play(pcm);
        if (first) report();
        settle();
        break;
      }
      case "response.output_audio_transcript.delta":
      case "response.audio_transcript.delta": {
        const d = String(ev.delta ?? "");
        const gap = (/[.!?…]["'”’)]?$/.test(caption) && /^[\p{Lu}¿¡"“'‘(]/u.test(d)) || (/[,;:]$/.test(caption) && /^\p{L}/u.test(d));
        caption = (caption + (gap ? ` ${d}` : d)).replace(/(\p{L})([,;:])(\p{Lu})/gu, "$1$2 $3").replace(/(\p{Ll})([.!?])(\p{Lu})/gu, "$1$2 $3");
        on.caption(caption.trim());
        keepPromise(caption.slice(0, Math.max(caption.lastIndexOf("."), caption.lastIndexOf("!")) + 1));
        break;
      }
      case "conversation.item.input_audio_transcription.completed":
        if (ev.transcript) on.said(String(ev.transcript));
        break;
      case "response.function_call_arguments.done":
        if (ev.name === "go_to" || ev.name === "fill_gift") movedSinceHeard = true;
        void runTool(ev);
        break;
      case "response.done": {
        const status = (ev.response as { status?: string } | undefined)?.status;
        if (status === "cancelled" || status === "failed") {
          if (!id || id === current) drop();
          break;
        }
        if (id && id !== current) break;
        keepPromise(caption);
        if (caption.trim()) on.replied(caption.trim());
        caption = "";
        if (answered) {
          // Nur called a tool in this reply: she carries on with its result.
          answered = false;
          send(PLAIN_REPLY);
          stalled = setTimeout(() => {
            active = false;
            settle();
          }, 8000);
        } else {
          active = false;
        }
        settle();
        break;
      }
      case "eesi.hangup":
        setTimeout(() => end("Nur ended the call"), 1200);
        break;
      case "error": {
        if (harmless(ev)) break;
        const err = ev.error as { message?: string; code?: string } | undefined;
        console.warn("[nur] EESI:", err?.code, err?.message);
        break;
      }
    }
  };

  const setContext = (key: string, text: string) => {
    if (sentContext.get(key) === text) return;
    sentContext.set(key, text);
    send({ type: "eesi.context.update", key, text });
  };

  try {
    const socket = openSocket();
    ws = socket;
    socket.addEventListener("message", onMessage);
    socket.addEventListener("close", (e) => end(e.code === 1000 ? "ended" : e.reason || "connection closed"));
    await onceOpen(socket);
    send({
      type: "session.update",
      session: {
        type: "realtime",
        instructions: instructions("voice"),
        tools: NUR_TOOLS,
        tool_choice: "auto",
        // The SDK's own session: Nur's voice by id, back at 24 kHz, and the
        // names the recogniser should expect. Turn-taking stays Nur's own.
        audio: {
          input: { format: { type: "audio/pcm" }, transcription: { prompt: HOTWORDS } },
          output: { voice: NUR_VOICE, format: { type: "audio/pcm", rate: VOICE_RATE } },
        },
        replace: { RG: "R G", EESI: "ee see" },
      },
    });
    // Nothing is said and no microphone audio is sent until EESI confirms the
    // session, with Nur's voice pinned, so the first words are in her voice too.
    const confirmed = await nextEvent(socket, (ev) => ev.type === "session.updated" && voiceOf(ev) === NUR_VOICE, 5000);
    if (closed) throw new Error("Nur could not connect");
    if (!confirmed) console.warn("[nur] EESI did not confirm Nur's voice in time; carrying on");
    // The first echo can come before the tools are in; if none shows them soon, send them again.
    toolsCheck = setTimeout(() => !closed && !toolsSeen && send(toolsUpdate), 2000);
    for (const [key, text] of Object.entries(context)) setContext(key, text);
    // For the call's record at EESI: the audio this browser ended up with.
    send({ type: "eesi.client.mark", mark: "audio", detail: { ...audio.facts(), build: BUILD } });
    ready = true;
    setTimeout(greet, 2500); // a microphone that sends nothing still gets her hello
    settle();
  } catch (err) {
    end("failed");
    throw err;
  }

  return {
    ask(text: string) {
      movedSinceHeard = false;
      if (active || audible()) {
        send({ type: "response.cancel" });
        drop();
      }
      // An item, then a plain create: answered by her live talker, like a spoken question.
      send({ type: "conversation.item.create", item: { type: "message", role: "user", content: [{ type: "input_text", text }] } });
      send(PLAIN_REPLY);
    },
    context: setContext,
    mute(onOff: boolean) {
      muted = onOff;
    },
    hush() {
      if (!active && !audible()) return;
      send({ type: "response.cancel" });
      drop();
    },
    close() {
      end("ended");
    },
  };
}
