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
  const chapters = [];
  const terms = [];
  const questions = [];
  const paragraphs = [];
  const has = (...fields) => fields.some((f) => normalize(f).includes(q));

  CHAPTERS.forEach((ch) => {
    if (has(ch.titleEn, ch.shortTitleAr, ch.explanationAr)) {
      chapters.push({
        type: "فصل",
        title: `${ch.shortTitleAr} — ${ch.titleEn}`,
        snippet: ch.explanationAr.slice(0, 150) + "...",
        target: { mode: "chapters", chapter: ch.number }
      });
    }
    chapterQuestions(ch).forEach(([item, key]) => {
      if (has(item.qEn, item.qAr)) {
        questions.push({
          type: `سؤال — الفصل ${ch.number}`,
          title: item.qAr,
          snippet: item.qEn,
          target: { mode: "chapters", chapter: ch.number, question: key }
        });
      }
    });
    ch.paragraphs.forEach((p, idx) => {
      if (has(p.en, p.ar)) {
        paragraphs.push({
          type: `نص الفصل ${ch.number}`,
          title: `${ch.shortTitleAr} (فقرة ${idx + 1})`,
          snippet: p.ar,
          target: { mode: "chapters", chapter: ch.number, paragraph: idx }
        });
      }
    });
  });

  [[NOVEL_SUMMATIVE_QUESTIONS, "novel_q_"], [NOVEL_JRE_QUESTIONS, "novel_jre_"]].forEach(([list, prefix]) => {
    list.forEach((item) => {
      if (has(item.qEn, item.qAr, item.modelAr)) {
        questions.push({
          type: "تقييم شامل",
          title: item.qAr,
          snippet: item.qEn,
          target: { mode: "summative", question: prefix + item.id }
        });
      }
    });
  });

  KEY_TERMS.forEach((t) => {
    if (has(t.term, t.meaningEn, t.meaningAr)) {
      terms.push({
        type: "مصطلح",
        title: `${t.term} — ${t.meaningAr.split(":")[0]}`,
        snippet: t.meaningAr,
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
                <span className="strong">{r.title}</span>
                <span className="badge-dark badge-small">{r.type}</span>
              </div>
              <p className="search-snippet" dir="auto">{r.snippet}</p>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
