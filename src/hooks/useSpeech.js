import { useCallback, useEffect, useRef, useState } from "react";
import { readVoiceName, studyVoices } from "../utils/voice.js";

export const isSpeechSupported = () =>
  typeof window !== "undefined" &&
  "speechSynthesis" in window &&
  typeof SpeechSynthesisUtterance !== "undefined";

function pickEnglishVoice() {
  if (!isSpeechSupported()) return null;
  const voices = studyVoices(window.speechSynthesis.getVoices() || []);
  const find = (prefix) => voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
  // return find("en-gb") || find("en-us") || find("en") || null;
    const chosen = voices.find((v) => v.name === readVoiceName());
  return chosen || find("en-gb") || find("en-us") || find("en") || null;
}

export function useSpeech(rate, showToast) {
  const [speakingIdx, setSpeakingIdx] = useState(-1);
  const [isSpeakingAll, setIsSpeakingAll] = useState(false);
  // رقم الجلسة: يمنع أحداث النطق القديمة من التأثير على النطق الجديد
  const session = useRef(0);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const stopSpeech = useCallback(() => {
    session.current += 1;
    setIsSpeakingAll(false);
    setSpeakingIdx(-1);
    if (isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch (err) {
        console.warn("Speech cancel error:", err);
      }
    }
  }, []);

  const utterText = useCallback(
    (text, paraIndex, id, onDone) => {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        const voice = pickEnglishVoice();
        if (voice) utter.voice = voice;
        utter.lang = voice && voice.lang ? voice.lang : "en-US";
        utter.rate = Number(rateRef.current) || 1.0;
        utter.pitch = 1.0;
        if (paraIndex >= 0) setSpeakingIdx(paraIndex);
        const done = () => {
          if (id !== session.current) return;
          if (onDone) onDone();
          else setSpeakingIdx(-1);
        };
        utter.onend = done;
        utter.onerror = done;
        window.speechSynthesis.speak(utter);
      } catch (err) {
        showToast("تعذر تشغيل النطق الصوتي في هذا المتصفح.");
      }
    },
    [showToast]
  );

  const speakText = (text, paraIndex = -1) => {
    if (!isSpeechSupported()) {
      showToast("متصفحك الحالي لا يدعم ميزة النطق الصوتي التلقائي (Web Speech API). جرّب متصفح Chrome أو Edge.");
      return;
    }
    stopSpeech();
    utterText(text, paraIndex, session.current);
  };

  const togglePlayChapter = (paragraphs) => {
    if (!isSpeechSupported()) {
      showToast("متصفحك الحالي لا يدعم النطق الصوتي (SpeechSynthesis).");
      return;
    }
    if (isSpeakingAll) {
      stopSpeech();
      showToast("تم إيقاف قراءة الفصل.");
      return;
    }
    stopSpeech();
    const id = session.current;
    setIsSpeakingAll(true);
    const playFrom = (i) => {
      if (id !== session.current) return;
      if (i >= paragraphs.length) {
        stopSpeech();
        return;
      }
      utterText(paragraphs[i].en, i, id, () => playFrom(i + 1));
    };
    playFrom(0);
  };

  useEffect(() => {
    if (isSpeechSupported() && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = () => pickEnglishVoice();
    }
    window.addEventListener("beforeunload", stopSpeech);
    return () => {
      window.removeEventListener("beforeunload", stopSpeech);
      stopSpeech();
    };
  }, [stopSpeech]);

  return { speakingIdx, isSpeakingAll, speakText, stopSpeech, togglePlayChapter };
}
