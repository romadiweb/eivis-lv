import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, Blocks, CircleHelp, ClipboardList, ListChecks, MessagesSquare, PlugZap, Settings2, UserRound, Users, Wrench } from "lucide-react";
import { FaqAccordion } from "../biezakie-jautajumi/_components/faq-accordion";
import { supportFaq } from "./_components/support-faq-data";
import { SupportEditorialVisual, SupportHeroVisual, SupportProductVisual } from "./_components/support-visuals";
import "../../produkts/_components/product-presentation.css";
import "../biezakie-jautajumi/faq.css";
import "./support.css";

export const metadata: Metadata = {
  title: "EIVIS Atbalsts | Palīdzība, uzturēšana un attīstība",
  description: "Uzziniet par EIVIS atbalsta pieeju — palīdzību lietotājiem, tehnisko jautājumu risināšanu, sistēmas uzturēšanu un turpmāku attīstību.",
};
const panels=[
  {title:"Atbildes ikdienas darba jautājumiem.",description:"Ne katram jautājumam nepieciešama sistēmas izmaiņa. Palīdzība darbā ar EIVIS var ietvert funkcionalitātes skaidrošanu, lietošanas jautājumu izvērtēšanu un norādes konkrētiem darba procesiem."},
  {title:"Kad nepieciešams vairāk nekā paskaidrojums.",description:"Tehniskus jautājumus izvērtējam pēc to rakstura un ietekmes uz sistēmas darbību. Tas palīdz noteikt nepieciešamās pārbaudes, iespējamo risinājumu un turpmākās darbības."},
];
const areas=[
  {icon:CircleHelp,title:"Lietošanas jautājumi",description:"Palīdzība izprast pieejamo funkcionalitāti un tās izmantošanu konkrētās darba situācijās."},
  {icon:Wrench,title:"Tehniskas problēmas",description:"Ziņoto kļūdu un neparedzētas darbības izvērtēšana, lai noteiktu nepieciešamos risināšanas soļus."},
  {icon:Settings2,title:"Konfigurācijas jautājumi",description:"Palīdzība ar iestādes konfigurācijas izmaiņu izvērtēšanu un to ietekmi uz darba procesiem."},
  {icon:PlugZap,title:"Integrāciju darbība",description:"Jautājumu izvērtēšana par EIVIS savienojumiem ar citām sistēmām un ar tiem saistītajiem procesiem."},
  {icon:Blocks,title:"Funkcionalitātes izmaiņas",description:"Jaunu vajadzību un esošās funkcionalitātes izmaiņu izvērtēšana turpmākās attīstības plānošanai."},
  {icon:Activity,title:"Uzturēšana",description:"Risinājuma uzturēšanas un nepieciešamo tehnisko darbu organizēšana atbilstoši saskaņotajiem nosacījumiem."},
];
const process=[
  {icon:MessagesSquare,title:"Jautājuma iesniegšana",description:"Iestāde apraksta radušos jautājumu vai problēmu, norādot nepieciešamo kontekstu."},
  {icon:ClipboardList,title:"Sākotnējā izvērtēšana",description:"Tiek precizēta problēmas būtība un nepieciešamā informācija."},
  {icon:ListChecks,title:"Risinājuma noteikšana",description:"Atkarībā no situācijas tiek izvērtēta nepieciešamā palīdzība, labojums vai papildu darbs."},
  {icon:MessagesSquare,title:"Atgriezeniskā saite",description:"Iestāde saņem informāciju par izvērtējumu un saskaņotajām turpmākajām darbībām."},
];
const productRows=[
  {title:"Svarīgākā informācija par sistēmas darbību.",description:"Atbilstoši pieejamajām administrēšanas iespējām EIVIS palīdz pārskatīt sistēmas apmeklējumu un integrāciju darbības statusus. Šāda informācija var palīdzēt savlaicīgi pamanīt jautājumus, kam nepieciešama uzmanība."},
  {title:"Sistēma attīstās kopā ar jūsu vajadzībām.",description:"Ja mainās iestādes procesi vai rodas jaunas prasības, iespējams izvērtēt nepieciešamos pielāgojumus, papildu funkcionalitāti un turpmākās attīstības darbus. Izmaiņu apjoms un īstenošana tiek saskaņota individuāli."},
];
const audiences=[
  {icon:UserRound,title:"Lietotājiem",description:"Jautājumi par EIVIS darba vidi un ikdienas funkcionalitātes izmantošanu."},
  {icon:Settings2,title:"Administratoriem",description:"Jautājumi par konfigurāciju, iestādes procesiem un sistēmas pārvaldības iespējām."},
  {icon:Users,title:"Iestādes atbildīgajiem",description:"Tehnisko jautājumu, izmaiņu un turpmākās sadarbības koordinēšana."},
];

export default function SupportPage() {
  return <main className="support-page">
    <header className="support-hero"><p className="support-eyebrow support-hero__label">EIVIS / Atbalsts</p><h1>Atbalsts, kas turpinās arī pēc ieviešanas.</h1><p className="support-hero__description">Jautājumi, tehniskas problēmas un jaunas vajadzības ir daļa no jebkuras digitālās darba vides. EIVIS atbalsta pieeja palīdz uzturēt risinājumu aktuālu un organizēt nepieciešamās izmaiņas atbilstoši iestādes sadarbības nosacījumiem.</p><div className="support-actions"><Link scroll={false} className="pill-button pill-button--primary" href="/kontakti#contact-form">Sazināties par atbalstu</Link><a className="pill-button pill-button--secondary" href="#atbalsta-iespejas">Uzzināt vairāk</a></div><SupportHeroVisual/></header>
    <section className="support-options" id="atbalsta-iespejas" aria-labelledby="support-options-title"><div className="support-section-heading"><h2 id="support-options-title">Palīdzība tur, kur tā nepieciešama.</h2><p>No lietotāju jautājumiem līdz tehnisku problēmu izvērtēšanai — atbalsta pieeja tiek organizēta atbilstoši iestādes izmantotajam risinājumam un sadarbības kārtībai.</p></div><div className="support-panels">{panels.map(({title,description},i)=><article className="support-panel" key={title}><div className="support-panel__copy"><h3>{title}</h3><p>{description}</p></div><SupportEditorialVisual kind={i}/></article>)}</div></section>
    <section className="support-areas" aria-labelledby="support-areas-title"><div className="support-section-heading"><h2 id="support-areas-title">Atbalsts dažādās situācijās.</h2><p>Atkarībā no iestādes vajadzībām un sadarbības nosacījumiem atbalsta darbs var aptvert gan ikdienas lietošanu, gan tehniskus un funkcionālus jautājumus.</p></div><div className="support-areas__grid">{areas.map(({icon:Icon,title,description})=><article key={title}><Icon size={20} aria-hidden="true"/><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className="support-process" aria-labelledby="support-process-title"><div className="support-section-heading"><h2 id="support-process-title">Skaidrs ceļš no jautājuma līdz nākamajai darbībai.</h2><p>Atbalsta jautājumi tiek izskatīti atbilstoši to saturam un sadarbības kārtībai, lai noteiktu piemērotāko risinājumu.</p></div><ol>{process.map(({icon:Icon,title,description})=><li key={title}><span className="support-process__icon"><Icon aria-hidden="true"/></span><h3>{title}</h3><p>{description}</p></li>)}</ol></section>
    <div className="support-product-rows">{productRows.map(({title,description},i)=><section className="support-product-row" data-reverse={i===1} aria-labelledby={`support-product-${i}`} key={title}><div className="support-product-row__copy"><h2 id={`support-product-${i}`}>{title}</h2><p>{description}</p></div><SupportProductVisual kind={i}/></section>)}</div>
    <section className="support-audiences" aria-labelledby="support-audiences-title"><h2 id="support-audiences-title">Atbalsts dažādām iestādes vajadzībām.</h2><div>{audiences.map(({icon:Icon,title,description})=><article key={title}><Icon size={20} aria-hidden="true"/><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className="support-faq" aria-labelledby="support-faq-title"><h2 id="support-faq-title">Jautājumi par atbalstu</h2><FaqAccordion items={supportFaq}/><Link className="support-text-link" href="/resursi/biezakie-jautajumi">Skatīt visus biežākos jautājumus <ArrowRight size={15} aria-hidden="true"/></Link></section>
    <section className="product-cta support-final" aria-labelledby="support-final-title"><h2 id="support-final-title">Jautājums par EIVIS? Sāksim ar sarunu.</h2><p>Neatkarīgi no tā, vai nepieciešama palīdzība esošā risinājuma izmantošanā vai vēlaties pārrunāt turpmāku attīstību, sazinieties ar mums, lai vienotos par nākamajiem soļiem.</p><div className="support-actions"><Link scroll={false} className="pill-button pill-button--primary" href="/kontakti#contact-form">Sazināties ar EIVIS</Link><Link className="pill-button pill-button--secondary" href="/resursi/biezakie-jautajumi">Biežākie jautājumi</Link></div></section>
  </main>;
}
