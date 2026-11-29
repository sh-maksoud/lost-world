import { useEffect, useState } from "react";

const STORAGE_KEY = "lost_world_grade11_state_v1";
const VISIT_KEY = "lost_world_visit";

// الزيارة الجديدة تبدأ بالصفحة الرئيسية، وإعادة تحميل الصفحة تبقي الطالب في مكانه
function isNewVisit() {
  try {
    return !sessionStorage.getItem(VISIT_KEY);
  } catch {
    return true;
  }
}

const DEFAULT_STATE = {
  activeMode: "home",
  activeChapter: 1,
  showTranslationMode: "side-by-side", // "side-by-side" | "en-only" | "ar-only"
  showExplanation: true,
  speechRate: 1.0,
  theme: "teal",
  customWords: [
    { word: "prehistoric", meaningAr: "ما قبل التاريخ" },
    { word: "pterodactyl", meaningAr: "بتيروداكتيل (زاحف طائر)" },
    { word: "expedition", meaningAr: "رحلة استكشافية" }
  ],
  answers: {}, // key -> student answer text
  openModels: {} // key -> boolean
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        answers: parsed.answers || {},
        openModels: parsed.openModels || {},
        ...(isNewVisit() ? { activeMode: "home" } : {}),
        customWords:
          Array.isArray(parsed.customWords) && parsed.customWords.length
            ? parsed.customWords
            : DEFAULT_STATE.customWords
      };
    }
  } catch (err) {
    console.warn("Could not load state from localStorage:", err);
  }
  return DEFAULT_STATE;
}

export function useAppState() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      sessionStorage.setItem(VISIT_KEY, "1");
    } catch (err) {
      console.warn("Could not mark visit:", err);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Could not save state to localStorage:", err);
    }
  }, [state]);

  // patch: كائن جزئي أو دالة تستقبل الحالة السابقة وتعيد كائناً جزئياً
  const update = (patch) =>
    setState((s) => ({ ...s, ...(typeof patch === "function" ? patch(s) : patch) }));

  return [state, update];
}
