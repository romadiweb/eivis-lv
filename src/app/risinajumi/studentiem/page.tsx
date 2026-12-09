import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardCheck, ClipboardList, FileText, MessageSquare } from "lucide-react";
import { StudentFeatureVisual, StudentHomeVisual } from "./_components/student-visuals";
import "../../produkts/_components/product-presentation.css";
import "./student.css";

export const metadata: Metadata = {
  title: "Studentiem — EIVIS",
  description: "Grafiks, studiju kursi, vērtējumi, apmeklējums un konsultācijas studentam pārskatāmā EIVIS darba vidē.",
};

const features = [
  { label: "Nodarbību ikdiena", title: "Zini, kas notiek šodien. Un kas sekos tālāk.", description: "Nodarbību laiki, telpas, mājasdarbi un pārbaudes darbi pieejami pārskatāmā grafikā. Students var laikus orientēties gaidāmajās nodarbībās un svarīgākajos termiņos." },
  { label: "Studiju kursi", title: "Kursi un vērtējumi pārskatāmā secībā.", description: "Apskatiet savus studiju kursus dažādos akadēmiskajos gados un sekojiet pieejamajiem vērtējumiem. Informācija par kursiem un rezultātiem sakārtota vienuviet." },
  { label: "Apmeklējuma pārskats", title: "Apmeklējums bez minējumiem.", description: "Students var pārskatīt savu apmeklējumu, attaisnotos un neattaisnotos kavējumus, kā arī ar tiem saistīto informāciju. Skaidrs pārskats palīdz laikus pamanīt, kam nepieciešama uzmanība." },
  { label: "Studiju plāna izpilde", title: "Redzi paveikto. Saprotams arī tas, kas vēl priekšā.", description: "Studiju plāna pārskats palīdz saprast, kuri kursi un prasības jau izpildītas un kam vēl nepieciešams vērtējums vai cita akadēmiskā darbība." },
  { label: "Konsultāciju plānošana", title: "Atrodi konsultāciju, kas iederas tavā grafikā.", description: "Pieejamās konsultācijas, pasniedzēji, norises laiki un telpas pārskatāmi vienuviet. Students var redzēt plānotās konsultācijas un pamanīt, ja piedāvātais laiks pārklājas ar nodarbību." },
  { label: "Vērtējumu uzlabošana", title: "Vērtējuma labošana ar skaidru pieteikšanās procesu.", description: "Ja iestādes noteikumi to paredz, students var pieteikties nesekmīga vērtējuma labošanai vai sekmīga vērtējuma uzlabošanai. Pieteikumu izskata priekšmeta pasniedzējs, un turpmākā kārtība ir atkarīga no iestādes nosacījumiem.", note: "Maksas pieteikumiem pēc pasniedzēja apstiprinājuma var būt nepieciešama apmaksa." },
];

const tools = [
  { icon: ClipboardCheck, title: "Testi", description: "Piekļuve studentam paredzētajiem digitālajiem testiem un pārbaudījumiem." },
  { icon: MessageSquare, title: "Saziņa", description: "Ar studijām saistītā saziņa un paziņojumi studentam pieejamā darba vidē." },
  { icon: FileText, title: "Pieteikumi", description: "Iestādes piedāvātās pieteikumu iespējas studiju un administratīvajiem jautājumiem." },
  { icon: ClipboardList, title: "Papildu iespējas", description: "Atbilstoši iestādes konfigurācijai pieejamas arī prakses un aptauju sadaļas." },
];

export default function StudentsSolutionPage() {
  return (
    <main className="student-page">
      <header className="student-hero">
        <p className="student-eyebrow">Risinājumi / Studentiem</p>
        <h1>Studiju ikdiena bez liekas meklēšanas.</h1>
        <p className="student-hero__description">Grafiks, kursi, vērtējumi, mājasdarbi, konsultācijas un studiju progress — studentam pārskatāmā darba vidē, kur svarīgākā informācija ir viegli atrodama.</p>
        <div className="student-hero__actions">
          <Link scroll={false} className="pill-button pill-button--primary" href="/kontakti#contact-form">Pieteikt demonstrāciju</Link>
          <a className="pill-button pill-button--secondary" href="#studenta-iespejas">Iepazīt studenta iespējas</a>
        </div>
        <StudentHomeVisual />
      </header>
      <div className="student-features" id="studenta-iespejas">
        {features.map(({label, title, description, note}, index) => (
          <section className="student-feature" data-reverse={index % 2 === 1} aria-labelledby={`student-feature-${index}`} key={title}>
            <div className="student-feature__copy">
              <p className="student-eyebrow">{label}</p>
              <h2 id={`student-feature-${index}`}>{title}</h2>
              <p>{description}</p>
              {note && <p className="student-feature__note">{note}</p>}
            </div>
            <StudentFeatureVisual kind={index} />
          </section>
        ))}
      </div>
      <section className="student-support" aria-labelledby="student-support-title">
        <h2 id="student-support-title">Arī pārējais nepieciešamais ir pa rokai.</h2>
        <p>Papildu rīki palīdz studentam sazināties ar iestādi, piedalīties pārbaudījumos un kārtot citus studiju jautājumus.</p>
        <div className="student-support__columns">
          {tools.map(({icon: Icon, title, description}) => <div key={title}><Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></div>)}
        </div>
        <p className="student-support__note">Pieejamās sadaļas un procesi tiek pielāgoti katras iestādes vajadzībām.</p>
      </section>
      <section className="product-cta" aria-labelledby="student-cta-title">
        <p className="student-eyebrow">EIVIS studentiem</p>
        <h2 id="student-cta-title">Labāka studiju pieredze sākas ar skaidrību.</h2>
        <p>Uzziniet, kā EIVIS var apvienot studentu grafikus, studiju informāciju, vērtējumus, konsultācijas un citus ikdienas procesus jūsu iestādes vajadzībām pielāgotā darba vidē.</p>
        <Link scroll={false} className="pill-button pill-button--primary" href="/kontakti#contact-form">Pārrunāt savas vajadzības</Link>
      </section>
    </main>
  );
}
