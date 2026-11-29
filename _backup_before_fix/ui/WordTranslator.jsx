import { useEffect, useRef, useState } from "react";
import { translateToArabic } from "../utils/translate.js";
import { CHAPTERS } from "../data/chapters.js";

// ترجمة الفقرة من ترجمة الموقع، لعرض الكلمة داخل سياقها
function paragraphArabic(ref) {
  if (!ref) return "";
  const [chapter, paragraph] = ref.split(".").map(Number);
  return CHAPTERS.find((c) => c.number === chapter)?.paragraphs[paragraph - 1]?.ar || "";
}

// يحدد الكلمة الإنجليزية الموجودة تحت موضع الضغط
function wordAtPoint(x, y) {
  let node, offset;
  if (document.caretPositionFromPoint) {
    const pos = document.caretPositionFromPoint(x, y);
    node = pos?.offsetNode;
    offset = pos?.offset;
  } else if (document.caretRangeFromPoint) {
    const range = document.caretRangeFromPoint(x, y);
    node = range?.startContainer;
    offset = range?.startOffset;
  }
  if (!node || node.nodeType !== Node.TEXT_NODE) return null;

  for (const match of node.textContent.matchAll(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)) {
    const end = match.index + match[0].length;
    if (offset < match.index || offset > end) continue;
    const range = document.createRange();
    range.setStart(node, match.index);
    range.setEnd(node, end);
    const r = range.getBoundingClientRect();
    // تجاهل الضغط على الفراغ المجاور للكلمة
    if (x >= r.left - 3 && x <= r.right + 3 && y >= r.top - 3 && y <= r.bottom + 3) return match[0];
  }
  return null;
}

export default function WordTranslator({ speakText, update }) {
  const [popup, setPopup] = useState(null);
  const request = useRef(0);

  useEffect(() => {
    const onClick = async (e) => {
      if (e.target.closest(".word-popup")) return;
      const textEl = e.target.closest(".en-text");
      const word = textEl && !window.getSelection()?.toString()
        ? wordAtPoint(e.clientX, e.clientY)
        : null;
      const id = ++request.current;
      if (!word) {
        setPopup(null);
        return;
      }
      const ref = textEl.dataset.ref;
      // في النصف الأسفل من الشاشة تفتح النافذة فوق الكلمة حتى لا تخرج عن الشاشة
      const above = e.clientY > window.innerHeight / 2;
      const base = {
        word,
        paragraphAr: paragraphArabic(ref),
        position: {
          left: Math.max(8, Math.min(e.clientX - 130, window.innerWidth - 268)),
          ...(above
            ? { top: "auto", bottom: window.innerHeight - e.clientY + 18, maxHeight: e.clientY - 28 }
            : { top: e.clientY + 18, bottom: "auto", maxHeight: window.innerHeight - e.clientY - 28 })
        }
      };
      setPopup({ ...base, status: "loading" });
      try {
        const meaning = await translateToArabic(word, ref);
        if (id === request.current) setPopup({ ...base, status: "done", meaning });
      } catch (err) {
        if (id === request.current) setPopup({ ...base, status: "error" });
      }
    };
    const close = () => {
      request.current += 1;
      setPopup(null);
    };
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close);
    };
  }, []);

  if (!popup) return null;

  const addToNotebook = () => {
    update((s) => ({
      customWords: [
        { word: popup.word, meaningAr: popup.meaning },
        ...s.customWords.filter((w) => w.word.toLowerCase() !== popup.word.toLowerCase())
      ].slice(0, 20)
    }));
    setPopup((p) => p && { ...p, saved: true });
  };

  return (
    <div className="word-popup" role="status" style={popup.position}>
      <div className="row-between">
        <strong className="en-ui">{popup.word}</strong>
        <button className="mini-btn" aria-label="إغلاق"
          onClick={() => { request.current += 1; setPopup(null); }}>✕</button>
      </div>
      <p className="word-popup-meaning">
        {popup.status === "loading" && "جارٍ الترجمة..."}
        {popup.status === "error" && "تعذرت الترجمة. تأكد من الاتصال بالإنترنت."}
        {popup.status === "done" && popup.meaning}
      </p>
      {popup.paragraphAr && (
        <details className="word-popup-context">
          <summary>ترجمة الفقرة كاملة</summary>
          <p>{popup.paragraphAr}</p>
        </details>
      )}
      <div className="toolbar">
        <button className="btn btn-sm btn-amber" onClick={() => speakText(popup.word)}>🔊 نطق</button>
        {popup.status === "done" && (
          <button className="btn btn-sm btn-forest" onClick={(e) => { e.stopPropagation(); addToNotebook(); }} disabled={popup.saved}>
            {popup.saved ? "✓ أضيفت" : "+ أضف للمفكرة"}
          </button>
        )}
      </div>
    </div>
  );
}
