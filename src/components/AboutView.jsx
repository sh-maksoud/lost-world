import ViewIntro from "./ViewIntro.jsx";
import AboutNovel from "./AboutNovel.jsx";
import AboutTitle from "./AboutTitle.jsx";
import AboutAuthor from "./AboutAuthor.jsx";

export default function AboutView() {
  return (
    <section className="stack-lg">
      <ViewIntro
        title="عن الرواية — About the Novel"
        text="المقدمة والشخصيات، وسبب تسمية الرواية، ونبذة عن المؤلف. اضغط على أي عنوان لفتحه."
      />
      <div>
        <AboutNovel />
        <AboutTitle />
        <AboutAuthor />
      </div>
    </section>
  );
}
