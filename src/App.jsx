import { useEffect, useState } from "react";
import { useAppState } from "./hooks/useAppState.js";
import { useToast } from "./hooks/useToast.js";
import { useSpeech } from "./hooks/useSpeech.js";
import Header from "./components/Header.jsx";
import SearchResults from "./components/SearchResults.jsx";
import ChaptersView from "./components/ChaptersView.jsx";
import SummativeView from "./components/SummativeView.jsx";
import TermsView from "./components/TermsView.jsx";
import StudyTools from "./components/StudyTools.jsx";
import ScrollHelpers from "./components/ScrollHelpers.jsx";
import WordTranslator from "./components/WordTranslator.jsx";
import VoicePicker from "./components/VoicePicker.jsx";
import AboutView from "./components/AboutView.jsx";
import HomeView from "./components/HomeView.jsx";
import "./extra.css";

export default function App() {
  const [state, update] = useAppState();
  const [toast, showToast] = useToast();
  const speech = useSpeech(state.speechRate, showToast);
  const [query, setQuery] = useState("");
  const [scrollTarget, setScrollTarget] = useState(null);
  const [section, setSection] = useState("text");
  const [questionFilter, setQuestionFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  // مكان التوقف في الزيارة السابقة (يُقرأ مرة واحدة عند فتح الموقع)
  const [resumePoint, setResumePoint] = useState(state.lastRead || null);

  const switchMode = (mode) => {
    setMenuOpen(false);
    speech.stopSpeech();
    update({ activeMode: mode });
  };

  const selectChapter = (num) => {
    setMenuOpen(false);
    speech.stopSpeech();
    update({ activeChapter: num });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openResult = ({ mode, chapter, paragraph, question }) => {
    switchMode(mode);
    // على الشاشات الصغيرة تُغلق نتائج البحث بعد الاختيار حتى يظهر المطلوب
    if (window.innerWidth < 1024) setQuery("");
    if (chapter) selectChapter(chapter);
    // نتيجة من نص الفصل تفتح تبويب النص، ونتيجة السؤال تفتح الأسئلة، ونتيجة الفصل تفتح الشرح
    if (chapter) setSection(question ? "questions" : paragraph !== undefined ? "text" : "explain");
    if (question) {
      setQuestionFilter("all");
      setScrollTarget({ id: `q-${question}` });
    }
    if (paragraph !== undefined) setScrollTarget({ id: `para-card-${paragraph}` });
  };

  const startChapter = (num) => {
    switchMode("chapters");
    setSection("text");
    selectChapter(num);
  };

  const openMode = (mode) => {
    switchMode(mode);
    window.scrollTo({ top: 0 });
  };

  const resume = () => {
    openResult({ mode: "chapters", chapter: resumePoint.chapter, paragraph: resumePoint.paragraph });
    setResumePoint(null);
  };

  // حفظ آخر فقرة وصل إليها الطالب أثناء القراءة
  useEffect(() => {
    if (state.activeMode !== "chapters" || section !== "text") return;
    let timer;
    const save = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const cards = [...document.querySelectorAll(".para-card")];
        const index = cards.findIndex((c) => c.getBoundingClientRect().bottom > 150);
        if (window.scrollY > 200 && index >= 0) {
          update({ lastRead: { chapter: state.activeChapter, paragraph: index } });
        }
      }, 400);
    };
    window.addEventListener("scroll", save, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", save);
    };
  }, [state.activeMode, state.activeChapter, section]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  useEffect(() => {
    if (!scrollTarget) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(scrollTarget.id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("flash");
      setTimeout(() => el.classList.remove("flash"), 2600);
    }, 350);
    return () => clearTimeout(timer);
  }, [scrollTarget]);

  return (
    <div className={`app ${menuOpen ? "menu-open" : ""} ${query.trim() ? "searching" : ""}`}>
      <button className="menu-toggle" aria-expanded={menuOpen}
        onClick={() => { setMenuOpen(!menuOpen); window.scrollTo({ top: 0 }); }}>
        {menuOpen ? "✕ إغلاق القائمة" : "☰ القائمة"}
      </button>
      <Header activeMode={state.activeMode} onSwitchMode={switchMode} query={query} onQuery={setQuery}
        theme={state.theme} onTheme={(theme) => update({ theme })}
        activeChapter={state.activeChapter}
        answered={Object.values(state.answers).filter((v) => v && v.trim().length > 0).length}
        onSelectChapter={(num) => { switchMode("chapters"); selectChapter(num); }} />
      <ScrollHelpers /> 
      <WordTranslator speakText={speech.speakText} update={update} />
      <div className="content">
        <main className="container main" style={{ zoom: state.fontScale || 1 }}>
          <StudyTools state={state} update={update} resumePoint={resumePoint} onResume={resume} />
          <SearchResults query={query} onSelect={openResult} onClose={() => setQuery("")} />
          {state.activeMode === "home" && (
            <HomeView resumePoint={resumePoint} onResume={resume} onChapter={startChapter} onMode={openMode} />
          )}
          {state.activeMode === "chapters" && (
            <ChaptersView section={section} onSection={setSection} state={state} update={update}
              filter={questionFilter} onFilter={setQuestionFilter}
              speech={speech} showToast={showToast} onSelectChapter={selectChapter}
              onAbout={() => { switchMode("about"); window.scrollTo({ top: 0 }); }} />
          )}
          {state.activeMode === "summative" && <SummativeView state={state} update={update} />}
          {state.activeMode === "terms" && (
            <>
              <VoicePicker speakText={speech.speakText} />
              <TermsView speakText={speech.speakText} />
            </>
          )}
          {state.activeMode === "about" && <AboutView />}
        </main>

        {toast && <div role="status" className="toast">{toast}</div>}

        <footer className="footer">
          <p>
            منصة «العالم المفقود — The Lost World» للصف الحادي عشر / الثاني الثانوي — إعداد ومراجعة تعليمية متكاملة للرواية المقررة.
          </p>
        </footer>
      </div>
    </div>
  );
}
