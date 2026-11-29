import { CHAPTERS } from "../data/chapters.js";

const THEMES = [["teal", "فيروزي"], ["plum", "بنفسجي"], ["rose", "وردي"], ["dark", "داكن"]];

const TABS = [
  ["home", "🏠 الرئيسية"],
  ["chapters", "الفصول والأسئلة (1–10)"],
  ["summative", "التقييم الشامل (20 سؤالاً)"],
  ["terms", "المصطلحات الأساسية"],
  ["about", "عن الرواية والمؤلف"]
];

export default function Header({ activeMode, onSwitchMode, query, onQuery, activeChapter, onSelectChapter, answered, theme, onTheme }) {
  return (
    <header className="sidebar">
      <div className="sidebar-inner">
          <div className="brand">
            <img className="brand-logo" src="/logo.svg" alt="" width="56" height="56" />
            <div>
              <h1 className="brand-title">
                العالم المفقود
                <span className="brand-en" dir="ltr">The Lost World</span>
                <span className="grade">Grade 11</span>
              </h1>
              <p className="brand-subtitle">
                تأليف: آرثر كونان دويل (Arthur Conan Doyle) — منصة تفاعلية شاملة (النص الكامل، النطق، الترجمة، الشرح، والأسئلة)
              </p>
            </div>
          </div>

          <nav aria-label="الأقسام الرئيسية" className="tabs">
            {TABS.map(([mode, label]) => (
              <button
                key={mode}
                onClick={() => onSwitchMode(mode)}
                className={`btn tab ${
                  activeMode === mode
                    ? "active"
                    : ""
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

        <div className="search-box">
            <input
              type="text"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="ابحث في القصة والأسئلة..."
              aria-label="ابحث في نص القصة والأسئلة والمصطلحات بالعربية أو الإنجليزية"
              className="search-input"
            />
            {query.trim() && (
              <button onClick={() => onQuery("")} className="search-clear">
                مسح
              </button>
            )}
        </div>

        <div>
          <div className="pills-head">
            <span className="pills-title">اختر الفصل (10 فصول كاملة):</span>
            <span className="badge">{`إجاباتك المحفوظة: ${answered}`}</span>
          </div>
          <div className="chapter-list">
            {CHAPTERS.map((c) => (
              <button key={c.number} onClick={() => onSelectChapter(c.number)}
                aria-current={activeMode === "chapters" && c.number === activeChapter ? "page" : undefined}
                className={`pill ${activeMode === "chapters" && c.number === activeChapter ? "active" : ""}`}>
                <span className="pill-number" dir="ltr">{`Chapter ${c.number}`}</span>
                <span className="pill-name" dir="ltr">{c.titleEn.replace(/^Chapter \d+:\s*/, "")}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="themes">
          <span className="pills-title">ألوان الموقع:</span>
          <div className="theme-options">
            {THEMES.map(([value, label]) => (
              <button key={value} onClick={() => onTheme(value)} aria-pressed={theme === value}
                className={`theme-btn ${theme === value ? "active" : ""}`}>
                <span className={`swatch swatch-${value}`} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="save-notice">
          <span>●</span>
          <span>يتم حفظ إجاباتك وكلماتك تلقائياً في المتصفح</span>
        </div>
      </div>
    </header>
  );
}
