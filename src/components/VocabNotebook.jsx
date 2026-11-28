// import { useState } from "react";
// import { translateToArabic } from "../utils/translate.js";

// export default function VocabNotebook({ words, update, speakText, showToast }) {
//   const [word, setWord] = useState("");
//   const [meaning, setMeaning] = useState("");

//   const [loading, setLoading] = useState(false);

//   const addWord = async (e) => {
//     e.preventDefault();
//     if (loading) return;
//     const w = word.trim();
//     if (!w) {
//       showToast("يرجى إدخال كلمة أو عبارة إنجليزية أولاً.");
//       return;
//     }
//     speakText(w); // النطق فوراً أثناء ضغطة المستخدم
//     let meaningAr = meaning.trim(); // المعنى المكتوب يدوياً له الأولوية
//     let failed = false;
//     if (!meaningAr) {
//       setLoading(true);
//       try {
//         meaningAr = await translateToArabic(w);
//       } catch (err) {
//         console.warn("Translation error:", err);
//         failed = true;
//         meaningAr = "كلمة للمراجعة والنطق";
//       }
//       setLoading(false);
//     }
//     update((s) => ({ customWords: [{ word: w, meaningAr }, ...s.customWords].slice(0, 20) }));
//     setWord("");
//     setMeaning("");
//     showToast(failed
//       ? `تمت إضافة "${w}" لكن تعذرت ترجمتها. يمكنك حذفها وإضافتها مع كتابة المعنى.`
//       : `تمت إضافة "${w}" وتشغيل نطقها.`);
//   };

//   return (
//     <div className="panel stack">
//       <div>
//         <h3 className="section-title">مفكرة نطق الكلمات الصعبة (تطبيق نطق فوري)</h3>
//         <p className="section-hint">أضف أي كلمة أو عبارة إنجليزية من الفصل لسماع نطقها وحفظ معناها العربي للمراجعة.</p>
//         <p className="section-hint">اترك خانة المعنى فارغة لتُترجم الكلمة تلقائياً. الترجمة الآلية قد تخطئ، فراجعها.</p>
//       </div>
//       <form onSubmit={addWord} className="vocab-form">
//         <input type="text" value={word} onChange={(e) => setWord(e.target.value)}
//           placeholder="الكلمة أو العبارة بالإنجليزية (مثال: plateau)"
//           className="en-ui form-input" />
//         <input type="text" value={meaning} onChange={(e) => setMeaning(e.target.value)}
//           placeholder="المعنى بالعربية (اختياري: يُترجم تلقائياً)"
//           className="form-input" />
//         <button type="submit" className="btn btn-submit" disabled={loading}>
//           {loading ? "جارٍ الترجمة..." : "+ إضافة ونطق الكلمة"}
//         </button>
//       </form>
//       <div className="words-grid">
//         {words.length === 0 ? (
//           <p className="words-empty">لا توجد كلمات مضافة بعد.</p>
//         ) : (
//           words.map((item, idx) => (
//             <div key={`${item.word}-${idx}`} className="word-item">
//               <div className="word-info">
//                 <p className="en-ui word truncate">{item.word}</p>
//                 <p className="word-meaning truncate">{item.meaningAr}</p>
//               </div>
//               <div className="word-actions">
//                 <button onClick={() => speakText(item.word)} className="mini-btn btn-amber">🔊 نطق</button>
//                 <button title="حذف الكلمة"
//                   onClick={() => update((s) => ({ customWords: s.customWords.filter((_, i) => i !== idx) }))}
//                   className="mini-btn mini-btn-delete">✕</button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }





import { useState } from "react";
import { translateToArabic } from "../utils/translate.js";

export default function VocabNotebook({ words, update, speakText, showToast }) {
  const [word, setWord] = useState("");
  const [meaning, setMeaning] = useState("");

  const addWord = async (e) => {
    e.preventDefault();
    const w = word.trim();
    if (!w) {
      showToast("يرجى إدخال كلمة أو عبارة إنجليزية أولاً.");
      return;
    }
    const typed = meaning.trim();
    speakText(w);
    setWord("");
    setMeaning("");
    let meaningAr = typed;
    let failed = false;
    if (!meaningAr) {
      showToast("جارٍ الترجمة...");
      try {
        meaningAr = await translateToArabic(w);
      } catch (err) {
        failed = true;
        meaningAr = "كلمة للمراجعة والنطق";
      }
    }
    update((s) => ({ customWords: [{ word: w, meaningAr }, ...s.customWords].slice(0, 20) }));
    showToast(failed ? `تعذرت ترجمة "${w}".` : `تمت إضافة "${w}".`);
  };

  return (
    <div className="panel stack">
      <div>
        <h3 className="section-title">مفكرة نطق الكلمات الصعبة (تطبيق نطق فوري)</h3>
        <p className="section-hint">أضف أي كلمة أو عبارة إنجليزية من الفصل لسماع نطقها وحفظ معناها العربي للمراجعة.</p>
        <p className="section-hint">اترك خانة المعنى فارغة لتُترجم الكلمة تلقائياً. الترجمة الآلية قد تخطئ، فراجعها.</p>
      </div>
      <form onSubmit={addWord} className="vocab-form">
        <input type="text" value={word} onChange={(e) => setWord(e.target.value)}
          placeholder="الكلمة أو العبارة بالإنجليزية (مثال: plateau)"
          className="en-ui form-input" />
        <input type="text" value={meaning} onChange={(e) => setMeaning(e.target.value)}
          placeholder="المعنى بالعربية (اختياري: يُترجم تلقائياً)"
          className="form-input" />
        <button type="submit" className="btn btn-submit">
          + إضافة ونطق الكلمة
        </button>
      </form>
      <div className="words-grid">
        {words.length === 0 ? (
          <p className="words-empty">لا توجد كلمات مضافة بعد.</p>
        ) : (
          words.map((item, idx) => (
            <div key={`${item.word}-${idx}`} className="word-item">
              <div className="word-info">
                <p className="en-ui word truncate">{item.word}</p>
                <p className="word-meaning truncate">{item.meaningAr}</p>
              </div>
              <div className="word-actions">
                <button onClick={() => speakText(item.word)} className="mini-btn btn-amber">🔊 نطق</button>
                <button title="حذف الكلمة"
                  onClick={() => update((s) => ({ customWords: s.customWords.filter((_, i) => i !== idx) }))}
                  className="mini-btn mini-btn-delete">✕</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}