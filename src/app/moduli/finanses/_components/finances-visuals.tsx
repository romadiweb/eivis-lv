import Image from "next/image";
import { Banknote, CalendarDays, ChevronDown, ClipboardList, FileText, GraduationCap, Layers, Package, Search, Settings2 } from "lucide-react";
import type { ReactNode } from "react";

function Window({ title, subtitle, children, className = "", brand = false }: { title: string; subtitle?: string; children: ReactNode; className?: string; brand?: boolean }) {
  return <div className={`finances-window ${className}`}><div className="finances-chrome"><span><i /><i /><i /></span><small>EIVIS / Finanses</small></div><div className="finances-window__header">{brand && <Image src="/eivis-logo-full-black.svg" alt="" width={908} height={188} unoptimized />}<div><strong>{title}</strong>{subtitle && <span>{subtitle}</span>}</div><Settings2 /></div>{children}<div className="finances-demo-label">Demonstrācijas dati <span>Konceptuāls darba vides skats</span></div></div>;
}
function Accent({ className = "" }: { className?: string }) {
  return <svg className={`finances-accent ${className}`} viewBox="0 0 300 40" preserveAspectRatio="none" fill="none"><path d="M1 39V8Q1 1 8 1H292Q299 1 299 8V39" pathLength="100" /></svg>;
}
const balanceRows = [
  ["Studiju maksa", "1. semestris", "420,00 €", "Reģistrēts"],
  ["Studiju maksa", "2. semestris", "420,00 €", "Pārskatāms"],
  ["Studiju maksa", "1. semestris", "210,00 €", "Reģistrēts"],
  ["Studiju maksa", "2. semestris", "210,00 €", "Pārskatāms"],
];
export function StudyBalanceVisual({ hero = false }: { hero?: boolean }) {
  return <Window title="Studiju maksu bilance" subtitle="Maksājumu informācijas pārskats" className={`finances-balance${hero ? " finances-balance--hero" : ""}`} brand={hero}>
    <div className="finances-balance__toolbar"><div><small>Mācību gads</small><span>2026./2027.<ChevronDown /></span></div><div><small>Studiju programma</small><span>Visas programmas<ChevronDown /></span></div><div className="finances-balance__search"><Search /><span>Meklēšana</span></div></div>
    <div className="finances-balance__table"><table><thead><tr>{["Maksājuma veids", "Periods", "Summa", "Statuss"].map(label => <th key={label}>{label}</th>)}</tr></thead><tbody>{balanceRows.map(([type, period, amount, status], index) => <tr key={index}><td><span><GraduationCap />{type}</span><small>{period}</small></td><td>{period}</td><td>{amount}</td><td><span className="finances-status" data-tone={index % 2 === 0 ? "green" : "neutral"}>{status}</span></td></tr>)}</tbody></table><Accent className="finances-accent--balance" /></div>
  </Window>;
}
export function FinancesHeroVisual() {
  return <div className="finances-hero-visual" role="img" aria-label="Konceptuāls EIVIS studiju maksu bilances skats ar nepersoniskiem demonstrācijas datiem; summas, filtri un statusi ir ilustratīvi."><Image className="finances-hero-background" src="/images/modules/finances/finances-hero-bg.webp" alt="" fill sizes="(max-width:760px) 100vw,1200px" preload /><div className="finances-hero-ui" aria-hidden="true"><StudyBalanceVisual hero /></div></div>;
}
const units = [["Studiju maksa", "Studiju maksājums"], ["Labošanas maksa", "Mācību process"], ["MTL pirkums", "Iegāde"]];
export function PaymentStructureVisual() {
  return <div className="finances-structure-composition"><Window title="Maksājuma vienības" className="finances-units"><div className="finances-units__labels"><span>Nosaukums</span><span>Kategorija</span></div>{units.map(([name, type]) => <div className="finances-unit-row" key={name}><Layers /><strong>{name}</strong><span>{type}</span></div>)}</Window><div className="finances-structure-connector"><svg viewBox="0 0 400 35" preserveAspectRatio="none" fill="none"><path d="M80 0V12Q80 18 86 18H280Q286 18 286 24V35" /><path className="finances-connection-highlight finances-connection-highlight--structure" d="M80 0V12Q80 18 86 18H280Q286 18 286 24V35" pathLength="100" /></svg></div><div className="finances-template"><div><FileText /><strong>Studiju līguma maksājumu veidne</strong></div><div className="finances-template__fields"><div><span>Veidnes nosaukums</span><strong>Studiju maksājumi</strong></div><div><span>Maksājuma vienība</span><strong>Studiju maksa</strong></div><div><span>Periods</span><strong>1. semestris</strong></div></div><small>Demonstrācijas dati</small></div></div>;
}
export function RelatedPaymentsVisual() {
  return <Window title="Saistītie maksājumi" subtitle="Informācija atbilstoši iestādes procesiem" className="finances-related"><div className="finances-related__body">{[{ icon: ClipboardList, title: "Labošanas maksājums", description: "Saskaņā ar iestādes noteikumiem", context: "Labošanas pieteikums" }, { icon: Package, title: "MTL pirkuma apmaksa", description: "Ar iegādi saistīta maksājuma informācija", context: "Iegādes informācija" }].map(({ icon: Icon, title, description, context }) => <div className="finances-related-item" key={title}><div><Icon /><span><strong>{title}</strong><small>{description}</small></span></div><div className="finances-related-context"><svg viewBox="0 0 300 28" preserveAspectRatio="none" fill="none"><path d="M24 0V10Q24 15 29 15H70Q75 15 75 20V28" /><path className="finances-connection-highlight finances-connection-highlight--related" d="M24 0V10Q24 15 29 15H70Q75 15 75 20V28" pathLength="100" /></svg><span><FileText />{context}</span></div></div>)}</div></Window>;
}
export function FinancesEditorialVisual({ kind }: { kind: "balance" | "structure" | "workflows" }) {
  return <div className={`finances-visual finances-visual--${kind}`} role="img" aria-label={{ balance: "Studiju maksu bilances tabulas demonstrācijas skats", structure: "Maksājuma vienību un studiju līguma maksājumu veidnes konceptuāla saistība", workflows: "Labošanas un MTL pirkumu maksājumi saistībā ar attiecīgajiem iestādes procesiem" }[kind]}><Image className="finances-visual__background" src={`/images/modules/finances/finances-${kind}-bg.webp`} alt="" fill sizes="(max-width:760px) 100vw,(max-width:980px) 90vw,680px" /><div className="finances-visual__foreground" aria-hidden="true">{kind === "balance" ? <StudyBalanceVisual /> : kind === "structure" ? <PaymentStructureVisual /> : <RelatedPaymentsVisual />}</div></div>;
}
export function FinanceCapabilityPreview({ kind }: { kind: number }) {
  return <div className="finances-capability-preview" aria-hidden="true">{kind === 0 ? <div className="finances-mini-units">{["Studiju maksa", "Labošanas maksa"].map(label => <span key={label}><Layers />{label}<small>Maksājuma vienība</small></span>)}</div> : kind === 1 ? <div className="finances-mini-template"><FileText /><strong>Studiju līguma maksājumi</strong><span>Maksājuma vienība</span><div>Studiju maksa</div></div> : kind === 2 ? <div className="finances-mini-balance"><span><CalendarDays />1. semestris</span><div><span>Studiju maksa</span><strong>420,00 €</strong></div><small>Demonstrācijas dati</small></div> : <div className="finances-mini-context">{kind === 3 ? <ClipboardList /> : <Package />}<strong>{kind === 3 ? "Labošanas pieteikums" : "MTL pirkums"}</strong><span><Banknote />Maksājuma informācija</span></div>}</div>;
}
