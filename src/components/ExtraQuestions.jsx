import { EXTRA_QUESTIONS } from "../data/extraQuestions.js";
import QuestionCard from "./QuestionCard.jsx";

export default function ExtraQuestions({ chapter, state, update, showOpen = true, showJre = true }) {
  const data = EXTRA_QUESTIONS[chapter];
  if (!data) return null;

  return (
    <>
      {showOpen && (
      <div className="stack question-section">
        <h3 className="group-title">
          {`أسئلة إضافية — Extra Open-Ended Questions (${data.open.length})`}
        </h3>
        <div className="stack">
          {data.open.map((q, idx) => {
            // الأسئلة المستبدلة لها مفتاح جديد حتى لا تظهر تحتها إجابات السؤال القديم
            const key = `ch${chapter}_extra_sum_${idx}${q.v ? `_v${q.v}` : ""}`;
            return <QuestionCard key={key} storageKey={key} item={q} state={state} update={update} rows={3}
              placeholder="اكتب إجابتك هنا (تُحفظ تلقائياً)..." />;
          })}
        </div>
      </div>
      )}

      {showJre && (
      <div className="stack question-section">
        <h3 className="group-title group-title-green">
          {`أسئلة JRE إضافية — Extra JRE Questions (${data.jre.length})`}
        </h3>
        <div className="stack">
          {data.jre.map((item, idx) => {
            const key = `ch${chapter}_extra_jre_${idx}`;
            return <QuestionCard key={key} storageKey={key} item={item} state={state} update={update} jre
              badge="تدريب JRE (تبرير • استدلال • أدلة)"
              placeholder="اكتب إجابتك موضحاً: التبرير (Justify) + الاستدلال (Reasoning) + الأدلة من الفصل (Evidence)..." />;
          })}
        </div>
      </div>
      )}
    </>
  );
}
