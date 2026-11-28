export default function ViewIntro({ title, text }) {
  return (
    <div className="hero">
      <h2 className="hero-title intro-title">{title}</h2>
      <p className="intro-text">{text}</p>
    </div>
  );
}
