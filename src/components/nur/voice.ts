/**
 * Nur's voice and ears, from the browser itself: speech synthesis to say her
 * lines (only once a visitor turns her voice on) and speech recognition, where
 * the browser has it, to listen to a question.
 */

type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};

const PREFERRED = [
  "Microsoft Aria Online (Natural)",
  "Microsoft Jenny Online (Natural)",
  "Microsoft Ava Online (Natural)",
  "Google UK English Female",
  "Samantha",
  "Serena",
  "Karen",
  "Moira",
  "Tessa",
  "Google US English",
];

let chosen: SpeechSynthesisVoice | null = null;

function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  if (chosen) return chosen;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  for (const name of PREFERRED) {
    const v = voices.find((x) => x.name === name);
    if (v) return (chosen = v);
  }
  chosen =
    voices.find((v) => /^en(-|_)(GB|US|CA|AU)/i.test(v.lang) && /female|natural/i.test(v.name)) ??
    voices.find((v) => /^en/i.test(v.lang)) ??
    voices[0];
  return chosen;
}

export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

export function warmVoices() {
  if (!canSpeak()) return;
  pickVoice();
  window.speechSynthesis.onvoiceschanged = () => {
    chosen = null;
    pickVoice();
  };
}

/**
 * Says `text`, calling `onWord(index)` as each word starts (or on a timer when
 * the voice gives no word boundaries) and `onEnd` when she is done.
 * Returns a function that stops her mid-sentence.
 */
export function speak(text: string, onWord: (i: number) => void, onEnd: () => void): () => void {
  const wordStarts: number[] = [];
  text.replace(/\S+/g, (_m, offset: number) => {
    wordStarts.push(offset);
    return _m;
  });
  if (!canSpeak()) {
    onEnd();
    return () => {};
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/→/g, ", ").replace(/~/g, "about "));
  const v = pickVoice();
  if (v) u.voice = v;
  u.lang = v?.lang ?? "en-US";
  u.rate = 1.02;
  u.pitch = 1.12;
  let gotBoundary = false;
  let fallback: ReturnType<typeof setInterval> | null = null;
  let i = 0;
  u.onboundary = (e) => {
    if (e.name && e.name !== "word") return;
    gotBoundary = true;
    let idx = wordStarts.findIndex((s) => s >= e.charIndex);
    if (idx < 0) idx = wordStarts.length - 1;
    onWord(idx);
  };
  u.onstart = () => {
    // Some voices never report word boundaries: pace the words ourselves.
    setTimeout(() => {
      if (gotBoundary) return;
      fallback = setInterval(() => {
        onWord(i++);
        if (i >= wordStarts.length && fallback) clearInterval(fallback);
      }, 270);
    }, 350);
  };
  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    if (fallback) clearInterval(fallback);
    onWord(wordStarts.length);
    onEnd();
  };
  u.onend = finish;
  u.onerror = finish;
  synth.speak(u);
  return () => {
    synth.cancel();
    finish();
  };
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel();
}

export function canListen() {
  if (typeof window === "undefined") return false;
  const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
  return !!(w.SpeechRecognition || w.webkitSpeechRecognition);
}

/** Listens for one question. Returns a stop function. */
export function listen(onText: (text: string, final: boolean) => void, onEnd: () => void, lang = "en-US"): () => void {
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) {
    onEnd();
    return () => {};
  }
  const r = new Ctor();
  r.lang = lang;
  r.interimResults = true;
  r.continuous = false;
  r.maxAlternatives = 1;
  r.onresult = (e) => {
    let text = "";
    let final = false;
    for (let k = e.resultIndex; k < e.results.length; k++) {
      text += e.results[k][0].transcript;
      if (e.results[k].isFinal) final = true;
    }
    onText(text.trim(), final);
  };
  r.onend = onEnd;
  r.onerror = () => onEnd();
  try {
    r.start();
  } catch {
    onEnd();
  }
  return () => {
    try {
      r.stop();
    } catch {
      /* already stopped */
    }
  };
}
