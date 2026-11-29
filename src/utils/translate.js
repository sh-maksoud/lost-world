import { CHAPTERS } from "../data/chapters.js";
import { KEY_TERMS } from "../data/keyTerms.js";
import { STORY_WORDS, STORY_CONTEXT } from "../data/storyGlossary.js";

const normalize = (w) => w.trim().toLowerCase().replace(/\s+/g, " ");
const isArabic = (t) => /[؀-ۿ]/.test(t || "");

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

// معنى الكلمة كما وردت في فقرة محددة من القصة، و ref بصيغة "رقم الفصل.رقم الفقرة"
function storyMeaning(key, ref) {
  const word = key.replace(/’/g, "'");
  if (ref && Object.hasOwn(STORY_CONTEXT, word) && STORY_CONTEXT[word][ref]) return STORY_CONTEXT[word][ref];
  return Object.hasOwn(STORY_WORDS, word) ? STORY_WORDS[word] : null;
}

export async function translateToArabic(word, ref) {
  const key = normalize(word);
  // الضغط على كلمة داخل القصة: معناها في سياقها أولاً
  // الإضافة اليدوية للمفكرة: ملاحظات المفردات أولاً ثم قاموس القصة
  const local = ref
    ? storyMeaning(key, ref) || GLOSSARY.get(key)
    : GLOSSARY.get(key) || storyMeaning(key);
  if (local) return local;
  // الترجمة الآلية للكلمات التي ليست في القصة فقط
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
