import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, ClipboardCheck, GitBranch } from "lucide-react";
import { FaqAccordion } from "../../resursi/biezakie-jautajumi/_components/faq-accordion";
import { AcademicEditorialVisual, AcademicHeroVisual } from "./_components/academic-visuals";
import "../../produkts/_components/product-presentation.css";
import "../../resursi/biezakie-jautajumi/faq.css";
import "./academic.css";

export const metadata: Metadata = {
  title: "EIVIS mācību daļai | Mācību plānošana un pārraudzība",
  description: "EIVIS palīdz mācību daļai organizēt programmas, grupu grafikus, nodarbību plānus, sekmju pārraudzību un ar mācību procesu saistītos iesniegumus.",
};
const benefits = [
  { icon: CalendarDays, title: "Saskaņota plānošana", description: "Programmas, grupu grafiki un nodarbību informācija savstarpēji saistītā darba vidē." },
  { icon: ClipboardCheck, title: "Pārskatāms mācību process", description: "Sekmju, pārbaudes darbu un citu akadēmisko jautājumu pārraudzība vienuviet." },
  { icon: GitBranch, title: "Skaidra procesu virzība", description: "Sekmju labošanas, apelāciju un saistīto iesniegumu izskatīšana organizētā procesā." },
];
const features = [
  { kind: "planning" as const, label: "Mācību plānošana", title: "No programmas līdz gatavam nodarbību plānam.", description: "Apvienojiet studiju programmu, grupu un nodarbību plānošanu vienotā darba vidē. Mācību daļa var organizēt plānošanai nepieciešamo informāciju, pārskatīt grafikus un strādāt ar plāna versijām.", details: [["Programmas un grupas", "Vienots pamats mācību procesa organizēšanai."], ["Nodarbības un pasniedzēji", "Saistīta informācija par mācību procesa norisi."], ["Plāna versijas", "Iespēja strādāt ar plānošanas versijām atbilstoši iestādes darba kārtībai."]], note: "Plānošanas vide var ietvert arī izvēles priekšmetu organizēšanu atbilstoši iestādes mācību procesa kārtībai." },
  { kind: "progress" as const, label: "Akadēmiskā pārraudzība", title: "Svarīgākie mācību rezultāti — pārskatāmi.", description: "Sekmju pārraudzība palīdz mācību daļai iegūt kopēju priekšstatu par mācību procesa rezultātiem, pamanīt jautājumus, kam nepieciešama uzmanība, un koordinēt turpmākās darbības.", details: [["Sekmes", "Pārskatāma informācija par mācību rezultātiem."], ["Sekmju labošana", "Ar vērtējumu labošanu saistīto procesu pārraudzība."], ["Apelācijas un sūdzības", "Iesniegumu un izskatāmo jautājumu organizēšana."]] },
  { kind: "workflow" as const, label: "Mācību kalendārs", title: "Konsultācijas un pārbaudes darbi vienotā plānošanā.", description: "Organizējiet informāciju par konsultāciju grafikiem un pārbaudes darbiem, lai mācību procesa norise būtu pārskatāmāka gan mācību daļai, gan iesaistītajiem pasniedzējiem.", details: [["Konsultāciju grafiki", "Pārskatāma informācija par plānotajām konsultācijām."], ["Pārbaudes darbi", "Vienota informācija par mācību procesā paredzētajiem pārbaudes darbiem."], ["Izmaiņu koordinēšana", "Saistītās informācijas pārskatīšana, mainoties mācību plāniem."]] },
];
const cycle = [["Plānošana", "Programmas, grupas un nodarbību plāni."], ["Grafiki", "Nodarbību, pasniedzēju un konsultāciju organizēšana."], ["Pārraudzība", "Sekmes un pārbaudes darbu informācija."], ["Izskatīšana", "Sekmju labošana, apelācijas un saistītie iesniegumi."]];
const faq = [
  { id: "academic-groups", question: "Vai EIVIS var izmantot dažādu grupu nodarbību plānošanai?", answer: "EIVIS mācību plānošanas vide ietver grupu grafikus, nodarbības un citus savstarpēji saistītus plānošanas datus. Konkrētā konfigurācija tiek pielāgota iestādes darba organizācijai." },
  { id: "academic-versions", question: "Vai iespējams strādāt ar nodarbību plāna versijām?", answer: "EIVIS mācību plānošanā ir paredzēta plāna versiju sadaļa. Tās izmantošanas kārtība un konkrētās iespējas ir atkarīgas no iestādes konfigurācijas." },
  { id: "academic-corrections", question: "Vai mācību daļa var pārraudzīt sekmju labošanas procesus?", answer: "EIVIS mācību daļas funkcionalitātē ir paredzētas sekmju labošanas un apelāciju sadaļas. Konkrētā iesniegumu izskatīšanas kārtība tiek organizēta atbilstoši iestādes noteikumiem." },
  { id: "academic-customization", question: "Vai EIVIS iespējams pielāgot mūsu iestādes mācību procesam?", answer: "Jā. EIVIS risinājums tiek pielāgots konkrētās iestādes vajadzībām, tostarp nepieciešamajām sadaļām, amatiem, terminoloģijai un darba procesu organizācijai." },
];
export default function AcademicDepartmentPage() {
  return <main className="academic-page">
    <header className="academic-hero"><span className="academic-eyebrow academic-hero__label">Risinājumi / Mācību daļai</span><h1>Mācību process.<br />Vienā pārskatāmā sistēmā.</h1><p>Plānojiet nodarbības, koordinējiet grupu grafikus un pārraugiet mācību procesa norisi vienotā EIVIS darba vidē. No studiju plānošanas līdz sekmēm un iesniegumu izskatīšanai.</p><div className="academic-actions"><Link scroll={false} href="/kontakti#contact-form" className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><a href="#macibu-dalas-iespejas" className="pill-button pill-button--secondary">Iepazīt iespējas</a></div><AcademicHeroVisual /></header>
    <section className="academic-benefits" id="macibu-dalas-iespejas" aria-labelledby="academic-benefits-title"><div className="academic-section-heading"><h2 id="academic-benefits-title">Vairāk pārskatāmības ikdienas plānošanā.</h2><p>Vienota informācija palīdz mācību daļai koordinēt nodarbības, pārraudzīt procesus un pieņemt lēmumus, balstoties uz aktuālajiem datiem.</p></div><div className="academic-benefits__grid">{benefits.map(({ icon: Icon, title, description }) => <div key={title}><Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></div>)}</div></section>
    <div className="academic-features">{features.map((feature, index) => <section className="academic-feature" data-reverse={index % 2 === 1} key={feature.kind} aria-labelledby={`academic-feature-${feature.kind}`}><div className="academic-feature__copy"><span className="academic-eyebrow">{feature.label}</span><h2 id={`academic-feature-${feature.kind}`}>{feature.title}</h2><p>{feature.description}</p><dl>{feature.details.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>{feature.note && <p className="academic-feature__note">{feature.note}</p>}</div><AcademicEditorialVisual kind={feature.kind} /></section>)}</div>
    <section className="academic-cycle" aria-labelledby="academic-cycle-title"><div className="academic-section-heading"><h2 id="academic-cycle-title">No plānošanas līdz mācību procesa izvērtēšanai.</h2><p>EIVIS palīdz organizēt savstarpēji saistītus mācību daļas darba posmus vienotā digitālā vidē.</p></div><ol>{cycle.map(([title, description], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol></section>
    <section className="academic-faq" aria-labelledby="academic-faq-title"><h2 id="academic-faq-title">Jautājumi par mācību daļas darbu EIVIS.</h2><FaqAccordion items={faq} /></section>
    <section className="product-cta academic-final" aria-labelledby="academic-final-title"><h2 id="academic-final-title">Mācību daļas darbs var būt pārskatāmāks.</h2><p>Pārrunāsim jūsu iestādes mācību plānošanas un pārraudzības vajadzības, lai izvērtētu piemērotāko EIVIS risinājumu.</p><div className="academic-actions"><Link scroll={false} href="/kontakti#contact-form" className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><Link href="/produkts/parskats" className="pill-button pill-button--secondary">Iepazīt EIVIS</Link></div></section>
  </main>;
}
