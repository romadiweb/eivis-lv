"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "./faq-data";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return <section className="faq-accordion" aria-label="Jautājumi un atbildes">
    {items.map(({ id, question, answer }) => {
      const open = openId === id;
      return <div className="faq-item" data-open={open} key={id}>
        <h2 className="faq-item__heading">
          <button type="button" className="faq-item__trigger" id={`${id}-trigger`} aria-expanded={open} aria-controls={`${id}-answer`} onClick={() => setOpenId(open ? null : id)}>
            <ChevronDown size={18} aria-hidden="true" />
            <span>{question}</span>
          </button>
        </h2>
        <div className="faq-item__answer" id={`${id}-answer`} aria-labelledby={`${id}-trigger`} aria-hidden={!open} inert={!open}>
          <div className="faq-item__answer-clip"><div className="faq-item__answer-copy"><p>{answer}</p></div></div>
        </div>
      </div>;
    })}
  </section>;
}
