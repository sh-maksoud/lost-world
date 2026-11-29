import { CHAPTER_REVIEW } from "../data/chapterReview.js";

function Pair({ en, ar }) {
  return (
    <div>
      <p className="en-ui">{en}</p>
      <p className="section-hint">{ar}</p>
    </div>
  );
}

export default function ChapterReview({ chapter, speakText }) {
  const data = CHAPTER_REVIEW[chapter];
  if (!data) return null;

  return (
    <>
      <details className="panel author" key={`points-${chapter}`}>
        <summary className="section-title"><bdi dir="ltr">Main Points</bdi> — أهم النقاط</summary>
        <div className="stack author-body">
          {data.points.map(([en, ar]) => <Pair key={en} en={en} ar={ar} />)}
        </div>
      </details>

      <details className="panel author" key={`themes-${chapter}`}>
        <summary className="section-title"><bdi dir="ltr">Chapter Themes</bdi> — موضوعات الفصل</summary>
        <div className="stack author-body">
          {data.themes.map(([nameEn, nameAr, en, ar]) => (
            <div key={nameEn}>
              <p className="en-ui"><strong>{nameEn}</strong></p>
              <p><strong>{nameAr}</strong></p>
              <Pair en={en} ar={ar} />
            </div>
          ))}
        </div>
      </details>

      <details className="panel author" key={`quotes-${chapter}`}>
        <summary className="section-title"><bdi dir="ltr">Who Said What?</bdi> — من قال ماذا؟</summary>
        <div className="stack author-body">
          {data.quotes.map(([speaker, quote, para]) => (
            <div key={quote}>
              <p className="en-ui"><strong>{speaker}:</strong> “{quote}”</p>
              <p className="en-ui section-hint">{`Paragraph ${para}`}</p>
              <button className="btn btn-sm btn-amber" onClick={() => speakText(quote)}>🔊 استماع</button>
            </div>
          ))}
        </div>
      </details>
    </>
  );
}
