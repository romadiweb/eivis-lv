import Image from "next/image";
import { BookOpen, CalendarDays, Check, ChevronDown, Clock3, FileCheck2, FileText, GitBranch, GraduationCap, ListChecks, MapPin, MessageSquare, Settings2, Users } from "lucide-react";
import type { ReactNode } from "react";

function Window({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return <div className={`academic-window ${className}`}><div className="academic-window__chrome"><span><i /><i /><i /></span><small>EIVIS / Mācību daļa</small></div><div className="academic-window__title"><CalendarDays /><strong>{title}</strong><Settings2 /></div>{children}</div>;
}
function Accent({ variant = "" }: { variant?: string }) {
  return <svg className={`academic-accent ${variant}`} viewBox="0 0 300 40" preserveAspectRatio="none" fill="none"><path d="M1 39V8Q1 1 8 1H292Q299 1 299 8V39" pathLength="100" /></svg>;
}
const groups = ["M-11", "M-12", "S-11", "S-12"];
const lessons = [
  ["Matemātika", "Darbnīcu prakse", "Latviešu valoda", "Informātika"],
  ["Angļu valoda", "Materiālu mācība", "Matemātika", "Latviešu valoda"],
  ["Lietišķā fizika", "Matemātika", "Informātika", "Angļu valoda"],
  ["Informātika", "Angļu valoda", "Jūrniecības pamati", "Matemātika"],
];
function Timetable() {
  return <div className="academic-timetable"><table><thead><tr><th>Laiks</th>{groups.map(group => <th key={group}>{group}</th>)}</tr></thead><tbody>{lessons.map((row, period) => <tr key={period}><th><strong>{period + 1}</strong><span>{["08:30–09:55", "10:05–11:30", "12:00–13:25", "13:35–15:00"][period]}</span></th>{row.map((subject, index) => <td key={index}><div data-tone={(index + period) % 4 === 1 ? "rose" : "mint"}><BookOpen /><strong>{subject}</strong><span><MapPin />{["203", "215", "301A", "114"][index]}</span></div></td>)}</tr>)}</tbody></table><Accent variant="academic-accent--schedule" /></div>;
}
export function AcademicHeroVisual() {
  return <div className="academic-hero-visual" role="img" aria-label="Mācību daļas darba vide ar četru grupu nodarbību grafiku, plānu un grupu pārskatu; nepersoniski paraugdati.">
    <Image className="academic-hero-visual__background" src="/images/solutions/academic-planning-bg.webp" alt="" fill sizes="(max-width: 760px) 100vw, 1100px" preload />
    <div aria-hidden="true" className="academic-hero-visual__composition">
      <div className="academic-hero-support academic-hero-support--plan"><span><BookOpen />Mācību plāns</span><strong>Jūrskola</strong><small>Aktuālais plāns</small>{["Programmas struktūra", "Nodarbību plāns", "Izvēles priekšmeti"].map(label => <div key={label}><Check />{label}</div>)}</div>
      <div className="academic-window academic-hero-window"><div className="academic-app-top"><Image src="/eivis-logo-full-black.svg" alt="" width={908} height={188} unoptimized /><span><GraduationCap />Mācību daļa</span><i /></div><div className="academic-hero-window__head"><h2>Nodarbību grafiks</h2><span><CalendarDays />26. oktobris</span></div><div className="academic-toolbar">{[["Mācību gads", "2026./2027."], ["Studiju veids", "Jūrskola"], ["Grupa", "Visas grupas"], ["Datums", "26.10.2026."]].map(([label, value]) => <div key={label}><small>{label}</small><span>{value}<ChevronDown /></span></div>)}</div><Timetable /><div className="academic-legend"><span><i />Ieplānots</span><span><i />Pārskatāms</span><small>Nodarbības · grupas · telpas</small></div></div>
      <div className="academic-hero-support academic-hero-support--groups"><span><Users />Grupu grafiki</span>{groups.slice(0, 3).map(group => <div key={group}><CalendarDays />{group}<small>Grafiks</small></div>)}</div>
    </div>
  </div>;
}

export function AcademicPlanningVisual() {
  return <Window title="Nodarbību plāns" className="academic-planning-window"><div className="academic-ui-body"><div className="academic-ui-selector"><span><GraduationCap />Jūrskola</span><small>2026./2027.</small></div><div className="academic-version-tabs"><span>Versija 1</span><span className="is-current">Versija 2</span><small>Aktuālais plāns</small></div><div className="academic-plan-label"><span>Nodarbības</span><span>Grupa</span></div>{["Matemātika", "Jūrniecības angļu valoda", "Lietišķā fizika"].map((subject, index) => <div className="academic-plan-row" key={subject}><BookOpen /><div><strong>{subject}</strong><small>Nodarbību plāns</small></div><span>{groups[index]}</span></div>)}<div className="academic-mini-schedule"><span>P</span><span>O</span><span>T</span><span>C</span><span>Pk</span>{Array.from({ length: 10 }, (_, index) => <i key={index} data-filled={index % 3 !== 0} />)}</div><div className="academic-plan-footer"><GitBranch />Plāna versijas<Check /><Accent variant="academic-accent--plan" /></div></div></Window>;
}
export function AcademicProgressVisual() {
  return <div className="academic-progress-composition"><Window title="Mācību procesa pārskats"><div className="academic-ui-body academic-overview-list">{[{ icon: ListChecks, title: "Sekmju pārskats", label: "Pārskats" }, { icon: FileCheck2, title: "Sekmju labošanas pieteikumi", label: "Izskatīšana" }, { icon: FileText, title: "Apelācijas", label: "Iesniegumi" }, { icon: MessageSquare, title: "Sūdzības", label: "Jautājumi" }].map(({ icon: Icon, title, label }) => <div key={title}><Icon /><strong>{title}</strong><span>{label}</span></div>)}</div></Window><div className="academic-request"><div><FileCheck2 /><strong>Iesnieguma izskatīšana</strong></div><div className="academic-request-stages"><svg viewBox="0 0 300 20" preserveAspectRatio="none" fill="none"><path d="M30 10H270" /><path className="academic-request-highlight" d="M30 10H270" pathLength="100" /></svg>{["Saņemts", "Izskatīšanā", "Lēmums"].map((stage, index) => <div key={stage}><i data-active={index === 1}>{index === 0 ? <Check /> : index + 1}</i><span>{stage}</span></div>)}</div><small>Atbilstoši iestādes izskatīšanas kārtībai</small></div></div>;
}
export function AcademicCalendarVisual() {
  return <Window title="Mācību kalendārs" className="academic-calendar-window"><div className="academic-ui-body"><div className="academic-ui-selector"><span><CalendarDays />26.–30. oktobris</span><small>Nedēļa</small></div><div className="academic-week"><div className="academic-week__days">{["P 26", "O 27", "T 28", "C 29", "Pk 30"].map(day => <span key={day}>{day}</span>)}</div><div className="academic-week__grid">{Array.from({ length: 15 }, (_, index) => <div key={index}>{[0, 4, 6, 7, 12].includes(index) && <span data-event={index === 6 ? "consultation" : index === 7 ? "test" : "lesson"}><strong>{index === 6 ? "Konsultācija" : index === 7 ? "Pārbaudes darbs" : "Nodarbība"}</strong><small>{index === 6 ? "15:00" : "10:05"}</small></span>}</div>)}<Accent variant="academic-accent--calendar" /></div></div><div className="academic-event"><div><CalendarDays /><strong>Konsultācija</strong></div><dl><div><dt>Datums</dt><dd>27. oktobris</dd></div><div><dt><Clock3 />Laiks</dt><dd>15:00–16:00</dd></div><div><dt><MapPin />Telpa</dt><dd>203</dd></div></dl></div><div className="academic-calendar-legend"><span>Nodarbība</span><span>Konsultācija</span><span>Pārbaudes darbs</span></div></div></Window>;
}

export function AcademicEditorialVisual({ kind }: { kind: "planning" | "progress" | "workflow" }) {
  const labels = { planning: "Nodarbību plānošana ar plāna versijām", progress: "Sekmju, labošanas pieteikumu, apelāciju un sūdzību pārskats", workflow: "Konsultāciju un pārbaudes darbu kalendārs" };
  return <div className={`academic-visual academic-visual--${kind}`} role="img" aria-label={`${labels[kind]}; konceptuāla EIVIS darba vide ar nepersoniskiem paraugdatiem.`}><Image className="academic-visual__background" src={`/images/solutions/academic-${kind}-bg.webp`} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 45vw, 540px" /><div className="academic-visual__foreground" aria-hidden="true">{kind === "planning" ? <AcademicPlanningVisual /> : kind === "progress" ? <AcademicProgressVisual /> : <AcademicCalendarVisual />}</div></div>;
}
