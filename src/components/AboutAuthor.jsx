const FACTS = [
  ["Sir Arthur Conan Doyle was born in Edinburgh, Scotland, on 22 May 1859 and died in Crowborough, England, on 7 July 1930.",
    "وُلد السير آرثر كونان دويل في إدنبرة باسكتلندا في 22 مايو 1859، وتوفي في كروبورو بإنجلترا في 7 يوليو 1930."],
  ["He studied medicine at the University of Edinburgh. During and just after his studies, he worked as a ship's surgeon on voyages to the Arctic and West Africa.",
    "درس الطب في جامعة إدنبرة، وعمل أثناء دراسته وبعدها مباشرة طبيباً على متن سفن في رحلات إلى القطب الشمالي وغرب أفريقيا."],
  ["He is best known for creating Sherlock Holmes, who first appeared in A Study in Scarlet (1887). One of Doyle's professors, Dr Joseph Bell, whose powers of observation were remarkable, inspired the character.",
    "اشتهر بابتكار شخصية شيرلوك هولمز التي ظهرت أول مرة في رواية «دراسة في اللون القرمزي» (1887). وقد استلهمها من أستاذه الدكتور جوزيف بيل صاحب قوة الملاحظة اللافتة."],
  ["He was knighted in 1902, which gave him the title 'Sir'. His services during the South African (Boer) War included work with a field hospital.",
    "مُنح لقب «سير» عام 1902، وكان من خدماته خلال حرب البوير في جنوب أفريقيا عمله في مستشفى ميداني."],
  ["The Lost World was published in 1912. It introduced Professor Challenger, who appeared again in later stories such as The Poison Belt (1913). The novel combines adventure with science fiction.",
    "نُشرت رواية «العالم المفقود» عام 1912، وقدّمت شخصية البروفيسور تشالنجر التي عادت في أعمال لاحقة مثل «الحزام السام» (1913). وتجمع الرواية بين المغامرة والخيال العلمي."]
];

export default function AboutAuthor() {
  return (
    <details className="panel author">
      <summary className="section-title"><bdi dir="ltr">About the Author</bdi> — عن المؤلف</summary>
      <div className="stack author-body">
        {FACTS.map(([en, ar]) => (
          <div key={en}>
            <p className="en-ui">{en}</p>
            <p className="section-hint">{ar}</p>
          </div>
        ))}
      </div>
    </details>
  );
}
