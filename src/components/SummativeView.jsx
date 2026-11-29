
import { NOVEL_SUMMATIVE_QUESTIONS } from "../data/novelSummative.js";
import { NOVEL_JRE_QUESTIONS } from "../data/novelJre.js";
import QuestionCard from "./QuestionCard.jsx";
import ViewIntro from "./ViewIntro.jsx";
import NovelReview from "./NovelReview.jsx";

export default function SummativeView({ state, update }) {
  return (
    <section className="stack-lg">
      <ViewIntro
        title="التقييم الشامل للرواية — Novel Summative Assessment (20 سؤالاً)"
        text="أجب عن جميع الأسئلة العشرين (15 سؤالاً تحليلياً وتقويمياً + 5 أسئلة JRE: التبرير، الاستدلال، والأدلة) في جمل كاملة مدعومة بأحداث وأدلة من مختلف فصول الرواية، ويمكنك استعراض الإجابات النموذجية والشرح التفصيلي لكل سؤال."
      />
      <NovelReview />
      <div className="summative-groups">
        <div className="stack">
          <h3 className="group-title">
            القسم الأول: الأسئلة التحليلية والتقويمية (1.1 – 1.15)
          </h3>
          {NOVEL_SUMMATIVE_QUESTIONS.map((q) => {
            const key = `novel_q_${q.id}`;
            return <QuestionCard key={key} storageKey={key} item={q} state={state} update={update}
              placeholder="اكتب إجابتك في جمل كاملة مع أدلة من الرواية..." />;
          })}
        </div>
        <div className="stack question-section-lg">
          <h3 className="group-title group-title-green">
            القسم الثاني: أسئلة التبرير والاستدلال والأدلة الشاملة (JRE 2.1 – 2.5)
          </h3>
          {NOVEL_JRE_QUESTIONS.map((item) => {
            const key = `novel_jre_${item.id}`;
            return <QuestionCard key={key} storageKey={key} item={item} state={state} update={update} jre
              evidenceSource="الرواية" badge="تقييم JRE الشامل (Justify • Reasoning • Evidence)"
              placeholder="اكتب حكمك (Justify) واستدلالك (Reasoning) وأدلتك من فصول متعددة (Evidence)..." />;
          })}
        </div>
      </div>
    </section>
  );
}