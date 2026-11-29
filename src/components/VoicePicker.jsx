import { useEffect, useState } from "react";
import { isSpeechSupported } from "../hooks/useSpeech.js";
import { VOICE_KEY, readVoiceName } from "../utils/voice.js";

export default function VoicePicker({ speakText }) {
  const [voices, setVoices] = useState([]);
  const [selected, setSelected] = useState(readVoiceName);

  useEffect(() => {
    if (!isSpeechSupported()) return;
    const synth = window.speechSynthesis;
    // قائمة الأصوات قد تصل متأخرة، لذلك ننتظر حدث voiceschanged
    const load = () => setVoices(synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en")));
    load();
    synth.addEventListener?.("voiceschanged", load);
    return () => synth.removeEventListener?.("voiceschanged", load);
  }, []);

  if (!voices.length) return null;

  const choose = (name) => {
    setSelected(name);
    try {
      localStorage.setItem(VOICE_KEY, name);
    } catch (err) {
      console.warn("Could not save voice:", err);
    }
  };

  return (
    <div className="voice-picker">
      <label htmlFor="voiceSelect">صوت القراءة:</label>
      <select id="voiceSelect" className="rate-select" value={voices.some((v) => v.name === selected) ? selected : ""}
        onChange={(e) => choose(e.target.value)}>
        <option value="">الصوت الافتراضي</option>
        {voices.map((v) => (
          <option key={v.voiceURI} value={v.name}>{`${v.name} (${v.lang})`}</option>
        ))}
      </select>
      <button className="btn btn-sm btn-amber"
        onClick={() => speakText("Hello! This is how I will read The Lost World.")}>
        ▶ تجربة الصوت
      </button>
    </div>
  );
}