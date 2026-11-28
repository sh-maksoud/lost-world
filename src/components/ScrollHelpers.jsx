import { useEffect, useState } from "react";

export default function ScrollHelpers() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    // عند تغيير التبويب من وسط الصفحة يبدأ القسم الجديد من أوله
    const onClick = (e) => {
      if (!e.target.closest(".section-tab")) return;
      requestAnimationFrame(() => {
        const hero = document.querySelector(".hero");
        if (!hero) return;
        const start = hero.getBoundingClientRect().bottom + window.scrollY;
        if (window.scrollY > start) window.scrollTo({ top: start, behavior: "instant" });
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!visible) return null;
  return (
    <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      ↑ للأعلى
    </button>
  );
}