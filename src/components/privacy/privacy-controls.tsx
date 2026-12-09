"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import "./privacy.css";

const STORAGE_KEY = "eivis-privacy-v1";
const UPDATE_EVENT = "eivis:privacy-updated";
const OPEN_EVENT = "eivis:privacy-open";
const RETENTION_DAYS = 180;
let sessionChoice: string | null = null;
type Consent = { version: 1; necessary: true; analytics: false; marketing: false; choice: "necessary" | "all" | "custom"; savedAt: number; expiresAt: number };

function snapshot() {
  if (sessionChoice) return sessionChoice;
  try { return window.localStorage.getItem(STORAGE_KEY) ?? ""; } catch { return ""; }
}
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(UPDATE_EVENT, notify);
  return () => { window.removeEventListener("storage", notify); window.removeEventListener(UPDATE_EVENT, notify); };
}
function parseConsent(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    if (value.version !== 1 || value.necessary !== true || value.analytics !== false || value.marketing !== false || !["necessary", "all", "custom"].includes(value.choice) || !Number.isFinite(value.savedAt) || !Number.isFinite(value.expiresAt) || value.expiresAt <= Date.now()) return null;
    return value;
  } catch { return null; }
}

export function PrivacyChoicesButton({ className = "", children = "Privātuma izvēles" }: { className?: string; children?: ReactNode }) {
  return <button type="button" className={`privacy-choices-trigger ${className}`} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} aria-haspopup="dialog">
    <svg aria-hidden="true" className="site-footer__privacy-icon" viewBox="0 0 30 14" fill="none">
      <rect x=".75" y=".75" width="28.5" height="12.5" rx="6.25" fill="white" stroke="#405D96" strokeWidth="1.5" />
      <path d="M17 .75H23a6.25 6.25 0 0 1 0 12.5H12L17 .75Z" fill="#405D96" />
      <path d="m4.7 7.1 3 2.8 5-5.8" stroke="#405D96" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m20.6 4.7 4.5 4.6m0-4.6-4.5 4.6" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
    </svg>{children}
  </button>;
}

export function PrivacyControls() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const consent = parseConsent(raw);

  function openSettings() {
    opener.current = document.activeElement as HTMLElement;
    setSettingsOpen(true);
  }
  function closeSettings() {
    setSettingsOpen(false);
    requestAnimationFrame(() => { if (opener.current?.isConnected) opener.current.focus(); });
  }
  function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]),a[href],[tabindex='0']"));
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
  function save(choice: Consent["choice"]) {
    const savedAt = Date.now();
    // No optional services are installed. Never record consent for nonexistent trackers.
    const value: Consent = { version: 1, necessary: true, analytics: false, marketing: false, choice, savedAt, expiresAt: savedAt + RETENTION_DAYS * 86400000 };
    const serialized = JSON.stringify(value);
    try { window.localStorage.setItem(STORAGE_KEY, serialized); sessionChoice = null; } catch { sessionChoice = serialized; }
    window.dispatchEvent(new Event(UPDATE_EVENT));
    if (settingsOpen) closeSettings();
  }
  useEffect(() => {
    const open = () => { opener.current = document.activeElement as HTMLElement; setSettingsOpen(true); };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);
  useEffect(() => {
    if (!settingsOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, [settingsOpen]);

  return <>
    {raw !== null && !consent && !settingsOpen && <aside className="privacy-notice" aria-label="Sīkdatņu izvēle">
      <p>Nebūtisku sīkdatņu izmantošanai vajadzīga jūsu piekrišana. <Link href="/juridiski/privatums">Uzzināt vairāk.</Link></p>
      <div className="privacy-notice__actions">
        <button type="button" className="pill-button privacy-button--outline" onClick={openSettings}>Pielāgot</button>
        <button type="button" className="pill-button pill-button--secondary" onClick={() => save("necessary")}>Tikai nepieciešamās</button>
        <button type="button" className="pill-button pill-button--primary" onClick={() => save("all")}>Pieņemt visas</button>
      </div>
    </aside>}
    {settingsOpen && <dialog ref={dialog} className="privacy-dialog" aria-labelledby="privacy-dialog-title" aria-describedby="privacy-dialog-description" onKeyDown={trapFocus} onCancel={event => { event.preventDefault(); closeSettings(); }} onClick={event => { if (event.target === event.currentTarget) closeSettings(); }}>
      <div className="privacy-dialog__surface">
        <header><h2 id="privacy-dialog-title">Privātuma izvēles</h2><button autoFocus type="button" className="privacy-dialog__close" aria-label="Aizvērt privātuma izvēles" onClick={closeSettings}><X size={20} /></button></header>
        <p id="privacy-dialog-description">Šeit varat pārskatīt šīs vietnes sīkdatņu un līdzīgu tehnoloģiju izmantošanu. Izvēli jebkurā laikā var mainīt kājenē.</p>
        <div className="privacy-category"><div><h3>Nepieciešamā glabāšana</h3><p>Saglabā jūsu privātuma izvēli šajā pārlūkā līdz 180 dienām.</p></div><span className="privacy-category__status">Vienmēr aktīva</span></div>
        <div className="privacy-category"><div><h3>Analītika</h3><p>Šajā vietnes versijā analītikas sīkdatnes netiek izmantotas.</p></div><span className="privacy-category__status privacy-category__status--inactive">Nav izmantota</span></div>
        <div className="privacy-category"><div><h3>Reklāma</h3><p>Šajā vietnes versijā reklāmas sīkdatnes un pikseļi nav pievienoti.</p></div><span className="privacy-category__status privacy-category__status--inactive">Nav izmantota</span></div>
        <p className="privacy-dialog__note">Pašlaik visas pieejamās kategorijas ietver tikai nepieciešamo glabāšanu. Analītikas vai reklāmas rīku pievienošanai būs nepieciešama atsevišķa izvēle. <Link href="/juridiski/privatums">Sīkdatņu un privātuma informācija</Link>.</p>
        <div className="privacy-dialog__actions"><button type="button" className="pill-button pill-button--secondary" onClick={() => save("necessary")}>Tikai nepieciešamās</button><button type="button" className="pill-button pill-button--primary" onClick={() => save("custom")}>Saglabāt izvēli</button></div>
      </div>
    </dialog>}
  </>;
}
