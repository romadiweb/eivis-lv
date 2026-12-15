"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";

export function ContactForm({ children }: { children: ReactNode }) {
  const sending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    sending.current = true;
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return <form className="contact-page__form" aria-labelledby="contact-form-title" action="https://formspree.io/f/xbgyyrvn" method="post" onSubmit={submit} aria-busy={status === "sending"}>
    {children}
    <input type="hidden" name="_subject" value="Jauns pieprasījums no EIVIS kontaktformas" />
    <button type="submit" className="pill-button pill-button--primary" disabled={status === "sending"}>{status === "sending" ? "Nosūta…" : "Nosūtīt pieprasījumu"}</button>
    <p className="contact-page__full-field contact-page__form-note">Nosūtot formu, tās saturs tiek nodots EIVIS, izmantojot Formspree. <a href="/juridiski/privatums">Privātuma informācija</a>.</p>
    <div className="contact-page__full-field contact-page__form-status" role="status" aria-live="polite" aria-atomic="true" data-status={status}>
      {status === "success" && "Paldies! Jūsu pieprasījums ir nosūtīts. Sazināsimies ar jums norādītajā e-pastā."}
      {status === "error" && <>Pieprasījumu neizdevās nosūtīt. Jūsu ievadītie dati ir saglabāti formā. Mēģiniet vēlreiz vai rakstiet uz <a href="mailto:info@eivis.lv">info@eivis.lv</a>.</>}
    </div>
  </form>;
}
