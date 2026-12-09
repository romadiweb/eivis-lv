import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqAccordion } from "./_components/faq-accordion";
import { faqItems } from "./_components/faq-data";
import "../../produkts/_components/product-presentation.css";
import "./faq.css";

export const metadata: Metadata = {
  title: "Biežākie jautājumi par EIVIS | EIVIS",
  description: "Atbildes par EIVIS platformu, individuālu pielāgošanu, integrācijām, drošību, ieviešanu un sadarbības iespējām izglītības iestādēm.",
};

export default function FaqPage() {
  return <main className="faq-page">
    <header className="faq-hero">
      <h1>Biežākie jautājumi</h1>
      <p>Atbildes uz svarīgākajiem jautājumiem par EIVIS iespējām, pielāgošanu, ieviešanu un sadarbību.</p>
    </header>
    <FaqAccordion items={faqItems} />
    <section className="faq-contact" aria-labelledby="faq-contact-title">
      <h2 id="faq-contact-title">Neatradāt atbildi uz savu jautājumu?</h2>
      <p>Pastāstiet, kas jūs interesē, un palīdzēsim noskaidrot, kā EIVIS varētu atbilst jūsu iestādes vajadzībām.</p>
      <Link scroll={false} href="/kontakti#contact-form">Sazināties ar mums <ArrowRight size={16} aria-hidden="true" /></Link>
    </section>
    <section className="product-cta faq-cta" aria-labelledby="faq-cta-title">
      <h2 id="faq-cta-title">Jūsu iestādei ir savas vajadzības. EIVIS pielāgojas tām.</h2>
      <p>Katras iestādes darba procesi ir atšķirīgi. Pārrunāsim, kā EIVIS var palīdzēt organizēt tieši jums nepieciešamo.</p>
      <Link scroll={false} href="/kontakti#contact-form" className="pill-button pill-button--secondary">Pārrunāt savas vajadzības</Link>
    </section>
  </main>;
}
