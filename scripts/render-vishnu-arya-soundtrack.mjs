import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Jasmine at Daybreak. Original score and procedurally synthesized recording.
const rate = 32000;
const beat = 60 / 82;
const bars = 16;
const samples = Math.round(bars * 4 * beat * rate);
const left = new Float32Array(samples);
const right = new Float32Array(samples);
const tau = 2 * Math.PI;
const tonic = 277.18263;
const degrees = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2];
let seed = 0x49e21f37;

function noise() {
  seed ^= seed << 13;
  seed ^= seed >>> 17;
  seed ^= seed << 5;
  return (seed >>> 0) / 2147483648 - 1;
}

function place(offset, seconds, amplitude, pan, voice, room = 0.2) {
  const start = Math.round(offset * beat * rate);
  const leftGain = Math.sqrt(1 - pan);
  const rightGain = Math.sqrt(pan);
  const firstReflection = Math.round(rate * 0.073);
  const secondReflection = Math.round(rate * 0.123);
  for (let i = 0; i < seconds * rate; i++) {
    const t = i / rate;
    const index = (start + i) % samples;
    const value = voice(t) * amplitude;
    left[index] += value * leftGain;
    right[index] += value * rightGain;
    left[(index + firstReflection) % samples] += value * rightGain * room;
    right[(index + secondReflection) % samples] += value * leftGain * room * 0.78;
  }
}

function flute(offset, length, degree, lift, volume) {
  const duration = length * beat;
  const fundamental = tonic * 2 * degrees[degree];
  let phase = 0;
  let air = 0;
  place(offset, duration, volume, 0.42, (t) => {
    const onset = Math.min(1, t / Math.min(0.09, duration / 4));
    const release = Math.min(1, Math.max(0, (duration - t) / Math.min(0.12, duration / 3)));
    const drift = lift * Math.exp(-t / 0.047);
    const vibrato = Math.min(1, Math.max(0, (t - 0.095) / 0.26)) * 0.009 * Math.sin(tau * 5.1 * t);
    const pitch = fundamental * (1 + drift + vibrato);
    phase += tau * pitch / rate;
    air = 0.56 * air + 0.44 * noise();
    const breath = 0.08 + 0.085 * Math.exp(-t * 16);
    return onset * release * (0.87 + 0.11 * Math.sin(tau * 1.45 * t)) * (
      0.84 * Math.sin(phase) + 0.24 * Math.sin(phase * 2) + 0.083 * Math.sin(phase * 3) +
      0.025 * Math.sin(phase * 4) + breath * air
    );
  }, 0.29);
}

function drone(offset, frequency, gain, pan) {
  place(offset, 2.7, gain, pan, (t) => {
    const wave = tau * frequency * t;
    const shimmer = Math.sin(tau * 0.81 * t);
    const fundamental = Math.sin(wave) * Math.exp(-t * 1.5);
    const ringing = (Math.sin(wave * 2.001) * 0.29 + Math.sin(wave * 3.008) * 0.24 +
      Math.sin(wave * 4.013 + 0.37 * shimmer) * 0.14 + Math.sin(wave * 7.02) * 0.052) * Math.exp(-t * 2.4);
    return Math.min(1, t / 0.009) * (fundamental + ringing);
  }, 0.12);
}

function drum(offset, pitch, gain, rim = false) {
  let filtered = 0;
  place(offset, rim ? 0.18 : 0.36, gain, rim ? 0.64 : 0.55, (t) => {
    filtered = 0.73 * filtered + 0.27 * noise();
    const pitchBend = t * pitch + 0.74 * (1 - Math.exp(-t * 33));
    const body = Math.sin(tau * pitchBend) * Math.exp(-t * (rim ? 25 : 15));
    const skin = Math.sin(tau * pitchBend * 2.43) * Math.exp(-t * 31) * 0.28;
    const strike = filtered * Math.exp(-t * 104) * (rim ? 0.47 : 0.31);
    return Math.min(1, t / 0.002) * (body + skin + strike);
  }, 0.17);
}

function brass(offset, gain) {
  place(offset, 1.25, gain, 0.7, (t) => {
    const phase = tau * 1060 * t;
    return Math.min(1, t / 0.003) * (
      Math.sin(phase) * Math.exp(-4.7 * t) +
      0.33 * Math.sin(phase * 2.18) * Math.exp(-9.8 * t) +
      0.12 * Math.sin(phase * 3.85) * Math.exp(-15 * t)
    );
  }, 0.32);
}

// Offset in beats, note duration, and scale degree. No imported melody.
const phrases = [
  [[0.3, 0.79, 0], [1.16, 0.32, 1], [1.5, 1.02, 2], [2.78, 0.74, 3]],
  [[0, 1.26, 4], [1.43, 0.24, 3], [1.69, 0.66, 2], [2.49, 0.88, 1]],
  [[0, 0.56, 0], [0.62, 0.31, 1], [1.08, 0.48, 3], [1.65, 0.86, 4], [2.72, 0.88, 3]],
  [[0.15, 0.37, 2], [0.57, 0.42, 1], [1.03, 1.69, 0]],
  [[0, 0.86, 2], [1.06, 0.59, 3], [1.81, 0.28, 4], [2.14, 1.39, 5]],
  [[0.12, 0.28, 6], [0.43, 1.12, 5], [1.69, 0.74, 4], [2.6, 0.9, 3]],
  [[0.11, 0.5, 2], [0.71, 0.41, 3], [1.25, 0.82, 5], [2.29, 0.26, 4], [2.61, 1.08, 3]],
  [[0.35, 0.62, 2], [1.13, 0.34, 1], [1.58, 1.81, 0]],
  [[0, 0.58, 3], [0.64, 0.35, 4], [1.08, 0.92, 5], [2.18, 0.56, 6], [2.89, 0.7, 5]],
  [[0.25, 1.01, 4], [1.39, 0.45, 2], [1.95, 0.55, 3], [2.64, 0.94, 2]],
  [[0.11, 0.47, 1], [0.63, 0.32, 2], [1.06, 0.84, 3], [2.12, 0.52, 4], [2.77, 0.89, 5]],
  [[0.03, 0.43, 4], [0.56, 0.72, 3], [1.42, 0.64, 2], [2.22, 1.07, 1]],
  [[0.22, 0.83, 2], [1.26, 0.3, 3], [1.6, 0.95, 5], [2.72, 0.69, 4]],
  [[0.16, 0.78, 3], [1.17, 0.36, 2], [1.61, 0.39, 1], [2.22, 1.1, 2]],
  [[0.12, 0.83, 3], [1.23, 0.69, 2], [2.13, 0.93, 1]],
  [[0.06, 2.55, 0]],
];

for (const [bar, notes] of phrases.entries()) {
  const offset = 4 * bar;
  drone(offset, 0.75 * tonic, 0.054, 0.65);
  drone(offset + 1.05, tonic, 0.041, 0.32);
  drone(offset + 2.65, 0.5 * tonic, 0.064, 0.51);
  if (bar > 0 && bar < 15) {
    drum(offset, 96, 0.075);
    drum(offset + 1.48, 193, 0.042, true);
    drum(offset + 2.04, 115, 0.054);
    drum(offset + 3.08, 208, 0.035, true);
    if (bar % 2) drum(offset + 3.58, 181, 0.031, true);
  }
  if (bar % 4 === 0 || bar === 15) brass(offset + 0.08, 0.027);
  for (const [i, [start, duration, degree]] of notes.entries()) {
    const ornament = i % 3 === 1 ? 0.026 : -0.034;
    flute(offset + start, duration, degree, ornament, 0.115 + 0.012 * ((i + bar) % 3));
  }
}

const pcm = Buffer.alloc(samples * 4);
for (let i = 0; i < samples; i++) {
  const fade = Math.min(1, i / (rate * 0.075), (samples - 1 - i) / (rate * 0.18));
  pcm.writeInt16LE(Math.round(Math.tanh(left[i] * 1.65) * fade * 32760), i * 4);
  pcm.writeInt16LE(Math.round(Math.tanh(right[i] * 1.65) * fade * 32760), i * 4 + 2);
}
const directory = new URL("../public/invitations/vishnu-arya/", import.meta.url);
mkdirSync(directory, { recursive: true });
const output = fileURLToPath(new URL("kerala-wedding.mp3", directory));
const result = spawnSync("ffmpeg", [
  "-hide_banner", "-loglevel", "error", "-y", "-f", "s16le", "-ar", String(rate), "-ac", "2",
  "-i", "pipe:0", "-c:a", "libmp3lame", "-b:a", "96k", "-metadata", "title=Jasmine at Daybreak",
  "-metadata", "artist=Occazn", output,
], { input: pcm, stdio: ["pipe", "inherit", "inherit"] });
if (result.error || result.status !== 0) throw new Error("Could not encode soundtrack", { cause: result.error });
console.log(output);
