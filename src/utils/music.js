/**
 * Background music, generated live with the Web Audio API.
 *
 * No audio files are needed: we play an original, chilled loop made of
 * a soft pad, a bass note, a plucky arpeggio and a gentle kick drum.
 *
 * Browsers only allow sound after the user has interacted with the page,
 * so call music.unlock() inside a click/submit handler first, then
 * music.play() / music.stop() whenever you like.
 */

const BPM = 88;
const STEP = 60 / BPM / 2; // one 8th note, in seconds
const STEPS_PER_BAR = 8;
const VOLUME = 0.16;
const LOOKAHEAD = 0.12; // how far ahead (seconds) we schedule notes

// Chord progression: Am – F – C – G (one bar each), as MIDI notes
const CHORDS = [
  [57, 60, 64], // A minor
  [53, 57, 60], // F major
  [48, 52, 55], // C major
  [55, 59, 62], // G major
];

// Which chord tone the arpeggio plays on each 8th note (3 = octave up)
const ARP_PATTERN = [0, 1, 2, 3, 2, 1, 2, 3];

const midiToHz = (note) => 440 * Math.pow(2, (note - 69) / 12);

let context = null;
let master = null;
let timer = null;
let nextStepTime = 0;
let step = 0;
let playing = false;
let muted = false;

function ensureContext() {
  if (context) return context;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null; // very old browser: just stay silent

  context = new AudioContextClass();
  master = context.createGain();
  master.gain.value = 0;

  // A gentle low-pass filter on everything makes it feel warm and "lo-fi"
  const warmth = context.createBiquadFilter();
  warmth.type = "lowpass";
  warmth.frequency.value = 2400;

  master.connect(warmth);
  warmth.connect(context.destination);
  return context;
}

/* ---------- Instruments ---------- */

function playPad(notes, time, duration) {
  notes.forEach((note) => {
    [-6, 6].forEach((detune) => {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = "triangle";
      osc.frequency.value = midiToHz(note);
      osc.detune.value = detune;

      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.05, time + 0.6);
      gain.gain.setValueAtTime(0.05, time + duration - 0.4);
      gain.gain.linearRampToValueAtTime(0, time + duration);

      osc.connect(gain).connect(master);
      osc.start(time);
      osc.stop(time + duration + 0.05);
    });
  });
}

function playPluck(note, time) {
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = "sine";
  osc.frequency.value = midiToHz(note);

  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(0.09, time + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.45);

  osc.connect(gain).connect(master);
  osc.start(time);
  osc.stop(time + 0.5);
}

function playBass(note, time, duration) {
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = "sine";
  osc.frequency.value = midiToHz(note);

  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(0.22, time + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

  osc.connect(gain).connect(master);
  osc.start(time);
  osc.stop(time + duration + 0.05);
}

function playKick(time) {
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.frequency.setValueAtTime(120, time);
  osc.frequency.exponentialRampToValueAtTime(40, time + 0.15);

  gain.gain.setValueAtTime(0.35, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);

  osc.connect(gain).connect(master);
  osc.start(time);
  osc.stop(time + 0.3);
}

/* ---------- Scheduler ---------- */

function scheduleStep(stepNumber, time) {
  const bar = Math.floor(stepNumber / STEPS_PER_BAR) % CHORDS.length;
  const beat = stepNumber % STEPS_PER_BAR;
  const chord = CHORDS[bar];
  const barLength = STEP * STEPS_PER_BAR;

  if (beat === 0) {
    playPad(chord, time, barLength);
    playBass(chord[0] - 12, time, STEP * 3.5);
  }
  if (beat === 4) playBass(chord[0] - 12, time, STEP * 3.5);
  if (beat === 0 || beat === 4) playKick(time);

  const tone = ARP_PATTERN[beat];
  const arpNote = tone === 3 ? chord[0] + 12 : chord[tone];
  playPluck(arpNote + 12, time);
}

function tick() {
  while (nextStepTime < context.currentTime + LOOKAHEAD) {
    scheduleStep(step, nextStepTime);
    nextStepTime += STEP;
    step += 1;
  }
}

function fadeTo(value, seconds) {
  const now = context.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(value, now + seconds);
}

/* ---------- Public API ---------- */

export const music = {
  /** Call from a click/submit handler so the browser allows sound later. */
  unlock() {
    const ctx = ensureContext();
    if (ctx && ctx.state === "suspended") ctx.resume();
  },

  play() {
    const ctx = ensureContext();
    if (!ctx || playing) return;
    if (ctx.state === "suspended") ctx.resume();

    playing = true;
    step = 0;
    nextStepTime = ctx.currentTime + 0.1;
    timer = setInterval(tick, 25);
    fadeTo(muted ? 0 : VOLUME, 1.5);
  },

  stop() {
    if (!context || !playing) return;
    playing = false;
    fadeTo(0, 0.6);
    clearInterval(timer);
    timer = null;
  },

  setMuted(value) {
    muted = value;
    if (context && playing) fadeTo(muted ? 0 : VOLUME, 0.3);
  },

  isMuted: () => muted,
};
