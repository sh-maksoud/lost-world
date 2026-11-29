import { useState } from "react";
import { createPortal } from "react-dom";
import { CHAPTERS } from "../data/chapters.js";
import ExamQuiz from "./ExamQuiz.jsx";

function Progress({ state }) {
  const rows = CHAPTERS.map((c) => {
    const keys = [
      ...c.summative.map((_, i) => `ch${c.number}_sum_${i}`),
      ...c.jre.map((_, i) => `ch${c.number}_jre_${i}`)
    ];
    const answered = keys.filter((k) => state.answers[k]?.trim()).length;
    const best = state.contentQuizScores?.[c.number];
    // اكتمال الفصل = نصف للأسئلة المجابة + نصف لأفضل نتيجة في الاختبار
    const percent = Math.round((answered / keys.length) * 50 + (best || 0) / 2);
    return { number: c.number, answered, total: keys.length, best, percent };
  });
  const overall = Math.round(rows.reduce((sum, r) => sum + r.percent, 0) / rows.length);

  return (
    <div className="panel stack">
      <h3 className="section-title">{`تقدمك في الرواية: ${overall}%`}</h3>
      <progress className="progress-bar" max="100" value={overall} />
      {rows.map((r) => (
        <div key={r.number}>
          <div className="row-between progress-label">
            <strong>{`الفصل ${r.number}${r.percent === 100 ? " ✓" : ""}`}</strong>
            <span>{`الأسئلة ${r.answered}/${r.total} • الاختبار ${r.best === undefined ? "لم يبدأ" : r.best + "%"} • ${r.percent}%`}</span>
          </div>
          <progress className="progress-bar" max="100" value={r.percent} />
        </div>
      ))}
    </div>
  );
}

export default function StudyTools({ state, update, resumePoint, onResume }) {
  const [panel, setPanel] = useState(null); // "quiz" | "progress" | null
  const chapter = CHAPTERS.find((c) => c.number === state.activeChapter) || CHAPTERS[0];
  const scale = state.fontScale || 1;
  const setScale = (n) => update({ fontScale: Math.min(1.4, Math.max(0.9, Math.round(n * 10) / 10)) });
  const toggle = (name) => setPanel(panel === name ? null : name);
  const showQuiz = panel === "quiz" && state.activeMode === "chapters";

  // createPortal يضع الشريط خارج المحتوى فلا يتأثر بتكبير الخط
  return createPortal(
    <>
      {(showQuiz || panel === "progress") && (
        <div className="tools-sheet">
          <button className="btn btn-forest sheet-close" onClick={() => setPanel(null)}>✕ إغلاق</button>
          {showQuiz && (
            <ExamQuiz key={chapter.number} chapter={chapter}
              onFinish={(percent) => update((s) => ({
                contentQuizScores: { ...s.contentQuizScores, [chapter.number]: Math.max(percent, s.contentQuizScores?.[chapter.number] || 0) }
              }))} />
          )}
          {panel === "progress" && <Progress state={state} />}
        </div>
      )}

      <nav className="tools-bar" aria-label="أدوات المذاكرة">
        {state.activeMode === "chapters" && (
          <button className={`tool-btn ${panel === "quiz" ? "active" : ""}`} onClick={() => toggle("quiz")}>
            <span aria-hidden="true">📝</span>اختبار الفصل
          </button>
        )}
        <button className={`tool-btn ${panel === "progress" ? "active" : ""}`} onClick={() => toggle("progress")}>
          <span aria-hidden="true">📊</span>التقدم
        </button>
        {resumePoint && (
          <button className="tool-btn" onClick={() => { setPanel(null); onResume(); }}
            title={`الفصل ${resumePoint.chapter}، فقرة ${resumePoint.paragraph + 1}`}>
            <span aria-hidden="true">↩</span>متابعة القراءة
          </button>
        )}
        <button className="tool-btn" onClick={() => setScale(scale + 0.1)} disabled={scale >= 1.4}>
          <span aria-hidden="true">➕</span>تكبير الخط
        </button>
        <button className="tool-btn" onClick={() => setScale(scale - 0.1)} disabled={scale <= 0.9}>
          <span aria-hidden="true">➖</span>تصغير الخط
        </button>
      </nav>
    </>,
    document.body
  );
}