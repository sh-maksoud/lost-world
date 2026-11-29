const REASONS = [
  ["1. A world cut off by nature",
    "The story takes place mainly on a high plateau in South America. Its high cliffs form a natural barrier that has separated it from the surrounding world for an extremely long time.",
    "تدور معظم المغامرة فوق هضبة مرتفعة في أمريكا الجنوبية، وتشكّل منحدراتها العالية حاجزاً طبيعياً عزلها عن العالم المحيط بها زمناً طويلاً جداً.",
    "Chapter 2, paragraph 40"],
  ["2. A world from the distant past",
    "Prehistoric plants and animals that disappeared elsewhere have survived there. It is like a piece of the ancient past that still exists in the present.",
    "بقيت فيها نباتات وحيوانات من عصور ما قبل التاريخ اختفت في أماكن أخرى، فكأنها قطعة من الماضي السحيق ما زالت موجودة في الحاضر.",
    "Chapter 2, paragraph 40; Chapter 5, paragraph 28"],
  ["3. A world unknown to people and doubted by science",
    "People do not believe that such a place exists, so the explorers travel to find out whether there is truly a lost world waiting beyond the Amazon.",
    "لم يكن الناس يصدقون بوجود مكان كهذا، لذلك سافر المستكشفون ليعرفوا هل يوجد حقاً عالم مفقود وراء الأمازون.",
    "Chapter 3, paragraph 43"],
  ["4. A deeper meaning (an interpretation)",
    "The explorers themselves become cut off when they reach the plateau and cannot leave it. The experience also changes them: they learn to depend on one another, and Malone gains a new understanding of courage.",
    "ينعزل المستكشفون أنفسهم عندما يصلون إلى الهضبة ويعجزون عن مغادرتها. كما تغيّرهم التجربة، فيتعلمون أن يعتمد كل منهم على الآخر، ويفهم مالون الشجاعة فهماً جديداً.",
    "Chapter 4, paragraph 52; Chapter 9, paragraph 35; Chapter 10, paragraph 41"]
];

const MODEL_EN = "The novel is called The Lost World because it is about an isolated plateau in South America, cut off from the rest of the world by high cliffs. Prehistoric life has survived there, while people outside do not believe that such a place exists. The explorers discover this hidden world, and the experience changes them.";
const MODEL_AR = "سُميت الرواية «العالم المفقود» لأنها تدور حول هضبة معزولة في أمريكا الجنوبية تفصلها المنحدرات العالية عن بقية العالم. وقد بقيت فيها كائنات من عصور ما قبل التاريخ، بينما لا يصدق الناس خارجها بوجود مكان كهذا. ويكتشف المستكشفون هذا العالم الخفي، فتغيّرهم التجربة.";

export default function AboutTitle() {
  return (
    <details className="panel author">
      <summary className="section-title"><bdi dir="ltr">Why "The Lost World"?</bdi> — سبب تسمية الرواية</summary>
      <div className="stack author-body">
        {REASONS.map(([title, en, ar, ref]) => (
          <div key={title}>
            <p className="en-ui"><strong>{title}</strong></p>
            <p className="en-ui">{en}</p>
            <p className="section-hint">{ar}</p>
            <p className="en-ui section-hint">Evidence: {ref}</p>
          </div>
        ))}
        <div>
          <p className="en-ui"><strong>Model exam answer</strong></p>
          <p className="en-ui">{MODEL_EN}</p>
          <p className="section-hint">{MODEL_AR}</p>
        </div>
      </div>
    </details>
  );
}
