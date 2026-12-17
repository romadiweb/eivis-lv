import type { Metadata } from "next";
import Link from "next/link";
import { Bell, BriefcaseBusiness, MessageSquare } from "lucide-react";
import { ParentVisual } from "./_components/parent-visuals";
import "../../produkts/_components/product-presentation.css";
import "./parents.css";

export const metadata: Metadata = {
  title: "Vecākiem — EIVIS | Sekmes, apmeklējums un grafiks",
  description: "Vecāku portālā sekojiet piesaistītā izglītojamā sekmēm, apmeklējumam un nodarbību grafikam. Saziņa un paziņojumi vienotā EIVIS vidē.",
};
const features = [
  { kind: "grades" as const, title: "Redziet rezultātus. Pamaniet, kam pievērst uzmanību.", text: "Sekmju skatā ir jaunākie vērtējumi, priekšmeti un gala atzīmes. Kopsavilkums palīdz pārskatīt vidējo atzīmi, reģistrētos vērtējumus un tos, kuriem nepieciešama uzmanība.", details: ["Jaunākie vērtējumi ar datumu un saistīto darbu.", "Priekšmetu pārskats un pieejamās gala atzīmes.", "Vienuviet arī informācija par neiegūtiem vērtējumiem."] },
  { kind: "attendance" as const, title: "Apmeklējums ar saprotamu kontekstu.", text: "Pārskatiet apmeklētās nodarbības un kavējumus. Attaisnotie un neattaisnotie kavējumi ir nodalīti, savukārt ierakstos redzams datums un priekšmets.", details: ["Kopējais apmeklējuma pārskats.", "Atsevišķs neattaisnoto kavējumu saraksts.", "Visi kavējumi vienotā sarakstā."] },
  { kind: "schedule" as const, title: "Ziniet, kā izskatās mācību diena.", text: "Nedēļas grafikā pārskatiet plānotās nodarbības un konsultācijas. Laiks, telpa un pievienotā tēma palīdz orientēties izglītojamā mācību ikdienā.", details: ["Nodarbības sakārtotas pa dienām.", "Norises laiks un telpa pie katra ieraksta.", "Pieejama arī nodarbībai pievienotā informācija."] },
];
export default function ParentsSolutionPage() {
  return <main className="parents-page">
    <header className="parents-hero"><h1>Tuvāk mācību ikdienai.<br />Ar skaidru pārskatu.</h1><p>Sekmes, apmeklējums un nodarbību grafiks — vecākiem pieejamā EIVIS portālā. Svarīgākā informācija par piesaistīto izglītojamo vienuviet, lai saruna par mācībām sāktos ar sapratni.</p><div className="parents-actions"><Link href="/kontakti#contact-form" scroll={false} className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><a href="#vecaku-iespejas" className="pill-button pill-button--secondary">Iepazīt vecāku portālu</a></div><ParentVisual kind="overview" /></header>
    <section className="parents-intro" id="vecaku-iespejas"><h2>Svarīgākais par mācībām.<br />Vienā vecāku portālā.</h2><p>No kopējā pārskata līdz konkrētai atzīmei vai nodarbībai. Vecāki var sekot iestādes reģistrētajai informācijai sev pieejamajā portālā.</p></section>
    <div className="parents-features">{features.map(({ kind, title, text, details }, index) => <section key={kind} className="parents-feature" data-reverse={index % 2 === 1}><div className="parents-feature__copy"><h2>{title}</h2><p>{text}</p><ul>{details.map(detail => <li key={detail}>{detail}</li>)}</ul></div><ParentVisual kind={kind} /></section>)}</div>
    <section className="parents-connection"><div><h2>Arī saziņai ir sava vieta.</h2><p>Jautājumus risiniet saziņas sadaļā un pārskatiet iestādes paziņojumus atsevišķi no mācību datiem. Ja nepieciešams, portālā pieejama arī prakses informācija.</p></div><dl><div><dt><MessageSquare size={19} aria-hidden="true" />Saziņa</dt><dd>Pieejamo sarakstu pārskatīšana un jaunas ziņas izveide.</dd></div><div><dt><Bell size={19} aria-hidden="true" />Paziņojumi</dt><dd>Vecāku portālā saņemtā aktuālā informācija.</dd></div><div><dt><BriefcaseBusiness size={19} aria-hidden="true" />Prakse</dt><dd>Ar izglītojamā praksi saistītā pieejamā informācija.</dd></div></dl></section>
    <section className="parents-access"><h2>Informācija par jums piesaistīto izglītojamo.</h2><p>Vecāku portāla izmantošanai iestāde piesaista kontaktpersonu izglītojamajam. Pieejamās sadaļas un tajās redzamā informācija ir atkarīga no iestādes iestatījumiem un reģistrētajiem datiem.</p></section>
    <section className="product-cta"><h2>Palīdziet vecākiem būt informētiem.</h2><p>Parādīsim, kā EIVIS vecāku portāls var papildināt jūsu iestādes mācību un saziņas procesus.</p><div className="parents-actions"><Link href="/kontakti#contact-form" scroll={false} className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><Link href="/risinajumi/studentiem" className="pill-button pill-button--secondary">Iepazīt studenta vidi</Link></div></section>
  </main>;
}
