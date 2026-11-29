// import { useState } from "react";
// import { CHAPTERS } from "../data/chapters.js";

// const shuffle = (list) => {
//   const a = [...list];
//   for (let i = a.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [a[i], a[j]] = [a[j], a[i]];
//   }
//   return a;
// };

// const ALL_MEANINGS = [...new Set(CHAPTERS.flatMap((c) => c.vocabNotes.map((v) => v.meaningAr)))];

// // الأسئلة تُبنى تلقائياً من مفردات الفصل
// const buildQuiz = (ch) =>
//   shuffle(ch.vocabNotes).map((v) => ({
//     word: v.word,
//     answer: v.meaningAr,
//     options: shuffle([v.meaningAr, ...shuffle(ALL_MEANINGS.filter((m) => m !== v.meaningAr)).slice(0, 3)])
//   }));

// function Quiz({ chapter, onFinish }) {
//   const [questions, setQuestions] = useState(() => buildQuiz(chapter));
//   const [picked, setPicked] = useState({});
//   const score = questions.filter((q, i) => picked[i] === q.answer).length;
//   const finished = Object.keys(picked).length === questions.length;

//   const choose = (i, option) => {
//     const next = { ...picked, [i]: option };
//     setPicked(next);
//     if (Object.keys(next).length === questions.length) {
//       onFinish(Math.round((questions.filter((q, n) => next[n] === q.answer).length / questions.length) * 100));
//     }
//   };

//   return (
//     <div className="panel stack">
//       <h3 className="section-title">{`اختبار مفردات الفصل ${chapter.number}`}</h3>
//       {questions.map((q, i) => (
//         <fieldset key={q.word} className="quiz-question">
//           <legend>{`${i + 1}. ما معنى كلمة`} <bdi dir="ltr">{q.word}</bdi>؟</legend>
//           {q.options.map((option) => {
//             const done = picked[i] !== undefined;
//             const mark = !done ? "" : option === q.answer ? "correct" : option === picked[i] ? "wrong" : "";
//             return (
//               <button key={option} disabled={done} onClick={() => choose(i, option)} className={`quiz-option ${mark}`}>
//                 {mark === "correct" && "✓ "}{mark === "wrong" && "✕ "}{option}
//               </button>
//             );
//           })}
//           {picked[i] !== undefined && (
//             <p className="quiz-feedback" role="status">
//               {picked[i] === q.answer ? "إجابة صحيحة" : `إجابة خاطئة، الصحيح: ${q.answer}`}
//             </p>
//           )}
//         </fieldset>
//       ))}
//       {finished && (
//         <div className="row-between">
//           <strong>{`نتيجتك: ${score} من ${questions.length}`}</strong>
//           <button className="btn btn-amber" onClick={() => { setQuestions(buildQuiz(chapter)); setPicked({}); }}>
//             إعادة الاختبار
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// function Progress({ state }) {
//   const rows = CHAPTERS.map((c) => {
//     const keys = [
//       ...c.summative.map((_, i) => `ch${c.number}_sum_${i}`),
//       ...c.jre.map((_, i) => `ch${c.number}_jre_${i}`)
//     ];
//     const answered = keys.filter((k) => state.answers[k]?.trim()).length;
//     const best = state.quizScores?.[c.number];
//     // اكتمال الفصل = نصف للأسئلة المجابة + نصف لأفضل نتيجة في الاختبار
//     const percent = Math.round((answered / keys.length) * 50 + (best || 0) / 2);
//     return { number: c.number, answered, total: keys.length, best, percent };
//   });
//   const overall = Math.round(rows.reduce((sum, r) => sum + r.percent, 0) / rows.length);

//   return (
//     <div className="panel stack">
//       <h3 className="section-title">{`تقدمك في الرواية: ${overall}%`}</h3>
//       <progress className="progress-bar" max="100" value={overall} />
//       {rows.map((r) => (
//         <div key={r.number}>
//           <div className="row-between progress-label">
//             <strong>{`الفصل ${r.number}${r.percent === 100 ? " ✓" : ""}`}</strong>
//             <span>{`الأسئلة ${r.answered}/${r.total} • الاختبار ${r.best === undefined ? "لم يبدأ" : r.best + "%"} • ${r.percent}%`}</span>
//           </div>
//           <progress className="progress-bar" max="100" value={r.percent} />
//         </div>
//       ))}
//     </div>
//   );
// }

// export default function StudyTools({ state, update, resumePoint, onResume }) {
//   const [panel, setPanel] = useState(null); // "quiz" | "progress" | null
//   const chapter = CHAPTERS.find((c) => c.number === state.activeChapter) || CHAPTERS[0];
//   const scale = state.fontScale || 1;
//   const setScale = (n) => update({ fontScale: Math.min(1.4, Math.max(0.9, Math.round(n * 10) / 10)) });
//   const toggle = (name) => setPanel(panel === name ? null : name);

//   return (
//     <div className="study-tools">
//       <div className="toolbar">
//         {state.activeMode === "chapters" && (
//           <button className="btn btn-forest" aria-expanded={panel === "quiz"} onClick={() => toggle("quiz")}>
//             📝 اختبار الفصل
//           </button>
//         )}
//         <button className="btn btn-forest" aria-expanded={panel === "progress"} onClick={() => toggle("progress")}>
//           📊 متابعة التقدم
//         </button>
//         {resumePoint && (
//           <button className="btn btn-amber" onClick={() => { setPanel(null); onResume(); }}>
//             {`↩ متابعة من حيث توقفت (الفصل ${resumePoint.chapter}، فقرة ${resumePoint.paragraph + 1})`}
//           </button>
//         )}
//         <div className="font-tools">
//           <button className="btn btn-forest" onClick={() => setScale(scale - 0.1)} disabled={scale <= 0.9} aria-label="تصغير الخط">أ−</button>
//           <span>{`${Math.round(scale * 100)}%`}</span>
//           <button className="btn btn-forest" onClick={() => setScale(scale + 0.1)} disabled={scale >= 1.4} aria-label="تكبير الخط">أ+</button>
//         </div>
//       </div>
//       {panel === "quiz" && state.activeMode === "chapters" && (
//         <Quiz key={chapter.number} chapter={chapter}
//           onFinish={(percent) => update((s) => ({
//             quizScores: { ...s.quizScores, [chapter.number]: Math.max(percent, s.quizScores?.[chapter.number] || 0) }
//           }))} />
//       )}
//       {panel === "progress" && <Progress state={state} />}
//     </div>
//   );
// }







import { useState } from "react";
import { CHAPTERS } from "../data/chapters.js";
import { CHAPTER_QUIZ } from "../data/chapterQuiz.js";
import ExamQuiz from "./ExamQuiz.jsx";

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const buildQuiz = (ch) =>
  shuffle(CHAPTER_QUIZ[ch.number]).map(([text, options, why, para]) => ({
    text, why, para, answer: options[0], options: shuffle(options)
  }));

function Quiz({ chapter, onFinish }) {
  const [questions, setQuestions] = useState(() => buildQuiz(chapter));
  const [picked, setPicked] = useState({});
  const score = questions.filter((q, i) => picked[i] === q.answer).length;
  const finished = Object.keys(picked).length === questions.length;

  const choose = (i, option) => {
    const next = { ...picked, [i]: option };
    setPicked(next);
    if (Object.keys(next).length === questions.length) {
      onFinish(Math.round((questions.filter((q, n) => next[n] === q.answer).length / questions.length) * 100));
    }
  };

  return (
    <div className="panel stack">
      <h3 className="section-title">{`اختبار الفهم العميق — الفصل ${chapter.number}`}</h3>
      {questions.map((q, i) => (
        <fieldset key={q.text} className="quiz-question">
          <legend>{`${i + 1}. ${q.text}`}</legend>
          {q.options.map((option) => {
            const done = picked[i] !== undefined;
            const mark = !done ? "" : option === q.answer ? "correct" : option === picked[i] ? "wrong" : "";
            return (
              <button key={option} disabled={done} onClick={() => choose(i, option)} className={`quiz-option ${mark}`}>
                {mark === "correct" && "✓ "}{mark === "wrong" && "✕ "}{option}
              </button>
            );
          })}
          {picked[i] !== undefined && (
            <div className="quiz-feedback" role="status">
              <p><strong>{picked[i] === q.answer ? "إجابة صحيحة" : "إجابة خاطئة"}</strong></p>
              <p>{`التفسير: ${q.why}`}</p>
              <p>{`الدليل: نص الفصل، فقرة ${q.para}`}</p>
            </div>
          )}
        </fieldset>
      ))}
      {finished && (
        <div className="row-between">
          <strong>{`نتيجتك: ${score} من ${questions.length}`}</strong>
          <button className="btn btn-amber" onClick={() => { setQuestions(buildQuiz(chapter)); setPicked({}); }}>
            إعادة الاختبار
          </button>
        </div>
      )}
    </div>
  );
}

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

  return (
    <div className="study-tools">
      <div className="toolbar">
        {state.activeMode === "chapters" && (
          <button className="btn btn-forest" aria-expanded={panel === "quiz"} onClick={() => toggle("quiz")}>
            📝 اختبار الفصل
          </button>
        )}
        <button className="btn btn-forest" aria-expanded={panel === "progress"} onClick={() => toggle("progress")}>
          📊 متابعة التقدم
        </button>
        {resumePoint && (
          <button className="btn btn-amber" onClick={() => { setPanel(null); onResume(); }}>
            {`↩ متابعة من حيث توقفت (الفصل ${resumePoint.chapter}، فقرة ${resumePoint.paragraph + 1})`}
          </button>
        )}
        <div className="font-tools">
          <button className="btn btn-forest" onClick={() => setScale(scale - 0.1)} disabled={scale <= 0.9} aria-label="تصغير الخط">أ−</button>
          <span>{`${Math.round(scale * 100)}%`}</span>
          <button className="btn btn-forest" onClick={() => setScale(scale + 0.1)} disabled={scale >= 1.4} aria-label="تكبير الخط">أ+</button>
        </div>
      </div>
      {panel === "quiz" && state.activeMode === "chapters" && (
        <ExamQuiz key={chapter.number} chapter={chapter}
          onFinish={(percent) => update((s) => ({
            contentQuizScores: { ...s.contentQuizScores, [chapter.number]: Math.max(percent, s.contentQuizScores?.[chapter.number] || 0) }
          }))} />
      )}
      {panel === "progress" && <Progress state={state} />}
    </div>
  );
}