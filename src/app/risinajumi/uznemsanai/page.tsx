import type { Metadata } from "next";
import Link from "next/link";
import { AdmissionsFeatureVisual, AdmissionsHeroVisual, AdmissionsLifecycle, AdmissionsUseCaseVisual } from "./_components/admissions-visuals";
import "../../produkts/_components/product-presentation.css";
import "./admissions.css";

export const metadata: Metadata = {
  title: "Uzņemšana — EIVIS",
  description: "Pilns uzņemšanas process vienā digitālā plūsmā — no programmas izvēles un pieteikuma līdz apstrādei, lēmumam un uzņemšanas noslēgumam.",
};

const useCases = ["Programmu izvēle", "Pieteikšanās tiešsaistē", "Dokumentu aprite", "Automatizēta apstrāde", "Pieteikuma statuss", "Uzņemšanas noslēgums"];
const features = [
  {label: "Uzņemšanas organizēšana", title: "No programmas līdz atvērtai uzņemšanai.", description: "Uzņemšanas iespējas tiek organizētas atbilstoši iestādes piedāvātajām programmām, izglītības līmenim un studiju formai. Pretendents var atrast sev nepieciešamo informāciju, bet iestāde pārvalda, kad un kādām programmām pieteikšanās ir pieejama."},
  {label: "Elektroniska pieteikšanās", title: "Pieteikums bez liekas papīru aprites.", description: "Pretendents iesniedz nepieciešamo informāciju digitāli, sekojot iestādes noteiktajai pieteikšanās kārtībai. Strukturēta pieteikuma plūsma palīdz apkopot datus un dokumentus tālākai apstrādei bez sadrumstalotas sarakstes un manuālas informācijas pārvietošanas."},
  {label: "Uzņemšanas automatizācija", title: "Process virzās uz priekšu. Bez liekas manuālas koordinēšanas.", description: "EIVIS automatizē uzņemšanas procesa ikdienas darbības, palīdz pārvaldīt pieteikumu statusus un organizēt nepieciešamos nākamos soļus. Iestādes komandai ir pārskatāma darba plūsma, kurā iespējams koncentrēties uz jautājumiem, kam nepieciešama izvērtēšana vai lēmums.", note: "Procesa darbības un nepieciešamie apstiprinājumi tiek pielāgoti iestādes uzņemšanas kārtībai."},
  {label: "Uzņemšanas noslēgums", title: "No pieteikuma līdz skaidram rezultātam.", description: "Pieteikuma virzība, nepieciešamie lēmumi un turpmākie soļi tiek organizēti vienotā procesā. Pretendents saņem saprotamu informāciju par sava pieteikuma statusu, bet iestāde var pārskatāmi noslēgt uzņemšanas ciklu."},
];

export default function AdmissionsSolutionPage() {
  return <main className="admissions-page">
    <header className="admissions-hero">
      <p className="admissions-eyebrow admissions-hero__label">Risinājumi / Uzņemšana</p>
      <h1>Pilns uzņemšanas process.<br className="admissions-hero__break" /> Automatizēts no A līdz Z.</h1>
      <p className="admissions-hero__description">EIVIS apvieno visu uzņemšanas procesu vienā digitālā plūsmā — no programmas izvēles un elektroniska pieteikuma līdz tā apstrādei, statusu pārvaldībai un uzņemšanas noslēgumam. Mazāk manuālu darbību, skaidrāka pieredze pretendentiem un iestādei.</p>
      <div className="admissions-actions"><Link scroll={false} className="pill-button pill-button--primary" href="/kontakti#contact-form">Pieteikt demonstrāciju</Link><a className="pill-button pill-button--secondary" href="#uznemsanas-process">Apskatīt procesu</a></div>
      <AdmissionsHeroVisual />
    </header>
    <section className="admissions-use-cases" id="uznemsanas-process" aria-labelledby="admissions-process-title">
      <div className="admissions-section-heading"><h2 id="admissions-process-title">Viss uzņemšanas process vienā plūsmā.</h2><p>No pirmās intereses par studijām līdz uzņemšanas rezultātam — katrs posms ir daļa no vienota, digitalizēta procesa.</p></div>
      <div className="admissions-use-cases__grid">{useCases.map((title,index)=><article className="admissions-use-case" key={title}><AdmissionsUseCaseVisual kind={index}/><h3>{title}</h3></article>)}</div>
    </section>
    <div className="admissions-features">{features.map(({label,title,description,note},index)=><section className="admissions-feature" data-reverse={index%2===1} aria-labelledby={`admissions-feature-${index}`} key={title}><div className="admissions-feature__copy"><p className="admissions-eyebrow">{label}</p><h2 id={`admissions-feature-${index}`}>{title}</h2><p>{description}</p>{note && <p className="admissions-feature__note">{note}</p>}</div><AdmissionsFeatureVisual kind={index}/></section>)}</div>
    <section className="admissions-lifecycle" aria-labelledby="admissions-lifecycle-title"><div className="admissions-section-heading"><h2 id="admissions-lifecycle-title">Viss uzņemšanas cikls. Viena pārskatāma plūsma.</h2><p>No uzņemšanas publicēšanas un pieteikumu saņemšanas līdz izvērtēšanai, saziņai un rezultātam — posmi savienoti vienotā procesā.</p></div><AdmissionsLifecycle /><div className="admissions-lifecycle__note"><h3>Pielāgots jūsu iestādes uzņemšanas kārtībai.</h3><p>Programmas, pieteikšanās nosacījumi, procesa posmi un nepieciešamie apstiprinājumi tiek organizēti atbilstoši konkrētās iestādes vajadzībām.</p></div></section>
    <section className="product-cta" aria-labelledby="admissions-cta-title"><p className="admissions-eyebrow">EIVIS uzņemšanai</p><h2 id="admissions-cta-title">Uzņemšana var būt vienkāršāka. No sākuma līdz beigām.</h2><p>Parādīsim, kā EIVIS var automatizēt un organizēt uzņemšanas procesu atbilstoši jūsu iestādes programmām, nosacījumiem un darba kārtībai.</p><Link scroll={false} className="pill-button pill-button--primary" href="/kontakti#contact-form">Pārrunāt uzņemšanas procesu</Link></section>
  </main>;
}
