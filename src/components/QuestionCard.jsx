const JRE_PARTS = [
  ["1. التبرير (Justify): ", "justify"],
  ["2. الاستدلال (Reasoning): ", "reasoning"],
  ["3. الأدلة", "evidence"]
];

const SELF_CHECK = [
  "أجبت عن السؤال بحكم واضح (Justify)",
  "شرحت لماذا (Reasoning)",
  "ذكرت دليلين محددين من القصة (Evidence)",
  "تأكدت أن كل دليل يدعم حكمي"
];

export default function QuestionCard({
  item, storageKey, state, update, placeholder, rows = 4,
  badge, jre = false, evidenceSource = "النص"
}) {
  const value = state.answers[storageKey] || "";
  const isOpen = !!state.openModels[storageKey];
  const checks = state.jreChecks?.[storageKey] || [];
  const checked = SELF_CHECK.filter((_, i) => checks[i]).length;

  const toggleCheck = (i) => update((s) => {
    const next = SELF_CHECK.map((_, n) => !!s.jreChecks?.[storageKey]?.[n]);
    next[i] = !next[i];
    return { jreChecks: { ...s.jreChecks, [storageKey]: next } };
  });

  return (
    <div id={`q-${storageKey}`} className={`panel question-card ${jre ? "question-card-jre" : ""}`}>
      {badge && (
        <div className="jre-badge">{badge}</div>
      )}
      <div className="question-texts">
        <p className="question-ar">{item.qAr}</p>
        <p className="en-ui question-en">{item.qEn}</p>
      </div>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => {
          const text = e.target.value;
          update((s) => ({ answers: { ...s.answers, [storageKey]: text } }));
        }}
        placeholder={placeholder}
        className="answer-input"
        aria-label={`إجابتك عن السؤال: ${item.qAr}`}
      />
      {jre && (
        <fieldset className="self-check">
          <legend>{`راجع إجابتك قبل عرض النموذج: ${checked} / ${SELF_CHECK.length}`}</legend>
          {SELF_CHECK.map((label, i) => (
            <label key={label}>
              <input type="checkbox" checked={!!checks[i]} onChange={() => toggleCheck(i)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      )}
      <button
        onClick={() => update((s) => ({ openModels: { ...s.openModels, [storageKey]: !s.openModels[storageKey] } }))}
        className="btn btn-model"
      >
        {isOpen ? "إخفاء الإجابة النموذجية ▲" : "عرض الإجابة النموذجية والشرح ▼"}
      </button>

      {isOpen && (
        <div className={"model-answer"}>
          {jre ? (
            JRE_PARTS.map(([label, field]) => (
              <div key={field}>
                <span className="jre-label">
                  {field === "evidence" ? `${label} من ${evidenceSource} (Evidence): ` : label}
                </span>
                <span className="jre-text">{item[`${field}Ar`]}</span>
                <p className="en-ui jre-en">{item[`${field}En`]}</p>
              </div>
            ))
          ) : (
            <>
              <p className="model-heading">الإجابة النموذجية (بالعربية):</p>
              <p className="model-text">{item.modelAr}</p>
              <p className="model-heading model-heading-en">Model Answer (English):</p>
              <p className="en-ui model-text">{item.modelEn}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
