import { useState } from "react";
import { EXAM_QUIZ } from "../data/examQuiz.js";

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const build = (number) =>
  shuffle(EXAM_QUIZ[number] || []).map((item) => ({
    ...item, answer: item.options[0], options: shuffle(item.options)
  }));

export default function ExamQuiz({ chapter, onFinish }) {
  const [questions, setQuestions] = useState(() => build(chapter.number));
  const [picked, setPicked] = useState({});
  const [arabic, setArabic] = useState({});
  // وضع التدريب على الأخطاء لا يُحتسب في التقدم
  const [retryMode, setRetryMode] = useState(false);
  const score = questions.filter((q, i) => picked[i] === q.answer).length;
  const finished = questions.length > 0 && Object.keys(picked).length === questions.length;

  if (!questions.length) {
    return <div className="panel"><p className="en-ui">The advanced quiz for this chapter is not ready yet.</p></div>;
  }

  const restart = (list, retry) => {
    setQuestions(list);
    setRetryMode(retry);
    setPicked({});
    setArabic({});
  };

  const retryWrong = () => restart(
    shuffle(questions.filter((q, i) => picked[i] !== q.answer))
      .map((q) => ({ ...q, options: shuffle(q.options) })),
    true
  );

  const choose = (i, option) => {
    const next = { ...picked, [i]: option };
    setPicked(next);
    if (!retryMode && Object.keys(next).length === questions.length) {
      onFinish(Math.round((questions.filter((q, n) => next[n] === q.answer).length / questions.length) * 100));
    }
  };

  return (
    <div className="panel stack">
      <h3 className="section-title en-ui">{`Chapter ${chapter.number} — Advanced Comprehension Quiz`}</h3>
      {retryMode && (
        <p className="notice">تدريب على الأسئلة الخاطئة فقط، ولا تُحتسب نتيجته في التقدم.</p>
      )}
      {questions.map((q, i) => (
        <fieldset key={q.q} className="quiz-question exam">
          <legend className="en-ui">{`${i + 1}. ${q.q}`}</legend>
          <button className="link-btn" aria-expanded={!!arabic[i]}
            onClick={() => setArabic({ ...arabic, [i]: !arabic[i] })}>
            {arabic[i] ? "إخفاء الترجمة" : "ترجمة السؤال"}
          </button>
          {arabic[i] && <p>{q.ar}</p>}
          {q.options.map((option) => {
            const done = picked[i] !== undefined;
            const mark = !done ? "" : option === q.answer ? "correct" : option === picked[i] ? "wrong" : "";
            return (
              <button key={option} disabled={done} onClick={() => choose(i, option)} className={`quiz-option en-ui ${mark}`}>
                {mark === "correct" && "✓ "}{mark === "wrong" && "✕ "}{option}
              </button>
            );
          })}
          {picked[i] !== undefined && (
            <div className="quiz-feedback" role="status">
              <p className="en-ui"><strong>{picked[i] === q.answer ? "Correct. " : "Incorrect. "}</strong>{q.why}</p>
              <p>{q.whyAr}</p>
              <p className="en-ui">{`Evidence: paragraph(s) ${q.p}`}</p>
            </div>
          )}
        </fieldset>
      ))}
      {finished && (
        <div className="row-between quiz-result">
          <strong className="en-ui">{`Score: ${score} / ${questions.length}`}</strong>
          <div className="toolbar">
            {score < questions.length && (
              <button className="btn btn-amber" onClick={retryWrong}>
                {`إعادة الأسئلة الخاطئة (${questions.length - score})`}
              </button>
            )}
            <button className="btn btn-forest" onClick={() => restart(build(chapter.number), false)}>
              {retryMode ? "الاختبار كاملاً من جديد" : "Try again"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
