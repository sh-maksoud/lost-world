import { CHAPTERS } from "../data/chapters.js";
import { NOVEL_SUMMATIVE_QUESTIONS } from "../data/novelSummative.js";
import { KEY_TERMS } from "../data/keyTerms.js";

function search(q) {
  const results = [];
  const has = (...fields) => fields.some((f) => f.toLowerCase().includes(q));

  CHAPTERS.forEach((ch) => {
    if (has(ch.titleEn, ch.shortTitleAr, ch.explanationAr)) {
      results.push({
        type: "فصل",
        title: `${ch.shortTitleAr} — ${ch.titleEn}`,
        snippet: ch.explanationAr.slice(0, 150) + "...",
        target: { mode: "chapters", chapter: ch.number }
      });
    }
    ch.paragraphs.forEach((p, idx) => {
      if (has(p.en, p.ar)) {
        results.push({
          type: `نص الفصل ${ch.number}`,
          title: `${ch.shortTitleAr} (فقرة ${idx + 1})`,
          snippet: p.ar,
          target: { mode: "chapters", chapter: ch.number, paragraph: idx }
        });
      }
    });
  });

  NOVEL_SUMMATIVE_QUESTIONS.forEach((item) => {
    if (has(item.qEn, item.qAr, item.modelAr)) {
      results.push({
        type: "تقييم شامل",
        title: item.qAr,
        snippet: item.modelAr.slice(0, 140) + "...",
        target: { mode: "summative" }
      });
    }
  });

  KEY_TERMS.forEach((t) => {
    if (has(t.term, t.meaningEn, t.meaningAr)) {
      results.push({
        type: "مصطلح",
        title: `${t.term} — ${t.meaningAr.split(":")[0]}`,
        snippet: t.meaningAr,
        target: { mode: "terms" }
      });
    }
  });

  return results.slice(0, 25);
}

export default function SearchResults({ query, onSelect, onClose }) {
  const trimmed = query.trim();
  if (!trimmed) return null;
  const results = search(trimmed.toLowerCase());

  return (
    <div className="search-panel">
      <div className="search-panel-head">
        <h2 className="search-panel-title">
          نتائج البحث: <span className="highlight">{trimmed}</span>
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
              <p className="search-snippet">{r.snippet}</p>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
