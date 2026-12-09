"use client";

import { useEffect } from "react";

export function ContactFormScroll() {
  useEffect(() => {
    let frame = 0;
    function scrollToForm() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = document.getElementById("contact-form");
        if (!target) return;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      });
    }
    function click(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash !== "#contact-form") return;
      event.preventDefault();
      if (location.hash !== url.hash) history.pushState(null, "", url.pathname + url.search + url.hash);
      scrollToForm();
    }
    function hashChanged() { if (location.hash === "#contact-form") scrollToForm(); }
    if (location.hash === "#contact-form") {
      window.scrollTo({ top: 0, behavior: "instant" });
      scrollToForm();
    }
    document.addEventListener("click", click, true);
    window.addEventListener("hashchange", hashChanged);
    return () => { cancelAnimationFrame(frame); document.removeEventListener("click", click, true); window.removeEventListener("hashchange", hashChanged); };
  }, []);
  return null;
}
