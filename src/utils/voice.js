export const VOICE_KEY = "lost_world_voice";

export function readVoiceName() {
  try {
    return localStorage.getItem(VOICE_KEY) || "";
  } catch {
    return "";
  }
}

// أصوات مضحكة أو آلية تأتي مع أجهزة أبل ولا تصلح للمذاكرة
const NOVELTY = new Set([
  "albert", "bad news", "bahh", "bells", "boing", "bubbles", "cellos", "deranged", "good news",
  "hysterical", "jester", "organ", "pipe organ", "superstar", "trinoids", "whisper", "wobble", "zarvox",
  "eddy", "flo", "fred", "grandma", "grandpa", "junior", "kathy", "ralph", "reed", "rocko", "sandy", "shelley"
]);

// اسم الصوت بدون الإضافات مثل (Enhanced) أو (English (United States))
const baseName = (name) =>
  name.replace(/\s*\((?:enhanced|premium|compact|english(?:\s*\([^()]*\))?)\)\s*$/i, "").trim().toLowerCase();

// الأفضل عند تكرار الصوت: النسخة المحسنة ثم الإنجليزية البريطانية أو الأمريكية
const score = (v) =>
  (/premium|enhanced|natural/i.test(`${v.name} ${v.voiceURI}`) ? 2 : 0) + (/^en[-_](gb|us)$/i.test(v.lang) ? 1 : 0);

export function studyVoices(all) {
  const best = new Map();
  for (const v of all) {
    if (!v.lang || !v.lang.toLowerCase().startsWith("en")) continue;
    const key = baseName(v.name);
    if (NOVELTY.has(key)) continue;
    const current = best.get(key);
    if (!current || score(v) > score(current)) best.set(key, v);
  }
  return [...best.values()];
}
