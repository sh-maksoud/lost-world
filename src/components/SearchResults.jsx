import { CHAPTERS } from "../data/chapters.js";
import { NOVEL_SUMMATIVE_QUESTIONS } from "../data/novelSummative.js";
import { NOVEL_JRE_QUESTIONS } from "../data/novelJre.js";
import { EXTRA_QUESTIONS } from "../data/extraQuestions.js";
import { KEY_TERMS } from "../data/keyTerms.js";

const LIMIT = 40;

// يوحّد أشكال الحروف ويحذف التشكيل حتى يجد "اكالا" كلمة "أكالا"
const normalize = (text) =>
  (text || "")
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/’/g, "'");

// مقطع قصير من النص الإنجليزي حول الكلمة المطلوبة
function excerpt(text, q) {
  const at = Math.max(0, normalize(text).indexOf(q));
  const start = at > 60 ? text.indexOf(" ", at - 60) + 1 : 0;
  const part = text.slice(start, start + 170);
  return `${start > 0 ? "..." : ""}${part}${start + 170 < text.length ? "..." : ""}`;
}

// مفاتيح الأسئلة هنا مطابقة للمفاتيح المستخدمة في صفحات الأسئلة
function chapterQuestions(ch) {
  const extra = EXTRA_QUESTIONS[ch.number] || { open: [], jre: [] };
  return [
    ...ch.summative.map((q, i) => [q, `ch${ch.number}_sum_${i}`]),
    ...ch.jre.map((q, i) => [q, `ch${ch.number}_jre_${i}`]),
    ...extra.open.map((q, i) => [q, `ch${ch.number}_extra_sum_${i}${q.v ? `_v${q.v}` : ""}`]),
    ...extra.jre.map((q, i) => [q, `ch${ch.number}_extra_jre_${i}`])
  ];
}

function search(q) {
  // تظهر النتائج بلغة البحث: إنجليزية إذا لم يحتوِ البحث على حروف عربية
  const en = !/[\u0600-\u06FF]/.test(q);
  const chapters = [];
  const terms = [];
  const questions = [];
  const paragraphs = [];
  const has = (...fields) => fields.some((f) => normalize(f).includes(q));

  CHAPTERS.forEach((ch) => {
    if (has(ch.titleEn, ch.shortTitleAr, ch.explanationAr)) {
      chapters.push({
        type: en ? "Chapter" : "فصل",
        title: en ? ch.titleEn : ch.shortTitleAr,
        snippet: en ? excerpt(ch.paragraphs[0].en, q) : ch.explanationAr.slice(0, 150) + "...",
        target: { mode: "chapters", chapter: ch.number }
      });
    }
    chapterQuestions(ch).forEach(([item, key]) => {
      if (has(item.qEn, item.qAr)) {
        questions.push({
          type: en ? `Question — Chapter ${ch.number}` : `سؤال — الفصل ${ch.number}`,
          title: en ? item.qEn : item.qAr,
          snippet: "",
          target: { mode: "chapters", chapter: ch.number, question: key }
        });
      }
    });
    ch.paragraphs.forEach((p, idx) => {
      if (has(p.en, p.ar)) {
        paragraphs.push({
          type: en ? `Story — Chapter ${ch.number}` : `نص الفصل ${ch.number}`,
          title: en ? `${ch.titleEn} (paragraph ${idx + 1})` : `${ch.shortTitleAr} (فقرة ${idx + 1})`,
          snippet: en ? excerpt(p.en, q) : p.ar,
          target: { mode: "chapters", chapter: ch.number, paragraph: idx }
        });
      }
    });
  });

  [[NOVEL_SUMMATIVE_QUESTIONS, "novel_q_"], [NOVEL_JRE_QUESTIONS, "novel_jre_"]].forEach(([list, prefix]) => {
    list.forEach((item) => {
      if (has(item.qEn, item.qAr, item.modelAr)) {
        questions.push({
          type: en ? "Final assessment" : "تقييم شامل",
          title: en ? item.qEn : item.qAr,
          snippet: "",
          target: { mode: "summative", question: prefix + item.id }
        });
      }
    });
  });

  KEY_TERMS.forEach((t) => {
    if (has(t.term, t.meaningEn, t.meaningAr)) {
      terms.push({
        type: en ? "Key term" : "مصطلح",
        title: en ? t.term : `${t.term} — ${t.meaningAr.split(":")[0]}`,
        snippet: en ? t.meaningEn : t.meaningAr,
        target: { mode: "terms" }
      });
    }
  });

  return [...chapters, ...terms, ...questions, ...paragraphs];
}

export default function SearchResults({ query, onSelect, onClose }) {
  const trimmed = query.trim();
  if (!trimmed) return null;
  const all = search(normalize(trimmed));
  const results = all.slice(0, LIMIT);

  return (
    <div className="search-panel">
      <div className="search-panel-head">
        <h2 className="search-panel-title">
          نتائج البحث: <span className="highlight">{trimmed}</span>
          {all.length > LIMIT && <small className="search-count">{` (أول ${LIMIT} من ${all.length})`}</small>}
        </h2>
        <button onClick={onClose} className="link-btn">إغلاق البحث ✕</button>
      </div>
      <div className="search-list custom-scrollbar">
        {results.length === 0 ? (
          <div className="search-empty">{`لا توجد نتائج مطابقة لـ «${trimmed}».`}</div>
        ) : (
          results.map((r, i) => (
            <button key={i} onClick={() => onSelect(r.target)} className="search-result">
              <div className="row-between">
                <span className="strong" dir="auto">{r.title}</span>
                <span className="badge-dark badge-small">{r.type}</span>
              </div>
              {r.snippet && <p className="search-snippet" dir="auto">{r.snippet}</p>}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
