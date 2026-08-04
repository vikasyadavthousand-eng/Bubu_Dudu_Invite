/** Tiny WebAudio sound kit — no audio assets, everything is synthesized. */
let ctx: AudioContext | null = null;
let muted = false;
let pianoTimer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<(m: boolean) => void>();

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function isMuted() {
  return muted;
}

export function subscribeMuted(fn: (m: boolean) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setMuted(next: boolean) {
  muted = next;
  if (muted) stopPiano();
  listeners.forEach((fn) => fn(muted));
}

function tone(freq: number, at: number, dur: number, gain = 0.08, type: OscillatorType = "sine") {
  const ac = audio();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const vol = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + at);
  vol.gain.setValueAtTime(0.0001, ac.currentTime + at);
  vol.gain.exponentialRampToValueAtTime(gain, ac.currentTime + at + 0.02);
  vol.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(vol).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}

export function pop() {
  tone(880, 0, 0.12, 0.06, "triangle");
  tone(1320, 0.05, 0.12, 0.04, "sine");
}

export function boop() {
  tone(520, 0, 0.14, 0.05, "triangle");
}

export function cheer() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.35, 0.07, "triangle"));
  [1568, 2093].forEach((f, i) => tone(f, 0.4 + i * 0.08, 0.25, 0.04, "sine"));
}

const MELODY: Array<{ freq: number; dur: number }> = [
  { freq: 392, dur: 0.9 },
  { freq: 523, dur: 0.9 },
  { freq: 494, dur: 0.9 },
  { freq: 440, dur: 1.2 },
  { freq: 349, dur: 0.9 },
  { freq: 392, dur: 0.9 },
  { freq: 330, dur: 1.4 },
];

export function startPiano() {
  if (muted || pianoTimer) return;
  const play = () => {
    let at = 0;
    MELODY.forEach(({ freq, dur }) => {
      tone(freq, at, dur, 0.045, "sine");
      tone(freq / 2, at, dur, 0.02, "sine");
      at += dur * 0.85;
    });
  };
  play();
  pianoTimer = setInterval(play, 6200);
}

export function stopPiano() {
  if (pianoTimer) clearInterval(pianoTimer);
  pianoTimer = null;
}