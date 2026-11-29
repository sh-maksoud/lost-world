const INTRO = [
  ["The Lost World is an adventure novel.", "«العالم المفقود» رواية مغامرات."],
  ["It was written by the famous British author, Sir Arthur Conan Doyle.", "كتبها المؤلف البريطاني الشهير السير آرثر كونان دويل."],
  ["He is best known for creating the legendary detective, Sherlock Holmes.", "اشتهر بابتكار المحقق الأسطوري شيرلوك هولمز."],
  ["The novel was published in 1912.", "نُشرت الرواية عام 1912."],
  ["The story takes place in a remote area of the Amazon rainforest in South America.", "تدور أحداث القصة في منطقة نائية من غابة الأمازون المطيرة في أمريكا الجنوبية."],
  ["The heroes travel to a high, isolated plateau (a flat mountain top) that is very difficult to reach.", "يسافر الأبطال إلى هضبة مرتفعة ومعزولة (قمة جبل مسطحة) يصعب جداً الوصول إليها."],
  ["The explorers want to prove that a \"lost world\" really exists. In this lost world, prehistoric creatures, like dinosaurs, are still alive today.", "يريد المستكشفون إثبات أن «العالم المفقود» موجود حقاً. وفيه ما زالت كائنات ما قبل التاريخ، مثل الديناصورات، حية حتى اليوم."],
  ["Their journey is full of danger, mystery, and amazing discoveries.", "رحلتهم مليئة بالخطر والغموض والاكتشافات المذهلة."]
];

const CHARACTERS = [
  ["Edward (Ned) Malone", "إدوارد (نيد) مالون",
    "A young and enthusiastic reporter for the Daily Gazette newspaper. He volunteers for the dangerous expedition to impress the woman he loves, Gladys Hungerton, who wants to marry a man of adventure and bravery. He is the narrator of the story.",
    "صحفي شاب متحمس في جريدة «ديلي غازيت». يتطوع للرحلة الخطرة ليُبهر المرأة التي يحبها، جلاديس هنجرتون، التي تريد الزواج من رجل مغامر وشجاع. وهو راوي القصة."],
  ["Professor George Edward Challenger", "البروفيسور جورج إدوارد تشالنجر",
    "An eccentric, brilliant, and aggressive scientist. He claims that prehistoric creatures still live in South America, and he secretly travels to Brazil to guide the expedition himself. He is a controversial figure who often clashes with other scientists.",
    "عالم غريب الأطوار، عبقري وعدواني. يقول إن كائنات ما قبل التاريخ ما زالت تعيش في أمريكا الجنوبية، ويسافر سراً إلى البرازيل ليقود البعثة بنفسه. وهو شخصية مثيرة للجدل تتصادم كثيراً مع العلماء الآخرين."],
  ["Professor Summerlee", "البروفيسور سمرلي",
    "A skeptical and elderly scientist. He challenges Challenger to provide proof that can be tested, and agrees to join the expedition to check the claims himself. He represents the voice of scientific doubt.",
    "عالم مسن متشكك. يطالب تشالنجر بدليل يمكن اختباره، ويوافق على الانضمام إلى البعثة للتحقق من ادعاءاته بنفسه. ويمثل صوت الشك العلمي."],
  ["Lord John Roxton", "اللورد جون روكستون",
    "A brave and experienced explorer, sportsman, and hunter. He knows the Amazon well and has a strong sense of justice: he once helped local workers who were forced to work under terrible conditions by a rubber-trading group led by Pedro Lopez. He is the expedition's skilled fighter and guide.",
    "مستكشف ورياضي وصياد شجاع صاحب خبرة. يعرف الأمازون جيداً ولديه إحساس قوي بالعدالة، فقد ساعد من قبل عمالاً محليين أجبرتهم جماعة لتجارة المطاط يقودها بيدرو لوبيز على العمل في ظروف قاسية. وهو مقاتل البعثة الماهر ومرشدها."],
  ["Gladys Hungerton", "جلاديس هنجرتون",
    "The woman Malone loves. She rejects his first proposal because he hasn't proven his bravery through great adventures. She is the main reason why Malone decides to join the expedition.",
    "المرأة التي يحبها مالون. ترفض طلبه الأول للزواج لأنه لم يثبت شجاعته بمغامرات عظيمة. وهي السبب الرئيسي في قراره الانضمام إلى البعثة."],
  ["Zambo", "زامبو",
    "A huge, cheerful man who is strong, loyal, and practical. He is hired at Para, stays faithfully below the plateau, helps send supplies to the explorers, and greets them with a rescue party when they escape.",
    "رجل ضخم مرح، قوي ومخلص وعملي. يُستأجر في بارا، ويبقى مخلصاً أسفل الهضبة، ويساعد في إرسال الإمدادات إلى المستكشفين، ويستقبلهم بفريق إنقاذ عند هروبهم."]
];

export default function AboutNovel() {
  return (
    <details className="panel author">
      <summary className="section-title"><bdi dir="ltr">Introduction & Characters</bdi> — المقدمة والشخصيات</summary>
      <div className="stack author-body">
        <p className="en-ui"><strong>Introduction</strong></p>
        {INTRO.map(([en, ar]) => (
          <div key={en}>
            <p className="en-ui">{en}</p>
            <p className="section-hint">{ar}</p>
          </div>
        ))}
        <p className="en-ui"><strong>Main Characters</strong></p>
        {CHARACTERS.map(([name, nameAr, en, ar]) => (
          <div key={name}>
            <p className="en-ui"><strong>{name}</strong></p>
            <p><strong>{nameAr}</strong></p>
            <p className="en-ui">{en}</p>
            <p className="section-hint">{ar}</p>
          </div>
        ))}
      </div>
    </details>
  );
}
