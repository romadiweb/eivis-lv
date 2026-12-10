import type { Metadata } from "next";
import Link from "next/link";
import { BedDouble, CalendarRange, DoorOpen, ListChecks } from "lucide-react";
import { AccommodationVisual } from "./_components/accommodation-visuals";
import "../../produkts/_components/product-presentation.css";
import "./accommodation.css";

export const metadata: Metadata = {
  title: "EIVIS Kopmītnes un telpas | Istabas un rezervācijas",
  description: "Kopmītņu istabas, rezervācijas un uzturēšanās periodi vienotā EIVIS darba vidē. Pārskatiet personu, grupu, telpu un saistīto maksājuma vienību.",
};
const areas = [
  { icon: BedDouble, title: "Rezervācijas", text: "Persona, grupa, telpa un uzturēšanās periods vienā ierakstā." },
  { icon: DoorOpen, title: "Istabas", text: "Atsevišķa sadaļa darbam ar iestādes istabām." },
  { icon: CalendarRange, title: "Uzņemšanas rezervācijas", text: "Ar uzņemšanu saistīto rezervāciju pārskatīšana savā sadaļā." },
  { icon: ListChecks, title: "Rezervāciju saraksts", text: "Kopīgs saraksts, kurā atrast ikdienas darbam nepieciešamos ierakstus." },
];
export default function AccommodationModulePage() {
  return <main className="accommodation-page">
    <header className="accommodation-hero"><h1>Istabai sava vieta.<br />Rezervācijai — savs pārskats.</h1><p>Pārvaldiet kopmītņu rezervācijas EIVIS darba vidē. Persona, telpa un uzturēšanās periods ir līdzās, lai ikdienas jautājumos būtu vieglāk orientēties.</p><div className="accommodation-actions"><Link href="/kontakti#contact-form" scroll={false} className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><a href="#rezervaciju-parskats" className="pill-button pill-button--secondary">Iepazīt iespējas</a></div><AccommodationVisual kind="hero" /></header>
    <section className="accommodation-intro" id="rezervaciju-parskats"><h2>No istabas līdz rezervācijas ierakstam.</h2><p>Kopmītņu darbam nepieciešamās sadaļas vienuviet — no istabām un uzņemšanas rezervācijām līdz kopējam rezervāciju sarakstam.</p><div className="accommodation-areas">{areas.map(({ icon: Icon, title, text }) => <article key={title}><Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <div className="accommodation-features">
      <section className="accommodation-feature"><div><h2>Rezervācijas konteksts vienā skatā.</h2><p>Rezervāciju tabulā līdzās personai un grupai ir telpas numurs, sākuma un beigu datums, maksājuma vienība un komentārs. Būtiskais par uzturēšanos ir apkopots vienā rindā.</p><dl><div><dt>Persona un grupa</dt><dd>Redziet, ar ko rezervācija ir saistīta.</dd></div><div><dt>Uzturēšanās periods</dt><dd>Skatiet rezervācijas sākuma un beigu datumu.</dd></div><div><dt>Maksājuma vienība un piezīmes</dt><dd>Saglabājiet rezervācijas pārskatā arī tās finansiālo kontekstu un komentāru.</dd></div></dl></div><AccommodationVisual kind="detail" /></section>
      <section className="accommodation-feature" data-reverse="true"><div><h2>Vajadzīgais ieraksts. Bez gara meklējuma.</h2><p>Rezervāciju pārskatā ir meklēšanas lauks, filtrēšanas un lejupielādes darbības, kā arī iespēja pievienot jaunu rezervāciju. Istabas un uzņemšanas rezervācijas ir pieejamas atsevišķās sadaļās.</p><dl><div><dt>Meklēt un atlasīt</dt><dd>Sašauriniet sarakstu, lai pārskatītu vajadzīgo informāciju.</dd></div><div><dt>Darbs ar sarakstu</dt><dd>Rezervāciju pārskatīšana un lejupielādes darbība vienā darba skatā.</dd></div><div><dt>Saistītās sadaļas</dt><dd>Pārejiet uz istabām vai uzņemšanas rezervācijām atbilstoši veicamajam darbam.</dd></div></dl></div><AccommodationVisual kind="search" /></section>
    </div>
    <section className="accommodation-note"><h2>Dažādi uzturēšanās periodi. Vienota uzskaite.</h2><p>Rezervāciju ierakstos var pārskatīt gan īsāku, gan ilgāku uzturēšanos un saistīto maksājuma vienību. Pieejamās darbības un maksājuma vienības ir atkarīgas no iestādes konfigurācijas.</p><div><span>Telpa</span><i /><span>Periods</span><i /><span>Maksājuma vienība</span></div></section>
    <section className="product-cta"><h2>Pārskatāmāks darbs ar kopmītņu rezervācijām.</h2><p>Pārrunāsim jūsu iestādes istabu un rezervāciju pārvaldības vajadzības un parādīsim EIVIS iespējas.</p><div className="accommodation-actions"><Link href="/kontakti#contact-form" scroll={false} className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><Link href="/moduli/finanses" className="pill-button pill-button--secondary">Iepazīt finanšu moduli</Link></div></section>
  </main>;
}
