// Original Occazn scores and cues. The sources contain no samples or borrowed melodies.
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const workspace = dirname(dirname(fileURLToPath(import.meta.url)));
const rate = 44_100;
const twoPi = Math.PI * 2;
const hz = note => 440 * 2 ** ((note - 69) / 12);
const sin = Math.sin;
const exp = Math.exp;

function random(seed) {
  let value = seed;
  return () => {
    value = (1664525 * value + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function makeMix(duration) {
  const length = Math.ceil(duration * rate);
  return { length, left: new Float32Array(length), right: new Float32Array(length) };
}

function tone(mix, instrument, midi, start, duration, amplitude, pan = 0) {
  const frequency = hz(midi);
  const left = Math.cos((pan + 1) * Math.PI / 4) * amplitude;
  const right = Math.sin((pan + 1) * Math.PI / 4) * amplitude;
  const from = Math.floor(start * rate);
  const until = Math.min(mix.length - from, Math.floor(duration * rate));
  for (let index = 0; index < until; index++) {
    const t = index / rate;
    const phase = twoPi * frequency * t;
    const release = Math.min(1, (duration - t) / .19);
    let value;
    if (instrument === "felt") {
      const note = sin(phase * 1.0007) + .31 * sin(phase * 2.005) * exp(-5 * t)
        + .115 * sin(phase * 3.014) * exp(-9 * t) + .048 * sin(phase * 4.04) * exp(-21 * t);
      value = note * (1 - exp(-150 * t)) * exp(-2.6 * t) * release;
    } else if (instrument === "velvet") {
      const bend = .15 * sin(twoPi * 4.17 * t);
      const note = .74 * sin(phase + bend) + .27 * sin(phase * 1.003 + bend)
        + .13 * sin(phase * 2.001) + .062 * sin(phase * 3);
      value = note * Math.min(1, t / .54, (duration - t) / .53) * (.86 + .14 * sin(twoPi * .6 * t));
    } else if (instrument === "celesta") {
      const note = .75 * sin(phase) + .24 * sin(phase * 2.008) * exp(-6 * t)
        + .13 * sin(phase * 3.91) * exp(-10 * t) + .11 * sin(phase * 5.436) * exp(-18 * t);
      value = note * (1 - exp(-260 * t)) * exp(-3.45 * t) * release;
    } else {
      const note = sin(phase) + .34 * sin(phase * 1.5) + .19 * sin(phase * 2.997);
      value = note * (1 - exp(-36 * t)) * exp(-5.7 * t) * release;
    }
    mix.left[from + index] += value * left;
    mix.right[from + index] += value * right;
  }
}

function noiseSweep(mix, start, duration, amplitude, seed, rise = false) {
  const rand = random(seed);
  let previous = 0;
  let body = 0;
  const from = Math.floor(start * rate);
  const until = Math.min(mix.length - from, Math.floor(duration * rate));
  for (let index = 0; index < until; index++) {
    const t = index / until;
    const raw = rand() * 2 - 1;
    body += (raw - body) * (.023 + .13 * t);
    const shape = rise ? sin(Math.PI * t) ** .62 * (.22 + .78 * t) : (sin(Math.PI * t) ** .65) * exp(-2.7 * t);
    const value = shape * amplitude * (body + .13 * (raw - previous));
    previous = raw;
    mix.left[from + index] += value * (.67 + .16 * t);
    mix.right[from + index] += value * (.83 - .16 * t);
  }
}

function ambience(mix, strength) {
  // Short reflected taps widen the scene without muddling the motif.
  const early = Math.floor(.073 * rate);
  const late = Math.floor(.149 * rate);
  for (let index = mix.length - 1; index >= late; index--) {
    const left = mix.left[index - early] * strength + mix.right[index - late] * strength * .48;
    const right = mix.right[index - early] * strength + mix.left[index - late] * strength * .48;
    mix.left[index] += left;
    mix.right[index] += right;
  }
}

function wave(mix, fadeIn, fadeOut, ceiling) {
  const bytes = Buffer.alloc(44 + mix.length * 4);
  bytes.write("RIFF", 0);
  bytes.writeUInt32LE(bytes.length - 8, 4);
  bytes.write("WAVEfmt ", 8);
  bytes.writeUInt32LE(16, 16);
  bytes.writeUInt16LE(1, 20);
  bytes.writeUInt16LE(2, 22);
  bytes.writeUInt32LE(rate, 24);
  bytes.writeUInt32LE(rate * 4, 28);
  bytes.writeUInt16LE(4, 32);
  bytes.writeUInt16LE(16, 34);
  bytes.write("data", 36);
  bytes.writeUInt32LE(mix.length * 4, 40);

  let peak = 0;
  for (let sample = 0; sample < mix.length; sample++) {
    peak = Math.max(peak, Math.abs(mix.left[sample]), Math.abs(mix.right[sample]));
  }
  const gain = peak ? ceiling / peak : 1;
  for (let sample = 0; sample < mix.length; sample++) {
    const envelope = Math.min(1, sample / (fadeIn * rate), (mix.length - sample) / (fadeOut * rate)) * gain;
    bytes.writeInt16LE(Math.round(mix.left[sample] * envelope * 32767), 44 + sample * 4);
    bytes.writeInt16LE(Math.round(mix.right[sample] * envelope * 32767), 46 + sample * 4);
  }
  return bytes;
}

function save(directory, name, title, mix, fadeIn, fadeOut, ceiling = .67) {
  const path = resolve(workspace, "public", "invitations", directory, name + ".mp3");
  mkdirSync(dirname(path), { recursive: true });
  const result = spawnSync("ffmpeg", [
    "-v", "error", "-y", "-i", "pipe:0", "-codec:a", "libmp3lame", "-b:a", "112k",
    "-metadata", "artist=Occazn", "-metadata", "title=" + title, path,
  ], { input: wave(mix, fadeIn, fadeOut, ceiling), stdio: ["pipe", "inherit", "inherit"] });
  if (result.status !== 0) throw result.error ?? new Error("FFmpeg did not write " + path);
  console.log(path);
}

function rubyScore() {
  const beat = .775;
  const bar = beat * 3;
  const harmony = [
    [38, 50, 57, 60, 65], [34, 53, 57, 60, 62], [41, 53, 60, 64, 67], [36, 52, 55, 60, 64],
    [38, 53, 57, 62, 65], [43, 55, 57, 62, 65], [34, 53, 57, 62, 69], [45, 52, 57, 61, 64],
  ];
  const melody = [
    [72, 69, 65], [69, 72, 74], [76, 72, 69], [67, 72, 71],
    [77, 76, 74], [69, 65, 67], [74, 72, 69], [73, 76, 69],
  ];
  const mix = makeMix(bar * 16 + 1.7);
  for (let index = 0; index < 16; index++) {
    const chord = harmony[index % harmony.length];
    const line = melody[index % melody.length];
    const offset = index * bar + .12;
    const lift = Math.min(1, .35 + index * .19);
    tone(mix, "felt", chord[0], offset, 1.95, .115 * lift, -.12);
    tone(mix, "velvet", chord[1] - 12, offset, bar + .52, .08 * lift, .19);
    chord.slice(2).forEach((note, voice) => {
      tone(mix, "velvet", note, offset + .12 + voice * .07, bar + .53, (.055 + .011 * voice) * lift, (voice - 1) * .34);
    });
    [chord[2], chord[3], chord[4], chord[3], chord[2]].forEach((note, pulse) => {
      tone(mix, "felt", note, offset + beat * (.41 + pulse * .48), 1.27, (.091 + .008 * (pulse % 3)) * lift, (pulse - 2) * .16);
    });
    line.forEach((note, pulse) => {
      tone(mix, "felt", note, offset + beat * ([.17, 1.21, 2.21][pulse]), 1.74, (.132 + (pulse === 0 ? .017 : 0)) * lift, .24 - pulse * .11);
    });
    if (index === 2 || index === 10) noiseSweep(mix, offset, 1.6, .063, 2857 + index, true);
  }
  tone(mix, "felt", 62, 16 * bar, 1.7, .14);
  tone(mix, "velvet", 50, 16 * bar - .22, 1.82, .094, -.2);
  ambience(mix, .18);
  return mix;
}

function birthdayScore() {
  const pulse = .51;
  const bar = pulse * 4;
  const harmony = [
    [48, 55, 62, 64, 67], [45, 57, 62, 64, 69], [53, 57, 60, 64, 72], [43, 55, 59, 62, 69],
    [48, 56, 60, 64, 68], [45, 57, 59, 64, 69], [50, 57, 60, 65, 69], [43, 59, 62, 65, 72],
  ];
  const melody = [
    [[.5, 76], [1.5, 79], [2.24, 74], [3.15, 76]], [[.43, 72], [1.33, 81], [2.43, 79]],
    [[.27, 76], [.92, 77], [1.83, 81], [2.78, 84]], [[.18, 83], [1.31, 79], [2.65, 74]],
    [[.4, 80], [1.4, 76], [2.1, 72], [3.05, 75]], [[.39, 76], [1.4, 81], [2.35, 83]],
    [[.24, 81], [.95, 77], [1.85, 74], [2.64, 76]], [[.21, 79], [1.35, 74], [2.12, 71], [2.99, 76]],
  ];
  const mix = makeMix(bar * 16 + 1.8);
  for (let index = 0; index < 16; index++) {
    const chord = harmony[index % harmony.length];
    const offset = index * bar + .13;
    const lift = Math.min(1, .48 + index * .19);
    tone(mix, "felt", chord[0], offset, 1.6, .12 * lift, -.15);
    tone(mix, "velvet", chord[2] - 12, offset + .11, bar + .48, .057 * lift, -.8);
    tone(mix, "velvet", chord[3], offset + .28, bar + .26, .052 * lift, .71);
    melody[index % melody.length].forEach(([beat, note], voice) => {
      tone(mix, "celesta", note, offset + beat * pulse, 1.48, (.121 + .01 * (voice % 3)) * lift, .25 - voice * .18);
    });
    [chord[1], chord[2], chord[3], chord[2], chord[4], chord[3]].forEach((note, voice) => {
      tone(mix, "celesta", note, offset + voice * .54 * pulse, 1.26, .068 * lift, (voice % 2 ? .38 : -.35));
    });
    if (index % 4 === 2) {
      [84, 86, 88].forEach((note, voice) => tone(mix, "chime", note, offset + .17 + .085 * voice, .96, .031, .35 + voice * .1));
    }
  }
  [72, 76, 79].forEach((note, voice) => tone(mix, "celesta", note, bar * 16 + voice * .087, 1.6, .128, (voice - 1) * .33));
  ambience(mix, .2);
  return mix;
}

save("ruby-romance", "soundtrack", "Velvet in Candlelight", rubyScore(), .32, 1.02);
save("birthday-magic", "soundtrack", "A Room Full of Wishes", birthdayScore(), .14, .92);

const rubyGlitter = makeMix(1.14);
[79, 83, 86, 88, 93].forEach((note, index) => tone(rubyGlitter, "chime", note, index * .051, .63, .042 - .004 * index, index * .27 - .5));
noiseSweep(rubyGlitter, 0, .66, .056, 113);
ambience(rubyGlitter, .2);
save("ruby-romance", "glitter", "Ruby glitter", rubyGlitter, .016, .22, .43);

const curtains = makeMix(1.73);
noiseSweep(curtains, .04, 1.54, .21, 427, true);
tone(curtains, "velvet", 38, .36, 1.26, .021);
save("ruby-romance", "curtain", "Velvet curtain", curtains, .034, .21, .39);

const letter = makeMix(.67);
noiseSweep(letter, .01, .52, .32, 779);
noiseSweep(letter, .215, .31, .22, 442);
save("ruby-romance", "paper", "Wax-sealed letter", letter, .013, .12, .35);

const clasp = makeMix(1.23);
noiseSweep(clasp, 0, .16, .18, 452);
tone(clasp, "felt", 69, .025, .26, .16);
tone(clasp, "chime", 84, .28, .85, .086, -.22);
tone(clasp, "chime", 89, .42, .71, .054, .26);
ambience(clasp, .13);
save("ruby-romance", "clasp", "Antique gold clasp", clasp, .008, .2, .34);

const bloom = makeMix(1.31);
noiseSweep(bloom, .06, .73, .075, 628, true);
[77, 81, 84].forEach((note, index) => tone(bloom, "celesta", note, .15 + index * .12, .89, .055, (index - 1) * .23));
ambience(bloom, .16);
save("ruby-romance", "bloom", "A rose unfurling", bloom, .041, .24, .32);

const ribbon = makeMix(1.46);
[72, 76, 79, 83, 86, 88].forEach((note, index) => tone(ribbon, "celesta", note, .08 + index * .082, .98, .11 - .01 * index, index * .205 - .49));
noiseSweep(ribbon, 0, .74, .15, 991, true);
ambience(ribbon, .17);
save("birthday-magic", "magic", "Ribbon magic", ribbon, .018, .23, .44);

const balloon = makeMix(.32);
noiseSweep(balloon, 0, .163, .725, 731);
tone(balloon, "felt", 52, .012, .28, .16);
save("birthday-magic", "pop", "Balloon pop", balloon, .004, .07, .39);

const wishes = makeMix(1.84);
[88, 84, 81, 79, 76, 72].forEach((note, index) => tone(wishes, "chime", note, .07 + index * .094, 1.07, .10 - .008 * index, .5 - index * .22));
noiseSweep(wishes, 0, .55, .13, 581);
ambience(wishes, .17);
save("birthday-magic", "candles", "A wish in the air", wishes, .021, .22, .44);
