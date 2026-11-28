import { KEY_TERMS } from "../data/keyTerms.js";
import ViewIntro from "./ViewIntro.jsx";

export default function TermsView({ speakText }) {
  return (
    <section className="stack-lg">
      <ViewIntro
        title="المصطلحات الأساسية في الرواية — Key Terms Glossary"
        text="قائمة شاملة بجميع المصطلحات العلمية والأدبية الواردة في المقرر مع التعريف الإنجليزي الدقيق، الترجمة العربية، النطق الصوتي، ومثال تطبيقي من أحداث القصة."
      />
      <div className="terms-grid">
        {KEY_TERMS.map((t) => (
          <article key={t.term} className="panel term-card">
            <div className="term-main">
              <div className="term-head">
                <div>
                  <h3 className="en-ui term-name">{t.term}</h3>
                  <p className="en-ui term-phonetic">{t.phonetic}</p>
                </div>
                <button onClick={() => speakText(t.term)} className="btn btn-sm btn-amber no-shrink">
                  🔊 نطق المصطلح
                </button>
              </div>
              <p className="term-meaning">{t.meaningAr}</p>
              <p className="en-ui term-definition">{t.meaningEn}</p>
            </div>
            <div className="term-example">
              <p className="term-example-ar">مثال من الرواية: {t.exampleAr}</p>
              <p className="en-ui term-example-en">{t.exampleEn}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
