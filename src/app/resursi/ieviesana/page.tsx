import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Database, GitBranch, Users } from "lucide-react";
import { FaqAccordion } from "../biezakie-jautajumi/_components/faq-accordion";
import { implementationFaq } from "./_components/implementation-faq-data";
import { CollaborationPreview, ImplementationHeroVisual, ImplementationVisual } from "./_components/implementation-visuals";
import "../../produkts/_components/product-presentation.css";
import "../biezakie-jautajumi/faq.css";
import "./implementation.css";

export const metadata: Metadata = {
  title: "EIVIS ieviešana | EIVIS",
  description: "No iestādes vajadzību izpētes līdz pielāgotai un pārbaudītai darba videi. Uzziniet, kā plānojam EIVIS ieviešanu, integrācijas un lietošanas uzsākšanu.",
};
const panels = [
  {title:"Sākam ar jūsu iestādi, nevis gatavu šablonu.",description:"Iepazīstam esošos darba procesus, iesaistītās personas un galvenās vajadzības. Uz šī pamata nosakām nepieciešamo funkcionalitāti, ieviešanas prioritātes un projekta apjomu."},
  {title:"Pielāgojam sistēmu jūsu darba kārtībai.",description:"Veidojam iestādei atbilstošu moduļu struktūru, amatus, piekļuves konfigurāciju un lietotājiem saprotamu terminoloģiju. Nepieciešamie pielāgojumi tiek saskaņoti ar izvēlēto risinājuma apjomu."},
  {title:"Pārbaudām, sagatavojam un ieviešam.",description:"Pirms darba uzsākšanas pārbaudām saskaņoto funkcionalitāti un nepieciešamos procesus. Sagatavojam lietotāju darba vidi un vienojamies par ieviešanas noslēguma un turpmākās sadarbības kārtību."},
];
const scope = ["Moduļi","Amati","Terminoloģija","Darba procesi","Integrācijas","Datu pārnese","Testēšana","Lietotāju sagatavošana","Turpmākā attīstība"];
const considerations = [
  {icon:Database,title:"Integrācijas un dati",description:"Izvērtējam esošās sistēmas, pieejamās saskarnes un datu pārnešanas iespējas, lai plānotu nepieciešamo savienojumu un informācijas aprites risinājumu."},
  {icon:Users,title:"Lietotāju sagatavošana",description:"Lietošanas uzsākšanu plānojam atbilstoši iesaistītajām darbinieku grupām un paredzētajai funkcionalitātei, lai jaunā darba vide būtu saprotama tās lietotājiem."},
  {icon:GitBranch,title:"Attīstība pēc ieviešanas",description:"Arī pēc sākotnējās ieviešanas iespējams izvērtēt jaunus moduļus, pielāgojumus un integrācijas, ja iestādes vajadzības laika gaitā mainās."},
];

export default function ImplementationPage() {
  return <main className="implementation-page">
    <header className="implementation-hero">
      <p className="implementation-eyebrow implementation-hero__label">EIVIS / Ieviešana</p>
      <h1>No pirmās sarunas līdz sistēmai, kas strādā jūsu iestādē.</h1>
      <p className="implementation-hero__description">EIVIS ieviešana sākas ar jūsu iestādes vajadzību un darba procesu izpratni. Kopīgi plānojam risinājumu, pielāgojam nepieciešamo funkcionalitāti, izvērtējam integrācijas un sagatavojam darba vidi ikdienas lietošanai.</p>
      <div className="implementation-actions"><Link scroll={false} className="pill-button pill-button--primary" href="/kontakti#contact-form">Pārrunāt ieviešanu</Link><a className="pill-button pill-button--secondary" href="#ieviesanas-process">Kā notiek ieviešana?</a></div>
      <ImplementationHeroVisual />
    </header>
    <section className="implementation-process" id="ieviesanas-process" aria-labelledby="implementation-process-title">
      <div className="implementation-section-heading"><h2 id="implementation-process-title">Ieviešana, kas sākas ar jūsu vajadzībām.</h2><p>Katras iestādes procesi un prasības atšķiras. Tāpēc EIVIS ieviešana tiek plānota individuāli — no sākotnējās izpētes līdz risinājuma sagatavošanai darbam.</p></div>
      <div className="implementation-panels">{panels.map(({title,description},i)=><article className="implementation-panel" key={title}><div className="implementation-panel__copy"><h3>{title}</h3><p>{description}</p></div><ImplementationVisual kind={i}/></article>)}</div>
    </section>
    <section className="implementation-scope" aria-labelledby="implementation-scope-title"><h2 id="implementation-scope-title">Ieviešanas apjoms — atbilstoši vajadzībām.</h2><ul>{scope.map(label=><li key={label}>{label}</li>)}</ul><p>Konkrēto projekta apjomu un nepieciešamās jomas vienojamies plānošanas laikā.</p></section>
    <section className="implementation-collaboration" aria-labelledby="implementation-collaboration-title"><div className="implementation-collaboration__copy"><p className="implementation-eyebrow">Sadarbības sākums</p><h2 id="implementation-collaboration-title">Vispirms saruna. Tad konkrēts plāns.</h2><p>Pastāstiet par savas iestādes vajadzībām, esošajiem risinājumiem un procesiem, kurus vēlaties uzlabot. Izvērtēsim iespējamo pieeju un nākamos soļus EIVIS ieviešanai.</p><Link scroll={false} className="implementation-text-link" href="/kontakti#contact-form">Nosūtīt sadarbības pieprasījumu <ArrowRight size={15} aria-hidden="true"/></Link></div><CollaborationPreview/></section>
    <section className="implementation-considerations" aria-label="Svarīgākais ieviešanas plānošanā">{considerations.map(({icon:Icon,title,description})=><article key={title}><Icon size={20} aria-hidden="true"/><h2>{title}</h2><p>{description}</p></article>)}</section>
    <section className="implementation-next" aria-labelledby="implementation-next-title"><div><h2 id="implementation-next-title">Jūsu iestāde. Jūsu procesi. Jūsu EIVIS.</h2><p>Ieviešanas pieeju veidojam kopā — atbilstoši jūsu prioritātēm, sistēmām un darba kārtībai.</p><Link scroll={false} className="pill-button pill-button--secondary" href="/kontakti#contact-form">Pārrunāt ieviešanu</Link></div><div className="implementation-next__summary"><h3>Nākamais solis</h3><ol><li>Vajadzību pārrunāšana</li><li>Risinājuma izvērtēšana</li><li>Ieviešanas plāns</li></ol></div></section>
    <section className="implementation-faq" aria-labelledby="implementation-faq-title"><div><h2 id="implementation-faq-title">Jautājumi par ieviešanu</h2></div><div><FaqAccordion items={implementationFaq}/><Link className="implementation-text-link" href="/resursi/biezakie-jautajumi">Skatīt visus biežākos jautājumus <ArrowRight size={15} aria-hidden="true"/></Link></div></section>
    <section className="product-cta implementation-final" aria-labelledby="implementation-final-title"><h2 id="implementation-final-title">Sāksim ar jūsu iestādes vajadzībām.</h2><p>Pastāstiet par saviem darba procesiem un iecerēm. Kopīgi izvērtēsim, kā EIVIS var kļūt par jūsu organizācijas digitālās darba vides pamatu.</p><div className="implementation-actions"><Link scroll={false} className="pill-button pill-button--primary" href="/kontakti#contact-form">Nosūtīt sadarbības pieprasījumu</Link><Link className="pill-button pill-button--secondary" href="/produkts/parskats">Iepazīt EIVIS</Link></div></section>
  </main>;
}
