import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardList, FileCheck2, Files, FileText, FolderOpen, Paperclip } from "lucide-react";
import { DocumentsEditorialVisual, DocumentsHeroVisual, DocumentToolVisual } from "./_components/documents-visuals";
import "../../produkts/_components/product-presentation.css";
import "./documents.css";

export const metadata: Metadata = {
  title: "EIVIS Dokumenti | Dokumentu pārvaldība un sagatavošana",
  description: "Pārvaldiet iestādes dokumentus EIVIS vidē — rīkojumus, izziņas, iesniegumus, protokolus, failu bibliotēku, dokumentu melnrakstus, PDF un Google Drive pielikumus.",
};
const types = [
  { icon: FileText, title: "Rīkojumi", description: "Iestādes rīkojumu un ar tiem saistītās informācijas pārvaldība." },
  { icon: FileCheck2, title: "Izziņas", description: "Izziņu sagatavošanai un organizēšanai paredzēta dokumentu vide." },
  { icon: ClipboardList, title: "Iesniegumi", description: "Ar iesniegumiem saistītās informācijas un dokumentu pārskatīšana." },
  { icon: Files, title: "Protokoli", description: "Protokolu un saistīto dokumentu sakārtota uzglabāšana." },
  { icon: FolderOpen, title: "Failu bibliotēka", description: "Dokumentu kategorijas, meklēšana un svarīgāko failu atlase." },
  { icon: Paperclip, title: "Pielikumi", description: "Ar dokumentiem saistītie pielikumi un Google Drive™ savienojuma iespējas." },
];
const features = [
  { kind: "library" as const, label: "Failu bibliotēka", title: "Dokumenti, kurus var viegli atrast.", description: "Failu bibliotēka apvieno iestādes dokumentus pārskatāmās kategorijās. Meklēšana, failu saraksti un svarīgāko dokumentu atlase palīdz orientēties ikdienas informācijā.", details: [["Kategorijas", "Organizējiet failus atbilstoši iestādes struktūrai."], ["Meklēšana", "Atrodiet nepieciešamos dokumentus failu bibliotēkā."], ["Man svarīgi", "Atsevišķs skats biežāk izmantotajiem dokumentiem."]] },
  { kind: "editor" as const, label: "Dokumentu sagatavošana", title: "No sagataves līdz gatavam dokumentam.", description: "EIVIS var nodrošināt strukturētu dokumentu sagatavošanas vidi. Piemēram, studiju programmu aprakstus iespējams aizpildīt, saglabāt kā melnrakstus un sagatavot PDF formātā.", details: [["Strukturēta informācija", "Dokumenta dati sakārtoti saprotamos laukos."], ["Melnraksti", "Iespēja saglabāt nepabeigtu dokumentu turpmākam darbam."], ["PDF sagatavošana", "Gatava dokumenta ģenerēšana no ievadītās informācijas atbalstītajos procesos."]] },
  { kind: "drive" as const, label: "Saistītie faili", title: "Pielikumi savienoti ar Google Drive.", description: "EIVIS pielikumu funkcionalitāte ir savienota ar Google Drive, palīdzot izmantot ar dokumentiem saistītos failus iestādes darba vidē.", details: [["Pielikumi", "Ar dokumentiem un procesiem saistītie faili vienotā darba kontekstā."], ["Google Drive", "Savienojums ar ārējo failu pakalpojumu."], ["Esošā darba vide", "Dokumentu informācija pieejama atbilstošajās EIVIS sadaļās."]] },
];
const tools = [
  ["Dokumentu kategorijas", "Failu organizēšana iestādei saprotamā struktūrā."],
  ["Failu meklēšana", "Vienkāršāka orientēšanās dokumentu bibliotēkā."],
  ["Svarīgākie dokumenti", "Biežāk nepieciešamie faili atsevišķā skatā."],
  ["Dokumenta melnraksts", "Darba saglabāšana turpmākai dokumenta sagatavošanai."],
  ["PDF dokuments", "Dokumentu sagatavošana PDF formātā atbalstītajos procesos."],
  ["Google Drive pielikumi", "Ar EIVIS darba vidi saistīto pielikumu izmantošana."],
];
export default function DocumentsModulePage() {
  return <main className="documents-page">
    <header className="documents-hero"><span className="documents-eyebrow documents-hero__label">Moduļi / Dokumenti</span><h1>Dokumenti.<br />Sakārtoti vienā darba vidē.</h1><p>Veidojiet, pārvaldiet un atrodiet iestādes dokumentus vienotā EIVIS vidē. No rīkojumiem un iesniegumiem līdz failu bibliotēkai, dokumentu sagatavošanai un saistītajiem pielikumiem.</p><div className="documents-actions"><Link scroll={false} href="/kontakti#contact-form" className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><a href="#dokumentu-iespejas" className="pill-button pill-button--secondary">Izpētīt iespējas</a></div><DocumentsHeroVisual /></header>
    <section className="documents-types" id="dokumentu-iespejas" aria-labelledby="documents-types-title"><div className="documents-section-heading"><h2 id="documents-types-title">Dokumenti dažādiem iestādes procesiem.</h2><p>Vienota darba vide dažādu dokumentu veidu organizēšanai un pārvaldībai atbilstoši iestādes vajadzībām.</p></div><div className="documents-types__grid">{types.map(({ icon: Icon, title, description }) => <div key={title}><Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></div>)}</div></section>
    <div className="documents-features">{features.map((feature, index) => <section className="documents-feature" data-reverse={index % 2 === 1} key={feature.kind} aria-labelledby={`documents-${feature.kind}-title`}><div className="documents-feature__copy"><span className="documents-eyebrow">{feature.label}</span><h2 id={`documents-${feature.kind}-title`}>{feature.title}</h2><p>{feature.description}</p><dl>{feature.details.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl></div><DocumentsEditorialVisual kind={feature.kind} /></section>)}</div>
    <section className="documents-tools" aria-labelledby="documents-tools-title"><div className="documents-section-heading"><h2 id="documents-tools-title">Praktiski rīki dokumentu ikdienai.</h2><p>No dokumenta atrašanas līdz sagatavošanai un darbam ar pielikumiem — katrai darbībai sava vieta vienotā vidē.</p></div><div className="documents-tools__grid">{tools.map(([title, description], index) => <article key={title}><DocumentToolVisual kind={index} /><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>
    <section className="documents-process" aria-labelledby="documents-process-title"><div className="documents-section-heading"><h2 id="documents-process-title">No informācijas līdz gatavam dokumentam.</h2><p>Strukturēta dokumentu sagatavošana palīdz organizēt informāciju un izmantot to turpmākajā iestādes darbā.</p></div><ol>{[["Informācijas ievade", "Dokumenta lauki un nepieciešamā informācija."], ["Melnraksta saglabāšana", "Iespēja turpināt darbu pirms dokumenta gala sagatavošanas."], ["PDF sagatavošana", "Programmas apraksta sagatavošana PDF formātā."]].map(([title, description], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol><p className="documents-process__note">Šeit attēlots programmas apraksta sagatavošanas process. Pieejamās darbības un dokumentu vide ir atkarīga no iestādes konfigurācijas.</p></section>
    <section className="product-cta documents-final" aria-labelledby="documents-final-title"><h2 id="documents-final-title">Jūsu dokumenti.<br />Viena pārskatāma darba vide.</h2><p>Pārrunāsim jūsu iestādes dokumentu pārvaldības un sagatavošanas vajadzības, lai izvērtētu piemērotāko EIVIS risinājumu.</p><div className="documents-actions"><Link scroll={false} href="/kontakti#contact-form" className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><Link href="/produkts/parskats" className="pill-button pill-button--secondary">Iepazīt EIVIS</Link></div></section><p className="documents-brand-note">Google Drive ir Google LLC preču zīme.</p>
  </main>;
}
