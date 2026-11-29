import { useEffect, useState } from "react";

// فيديو قصة الفصل. الملفات في المجلد public/videos
export default function ChapterVideo({ chapter, title, onPlay }) {
  const [failed, setFailed] = useState(false);
  const src = `/videos/chapter-${chapter}.mp4`;
  useEffect(() => setFailed(false), [chapter]);

  return (
    <div className="panel panel-accent stack">
      <h3 className="section-title with-marker">
        <span className="marker" />
        {`شاهد الفصل ${chapter} بالصوت والصورة`}
      </h3>
      <p className="body-text">القصة منطوقة بالإنجليزية مع شخصيات مرسومة، والترجمة العربية على الشاشة.</p>
      {failed ? (
        <div className="notice" role="alert">تعذر تشغيل الفيديو الآن. تأكد من اتصال الإنترنت ثم أعد تحميل الصفحة.</div>
      ) : (
        <video key={src} className="chapter-video" src={src} controls playsInline preload="metadata"
          aria-label={`فيديو ${title}`} onPlay={onPlay} onError={() => setFailed(true)} />
      )}
    </div>
  );
}
