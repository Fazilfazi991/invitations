// Original Occazn scores and tactile cues, synthesized without third-party recordings.
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const publicAudio = fileURLToPath(new URL("../public/invitations/", import.meta.url));
const rate = 32_000;
const tau = 2 * Math.PI;
const make = seconds => new Float32Array(Math.round(seconds * rate) * 2);

function note(track, voice, midi, time, duration, power, pan = 0) {
  const start = Math.round(time * rate);
  const end = Math.min(track.length / 2 - start, Math.floor(duration * rate));
  const pitch = tau * 440 * 2 ** ((midi - 69) / 12);
  const left = Math.sqrt((1 - pan) / 2) * power;
  const right = Math.sqrt((1 + pan) / 2) * power;
  for (let i = 0; i < end; i++) {
    const t = i / rate;
    const angle = pitch * t;
    const vibrato = .12 * Math.sin(t * 31.7);
    let wave;
    if (voice === "piano") {
      wave = (Math.sin(angle) + .25 * Math.sin(angle * 2.008) * Math.exp(-t * 6) + .09 * Math.sin(angle * 3.027) * Math.exp(-t * 13))
        * (1 - Math.exp(-t * 145)) * Math.exp(-t * 2.35) * Math.min(1, (duration - t) * 5);
    } else if (voice === "bell") {
      wave = (Math.sin(angle) + .29 * Math.sin(angle * 2.43) + .16 * Math.sin(angle * 4.19))
        * (1 - Math.exp(-t * 150)) * Math.exp(-t * 4.5) * Math.min(1, (duration - t) * 6);
    } else {
      const choir = voice === "choir";
      wave = (.72 * Math.sin(angle + vibrato) + .31 * Math.sin(angle * 1.003 - vibrato)
        + (choir ? .16 : .29) * Math.sin(angle * 2) + (choir ? .059 : .19) * Math.sin(angle * 3 + vibrato))
        * Math.min(1, t / (choir ? .83 : .41), (duration - t) / .56);
    }
    track[(start + i) * 2] += wave * left;
    track[(start + i) * 2 + 1] += wave * right;
  }
}

function score(sacred) {
  const bar = sacred ? 2.67 : 2.38;
  const chords = sacred
    ? [[48, 55, 60, 64, 67], [45, 57, 60, 64, 69], [41, 53, 57, 60, 65], [43, 55, 62, 67, 71], [48, 55, 62, 64, 69], [40, 52, 59, 64, 67], [41, 53, 60, 65, 72], [43, 50, 59, 62, 67]]
    : [[50, 57, 62, 66, 69], [47, 54, 62, 66, 74], [43, 55, 59, 62, 74], [45, 57, 61, 64, 69], [54, 57, 62, 66, 71], [47, 54, 59, 66, 74], [43, 55, 62, 66, 71], [45, 57, 64, 69, 73]];
  const line = sacred
    ? [[72, 76, 74], [72, 69, 76], [77, 76, 72], [71, 74, 79], [76, 81, 79], [76, 74, 71], [72, 77, 76], [74, 71, 67]]
    : [[74, 78, 81], [78, 76, 74], [71, 74, 78], [73, 76, 81], [83, 81, 78], [74, 78, 86], [83, 81, 78], [76, 73, 69]];
  const track = make(bar * 16 + 2);
  for (let i = 0; i < 16; i++) {
    const start = i * bar + .12;
    const chord = chords[i % 8];
    const lift = Math.min(1, .42 + i * .115);
    note(track, "piano", chord[0], start, 2.2, .12 * lift, -.17);
    [1, 2, 3, 4, 2].forEach((part, index) => note(track, "piano", chord[part], start + .17 + index * bar / 5.7, 1.54, .12 * lift, (index - 2) * .12));
    line[i % 8].forEach((pitch, index) => {
      const time = start + bar * [.19, .45, .76][index];
      note(track, "piano", pitch, time, 1.6, .155 * lift, .13);
      if (!sacred && i >= 2) note(track, "violin", pitch - 12, time + .04, 1.5, .055 * lift, -.32);
    });
    chord.slice(2).forEach((pitch, index) => note(track, sacred ? "choir" : "violin", pitch - 12, start + index * .082, bar + .54, .044 * lift, (index - 1) * .57));
    if (sacred && i % 6 === 0) note(track, "bell", 55 + i / 6, start + .36, 1.63, .035, .42);
  }
  note(track, "piano", chords[0][0], bar * 16, 1.9, .14);
  note(track, sacred ? "choir" : "violin", chords[0][3], bar * 16, 1.8, .07, .22);
  return track;
}

function write(route, name, track, fade = .78) {
  const directory = join(publicAudio, route);
  mkdirSync(directory, { recursive: true });
  const peak = track.reduce((highest, sample) => Math.max(highest, Math.abs(sample)), 0) || 1;
  const reflect = Math.round(.092 * rate) * 2;
  for (let i = track.length - 1; i >= 0; i--) {
    const early = i >= reflect ? track[i - reflect] * .13 : 0;
    const volume = Math.min(1, i / (rate * .21), (track.length - i) / (rate * fade * 2));
    track[i] = (track[i] + early) * volume * (.60 / peak);
  }
  const result = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "f32le", "-ar", String(rate), "-ac", "2", "-i", "pipe:0", "-c:a", "libmp3lame", "-b:a", "104k", "-metadata", "artist=Occazn", join(directory, name + ".mp3")], { input: Buffer.from(track.buffer) });
  if (result.status !== 0) throw new Error(result.stderr?.toString() || `Encoding ${name} failed`);
}

const sacred = "christian-sacred-promise";
const heaven = "christian-heaven-forever";
write(sacred, "soundtrack", score(true));
write(heaven, "soundtrack", score(false));

function fabric(seconds, level, seed) {
  const track = make(seconds);
  let previous = 0;
  for (let i = 0; i < track.length / 2; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    previous += (seed / 2147483648 - 1 - previous) * .09;
    const progress = i / (track.length / 2);
    const sound = previous * Math.sin(Math.PI * progress) ** 2 * level;
    track[i * 2] = sound * (.9 - progress * .28);
    track[i * 2 + 1] = sound * (.63 + progress * .25);
  }
  return track;
}

const bells = fabric(1.8, .055, 2703);
[55, 62, 67].forEach((pitch, index) => note(bells, "bell", pitch, index * .21, 1.38, .22 - index * .035, index * .32 - .28));
write(sacred, "bells", bells, .19);
write(heaven, "silk", fabric(.89, .29, 1727), .19);
for (const route of [sacred, heaven]) {
  write(route, "paper", fabric(.56, .34, 1528), .13);
  const sparkle = make(1.12);
  [78, 81, 86].forEach((pitch, index) => note(sparkle, "bell", pitch, .06 + index * .105, .72, .14, index * .34 - .34));
  write(route, "chime", sparkle, .18);
}
