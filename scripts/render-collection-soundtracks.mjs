import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const scores = [
  ["the-pink-dream", 108, 60, [0, 9, 5, 7], [12, 16, 19, 17, 16, 14, 17, 21], "bell", "pluck"],
  ["our-love-story", 68, 57, [0, 4, 5, 9], [16, 19, 21, 19, 12, 16, 14, 12], "felt", "strings"],
  ["the-royal-nikkah", 74, 50, [0, 1, 5, 7], [12, 13, 16, 17, 19, 20, 17, 16], "reed", "pluck"],
  ["the-sacred-knot", 88, 53, [0, 5, 7, 0], [12, 14, 16, 19, 21, 19, 16, 14], "flute", "pluck"],
  ["forever-in-faith", 63, 55, [0, 4, 5, 7], [12, 19, 21, 24, 23, 19, 17, 16], "felt", "strings"],
  ["birthday-wonderland", 122, 60, [0, 5, 9, 7], [19, 16, 19, 24, 21, 19, 17, 14], "mallet", "pluck"],
  ["little-miracle", 66, 60, [0, 5, 2, 7], [24, 19, 16, 19, 21, 17, 14, 17], "bell", "strings"],
  ["midnight-elegance", 78, 49, [0, 8, 3, 7], [15, 19, 22, 24, 22, 19, 15, 10], "felt", "strings"],
  ["once-upon-a-time", 82, 55, [0, 9, 4, 5], [19, 17, 16, 14, 16, 19, 23, 21], "flute", "strings"],
  ["home-sweet-home", 86, 48, [0, 5, 9, 7], [16, 14, 12, 19, 21, 19, 16, 12], "pluck", "felt"],
  ["heavens-little-blessing", 60, 53, [0, 7, 9, 5], [12, 16, 21, 19, 17, 19, 16, 12], "bell", "strings"],
  ["destination-forever", 101, 57, [0, 2, 5, 7], [12, 16, 19, 24, 23, 21, 16, 19], "mallet", "strings"],
];

const sampleRate = 24000;
const harmonics = {
  bell: [[1, 1], [2.01, .31], [4.17, .18]],
  felt: [[1, 1], [2, .33], [3, .15], [5, .025]],
  reed: [[1, .8], [2, .28], [3, .35], [5, .18]],
  flute: [[1, 1], [2, .2], [3, .055]],
  strings: [[1, 1], [2, .22], [3, .18], [4, .09]],
  pluck: [[1, 1], [2, .42], [3, .24], [5, .12]],
  mallet: [[1, 1], [3.99, .25], [8.38, .09]],
};

function synthesize([slug, tempo, root, progression, motif, lead, bed]) {
  const beat = 60 / tempo;
  const total = Math.floor(beat * 32 * sampleRate);
  const signal = [new Float32Array(total), new Float32Array(total)];
  function note(midi, offset, beats, instrument, amplitude, pan) {
    const length = beats * beat;
    const start = Math.floor(offset * beat * sampleRate);
    const frequency = 440 * Math.pow(2, (midi - 69) / 12);
    const soft = instrument === "flute" || instrument === "strings";
    const attack = soft ? .11 : .009;
    for (let index = 0; index < length * sampleRate; index++) {
      const position = index / sampleRate;
      const envelope = Math.min(1, position / attack) *
        (soft ? 1 : Math.exp(-position * (instrument === "bell" ? 3.2 : 5))) *
        Math.min(1, (length - position) / (soft ? .28 : .12));
      const phase = 2 * Math.PI * frequency * position + (soft ? .17 * Math.sin(2 * Math.PI * 4.7 * position) : 0);
      let value = 0;
      for (const [harmonic, weight] of harmonics[instrument]) value += Math.sin(phase * harmonic) * weight;
      const out = (start + index) % total;
      const echo = (out + 2381) % total;
      signal[0][out] += value * envelope * amplitude * (1 - pan);
      signal[1][out] += value * envelope * amplitude * pan;
      signal[0][echo] += value * envelope * amplitude * pan * .12;
      signal[1][echo] += value * envelope * amplitude * (1 - pan) * .12;
    }
  }
  for (let bar = 0; bar < 8; bar++) {
    const offset = bar * 4;
    const basis = root + progression[bar % 4];
    const minor = [0, 2, 9].includes(progression[bar % 4]) && (slug === "midnight-elegance" || bar % 4 === 2);
    note(basis - 12, offset, 3.8, bed, .14, .43);
    note(basis + (minor ? 3 : 4), offset + .3, 3.6, bed, .062, .56);
    note(basis + 7, offset + 1.75, 2.15, bed, .058, .65);
    for (let step = 0; step < 4; step++) {
      const pitch = root + motif[(step + bar * 2) % motif.length];
      note(pitch, offset + [0, .78, 1.5, 2.65][step], step === 3 ? 1.55 : 1.1, lead, .1 + (step === 0 ? .03 : 0), .42 + step * .055);
      if (tempo > 95 && step % 2 === 0) note(basis + 12, offset + step + .5, .5, "mallet", .034, .73);
    }
  }

  const pcm = Buffer.alloc(total * 4);
  for (let index = 0; index < total; index++) {
    for (let channel = 0; channel < 2; channel++) {
      const value = Math.tanh(signal[channel][index] * 1.45);
      pcm.writeInt16LE(Math.round(value * 32760), index * 4 + channel * 2);
    }
  }
  const directory = new URL(`../public/studio/collection/${slug}/`, import.meta.url);
  mkdirSync(directory, { recursive: true });
  const output = fileURLToPath(new URL("soundtrack.mp3", directory));
  const result = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "s16le", "-ar", String(sampleRate), "-ac", "2", "-i", "pipe:0", "-c:a", "libmp3lame", "-b:a", "64k", output], { input: pcm, stdio: ["pipe", "inherit", "inherit"] });
  if (result.error || result.status !== 0) throw new Error(`Could not encode ${slug}`, { cause: result.error });
  console.log(slug);
}

scores.forEach(synthesize);
