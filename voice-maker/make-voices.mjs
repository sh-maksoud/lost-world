// يولّد صوت فصول القصة على جهازك. التشغيل: node make-voices.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { KokoroTTS } from "kokoro-js";

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, "out");

// لكل شخصية: [اسم الصوت، سرعة الكلام]. يمكن تغيير الاسم لتجربة صوت آخر
const VOICES = {
  n: ["bm_fable", 0.95],
  malone: ["bm_fable", 1.0],
  gladys: ["bf_emma", 0.95],
  mrs: ["bf_isabella", 0.98],
  mcardle: ["bm_lewis", 0.95],
  henry: ["bm_daniel", 1.02],
  challenger: ["bm_george", 0.93],
  summerlee: ["bm_lewis", 1.08],
  roxton: ["am_michael", 0.96],
  zambo: ["am_fenrir", 1.0],
  gomez: ["am_onyx", 1.0],
  police: ["bm_daniel", 0.95],
  sceptic: ["am_puck", 1.0]
};

const clean = (text) => text.replace(/["“”]/g, "").replace(/ - /g, ", ").replace(/(\w)- (?=\w)/g, "$1-").trim();

function wavBuffer(samples, rate) {
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + samples.length * 2, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(rate, 24);
  buf.writeUInt32LE(rate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i += 1) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  return buf;
}

fs.mkdirSync(outDir, { recursive: true });
const number = (f) => Number(f.match(/\d+/)[0]);
// الفصل الذي اكتمل صوته من قبل لا يُعاد توليده
const files = fs.readdirSync(here)
  .filter((f) => /^chapter-\d+\.segments\.json$/.test(f))
  .filter((f) => !fs.existsSync(path.join(outDir, `chapter-${number(f)}.timeline.json`)))
  .sort((a, b) => number(a) - number(b));
if (!files.length) {
  console.log("كل الفصول جاهزة في مجلد out");
  process.exit(0);
}
console.log(`عدد الفصول المطلوب توليدها: ${files.length}`);

console.log("تحميل نموذج الصوت... أول مرة تحتاج إنترنت وقد تستغرق عدة دقائق");
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "q8", device: "cpu" });

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(here, file), "utf8"));
  const parts = [];
  const timed = [];
  let rate = 0;
  let length = 0;
  const add = (samples) => { parts.push(samples); length += samples.length; };

  for (let i = 0; i < data.segments.length; i += 1) {
    const seg = data.segments[i];
    const [voice, speed] = VOICES[seg.who] || VOICES.n;
    const audio = await tts.generate(clean(seg.en), { voice, speed });
    if (!rate) {
      rate = audio.sampling_rate;
      add(new Float32Array(Math.round(data.intro * rate)));
    }
    const start = length / rate;
    add(audio.audio);
    timed.push({ ...seg, start, end: length / rate });

    // سكتة أطول بين الفقرات، وأقصر داخل الفقرة
    const next = data.segments[i + 1];
    const gap = !next || next.p !== seg.p ? 0.75 : next.who !== seg.who ? 0.4 : 0.28;
    add(new Float32Array(Math.round(gap * rate)));
    process.stdout.write(`\rالفصل ${data.chapter}: ${i + 1} / ${data.segments.length}   `);
  }
  add(new Float32Array(Math.round(data.outro * rate)));

  const all = new Float32Array(length);
  let offset = 0;
  for (const p of parts) { all.set(p, offset); offset += p.length; }

  const name = `chapter-${data.chapter}`;
  fs.writeFileSync(path.join(outDir, `${name}.wav`), wavBuffer(all, rate));
  fs.writeFileSync(path.join(outDir, `${name}.timeline.json`),
    JSON.stringify({ chapter: data.chapter, intro: data.intro, duration: length / rate, segments: timed }, null, 1));
  console.log(`\nتم: out/${name}.wav (${(length / rate / 60).toFixed(1)} دقيقة)`);
}
console.log("انتهى. استمعي إلى الملف في مجلد out");
