import type { ReactNode } from "react";
import Image from "next/image";
import { Check, CheckCircle2, ChevronDown, Circle, ClipboardCheck, FileText, GitBranch, Info, Layers3, ListChecks, Settings2, Users } from "lucide-react";

function MiniWindow({children,className=""}: {children:ReactNode;className?:string}) {
  return <div className={`implementation-window ${className}`}>{children}</div>;
}
function WindowTitle({children,icon:Icon=Layers3}: {children:ReactNode;icon?:typeof Layers3}) {
  return <div className="implementation-window__title"><Icon/><strong>{children}</strong><span className="implementation-window__dots"><i/><i/><i/></span></div>;
}
function Badge({children,tone="neutral"}: {children:ReactNode;tone?:"neutral"|"blue"|"mint"}) {
  return <span className={`implementation-badge implementation-badge--${tone}`}>{children}</span>;
}
function Trace({path="M1 49V6Q1 1 6 1H90"}: {path?:string}) {
  return <svg className="implementation-trace" viewBox="0 0 300 50" fill="none" preserveAspectRatio="none"><path d={path} pathLength="100"/></svg>;
}
function Guides() {
  return <svg className="implementation-guides" viewBox="0 0 1100 500" preserveAspectRatio="none" fill="none"><path d="M100 0V500M1000 0V500M0 70H1100M0 430H1100" stroke="currentColor" strokeDasharray="1 5"/><path d="M95 70h10m-5-5v10M995 430h10m-5-5v10" stroke="currentColor"/></svg>;
}
const stages=[
  {title:"Vajadzību izpēte",detail:"Procesi un prioritātes"},
  {title:"Risinājuma plānošana",detail:"Saskaņots projekta apjoms"},
  {title:"Konfigurācija un pielāgošana",detail:"Iestādei atbilstoša darba vide"},
  {title:"Integrācijas un dati",detail:"Iespēju izvērtēšana"},
  {title:"Pārbaude un sagatavošana",detail:"Saskaņotā risinājuma pārbaude"},
  {title:"Darba uzsākšana",detail:"Sagatavošana ikdienas lietošanai"},
];
export function ImplementationHeroVisual() {
  return <figure className="implementation-workspace" role="img" aria-label="Ieviešanas plāna piemērs ar sešiem posmiem un iestādes pielāgošanas jomām"><div className="implementation-workspace__scene" aria-hidden="true"><Guides/><MiniWindow className="implementation-workspace__window"><div className="implementation-workspace__toolbar"><Image src="/eivis-logo-full-black.svg" width={908} height={188} alt="" unoptimized/><span>EIVIS ieviešanas plāns</span><Badge tone="blue">Iestādes projekts</Badge></div><div className="implementation-workspace__body"><div className="implementation-workspace__plan"><div className="implementation-workspace__intro"><small>Iestādes darba vides sagatavošana</small><h2>Ieviešanas posmi</h2></div><div className="implementation-workspace__stages">{stages.map(({title,detail},i)=><div className={i===2?"is-selected":""} key={title}><span className={`implementation-stage-marker ${i<2?"is-done":""}`}>{i<2?<Check/>:<Circle/>}</span><div><strong>{title}</strong><span>{detail}</span></div><Badge tone={i<2?"mint":"neutral"}>{i<2?"Saskaņots":"Plānots"}</Badge>{i===2&&<Trace/>}</div>)}</div></div><aside className="implementation-workspace__areas"><span className="implementation-workspace__areas-icon"><Settings2/></span><h3>Pielāgošanas jomas</h3><div><Users/><span>Amati un darba vides</span></div><div><FileText/><span>Sadaļas un terminoloģija</span></div><div><GitBranch/><span>Iestādes procesi</span></div><p>Risinājuma apjoms atbilstoši saskaņotajām vajadzībām.</p></aside></div></MiniWindow></div></figure>;
}
function RequirementsPlanningVisual() {
  return <MiniWindow className="implementation-requirements"><WindowTitle icon={ListChecks}>Vajadzību izvērtējums</WindowTitle><div className="implementation-requirements__body"><div><h4>Procesi</h4>{["Pieteikumi","Dokumentu aprite","Saziņa"].map((title,i)=><div className={`implementation-requirement ${i===0?"is-selected":""}`} key={title}><FileText/><span>{title}</span>{i===0?<Badge tone="blue">Prioritāte</Badge>:<Circle/>}{i===0&&<Trace/>}</div>)}</div><div><h4>Lietotāji</h4>{["Administrācija","Pasniedzēji","Studenti"].map(title=><div className="implementation-requirement" key={title}><Users/><span>{title}</span></div>)}</div></div><div className="implementation-window__footer"><Info/>Projekta apjoma un prioritāšu noteikšana</div></MiniWindow>;
}
function InstitutionConfigurationVisual() {
  return <MiniWindow className="implementation-configuration"><WindowTitle icon={Settings2}>Darba vides konfigurācija</WindowTitle><div className="implementation-configuration__body"><div className="implementation-configuration__nav">{["Moduļi","Amati","Terminoloģija","Sadaļas"].map(title=><span className={title==="Terminoloģija"?"is-selected":""} key={title}>{title}</span>)}</div><div className="implementation-configuration__fields"><div className="implementation-field"><span>Sadaļas nosaukums</span><div>Nodarbību grafiks</div></div><div className="implementation-field"><span>Amata nosaukums</span><div>Studiju daļas vadītājs</div></div><div className="implementation-configuration__preview"><small>Priekšskatījums</small><div><Layers3/><strong>Nodarbību grafiks</strong></div><span>Studiju daļas vadītājs</span><Trace/></div></div></div></MiniWindow>;
}
function ReadinessVisual() {
  return <MiniWindow className="implementation-readiness"><WindowTitle icon={ClipboardCheck}>Ieviešanas pārbaude</WindowTitle><div className="implementation-readiness__list">{["Pamatfunkcionalitāte","Lietotāju darba vides","Procesu pārbaude","Lietošanas sagatavošana"].map((title,i)=><div key={title}>{i<2?<CheckCircle2 className="is-done"/>:<Circle/>}<span>{title}</span><Badge tone={i<2?"mint":"neutral"}>{i<2?"Pārbaudīts":"Plānots"}</Badge></div>)}</div><div className="implementation-readiness__info"><Info/><span>Sagatavošana darbam</span><Trace path="M1 49H299"/></div></MiniWindow>;
}
const visuals=[RequirementsPlanningVisual,InstitutionConfigurationVisual,ReadinessVisual];
export function ImplementationVisual({kind}: {kind:number}) {
  const Visual=visuals[kind];
  return <div className={`implementation-visual implementation-visual--${kind}`} role="img" aria-label={["Vajadzību plānošanas piemērs ar procesiem, lietotājiem un izvēlētu prioritāti","Terminoloģijas konfigurācijas piemērs ar sadaļas un amata nosaukumu","Ieviešanas gatavības pārbaudes piemērs ar pārbaudītiem un plānotiem darbiem"][kind]}><div className="implementation-visual__scene" aria-hidden="true"><Visual/></div></div>;
}
export function CollaborationPreview() {
  return <div className="implementation-inquiry" role="img" aria-label="Sadarbības pieprasījuma piemērs ar iestādes, interesējošo procesu un papildu informācijas laukiem"><div className="implementation-inquiry__scene" aria-hidden="true"><MiniWindow><WindowTitle icon={FileText}>Sadarbības pieprasījums</WindowTitle><div className="implementation-inquiry__fields"><div className="implementation-field"><span>Iestāde</span><div>Jūsu organizācija</div></div><div className="implementation-field"><span>Interesējošie procesi</span><div>Procesi, kurus vēlaties uzlabot<ChevronDown/></div></div><div className="implementation-field"><span>Papildu informācija</span><div className="implementation-inquiry__message">Vajadzības, esošās sistēmas un ieceres</div></div><p><Info/>Sākums sarunai par jūsu iestādes vajadzībām.</p></div></MiniWindow></div></div>;
}
