import type { Metadata } from "next";
import Link from "next/link";
import { Bell, CalendarDays, MailPlus, MessageSquare, Search, SlidersHorizontal } from "lucide-react";
import { CommunicationEditorialVisual, CommunicationHeroVisual } from "./_components/communication-visuals";
import "../../produkts/_components/product-presentation.css";
import "./communication.css";

export const metadata: Metadata = {
  title: "EIVIS Saziņa un paziņojumi | Sarakstes un aktuālā informācija",
  description: "Saziņa starp EIVIS lietotājiem, pārskatāmas sarakstes un paziņojumi par iestādes ikdienā svarīgo vienotā darba vidē.",
};
const capabilities = [
  { icon: MessageSquare, title: "Pārskatāmas sarakstes", description: "Sarunu saraksts un izvēlētās sarakstes saturs vienā darba skatā." },
  { icon: MailPlus, title: "Jauna ziņa", description: "Iespēja sākt saraksti ar iestādes darba vidē pieejamajiem lietotājiem." },
  { icon: Search, title: "Meklēšana", description: "Atrodiet nepieciešamo saraksti vai paziņojumu pēc meklētā teksta." },
  { icon: SlidersHorizontal, title: "Paziņojumu skati", description: "Saņemto, nosūtīto un nelasīto paziņojumu pārskatīšana." },
  { icon: Bell, title: "Lasīšanas statuss", description: "Atšķiriet savus jau lasītos un vēl nelasītos paziņojumus." },
  { icon: CalendarDays, title: "Ar procesiem saistītas ziņas", description: "Sistēmas paziņojumi, piemēram, nodarbību grafika izmaiņu kopsavilkumi." },
];
export default function CommunicationModulePage() {
  return <main className="communication-page">
    <header className="communication-hero"><span className="communication-eyebrow communication-hero__label">Moduļi / Saziņa un paziņojumi</span><h1>Sarunai ir sava vieta.<br />Svarīgajam — savs pārskats.</h1><p>Sazinieties ar iestādes cilvēkiem un sekojiet aktuālajiem paziņojumiem vienotā EIVIS darba vidē. Jautājumi sarakstēs, svarīgas izmaiņas — pārskatāmā paziņojumu sadaļā.</p><div className="communication-actions"><Link scroll={false} href="/kontakti#contact-form" className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><a href="#sazinas-iespejas" className="pill-button pill-button--secondary">Iepazīt iespējas</a></div><CommunicationHeroVisual /></header>
    <section className="communication-intro" id="sazinas-iespejas" aria-labelledby="communication-intro-title"><h2 id="communication-intro-title">Divi saziņas veidi.<br />Viena darba vide.</h2><p>Sarakstes palīdz risināt jautājumus ar cilvēkiem. Paziņojumi ļauj atsevišķi pārskatīt iestādes darba procesos aktuālo informāciju.</p></section>
    <div className="communication-features">
      <section className="communication-feature" aria-labelledby="communication-messages-title"><div className="communication-feature__copy"><span className="communication-eyebrow">Saziņa</span><h2 id="communication-messages-title">Jautājumi un atbildes vienā sarakstē.</h2><p>Izvēlieties saraksti vai sāciet jaunu ziņu. Sarunu saraksts un ziņas saturs ir līdzās, lai nepieciešamo kontekstu būtu vieglāk atrast un turpināt iesākto sarunu.</p><dl><div><dt>Sarunu pārskats</dt><dd>Pieejamās sarakstes, to priekšskatījumi un aktuālās ziņas vienuviet.</dd></div><div><dt>Meklēšana un atlase</dt><dd>Meklēšanas lauks un sarakstu filtrēšanas iespējas palīdz orientēties saziņā.</dd></div><div><dt>Saziņa iestādes vidē</dt><dd>Jautājumi skolēniem, pasniedzējiem vai administrācijai atbilstoši pieejamajām saziņas iespējām.</dd></div></dl></div><CommunicationEditorialVisual kind="messages" /></section>
      <section className="communication-feature" data-reverse="true" aria-labelledby="communication-notifications-title"><div className="communication-feature__copy"><span className="communication-eyebrow">Paziņojumi</span><h2 id="communication-notifications-title">Izmaiņas, kuras ir svarīgi pamanīt.</h2><p>Pārskatiet saņemtos, nosūtītos un nelasītos paziņojumus. Virsraksts, saturs, saņemšanas laiks un nosūtītājs palīdz saprast, ar ko informācija saistīta.</p><dl><div><dt>Saņemtie un nosūtītie</dt><dd>Atsevišķi skati dažādām paziņojumu pārskatīšanas vajadzībām.</dd></div><div><dt>Lasīts vai nelasīts</dt><dd>Skaidrs statuss palīdz atšķirt jau pārskatīto informāciju no vēl neizlasītā.</dd></div><div><dt>Sistēmas aktualitātes</dt><dd>Paziņojumi var ietvert nodarbību grafika izmaiņu kopsavilkumus un citu ar iestādes procesiem saistītu informāciju.</dd></div></dl></div><CommunicationEditorialVisual kind="notifications" /></section>
    </div>
    <section className="communication-capabilities" aria-labelledby="communication-capabilities-title"><div className="communication-section-heading"><h2 id="communication-capabilities-title">Saziņai nepieciešamais. Bez liekas meklēšanas.</h2><p>Svarīgākās darbības sarunām un paziņojumu pārskatīšanai iestādes ikdienā.</p></div><div className="communication-capabilities__grid">{capabilities.map(({ icon: Icon, title, description }) => <div key={title}><Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></div>)}</div></section>
    <section className="communication-context-section" aria-labelledby="communication-context-title"><h2 id="communication-context-title">Informācija tur, kur notiek darbs.</h2><p>EIVIS apvieno saziņu ar iestādes ikdienas darba vidi. Pieejamie lietotāji, paziņojumu veidi un to saistība ar procesiem ir atkarīga no iestādes konfigurācijas.</p><div><span><MessageSquare size={16} aria-hidden="true" />Sarakstes</span><i /><span><Bell size={16} aria-hidden="true" />Paziņojumi</span><i /><span><CalendarDays size={16} aria-hidden="true" />Iestādes ikdiena</span></div></section>
    <section className="product-cta communication-final" aria-labelledby="communication-final-title"><h2 id="communication-final-title">Skaidrāka saziņa sākas ar kopīgu darba vidi.</h2><p>Pārrunāsim jūsu iestādes saziņas un paziņojumu vajadzības, lai izvērtētu piemērotāko EIVIS risinājumu.</p><div className="communication-actions"><Link scroll={false} href="/kontakti#contact-form" className="pill-button pill-button--primary">Pieteikt demonstrāciju</Link><Link href="/produkts/parskats" className="pill-button pill-button--secondary">Iepazīt EIVIS</Link></div></section>
  </main>;
}
