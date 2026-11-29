import { useEffect, useRef, useState } from "react";
import SceneArt from "./SceneArt.jsx";
import { CHAPTERS } from "../data/chapters.js";
import { EXAM_QUIZ } from "../data/examQuiz.js";
import { EXTRA_QUESTIONS } from "../data/extraQuestions.js";
import { NOVEL_SUMMATIVE_QUESTIONS } from "../data/novelSummative.js";
import { NOVEL_JRE_QUESTIONS } from "../data/novelJre.js";
import { STORY_WORDS } from "../data/storyGlossary.js";

// الأرقام تُحسب من بيانات الموقع نفسه
const QUESTIONS_COUNT =
  CHAPTERS.reduce((n, c) => n + c.summative.length + c.jre.length, 0) +
  Object.values(EXTRA_QUESTIONS).reduce((n, e) => n + e.open.length + e.jre.length, 0) +
  NOVEL_SUMMATIVE_QUESTIONS.length + NOVEL_JRE_QUESTIONS.length;

const STATS = [
  [CHAPTERS.length, "فصول بنصها وترجمتها"],
  [QUESTIONS_COUNT, "سؤالاً بإجابات نموذجية"],
  [Object.values(EXAM_QUIZ).reduce((n, list) => n + list.length, 0), "سؤال اختيار من متعدد"],
  [Object.keys(STORY_WORDS).length, "صيغة كلمة في قاموس القصة"]
];

const FEATURES = [
  ["📖", "قراءة مع الترجمة", "النص الإنجليزي والعربي جنباً إلى جنب، أو كل لغة وحدها.", "chapter"],
  ["👆", "اضغط على أي كلمة", "يظهر معناها حسب موضعها في القصة، ومعه ترجمة الفقرة.", "chapter"],
  ["🔊", "استمع للنطق", "استمع للكلمة أو الفقرة أو الفصل كله بالسرعة التي تناسبك.", "chapter"],
  ["✍️", "تدريب JRE", "تبرير واستدلال وأدلة، مع قائمة لمراجعة إجابتك قبل رؤية النموذج.", "summative"],
  ["✅", "اختبار لكل فصل", "تصحيح فوري مع شرح السبب، وإعادة للأسئلة الخاطئة وحدها.", "chapter"],
  ["📊", "تابع تقدمك", "تُحفظ إجاباتك ونتائجك وموضع قراءتك في متصفحك.", "chapter"]
];

const STEPS = [
  ["اقرأ الفصل", "اقرأ النص واضغط على الكلمات الصعبة وأضفها لمفكرة النطق."],
  ["افهم وراجع", "افتح الشرح والمفردات وملخص أحداث الفصل."],
  ["اختبر نفسك", "أجب عن الأسئلة، ثم قارن إجابتك بالنموذج وحل اختبار الفصل."]
];

// يعرض القسم بحركة عند وصول الطالب إليه
function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    if (shown) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [shown]);

  return <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`}>{children}</div>;
}

function CountUp({ value }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1400));
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    setShown(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <strong aria-label={String(value)}>{shown}</strong>;
}

export default function HomeView({ resumePoint, onResume, onChapter, onMode }) {
  return (
    <section className="home">
      <div className="home-hero">
        <SceneArt scene="home" className="home-hero-art" />
        <div className="home-hero-text">
          <span className="home-kicker">رواية الصف الثاني الثانوي • Grade 11</span>
          <h2>
            العالم المفقود
            <span dir="ltr">The Lost World</span>
          </h2>
          <p>رحلة مع رواية آرثر كونان دويل: اقرأ القصة، وافهم كلماتها، وتدرّب على أسئلتها في مكان واحد.</p>
          <div className="home-actions">
            <button type="button" className="home-btn home-btn-main" onClick={() => onChapter(1)}>
              ابدأ المغامرة ←
            </button>
            {resumePoint && (
              <button type="button" className="home-btn" onClick={onResume}>
                {`↩ تابع القراءة: الفصل ${resumePoint.chapter}`}
              </button>
            )}
            <button type="button" className="home-btn" onClick={() => onMode("about")}>
              عن الرواية والمؤلف
            </button>
          </div>
        </div>
      </div>

      <div className="home-stats">
        {STATS.map(([value, label]) => (
          <div key={label} className="home-stat">
            <CountUp value={value} />
            <span>{label}</span>
          </div>
        ))}
      </div>

      <Reveal>
        <h3 className="home-title">ماذا ستجد هنا؟</h3>
        <div className="home-features">
          {FEATURES.map(([icon, title, text, target]) => (
            <button key={title} type="button" className="home-feature"
              onClick={() => (target === "summative" ? onMode("summative") : onChapter(1))}>
              <span className="home-icon" aria-hidden="true">{icon}</span>
              <strong>{title}</strong>
              <span>{text}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h3 className="home-title">خريطة الرحلة: فصول القصة</h3>
        <div className="home-journey">
          {CHAPTERS.map((c) => (
            <button key={c.number} type="button" className="journey-card" onClick={() => onChapter(c.number)}>
              <span className="journey-art"><SceneArt scene={c.number} decorative /></span>
              <span className="journey-body">
                <span className="journey-number en-ui" dir="ltr">{`Chapter ${c.number}`}</span>
                <strong className="en-ui" dir="ltr">{c.titleEn.replace(/^Chapter \d+:\s*/, "")}</strong>
                <span className="journey-ar">{c.shortTitleAr.split(": ").slice(1).join(": ")}</span>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h3 className="home-title">كيف تذاكر بالموقع؟</h3>
        <ol className="home-steps">
          {STEPS.map(([title, text], i) => (
            <li key={title}>
              <span className="home-step-number">{i + 1}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
