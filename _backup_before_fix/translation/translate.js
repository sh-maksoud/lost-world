// import { CHAPTERS } from "../data/chapters.js";
// import { KEY_TERMS } from "../data/keyTerms.js";

// const normalize = (w) => w.trim().toLowerCase().replace(/\s+/g, " ");

// // قاموس من مفردات الرواية نفسها (يعمل دون إنترنت)
// const GLOSSARY = new Map();
// CHAPTERS.forEach((ch) => ch.vocabNotes.forEach((v) => GLOSSARY.set(normalize(v.word), v.meaningAr)));
// KEY_TERMS.forEach((t) => GLOSSARY.set(normalize(t.term), t.meaningAr.split(":")[0]));

// // يبحث في قاموس الرواية أولاً، ثم في خدمة MyMemory المجانية
// export async function translateToArabic(word) {
//   const key = normalize(word);
//   if (GLOSSARY.has(key)) return GLOSSARY.get(key);

//   const params = new URLSearchParams({ q: word, langpair: "en|ar" });
//   const res = await fetch(`https://api.mymemory.translated.net/get?${params}`, {
//     signal: AbortSignal.timeout(8000)
//   });
//   if (!res.ok) throw new Error(`HTTP ${res.status}`);
//   const data = await res.json();
//   const text = data?.responseData?.translatedText?.trim();
//   // عند تجاوز الحد اليومي تعيد الخدمة رسالة إنجليزية بدل الترجمة
//   if (Number(data.responseStatus) !== 200 || !/[؀-ۿ]/.test(text || "")) {
//     throw new Error("No Arabic translation");
//   }
//   return text;
// }





import { CHAPTERS } from "../data/chapters.js";
import { KEY_TERMS } from "../data/keyTerms.js";

const normalize = (w) => w.trim().toLowerCase().replace(/\s+/g, " ");
const isArabic = (t) => /[\u0600-\u06FF]/.test(t || "");

const GLOSSARY = new Map();
CHAPTERS.forEach((ch) => ch.vocabNotes.forEach((v) => GLOSSARY.set(normalize(v.word), v.meaningAr)));
KEY_TERMS.forEach((t) => GLOSSARY.set(normalize(t.term), t.meaningAr.split(":")[0]));

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const SERVICES = [
  async (word) => {
    const q = new URLSearchParams({ client: "gtx", sl: "en", tl: "ar", dt: "t", q: word });
    const data = await getJson(`https://translate.googleapis.com/translate_a/single?${q}`);
    return data[0].map((part) => part[0]).join("");
  },
  async (word) => {
    const q = new URLSearchParams({ q: word, langpair: "en|ar" });
    const data = await getJson(`https://api.mymemory.translated.net/get?${q}`);
    if (Number(data.responseStatus) !== 200) throw new Error(data.responseDetails);
    return data.responseData.translatedText;
  }
];

export async function translateToArabic(word) {
  const key = normalize(word);
  if (GLOSSARY.has(key)) return GLOSSARY.get(key);
  for (const service of SERVICES) {
    try {
      const text = (await service(key)).trim();
      if (isArabic(text)) return text;
    } catch (err) {
      console.warn("Translation error:", err);
    }
  }
  throw new Error("Translation failed");
}