"use client";

/**
 * The page's microphone and speakers for a call with Nur, built the way EESI's
 * own SDK builds them for a web page (eesi: sdk/typescript/src/browser/index.ts,
 * `browserAudio()`), which is what EESI's working browser demos run on:
 *
 * - The microphone opens first, and only then is ONE AudioContext made, for
 *   both directions. It runs at the rate the device settles on once a call is
 *   up. (This page used to make two contexts before the microphone opened, one
 *   of them forced to 16 kHz, and to play Nur through an extra <audio> element.
 *   Chrome tolerates that; Safari and iPhones can play it at the wrong pitch.)
 * - The microphone passes two low-pass filters and a worklet, then is resampled
 *   to the 16 kHz the session takes, in 20 ms frames.
 * - Nur's voice is scheduled sample-exact at its own rate, straight to the
 *   speakers. It can be lowered while EESI decides whether the visitor is
 *   interrupting, and stops at once when they are.
 */

/** What the session takes from the microphone. */
export const INPUT_RATE = 16000;
/** What Nur's voice comes back at (declared in the session, as the SDK does). */
export const VOICE_RATE = 24000;

/** How far ahead of now a reply's first chunk is scheduled, to absorb network jitter. */
const START_MARGIN_S = 0.03;
/** Her level while EESI decides whether the visitor is interrupting. */
const DUCKED = 0.3;

// Batches 20 ms per message: one postMessage per 128-sample render quantum would be ~375 a second.
const CAPTURE = `class RgCapture extends AudioWorkletProcessor {
  constructor(options) {
    super();
    this.size = options.processorOptions.size;
    this.buffer = new Float32Array(this.size);
    this.filled = 0;
  }
  process(inputs) {
    const channel = inputs[0] && inputs[0][0];
    if (channel) {
      let offset = 0;
      while (offset < channel.length) {
        const count = Math.min(channel.length - offset, this.size - this.filled);
        this.buffer.set(channel.subarray(offset, offset + count), this.filled);
        this.filled += count;
        offset += count;
        if (this.filled === this.size) {
          this.port.postMessage(this.buffer.slice(0));
          this.filled = 0;
        }
      }
    }
    return true;
  }
}
registerProcessor("rg-capture", RgCapture);`;

/**
 * Linear resampling of a PCM16 stream whose output does not depend on how it
 * is chunked: the next output position is carried across calls with the last
 * input samples (the SDK's Resampler).
 */
export class Resampler {
  private position = 0;
  private last = new Int16Array(0);

  constructor(
    readonly from: number,
    readonly to: number,
  ) {}

  process(input: Int16Array): Int16Array {
    if (this.from === this.to) return input;
    const data = new Int16Array(this.last.length + input.length);
    data.set(this.last);
    data.set(input, this.last.length);
    if (data.length < 2) {
      this.last = data;
      return new Int16Array(0);
    }
    const limit = (data.length - 1) * this.to;
    const count = Math.max(0, Math.ceil((limit - this.position) / this.from));
    const out = new Int16Array(count);
    for (let k = 0; k < count; k++) {
      const position = this.position + k * this.from;
      const index = Math.floor(position / this.to);
      const fraction = (position % this.to) / this.to;
      out[k] = Math.max(-32768, Math.min(32767, Math.round(data[index] * (1 - fraction) + data[index + 1] * fraction)));
    }
    const next = this.position + count * this.from;
    const keepFrom = Math.min(Math.floor(next / this.to), data.length);
    this.last = data.slice(keepFrom);
    this.position = next - keepFrom * this.to;
    return out;
  }
}

function toPcm16(floats: Float32Array) {
  const pcm = new Int16Array(floats.length);
  for (let i = 0; i < floats.length; i++) {
    const v = Math.max(-1, Math.min(1, floats[i]));
    pcm[i] = v < 0 ? v * 0x8000 : v * 0x7fff;
  }
  return pcm;
}

function toBase64(samples: Int16Array) {
  const bytes = new Uint8Array(samples.buffer, samples.byteOffset, samples.byteLength);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

/** PCM16 samples from a base64 audio delta. */
export function fromBase64(b64: string) {
  const bin = atob(b64);
  const n = bin.length >> 1;
  const pcm = new Int16Array(n);
  for (let i = 0; i < n; i++) pcm[i] = (bin.charCodeAt(2 * i + 1) << 8) | bin.charCodeAt(2 * i);
  return pcm;
}

export interface CallAudio {
  /** Queue PCM16 at VOICE_RATE behind what is already playing. */
  play(pcm: Int16Array): void;
  /** Stop everything queued. Returns how many samples (at VOICE_RATE) were thrown away. */
  flush(): number;
  /** Lower Nur's voice (true) or bring it back (false). */
  duck(down: boolean): void;
  /** How much of her voice is still to come out of the speakers. */
  bufferedSeconds(): number;
  /** The microphone and the speakers, for the call's record (nothing personal). */
  facts(): Record<string, number | string | boolean>;
  close(): void;
}

type AudioSessionHolder = { audioSession?: { type: string } };

/**
 * Open the microphone, then the audio context. Rejects with the browser's own
 * error when the microphone is refused. `frame` gets 20 ms of the microphone at
 * 16 kHz, base64 PCM16; `level` gets Nur's loudness, 0 to 1, for her mouth.
 */
export async function openCallAudio(handlers: { frame(b64: string): void; level(v: number): void }): Promise<CallAudio> {
  // Safari: one audio route for the whole call, set before the microphone opens (as eesi.ai does).
  const holder = navigator as unknown as AudioSessionHolder;
  if (holder.audioSession) holder.audioSession.type = "play-and-record";
  const restoreSession = () => {
    if (holder.audioSession) holder.audioSession.type = "auto";
  };

  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
  } catch (err) {
    restoreSession();
    throw err;
  }

  const context = new AudioContext({ latencyHint: "interactive" });
  try {
    // Never wait on this for ever: a browser that holds resume() back until
    // another tap still lets the call start, and play() asks again.
    if (context.state === "suspended") await Promise.race([context.resume(), new Promise((r) => setTimeout(r, 1500))]);
    const url = URL.createObjectURL(new Blob([CAPTURE], { type: "application/javascript" }));
    try {
      await context.audioWorklet.addModule(url);
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch (err) {
    stream.getTracks().forEach((t) => t.stop());
    void context.close();
    restoreSession();
    throw err;
  }

  // ── the microphone ─────────────────────────────────────────────────────
  const source = context.createMediaStreamSource(stream);
  // Nothing above 7 kHz reaches the 16 kHz the session takes, so resampling folds nothing back.
  const lowpass = [0, 1].map(() => new BiquadFilterNode(context, { type: "lowpass", frequency: 7000, Q: Math.SQRT1_2 }));
  const capture = new AudioWorkletNode(context, "rg-capture", {
    numberOfInputs: 1,
    numberOfOutputs: 1,
    channelCount: 1,
    processorOptions: { size: Math.round(context.sampleRate * 0.02) },
  });
  // A node only runs while it leads somewhere; this one leads to silence.
  const sink = new GainNode(context, { gain: 0 });
  source.connect(lowpass[0]);
  lowpass[0].connect(lowpass[1]);
  lowpass[1].connect(capture);
  capture.connect(sink);
  sink.connect(context.destination);
  const resampler = new Resampler(context.sampleRate, INPUT_RATE);
  let closed = false;
  capture.port.onmessage = (e: MessageEvent<Float32Array>) => {
    if (closed) return;
    const frame = resampler.process(toPcm16(e.data));
    if (frame.length) handlers.frame(toBase64(frame));
  };

  // ── the speakers ───────────────────────────────────────────────────────
  const gain = new GainNode(context, { gain: 1 });
  const analyser = context.createAnalyser();
  analyser.fftSize = 512;
  gain.connect(analyser);
  analyser.connect(context.destination);
  const playing = new Set<AudioBufferSourceNode>();
  const meterData = new Float32Array(analyser.fftSize);
  let playhead = 0;
  let raf = 0;
  const meter = () => {
    analyser.getFloatTimeDomainData(meterData);
    let sum = 0;
    for (let i = 0; i < meterData.length; i++) sum += meterData[i] * meterData[i];
    handlers.level(Math.min(1, Math.sqrt(sum / meterData.length) * 5.5));
    raf = playing.size ? requestAnimationFrame(meter) : 0;
    if (!raf) handlers.level(0);
  };
  const bufferedSeconds = () => Math.max(0, playhead - context.currentTime);
  const flush = () => {
    const dropped = Math.round(bufferedSeconds() * VOICE_RATE);
    for (const node of playing) {
      try {
        node.stop();
      } catch {
        /* not started yet, or already over */
      }
    }
    playing.clear();
    playhead = context.currentTime;
    return dropped;
  };

  return {
    play(pcm) {
      if (closed || !pcm.length) return;
      if (context.state !== "running") void context.resume();
      // The browser resamples a buffer at the voice's own rate to the device's.
      const buffer = context.createBuffer(1, pcm.length, VOICE_RATE);
      const channel = buffer.getChannelData(0);
      for (let i = 0; i < pcm.length; i++) channel[i] = pcm[i] / 0x8000;
      const node = new AudioBufferSourceNode(context, { buffer });
      node.connect(gain);
      const start = Math.max(playhead, context.currentTime + START_MARGIN_S);
      node.start(start);
      playhead = start + buffer.duration;
      playing.add(node);
      node.onended = () => {
        playing.delete(node);
        node.disconnect();
      };
      if (!raf) raf = requestAnimationFrame(meter);
    },
    flush,
    duck(down) {
      if (closed) return;
      gain.gain.setTargetAtTime(down ? DUCKED : 1, context.currentTime, 0.04);
    },
    bufferedSeconds,
    facts() {
      const settings = stream.getAudioTracks()[0]?.getSettings?.() ?? {};
      const latency = context as AudioContext & { outputLatency?: number };
      return {
        context_rate: context.sampleRate,
        base_latency_ms: Math.round((context.baseLatency || 0) * 1000),
        output_latency_ms: Math.round((latency.outputLatency || 0) * 1000),
        mic_rate: settings.sampleRate ?? 0,
        echo_cancellation: settings.echoCancellation ?? false,
        voice_rate: VOICE_RATE,
      };
    },
    close() {
      if (closed) return;
      closed = true;
      flush();
      cancelAnimationFrame(raf);
      handlers.level(0);
      capture.port.onmessage = null;
      for (const node of [source, ...lowpass, capture, sink, gain, analyser]) node.disconnect();
      stream.getTracks().forEach((t) => t.stop());
      void context.close();
      restoreSession();
    },
  };
}
