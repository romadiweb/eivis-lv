import Image from "next/image";
import { Check, FileText, Folder, FolderOpen, FolderPlus, Link2, Paperclip, Plus, Save, Search, Star, Upload } from "lucide-react";
import type { ReactNode } from "react";
const files = ["Programmas apraksts LV.pdf", "Uzņemšanas noteikumi.pdf", "Iesnieguma veidlapa.pdf", "Rīkojuma paraugs.pdf", "Protokola veidlapa.pdf"];
export function DriveLogo({ small = false }: { small?: boolean }) {
  return <div className={`documents-drive-logo${small ? " documents-drive-logo--small" : ""}`}><Image src="/images/modules/documents/google-drive-official.png" alt="" width={128} height={128} unoptimized /></div>;
}
function Accent({ className = "" }: { className?: string }) {
  return <svg className={`documents-accent ${className}`} viewBox="0 0 300 40" preserveAspectRatio="none" fill="none"><path d="M1 39V8Q1 1 8 1H292Q299 1 299 8V39" pathLength="100" /></svg>;
}
function Chrome() {
  return <div className="documents-chrome"><span><i /><i /><i /></span><small>EIVIS / Dokumenti</small></div>;
}
function FileRows({ compact = false }: { compact?: boolean }) {
  return <div className="documents-files">{files.slice(0, compact ? 3 : 5).map((file, index) => <div className={`documents-file${index === 0 ? " documents-file--selected" : ""}`} key={file}><FileText /><div><strong>{file}</strong><small>PDF dokuments</small></div><Star />{index === 0 && <Accent />}</div>)}</div>;
}
export function DocumentsLibraryVisual({ hero = false }: { hero?: boolean }) {
  return <div className={`documents-window documents-library${hero ? " documents-library--hero" : ""}`}><Chrome /><div className="documents-library__toolbar">{hero && <Image className="documents-ui-brand" src="/eivis-logo-full-black.svg" alt="" width={908} height={188} unoptimized />}<strong>Dokumenti</strong><span className="documents-search"><Search />Meklēt visos failos...</span><span className="documents-ui-action"><FolderPlus />Jauna kategorija</span><span className="documents-ui-action documents-ui-action--green"><Upload />Pievienot failu</span></div><div className="documents-library__body"><aside><div className="documents-section-title"><Folder />Kategorijas</div><div className="documents-library__tabs"><span>Visi faili</span><span><Star />Man svarīgi</span></div>{["Programmu apraksti", "Veidlapas", "Iestādes dokumenti"].map((title, index) => <div className={`documents-folder${index === 0 ? " is-selected" : ""}`} key={title}><FolderOpen /><span>{title}</span></div>)}</aside><div className="documents-library__list"><div className="documents-section-title"><FileText />Visi faili<small>PDF</small></div><FileRows compact={!hero} /></div></div></div>;
}
export function DocumentsHeroVisual() {
  return <div className="documents-hero-visual" role="img" aria-label="EIVIS dokumentu bibliotēka ar meklēšanu, kategorijām un PDF failiem; kodēta konceptuāla darba vide."><Image className="documents-hero-rays" src="/images/modules/documents/documents-hero-rays.webp" alt="" fill sizes="(max-width: 760px) 100vw, 1200px" preload /><div className="documents-hero-ui" aria-hidden="true"><DocumentsLibraryVisual hero /></div></div>;
}
export function DocumentEditorVisual() {
  return <div className="documents-window documents-editor"><Chrome /><div className="documents-editor__body"><aside><strong>Programmu saraksts</strong>{["Jūras transports", "Kuģu mehānika", "Kuģu vadīšana"].map((programme, index) => <div key={programme} className={index === 0 ? "is-selected" : ""}><span>{programme}</span><small>Studiju programma</small></div>)}</aside><div className="documents-editor__main"><div className="documents-editor__heading"><span>Melnraksts</span><strong>Programmas apraksts LV</strong><small>Jūras transports</small></div><div className="documents-editor__actions"><span><Save />Saglabāt melnrakstu</span><span><FileText />Ģenerēt un augšupielādēt PDF<Accent className="documents-accent--editor" /></span></div><div className="documents-editor__fields">{[["Dokumenta nosaukums", "Programmas apraksts LV"], ["Valoda", "LV"], ["Studiju programmas nosaukums", "Jūras transports"], ["Izglītības klasifikācijas kods", "33525061"], ["Atbildīgā struktūrvienība", "Izglītības iestāde"]].map(([label, value], index) => <div key={label} data-wide={index === 4}><span>{label}</span><div>{value}</div></div>)}</div></div></div></div>;
}
export function GoogleDriveAttachmentsVisual() {
  return <div className="documents-drive-composition"><div className="documents-window documents-attachment"><Chrome /><div className="documents-attachment__title"><Paperclip /><strong>Pielikumi</strong><Plus /></div>{["Programmas apraksts.pdf", "Iesniegums.pdf", "Pielikums.docx"].map(file => <div className="documents-attachment__file" key={file}><FileText /><div><strong>{file}</strong><small>{file.endsWith("docx") ? "DOCX dokuments" : "PDF dokuments"}</small></div><Check /></div>)}</div><div className="documents-drive-connection"><svg viewBox="0 0 400 85" preserveAspectRatio="none" fill="none"><path d="M200 1V26Q200 34 208 34H284Q292 34 292 42V85" /><path className="documents-connection-highlight" pathLength="100" d="M200 1V26Q200 34 208 34H284Q292 34 292 42V85" /></svg></div><div className="documents-drive-end"><DriveLogo /><span>Google Drive</span></div></div>;
}
export function DocumentsEditorialVisual({ kind }: { kind: "library" | "editor" | "drive" }) {
  const backgrounds = { library: "documents-library-stone", editor: "documents-editor-sage", drive: "documents-drive-silver" };
  return <div className={`documents-visual documents-visual--${kind}`} role="img" aria-label={{ library: "Failu kategoriju un dokumentu saraksta konceptuāls skats", editor: "Programmas apraksta sagatavošanas forma ar melnraksta un PDF darbībām", drive: "Dokumentu pielikumu saikne ar Google Drive, neattēlojot sinhronizācijas procesu" }[kind]}><Image className="documents-visual__background" src={`/images/modules/documents/${backgrounds[kind]}.webp`} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 45vw, 540px" /><div className="documents-visual__foreground" aria-hidden="true">{kind === "library" ? <DocumentsLibraryVisual /> : kind === "editor" ? <DocumentEditorVisual /> : <GoogleDriveAttachmentsVisual />}</div></div>;
}
export function DocumentToolVisual({ kind }: { kind: number }) {
  let content: ReactNode;
  if (kind === 0) content = <div className="documents-tool-folders">{["Programmu apraksti", "Veidlapas", "Iestādes dokumenti"].map((label, index) => <span className={index === 0 ? "is-selected" : ""} key={label}><Folder />{label}</span>)}</div>;
  else if (kind === 1) content = <div className="documents-tool-search"><div><Search />Programmas apraksts</div><span><FileText />Programmas apraksts LV.pdf</span></div>;
  else if (kind === 2) content = <div className="documents-tool-favourite"><FileText /><span>Uzņemšanas noteikumi.pdf<small>Man svarīgi</small></span><Star /></div>;
  else if (kind === 3) content = <div className="documents-tool-draft"><span>Melnraksts</span><strong>Programmas apraksts LV</strong><div><i /><i /></div><small><Save />Saglabāt melnrakstu</small></div>;
  else if (kind === 4) content = <div className="documents-tool-pdf"><FileText /><span>PDF</span><small>Programmas apraksts</small></div>;
  else content = <div className="documents-tool-drive"><span><Paperclip />Pielikumi</span><Link2 /><DriveLogo small /></div>;
  return <div className="documents-tool-visual" aria-hidden="true">{content}</div>;
}
