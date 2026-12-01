import type { ReactNode } from "react";
import { Bell, BookOpen, Check, ChevronDown, ChevronRight, Circle, CircleCheck, ClipboardCheck, FileCheck2, FileText, FolderOpen, GitBranch, Info, Layers3, ListChecks, Send, Settings2, UserRound } from "lucide-react";

function MiniWindow({children,className=""}: {children:ReactNode;className?:string}) {
  return <div className={`admissions-window ${className}`}>{children}</div>;
}
function Badge({children,tone="neutral"}: {children:ReactNode;tone?:"neutral"|"mint"|"blue"|"amber"}) {
  return <span className={`admissions-badge admissions-badge--${tone}`}>{children}</span>;
}
function WindowTitle({children,icon:Icon=Layers3}: {children:ReactNode;icon?:typeof Layers3}) {
  return <div className="admissions-window__title"><Icon aria-hidden="true"/><strong>{children}</strong><span className="admissions-window__dots"><i/><i/><i/></span></div>;
}
function Field({label,value}: {label:string;value:string}) {
  return <div className="admissions-field"><span>{label}</span><div>{value}<ChevronDown aria-hidden="true"/></div></div>;
}
function ProgrammeSummary() {
  return <div className="admissions-programme-summary"><BookOpen aria-hidden="true"/><div><strong>Kuģu vadītājs</strong><span>Pilna laika · Pamatizglītība</span></div></div>;
}
function DocumentList() {
  return <div className="admissions-documents">{["Izglītības dokuments","Vērtējumu izraksts","Citi pieteikuma dokumenti"].map(title=><div key={title}><FileText aria-hidden="true"/><span>{title}</span><span className="admissions-document-type">PDF</span></div>)}</div>;
}
function Guides({path="M0 100H110V200"}: {path?:string}) {
  return <svg className="admissions-guides" viewBox="0 0 500 500" fill="none" preserveAspectRatio="none" aria-hidden="true"><path d="M65 0V500M435 0V500M0 100H500M0 400H500" stroke="currentColor" strokeDasharray="1 5"/><path d="M60 100h10m-5-5v10M430 400h10m-5-5v10" stroke="currentColor"/><path className="admissions-trace" d={path} stroke="#3777db" pathLength="100"/></svg>;
}
function Journey({hero=false}: {hero?:boolean}) {
  return <ol className={`admissions-journey ${hero?"admissions-journey--hero":""}`}>{(hero?["Programma","Pieteikums","Apstrāde","Lēmums","Uzņemšana"]:["Saņemts","Pārbaudē","Izvērtēšanā","Lēmums"]).map((label,i)=><li data-stage={i===2?"current":i<2?"past":"next"} key={label}><span className="admissions-journey__point">{i<2?<Check aria-hidden="true"/>:<Circle aria-hidden="true"/>}</span><span>{label}</span></li>)}</ol>;
}

export function AdmissionsHeroVisual() {
  return <figure className="admissions-hero-visual" aria-label="Uzņemšanas procesa koncepcija: programmas izvēle, pieteikums, apstrāde, iestādes lēmums un uzņemšana">
    <div className="admissions-hero-visual__stage"><Guides path="M0 100H250V180"/>
      <div className="admissions-hero-visual__side admissions-hero-visual__side--left"><BookOpen/><span>Programmas izvēle</span><strong>Pilna laika</strong><span>Vispārējā pamatizglītība</span></div>
      <MiniWindow className="admissions-hero-visual__main"><WindowTitle>EIVIS Uzņemšana</WindowTitle><div className="admissions-window__body"><small>Programmas izvēle un pieteikšanās</small><h2>Pieteikums studijām</h2><Field label="Studiju forma" value="Pilna laika"/><Field label="Iepriekšējā izglītība" value="Vispārējā pamatizglītība"/><Field label="Programma" value="Kuģu vadītājs"/></div></MiniWindow>
      <MiniWindow className="admissions-hero-visual__status"><div className="admissions-status-icon"><ClipboardCheck/></div><small>Pieteikuma statuss</small><Badge tone="blue">Izskatīšanā</Badge><p>Iestādes izvērtēšana</p></MiniWindow>
    </div><Journey hero/>
  </figure>;
}

function ProgrammeMini() {
  return <MiniWindow className="admissions-case-programme"><div className="admissions-case-programme__top"><BookOpen/><strong>Programmas izvēle</strong></div><Field label="Studiju forma" value="Pilna laika"/><Field label="Izglītības līmenis" value="9. klases"/><div className="admissions-case-programme__selected"><span>Programma</span><strong>Kuģu vadītājs</strong><Check/></div></MiniWindow>;
}
function ApplicationMini() {
  return <MiniWindow className="admissions-case-form"><div className="admissions-mini-step"><span>Pieteikums studijām</span><span>Informācija</span></div><ProgrammeSummary/><div className="admissions-mini-input"><span>Kontaktinformācija</span><i/></div><div className="admissions-mini-input"><span>Izglītības informācija</span><i/></div><div className="admissions-mini-progress"><i/><i/><i/></div></MiniWindow>;
}
function DocumentsMini() {
  return <div className="admissions-case-documents"><div className="admissions-case-documents__folder"><FolderOpen/><span>Ar pieteikumu saistītā informācija</span></div><MiniWindow><div className="admissions-case-programme__top"><strong>Pieteikuma dokumenti</strong></div><DocumentList/></MiniWindow></div>;
}
function AutomationMini() {
  return <MiniWindow className="admissions-case-automation"><div className="admissions-case-programme__top"><GitBranch/><strong>Pieteikuma apstrāde</strong></div><div className="admissions-mini-workflow"><span><CircleCheck/>Pieteikums saņemts</span><span><Settings2/>Darbplūsmas posms</span><span><UserRound/>Nepieciešama izvērtēšana</span></div></MiniWindow>;
}
function StatusMini() {
  return <MiniWindow className="admissions-case-status"><div className="admissions-case-programme__top"><Bell/><strong>Pieteikuma statuss</strong></div><div className="admissions-mini-status-row"><Check/><span>Iesniegts</span></div><div className="admissions-mini-status-row is-current"><Circle/><span>Izskatīšanā</span></div><div className="admissions-mini-message"><Info/><span>Informācija par turpmāko pieteikuma virzību.</span></div></MiniWindow>;
}
function OutcomeMini() {
  return <MiniWindow className="admissions-case-outcome"><div className="admissions-outcome-symbol"><FileCheck2/></div><small>Uzņemšanas noslēgums</small><h3>Pieteikuma kopsavilkums</h3><div><span>Programma</span><strong>Kuģu vadītājs</strong></div><div><span>Rezultāts</span><strong>Iestādes lēmums</strong></div><p>Turpmākie soļi pēc iestādes kārtības</p></MiniWindow>;
}
const miniVisuals=[ProgrammeMini,ApplicationMini,DocumentsMini,AutomationMini,StatusMini,OutcomeMini];
export function AdmissionsUseCaseVisual({kind}: {kind:number}) {
  const Visual=miniVisuals[kind];
  return <div className={`admissions-case-visual admissions-case-visual--${kind}`} role="img" aria-label={["Programmas izvēles piemērs","Elektroniska pieteikuma forma","Ar pieteikumu saistīto dokumentu saraksts","Darbplūsma ar iestādes izvērtēšanas soli","Iesniegta pieteikuma statuss izskatīšanā","Uzņemšanas noslēguma kopsavilkums"][kind]}><Visual/></div>;
}

function AdmissionsProgrammeVisual() {
  return <MiniWindow className="admissions-public"><WindowTitle icon={BookOpen}>Uzņemšana</WindowTitle><div className="admissions-public__breadcrumbs"><span>Sākums</span><ChevronRight/><span>Pilna laika</span><ChevronRight/><span>9. klases</span></div><div className="admissions-public__programme"><small>Programma</small><h3>Kuģu vadītājs</h3><div><Badge>Pilna laika</Badge><span>Vispārējā pamatizglītība</span></div></div><div className="admissions-public__availability"><Info/><p>Šobrīd nav nevienas aktīvas vai plānotas uzņemšanas.</p></div></MiniWindow>;
}
function AdmissionsApplicationVisual() {
  return <><MiniWindow className="admissions-application-form"><WindowTitle icon={FileText}>Jauns pieteikums</WindowTitle><div className="admissions-window__body"><ProgrammeSummary/><div className="admissions-form-section"><span>Kontaktinformācija</span><div className="admissions-form-columns"><div>E-pasts<i/></div><div>Tālrunis<i/></div></div></div><div className="admissions-form-section"><span>Izglītības informācija</span><div className="admissions-form-value">Iepriekšējā izglītība<ChevronDown/></div></div></div></MiniWindow><MiniWindow className="admissions-application-documents"><div className="admissions-case-programme__top"><FolderOpen/><strong>Pieteikuma dokumenti</strong></div><DocumentList/></MiniWindow></>;
}
function AdmissionsAutomationVisual() {
  return <><MiniWindow className="admissions-processing"><WindowTitle icon={GitBranch}>Uzņemšanas process</WindowTitle><div className="admissions-window__body"><div className="admissions-processing__heading"><div><small>Pieteikumu apstrāde</small><h3>Vienota darba plūsma</h3></div><Settings2/></div><Journey/><div className="admissions-processing__application"><div className="admissions-processing__application-title"><FileText/><strong>Pieteikums #001</strong><Badge tone="blue">Izvērtēšanā</Badge></div><ProgrammeSummary/><div className="admissions-processing__next"><UserRound/><div><strong>Nākamā darbība</strong><span>Iestādes izvērtēšana</span></div></div></div><div className="admissions-processing__legend"><span><Settings2/>Procesa automatizācija</span><span><UserRound/>Iestādes lēmumi</span></div></div></MiniWindow></>;
}
function AdmissionsOutcomeVisual() {
  return <><svg className="admissions-outcome-path" viewBox="0 0 500 500" fill="none" aria-hidden="true"><path d="M165 218V270Q165 285 185 285H345V330" stroke="#d5dbe3"/><path className="admissions-trace" d="M165 218V270Q165 285 185 285H345V330" stroke="#3777db" pathLength="100"/></svg><MiniWindow className="admissions-applicant-result"><WindowTitle icon={UserRound}>Mans pieteikums</WindowTitle><div className="admissions-window__body"><ProgrammeSummary/><div className="admissions-result-state"><span>Pieteikuma statuss</span><Badge tone="neutral">Lēmuma posms</Badge></div></div></MiniWindow><MiniWindow className="admissions-institution-result"><WindowTitle icon={ClipboardCheck}>Uzņemšanas rezultāts</WindowTitle><div className="admissions-window__body"><div className="admissions-result-line"><span>Programma</span><strong>Kuģu vadītājs</strong></div><div className="admissions-result-line"><span>Lēmums</span><strong>Iestādes pārziņā</strong></div><div className="admissions-result-next"><ListChecks/><span>Turpmākie soļi pēc iestādes kārtības</span></div></div></MiniWindow></>;
}
const featureVisuals=[AdmissionsProgrammeVisual,AdmissionsApplicationVisual,AdmissionsAutomationVisual,AdmissionsOutcomeVisual];
export function AdmissionsFeatureVisual({kind}: {kind:number}) {
  const Visual=featureVisuals[kind];
  return <figure className={`admissions-feature-visual admissions-feature-visual--${kind}`} aria-label={["Publiskās uzņemšanas piemērs ar programmu Kuģu vadītājs un neaktīvu uzņemšanas periodu","Pieteikuma un dokumentu struktūras koncepcija bez personas datiem","Pieteikumu apstrādes koncepcija ar atsevišķu iestādes izvērtēšanas posmu","Pretendenta un iestādes skatījums uz pieteikuma noslēgumu"][kind]}>{[0,2].includes(kind)&&<Guides/>}<Visual/></figure>;
}

const lifecycle=[
  {icon:BookOpen,title:"Publicēšana",detail:"Programmas un periodi"},
  {icon:Send,title:"Pieteikšanās",detail:"Pretendenta informācija"},
  {icon:Settings2,title:"Apstrāde",detail:"Procesa automatizācija",type:"auto"},
  {icon:ListChecks,title:"Izvērtēšana",detail:"Pēc iestādes nosacījumiem"},
  {icon:UserRound,title:"Lēmums",detail:"Iestādes apstiprinājums",type:"human"},
  {icon:FileCheck2,title:"Noslēgums",detail:"Rezultāts un nākamie soļi"},
];
export function AdmissionsLifecycle() {
  return <ol className="admissions-lifecycle__steps">{lifecycle.map(({icon:Icon,title,detail,type})=><li key={title} data-kind={type}><div className="admissions-lifecycle__icon"><Icon aria-hidden="true"/></div><h3>{title}</h3><p>{detail}</p></li>)}</ol>;
}


