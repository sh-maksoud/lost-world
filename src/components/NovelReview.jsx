const THEMES = [
  ["Courage", "الشجاعة", "It begins as something Malone wants to prove to Gladys (Ch 1) and becomes a choice made when others need him (Ch 6, 7 and 10).", "تبدأ شيئاً يريد مالون إثباته لغلاديس (ف1)، ثم تصبح خياراً حين يحتاج إليه الآخرون (ف6 و7 و10)."],
  ["Evidence and belief", "الدليل والتصديق", "It moves from sketches, a damaged photograph and a wing bone (Ch 2) to direct observation (Ch 4–5) and a living pterodactyl (Ch 10).", "تنتقل من الرسوم وصورة تالفة وعظمة جناح (ف2) إلى المشاهدة المباشرة (ف4–5) ثم بتيروداكتيل حي (ف10)."],
  ["Loyalty and betrayal", "الوفاء والخيانة", "Gomez uses the journey to take revenge (Ch 4), while Zambo stays faithful until help arrives (Ch 4–9).", "يستغل غوميز الرحلة للانتقام (ف4)، بينما يظل زامبو وفياً حتى تصل المساعدة (ف4–9)."],
  ["Teamwork", "العمل الجماعي", "Four very different men learn to depend on one another in the rescue (Ch 7), the battle (Ch 8) and the escape (Ch 9).", "يتعلم أربعة رجال شديدو الاختلاف الاعتماد على بعضهم في الإنقاذ (ف7) والمعركة (ف8) والهروب (ف9)."],
  ["Science and danger", "العلم والخطر", "Curiosity leads to great discoveries, but it needs caution (Ch 5 and 8).", "يقود الفضول إلى اكتشافات عظيمة لكنه يحتاج إلى الحذر (ف5 و8)."],
  ["Personal growth", "النمو الشخصي", "By the end, Malone's life no longer needs Gladys's approval to have value (Ch 10).", "في النهاية لم تعد حياة مالون بحاجة إلى رضا غلاديس كي تكون لها قيمة (ف10)."]
];

const ARCS = [
  ["Malone", "مالون", "An eager reporter who wants to prove himself → a man who learns that courage is serving others and discovering what he can do.", "صحفي متحمس يريد إثبات نفسه ← رجل يتعلم أن الشجاعة خدمة الآخرين واكتشاف ما يستطيعه."],
  ["Challenger", "تشالنجر", "A mocked and angry scientist → a man whose claim is proved in public. He remains proud and difficult.", "عالم غاضب يسخر منه الناس ← رجل يثبت ادعاؤه علناً، مع بقائه متكبراً صعب الطباع."],
  ["Summerlee", "سمرلي", "The strongest doubter → a public witness, because he changes his view when he sees the evidence.", "أشد المتشككين ← شاهد علني، لأنه يغير رأيه حين يرى الدليل."],
  ["Lord John Roxton", "لورد جون", "A practical, experienced explorer who protects the group, returns with diamonds and plans another expedition.", "مستكشف عملي خبير يحمي المجموعة، ويعود بالألماس ويخطط لرحلة أخرى."],
  ["Zambo", "زامبو", "Loyal from the moment of the betrayal until the rescue.", "وفيّ من لحظة الخيانة حتى الإنقاذ."]
];

const GUIDE = [
  ["Explain", "اشرح", "Say how or why something happens. Give the steps or reasons, then the result.", "بيّن كيف أو لماذا حدث الأمر: اذكر الخطوات أو الأسباب ثم النتيجة."],
  ["Infer", "استنتج", "Reach an idea the text does not state directly, and give the clue that led you to it.", "استخرج فكرة لم يصرح بها النص، واذكر القرينة التي قادتك إليها."],
  ["Compare", "قارن", "Mention both sides, and show a similarity or a difference clearly.", "اذكر الطرفين وبيّن وجه الشبه أو الاختلاف بوضوح."],
  ["Analyze", "حلّل", "Do not only retell. Connect the cause, the action and what it reveals.", "لا تكتفِ بالسرد؛ اربط بين السبب والتصرف وما يكشفه."],
  ["Evaluate", "قيّم", "Give a clear judgment, support it, and consider the other side.", "أصدر حكماً واضحاً، وادعمه، وراعِ وجهة النظر الأخرى."],
  ["JRE", "التبرير والاستدلال والأدلة", "Justify: your judgment. Reasoning: why it makes sense. Evidence: specific details from the story that support it.", "Justify: حكمك. Reasoning: لماذا هو منطقي. Evidence: تفاصيل محددة من القصة تدعمه."]
];

function Block({ title, titleAr, en, ar }) {
  return (
    <div>
      <p className="en-ui"><strong>{title}</strong></p>
      <p><strong>{titleAr}</strong></p>
      <p className="en-ui">{en}</p>
      <p className="section-hint">{ar}</p>
    </div>
  );
}

function Section({ title, rows }) {
  return (
    <details className="panel author">
      <summary className="section-title">{title}</summary>
      <div className="stack author-body">
        {rows.map(([t, tAr, en, ar]) => <Block key={t} title={t} titleAr={tAr} en={en} ar={ar} />)}
      </div>
    </details>
  );
}

export default function NovelReview() {
  return (
    <div className="stack">
      <Section title="Theme Tracker — تتبع الموضوعات" rows={THEMES} />
      <Section title="Character Development — تطور الشخصيات" rows={ARCS} />
      <Section title="How to Answer — كيف تجيب عن الأسئلة" rows={GUIDE} />
    </div>
  );
}