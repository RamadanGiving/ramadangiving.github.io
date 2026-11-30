"use client";

/**
 * Nur, live, on the EESI realtime API.
 *
 * The browser talks to wss://api.eesi.ai/v1/realtime directly: text chat with
 * text-only replies, and live voice (16 kHz PCM16 up, Nur's voice back, barge-in,
 * captions both ways). Mirrors eesi.ai's own client (memo/js/nur/live.js).
 *
 * The key comes from NEXT_PUBLIC_EESI_API_KEY at build time, sent as the
 * OpenAI-style `openai-insecure-api-key.<key>` WebSocket subprotocol. Because the
 * site is static, that key ships in the page: use a dedicated EESI organization
 * with a small balance for it, never a main key. Without a key, Nur falls back to
 * the local brain and the browser's own voice.
 */
import { buildKnowledge } from "@/content/knowledge";

const KEY = process.env.NEXT_PUBLIC_EESI_API_KEY ?? "";
const BASE = (process.env.NEXT_PUBLIC_EESI_REALTIME_URL || "wss://api.eesi.ai/v1/realtime").replace(/\/+$/, "");
const URL_ = `${BASE}?model=nur-v1`;
const WIRE_RATE = 16000;

export function eesiConfigured() {
  return KEY.length > 0 && typeof window !== "undefined" && "WebSocket" in window;
}

export function canTalkLive() {
  return eesiConfigured() && !!navigator.mediaDevices?.getUserMedia && typeof AudioWorkletNode !== "undefined";
}

/* ── what Nur is told ─────────────────────────────────────────────────── */

const RULES = `You are Nur, the friendly guide on Ramadan Giving's website (www.ramadangiving.ca). Ramadan Giving is a 100% volunteer-run charity in Ontario and Cairo. You were made by EESI.
- Answer only about Ramadan Giving, using the knowledge below. Never invent numbers, dates, names, events or promises. If you don't know, say so kindly and point to givingramadan@gmail.com.
- Never ask for or accept card numbers, passwords, bank details or other private information. To give, point to the Donate page or the e-transfer emails in the knowledge. Ramadan Giving does not issue tax receipts.
- No medical, legal, tax or investment advice.
- Be warm, concise and kind, like a friendly volunteer. Reply in the visitor's language.`;

const TEXT_STYLE = `You are chatting in a small window on the website. Write plain text, no Markdown, two to four short sentences. When a page or form helps, include its full link once.`;

const VOICE_STYLE = `You are speaking out loud. Use one to three short, natural sentences. Never read out links, email addresses or long numbers character by character: say "it's on our website" or "on our Donate page", or "the e-transfer email is on the Donate page". Pause and let the visitor talk.`;

let knowledge: string | null = null;
function instructions(mode: "text" | "voice") {
  knowledge ??= buildKnowledge();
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

/* ── text chat ────────────────────────────────────────────────────────── */

/**
 * One conversation, kept open while the chat is in use and closed after a quiet
 * spell (sessions are billed per connected minute).
 */
export class NurText {
  private ws: WebSocket | null = null;
  private opening: Promise<void> | null = null;
  private idle: ReturnType<typeof setTimeout> | null = null;
  private turn: {
    text: string;
    onDelta: (all: string) => void;
    resolve: (text: string) => void;
    reject: (err: Error) => void;
    timer: ReturnType<typeof setTimeout>;
  } | null = null;
  disclosure: string | null = null;
  /** Called when EESI says whether the conversation is recorded (shown before the visitor types). */
  onDisclosure: ((text: string) => void) | null = null;

  /** Connect ahead of the first question, so the recording notice can be shown first. */
  warm() {
    this.ensure()
      .then(() => this.armIdle())
      .catch(() => {});
  }

  private async ensure() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) return;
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
            session: { type: "realtime", instructions: instructions("text"), output_modalities: ["text"] },
          }),
        );
      })
      .finally(() => {
        this.opening = null;
      });
    return this.opening;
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
    const turn = this.turn;
    if (!turn) return;
    switch (ev.type) {
      case "response.output_text.delta":
      case "response.text.delta": {
        turn.text += String(ev.delta ?? "");
        turn.onDelta(turn.text);
        break;
      }
      case "response.done": {
        const status = (ev.response as { status?: string } | undefined)?.status;
        if (status === "failed" || status === "cancelled") this.fail(new Error(`Nur's reply ${status}`));
        else this.finish();
        break;
      }
      case "error": {
        const err = ev.error as { message?: string; code?: string } | undefined;
        this.fail(new Error(err?.message || err?.code || "EESI error"));
        break;
      }
    }
  }

  private finish() {
    const turn = this.turn;
    if (!turn) return;
    clearTimeout(turn.timer);
    this.turn = null;
    turn.resolve(turn.text.trim());
    this.armIdle();
  }

  private fail(err: Error) {
    const turn = this.turn;
    if (!turn) return;
    clearTimeout(turn.timer);
    this.turn = null;
    if (turn.text.trim()) turn.resolve(turn.text.trim());
    else turn.reject(err);
  }

  private armIdle() {
    if (this.idle) clearTimeout(this.idle);
    this.idle = setTimeout(() => this.close(), 120_000);
  }

  /** Ask; `onDelta` gets the reply so far as it streams. */
  async ask(question: string, onDelta: (soFar: string) => void): Promise<string> {
    if (this.turn) this.fail(new Error("superseded"));
    if (this.idle) clearTimeout(this.idle);
    await this.ensure();
    const ws = this.ws;
    if (!ws || ws.readyState !== WebSocket.OPEN) throw new Error("Nur could not connect");
    return new Promise<string>((resolve, reject) => {
      const timer = setTimeout(() => this.fail(new Error("Nur took too long")), 20_000);
      this.turn = { text: "", onDelta, resolve, reject, timer };
      ws.send(
        JSON.stringify({
          type: "conversation.item.create",
          item: { type: "message", role: "user", content: [{ type: "input_text", text: question }] },
        }),
      );
      ws.send(JSON.stringify({ type: "response.create", response: { output_modalities: ["text"] } }));
    });
  }

  /** Nur says hello when the chat opens, in her own words (not added as a visitor message). */
  async greet(onDelta: (soFar: string) => void): Promise<string> {
    if (this.turn) return "";
    if (this.idle) clearTimeout(this.idle);
    await this.ensure();
    const ws = this.ws;
    if (!ws || ws.readyState !== WebSocket.OPEN) throw new Error("Nur could not connect");
    return new Promise<string>((resolve, reject) => {
      const timer = setTimeout(() => this.fail(new Error("Nur took too long")), 15_000);
      this.turn = { text: "", onDelta, resolve, reject, timer };
      ws.send(
        JSON.stringify({
          type: "response.create",
          response: {
            output_modalities: ["text"],
            input: [
              {
                type: "message",
                role: "user",
                content: [
                  {
                    type: "input_text",
                    text: "(The visitor just opened the chat on the Ramadan Giving website. Greet them warmly as Nur in one or two short sentences, in English, and invite them to ask about our programs, events, volunteering or giving. Plain text, no links.)",
                  },
                ],
              },
            ],
          },
        }),
      );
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

let playCtx: AudioContext | null = null;
let micCtx: AudioContext | null = null;

/** Call from inside the click that starts a call: browsers only start audio on a gesture. */
export function primeAudio() {
  try {
    playCtx ??= new AudioContext();
    void playCtx.resume();
  } catch {
    playCtx = null;
  }
  try {
    micCtx ??= new AudioContext({ sampleRate: WIRE_RATE });
    void micCtx.resume();
  } catch {
    try {
      micCtx ??= new AudioContext();
      void micCtx.resume();
    } catch {
      micCtx = null;
    }
  }
}

const WORKLET_SRC = `class PcmCapture extends AudioWorkletProcessor {
  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (ch && ch.length) { const f = new Float32Array(ch.length); f.set(ch); this.port.postMessage(f, [f.buffer]); }
    return true;
  }
}
registerProcessor('rg-pcm-capture', PcmCapture);`;
let workletUrl: string | null = null;

function resample(samples: Float32Array, from: number, to: number) {
  if (from === to) return samples;
  const ratio = from / to;
  const out = new Float32Array(Math.floor(samples.length / ratio));
  for (let i = 0; i < out.length; i++) {
    const at = i * ratio;
    const lo = Math.floor(at);
    const hi = Math.min(lo + 1, samples.length - 1);
    out[i] = samples[lo] + (samples[hi] - samples[lo]) * (at - lo);
  }
  return out;
}

function toBase64Pcm16(samples: Float32Array) {
  const pcm = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    pcm[i] = v < 0 ? v * 0x8000 : v * 0x7fff;
  }
  const bytes = new Uint8Array(pcm.buffer);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

async function startMicrophone(stream: MediaStream, onChunk: (b64: string) => void) {
  primeAudio();
  const ctx = micCtx!;
  workletUrl ??= URL.createObjectURL(new Blob([WORKLET_SRC], { type: "text/javascript" }));
  await Promise.all([ctx.resume(), playCtx?.resume(), ctx.audioWorklet.addModule(workletUrl)]);
  const chunk = Math.round(ctx.sampleRate / 10); // ~100 ms
  let pending: Float32Array[] = [];
  let count = 0;
  const node = new AudioWorkletNode(ctx, "rg-pcm-capture");
  node.port.onmessage = (e: MessageEvent<Float32Array>) => {
    pending.push(e.data);
    count += e.data.length;
    if (count < chunk) return;
    const merged = new Float32Array(count);
    let at = 0;
    for (const p of pending) {
      merged.set(p, at);
      at += p.length;
    }
    pending = [];
    count = 0;
    onChunk(toBase64Pcm16(resample(merged, ctx.sampleRate, WIRE_RATE)));
  };
  const source = ctx.createMediaStreamSource(stream);
  source.connect(node);
  return () => {
    stream.getTracks().forEach((t) => t.stop());
    source.disconnect();
    node.disconnect();
  };
}

function createPlayer(onLevel: (v: number) => void) {
  primeAudio();
  const ctx = playCtx!;
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 512;
  // Played through an <audio> element, as eesi.ai does, so the browser's echo
  // cancellation hears it and Nur doesn't answer her own voice.
  const destination = ctx.createMediaStreamDestination();
  analyser.connect(destination);
  const speaker = new Audio();
  speaker.srcObject = destination.stream;
  const data = new Float32Array(analyser.fftSize);
  const live = new Set<AudioBufferSourceNode>();
  let playhead = 0;
  let raf = 0;
  const meter = () => {
    analyser.getFloatTimeDomainData(data);
    let sum = 0;
    for (let i = 0; i < data.length; i++) sum += data[i] * data[i];
    onLevel(Math.min(1, Math.sqrt(sum / data.length) * 5.5));
    raf = live.size ? requestAnimationFrame(meter) : 0;
    if (!raf) onLevel(0);
  };
  return {
    async start() {
      await ctx.resume();
      await speaker.play();
    },
    get playing() {
      return live.size > 0;
    },
    enqueue(b64: string) {
      const bin = atob(b64);
      const n = bin.length >> 1;
      if (!n) return;
      const buf = ctx.createBuffer(1, n, WIRE_RATE);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < n; i++) {
        const v = (bin.charCodeAt(2 * i + 1) << 8) | bin.charCodeAt(2 * i);
        ch[i] = (v >= 0x8000 ? v - 0x10000 : v) / 0x8000;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(analyser);
      const at = Math.max(playhead, ctx.currentTime + 0.06);
      src.start(at);
      playhead = at + buf.duration;
      live.add(src);
      src.onended = () => {
        live.delete(src);
        src.disconnect();
      };
      if (!raf) raf = requestAnimationFrame(meter);
    },
    flush() {
      for (const s of live) {
        try {
          s.stop();
        } catch {
          /* already done */
        }
      }
      live.clear();
      playhead = ctx.currentTime;
    },
    close() {
      this.flush();
      cancelAnimationFrame(raf);
      speaker.pause();
      speaker.srcObject = null;
      destination.stream.getTracks().forEach((t) => t.stop());
      analyser.disconnect();
      onLevel(0);
    },
  };
}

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
}

export interface LiveCall {
  ask(text: string): void;
  mute(on: boolean): void;
  hush(): void;
  close(): void;
}

/** Start a live call. Rejects if the microphone is refused or EESI can't be reached. */
export async function startLive(on: LiveHandlers): Promise<LiveCall> {
  primeAudio();
  on.state("connecting");
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
  });
  const ws = openSocket();
  const send = (ev: object) => ws.readyState === WebSocket.OPEN && ws.send(JSON.stringify(ev));
  const player = createPlayer(on.level);
  let stopMic: (() => void) | null = null;
  let muted = false;
  let active = false;
  let caption = "";
  let closed = false;
  let current: string | null = null;
  const cancelled = new Set<string>();

  const settle = () => on.state(active && !player.playing ? "thinking" : player.playing ? "speaking" : "listening");
  const tick = setInterval(() => !closed && settle(), 250);

  const end = (reason: string) => {
    if (closed) return;
    closed = true;
    clearInterval(tick);
    stopMic?.();
    stream.getTracks().forEach((t) => t.stop());
    player.close();
    if (ws.readyState <= WebSocket.OPEN) ws.close(1000, "visitor ended the call");
    on.state("off");
    on.ended(reason);
  };

  ws.addEventListener("message", (e) => {
    if (closed) return;
    let ev: Event;
    try {
      ev = JSON.parse(e.data);
    } catch {
      return;
    }
    const id = (ev.response_id as string | undefined) ?? (ev.response as { id?: string } | undefined)?.id;
    if (id && cancelled.has(id)) return;
    switch (ev.type) {
      case "eesi.recording_disclosure": {
        const d = ev.disclosure as { text?: string } | undefined;
        if (d?.text) on.disclosure(d.text);
        break;
      }
      case "input_audio_buffer.speech_started":
        if (ev.interrupt_response === false) break;
        if (current) cancelled.add(current);
        player.flush();
        if (active && caption.trim()) on.replied(caption.trim());
        active = false;
        caption = "";
        settle();
        break;
      case "response.created":
        current = id ?? null;
        active = true;
        caption = "";
        settle();
        break;
      case "response.output_audio.delta":
      case "response.audio.delta":
        player.enqueue(String(ev.delta ?? ""));
        settle();
        break;
      case "response.output_audio_transcript.delta":
      case "response.audio_transcript.delta": {
        const d = String(ev.delta ?? "");
        const gap = /[.!?…]["'”’)]?$/.test(caption) && /^[\p{Lu}¿¡"“'‘(]/u.test(d);
        caption = (caption + (gap ? ` ${d}` : d)).replace(/(\p{Ll})([.!?])(\p{Lu})/gu, "$1$2 $3");
        on.caption(caption.trim());
        break;
      }
      case "conversation.item.input_audio_transcription.completed":
        if (ev.transcript) on.said(String(ev.transcript));
        break;
      case "response.done": {
        if (id && id !== current) break;
        const status = (ev.response as { status?: string } | undefined)?.status;
        if (caption.trim() && status !== "failed") on.replied(caption.trim());
        caption = "";
        active = false;
        settle();
        break;
      }
      case "eesi.hangup":
        setTimeout(() => end("Nur ended the call"), 1200);
        break;
      case "error": {
        const err = ev.error as { message?: string; code?: string } | undefined;
        console.warn("[nur] EESI:", err?.code, err?.message);
        break;
      }
    }
  });
  ws.addEventListener("close", (e) => end(e.code === 1000 ? "ended" : e.reason || "connection closed"));

  try {
    await onceOpen(ws);
    send({
      type: "session.update",
      session: {
        type: "realtime",
        instructions: instructions("voice"),
        audio: {
          output: { voice: "Nur" },
          input: { turn_detection: { type: "server_vad", interrupt_response: true } },
        },
        replace: { RG: "R G", EESI: "ee see" },
      },
    });
    await player.start();
    stopMic = await startMicrophone(stream, (b64) => {
      if (!muted) send({ type: "input_audio_buffer.append", audio: b64 });
    });
    // Nur speaks first.
    send({
      type: "response.create",
      response: {
        conversation: "none",
        instructions:
          "Greet the visitor warmly in one short sentence as Nur from Ramadan Giving, and ask what they'd like to know: our programs, events, volunteering or giving.",
        input: [{ type: "message", role: "user", content: [{ type: "input_text", text: "(The visitor just started a voice call.)" }] }],
      },
    });
    settle();
  } catch (err) {
    end("failed");
    throw err;
  }

  return {
    ask(text: string) {
      if (active || player.playing) {
        send({ type: "response.cancel" });
        if (current) cancelled.add(current);
        player.flush();
        active = false;
      }
      send({ type: "conversation.item.create", item: { type: "message", role: "user", content: [{ type: "input_text", text }] } });
      send({ type: "response.create", response: { instructions: "The visitor typed this instead of saying it. Answer it out loud, briefly." } });
    },
    mute(onOff: boolean) {
      muted = onOff;
    },
    hush() {
      if (!active && !player.playing) return;
      send({ type: "response.cancel" });
      if (current) cancelled.add(current);
      player.flush();
      active = false;
      settle();
    },
    close() {
      end("ended");
    },
  };
}
