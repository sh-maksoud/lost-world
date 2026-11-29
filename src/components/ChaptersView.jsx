import { CHAPTERS } from "../data/chapters.js";
import { isSpeechSupported } from "../hooks/useSpeech.js";
import QuestionCard from "./QuestionCard.jsx";
import VocabNotebook from "./VocabNotebook.jsx";
import ExtraQuestions from "./ExtraQuestions.jsx";
import ChapterReview from "./ChapterReview.jsx";
import VoicePicker from "./VoicePicker.jsx";
import SceneArt from "./SceneArt.jsx";
import ChapterVideo from "./ChapterVideo.jsx";
import { EXTRA_QUESTIONS } from "../data/extraQuestions.js";

const DISPLAY_MODES = [
  ["side-by-side", "إنجليزي + عربي"],
  ["en-only", "إنجليزي فقط"],
  ["ar-only", "عربي فقط"]
];

export default function ChaptersView({ state, update, speech, showToast, onSelectChapter, section, onSection, onAbout, filter, onFilter: setFilter }) {
  const ch = CHAPTERS.find((c) => c.number === state.activeChapter) || CHAPTERS[0];
  const { speakingIdx, isSpeakingAll, speakText, stopSpeech, togglePlayChapter } = speech;
  const mode = state.showTranslationMode;
  const showEn = mode !== "ar-only";
  const showAr = mode !== "en-only";

  const extra = EXTRA_QUESTIONS[ch.number] || { open: [], jre: [] };
  const jreCount = ch.jre.length + extra.jre.length;
  const filters = [
    ["all", "الكل", ch.summative.length + jreCount + extra.open.length],
    ["chapter", "أسئلة الفصل", ch.summative.length],
    ["jre", "JRE", jreCount],
    ["extra", "أسئلة إضافية", extra.open.length]
  ];
  const show = (type) => filter === "all" || filter === type;

  return (
    <section className="stack-lg">
      <div className="stack-lg">
        <div className="chapter-picker">
          <label htmlFor="chapterSelect">📚 اختر الفصل:</label>
          <select id="chapterSelect" dir="ltr" value={ch.number}
            onChange={(e) => onSelectChapter(Number(e.target.value))}>
            {CHAPTERS.map((c) => (
              <option key={c.number} value={c.number}>{`${c.number}. ${c.titleEn.replace(/^Chapter \d+:\s*/, "")}`}</option>
            ))}
          </select>
        </div>

        <div className="hero stack">
          <SceneArt scene={ch.number} className="chapter-art" />
          <div className="hero-top">
            <div>
              <span className="eyebrow">النص الكامل والترجمة والشرح والنطق</span>
              <h2 className="en-ui hero-title" dir="ltr">{ch.titleEn}</h2>
              <p className="hero-subtitle">{ch.shortTitleAr}</p>
              <button type="button" className="link-btn about-link" onClick={onAbout}>
                📖 عن الرواية والمؤلف
              </button>
            </div>
          </div>

          {!isSpeechSupported() && (
            <div className="notice">
              ملاحظة: يبدو أن متصفحك الحالي لا يوفر أصوات القراءة الصوتية عبر Web Speech API. يمكنك قراءة النص ومفردات النطق والترجمة مباشرة، أو فتح الصفحة في متصفح يدعم النطق الصوتي.
            </div>
          )}
        </div>

        <div className="section-tabs" role="tablist">
          {[["text", "النص والترجمة"], ["video", "🎬 فيديو الفصل"], ["explain", "الشرح والمفردات"], ["notebook", "مفكرة النطق"], ["questions", "الأسئلة"]].map(([value, label]) => (
            <button key={value} role="tab" aria-selected={section === value} onClick={() => { if (value === "video") stopSpeech(); onSection(value); }}
              className={`section-tab ${section === value ? "active" : ""}`}>{label}</button>
          ))}
        </div>

        {section === "text" && (
          <div className="stack-lg">
<div className="reader-controls">
            <div className="toolbar mode-toggle" role="group" aria-label="طريقة عرض النص">
              {DISPLAY_MODES.map(([value, label]) => (
                <button key={value} onClick={() => update({ showTranslationMode: value })} aria-pressed={mode === value}
                  className={`btn btn-sm ${mode === value ? "btn-amber-static" : "btn-forest"}`}>
                  {label}
                </button>
              ))}
            </div>
          <div className="audio-bar">
            <div className="toolbar">
              <button onClick={() => togglePlayChapter(ch.paragraphs)}
                className={`btn btn-play ${isSpeakingAll ? "btn-stop" : "btn-amber"}`}>
                {isSpeakingAll ? "⏹ إيقاف القراءة" : "▶ استماع للفصل"}
              </button>
              <button onClick={stopSpeech} className="btn btn-forest">
                ⏹ إيقاف
              </button>
            </div>
            <div className="rate">
              <label htmlFor="speechRateSelect" className="rate-label">سرعة النطق:</label>
              <select id="speechRateSelect" value={String(state.speechRate)}
                onChange={(e) => {
                  const rate = parseFloat(e.target.value) || 1.0;
                  update({ speechRate: rate });
                  showToast(`تم ضبط سرعة النطق إلى ${rate}x`);
                }}
                className="rate-select">
                <option value="0.75">بطيء 0.75x</option>
                <option value="1">عادي 1x</option>
                <option value="1.15">سريع 1.15x</option>
              </select>
            </div>
          </div>
          <VoicePicker speakText={speakText} />

</div>
        <div className="stack">
          {ch.paragraphs.map((p, idx) => (
            <article key={`${ch.number}-${idx}`} id={`para-card-${idx}`}
              className={`panel para-card ${speakingIdx === idx ? "active-speech" : ""}`}>
              <div className="para-head">
                <span className="para-number">{`فقرة ${idx + 1} من ${ch.paragraphs.length}`}</span>
                <div className="row">
                  <button onClick={() => (speakingIdx === idx ? stopSpeech() : speakText(p.en, idx))}
                    className={`btn btn-sm ${speakingIdx === idx ? "btn-stop" : "btn-amber"}`}>
                    {speakingIdx === idx ? "⏹ إيقاف" : "🔊 استماع للفقرة"}
                  </button>
                </div>
              </div>
              <div className={`para-grid ${mode === "side-by-side" ? "two-columns" : ""}`}>
                {showEn && <div className="en-text para-text para-en" data-ref={`${ch.number}.${idx + 1}`}>{p.en}</div>}
                {showAr && <div className="para-text para-ar">{p.ar}</div>}
              </div>
            </article>
          ))}
        </div>
          </div>
        )}

        {section === "video" && (
          <ChapterVideo chapter={ch.number} title={ch.shortTitleAr} onPlay={stopSpeech} />
        )}

        {section === "explain" && (
          <div className="stack-lg">
<div className="toolbar">
              <button onClick={() => update((s) => ({ showExplanation: !s.showExplanation }))}
                className="btn btn-sm btn-forest btn-outline">
                {state.showExplanation ? "إخفاء الشرح" : "إظهار الشرح"}
              </button>
</div>
        {state.showExplanation && (
          <div className="panel panel-accent stack">
            <h3 className="section-title with-marker">
              <span className="marker" />
              شرح الفصل والتحليل الأدبي
            </h3>
            <p className="body-text">{ch.explanationAr}</p>
            <div className="explain-vocab">
              <h4 className="vocab-heading">كلمات ومفردات محورية للنطق والاستماع:</h4>
              <div className="vocab-grid">
                {ch.vocabNotes.map((v) => (
                  <button key={v.word} onClick={() => speakText(v.word)}
                    className="vocab-card">
                    <div className="row-between">
                      <span className="en-ui word">{v.word}</span>
                      <span className="vocab-speak">🔊 نطق</span>
                    </div>
                    <span className="en-ui vocab-ipa">{v.ipa}</span>
                    <span className="vocab-meaning">{v.meaningAr}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
            <ChapterReview chapter={ch.number} speakText={speakText} />
          </div>
        )}

        {section === "notebook" && (
          <div className="stack-lg">
        <VocabNotebook words={state.customWords} update={update} speakText={speakText} showToast={showToast} />
          </div>
        )}

        {section === "questions" && (
          <div className="stack-lg">
        <div className="question-filters" role="group" aria-label="نوع الأسئلة">
          {filters.map(([value, label, count]) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}
              className={`btn btn-sm ${filter === value ? "btn-amber-static" : "btn-forest"}`}>
              {`${label} (${count})`}
            </button>
          ))}
        </div>

        {show("chapter") && (
        <div className="stack question-section">
          <h3 className="group-title">
            {`أسئلة نهاية الفصل — Chapter Summative Questions (${ch.summative.length} أسئلة)`}
          </h3>
          <div className="stack">
            {ch.summative.map((q, idx) => {
              const key = `ch${ch.number}_sum_${idx}`;
              return <QuestionCard key={key} storageKey={key} item={q} state={state} update={update} rows={3}
                placeholder="اكتب إجابتك هنا (تُحفظ تلقائياً)..." />;
            })}
          </div>
        </div>
        )}

        {show("jre") && (
        <div className="stack question-section">
          <h3 className="group-title group-title-green">
            {`أسئلة التبرير والاستدلال والأدلة — Chapter JRE Questions (${ch.jre.length} سؤالان)`}
          </h3>
          <div className="stack">
            {ch.jre.map((item, idx) => {
              const key = `ch${ch.number}_jre_${idx}`;
              return <QuestionCard key={key} storageKey={key} item={item} state={state} update={update} jre
                badge="تدريب JRE (تبرير • استدلال • أدلة)"
                placeholder="اكتب إجابتك موضحاً: التبرير (Justify) + الاستدلال (Reasoning) + الأدلة من الفصل (Evidence)..." />;
            })}
          </div>
        </div>
        )}
          </div>
        )}

        {section === "questions" && (
          <ExtraQuestions chapter={ch.number} state={state} update={update}
            showOpen={show("extra")} showJre={show("jre")} />
        )}

        <div className="chapter-nav">
          <button onClick={() => onSelectChapter(Math.max(1, ch.number - 1))} disabled={ch.number === 1}
            className="btn btn-nav btn-dark">
            → الفصل السابق
          </button>
          <button onClick={() => onSelectChapter(Math.min(10, ch.number + 1))} disabled={ch.number === 10}
            className="btn btn-nav btn-amber">
            الفصل التالي ←
          </button>
        </div>
      </div>
    </section>
  );
}
