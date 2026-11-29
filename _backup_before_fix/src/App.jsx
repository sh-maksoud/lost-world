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
import AboutAuthor from "./components/AboutAuthor.jsx";
import AboutTitle from "./components/AboutTitle.jsx";
import WordTranslator from "./components/WordTranslator.jsx";
import VoicePicker from "./components/VoicePicker.jsx";
import AboutNovel from "./components/AboutNovel.jsx";

export default function App() {
  const [state, update] = useAppState();
  const [toast, showToast] = useToast();
  const speech = useSpeech(state.speechRate, showToast);
  const [query, setQuery] = useState("");
  const [scrollTarget, setScrollTarget] = useState(null);
  const [section, setSection] = useState("text");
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

  const openResult = ({ mode, chapter, paragraph }) => {
    switchMode(mode);
    if (chapter) selectChapter(chapter);
    // نتيجة من نص فصل تفتح تبويب النص، ونتيجة الفصل تفتح الشرح
    if (chapter) setSection(paragraph !== undefined ? "text" : "explain");
    if (paragraph !== undefined) setScrollTarget({ paragraph });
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
    // document.documentElement.dataset.theme = "dark";
  //   document.documentElement.dataset.theme = state.theme;
  // }, []);
  document.documentElement.dataset.theme = state.theme;
}, [state.theme]);

  useEffect(() => {
    if (!scrollTarget) return;
    const timer = setTimeout(() => {
      document.getElementById(`para-card-${scrollTarget.paragraph}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
    return () => clearTimeout(timer);
  }, [scrollTarget]);

  return (
    <div className={`app ${menuOpen ? "menu-open" : ""}`}>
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
          <VoicePicker speakText={speech.speakText} />
          {state.activeMode === "chapters" && <AboutNovel />}
          {state.activeMode === "chapters" && <AboutTitle />}
          {state.activeMode === "chapters" && <AboutAuthor />}
          <SearchResults query={query} onSelect={openResult} onClose={() => setQuery("")} />
          {state.activeMode === "chapters" && (
            <ChaptersView section={section} onSection={setSection} state={state} update={update}
              speech={speech} showToast={showToast} onSelectChapter={selectChapter} />
          )}
          {state.activeMode === "summative" && <SummativeView state={state} update={update} />}
          {state.activeMode === "terms" && <TermsView speakText={speech.speakText} />}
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