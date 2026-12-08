import type { ReactNode } from "react";
import Image from "next/image";
import { Activity, BookOpen, Check, CheckCircle2, ChevronRight, Circle, CircleHelp, FileText, GitBranch, Info, Layers3, ListChecks, MessagesSquare } from "lucide-react";

function Window({children,className=""}: {children:ReactNode;className?:string}) {
  return <div className={`support-window ${className}`}>{children}</div>;
}
function WindowTitle({children,icon:Icon=Layers3}: {children:ReactNode;icon?:typeof Layers3}) {
  return <div className="support-window__title"><Icon/><strong>{children}</strong><span className="support-window__dots"><i/><i/><i/></span></div>;
}
function Trace({path="M1 48V7Q1 1 7 1H80"}: {path?:string}) {
  return <svg className="support-trace" viewBox="0 0 300 50" fill="none" preserveAspectRatio="none"><path d={path} pathLength="100"/></svg>;
}

export function SupportHeroVisual() {
  return <figure className="support-hero-visual" role="img" aria-label="Konceptuāls atbalsta jautājuma izskatīšanas process: saņemts, izvērtēšanā un risinājums. Tā nav darbojoša pieteikumu sistēma."><div className="support-hero-visual__scene" aria-hidden="true"><Window className="support-request"><div className="support-request__heading"><span><MessagesSquare/></span><div><small>Iestādes darba vide</small><h2>Atbalsta pieprasījums</h2></div></div><div className="support-request__subject"><small>Jautājuma būtība</small><strong>Jautājums par sistēmas darbību</strong></div><div className="support-request__progress"><div><span className="is-done"><Check/></span><strong>Saņemts</strong></div><div><span className="is-current"><Circle/></span><strong>Izvērtēšanā</strong></div><div><span><Circle/></span><strong>Risinājums</strong></div><svg viewBox="0 0 600 30" fill="none" className="support-hero-visual__path"><path d="M130 15H270M330 15H470" stroke="#dce3ec"/><path className="support-hero-travel" d="M130 15H270" stroke="#3777db" pathLength="100"/></svg></div><div className="support-request__footer"><Info/><span>Turpmākās darbības atbilstoši jautājuma saturam un sadarbības kārtībai.</span></div></Window><Window className="support-request-context"><h3>Jautājuma informācija</h3><dl><div><dt>Sadaļa</dt><dd>Iestādes darba vide</dd></div><div><dt>Apraksts</dt><dd>Situācijas konteksts</dd></div><div><dt>Nepieciešamā palīdzība</dt><dd>Jautājuma izvērtēšana</dd></div></dl></Window></div></figure>;
}
function SupportAssistanceVisual() {
  return <Window className="support-help"><div className="support-help__heading"><Image src="/eivis-logo-full-black.svg" width={908} height={188} alt="" unoptimized/><CircleHelp/><strong>Palīdzība</strong></div><div className="support-help__body"><div className="support-help__categories">{[{icon:BookOpen,title:"Darbs ar sistēmu"},{icon:MessagesSquare,title:"Lietotāja jautājumi"},{icon:ListChecks,title:"Funkcionalitātes skaidrojums"}].map(({icon:Icon,title},i)=><div className={i===0?"is-selected":""} key={title}><Icon/><span>{title}</span>{i===0&&<Trace/>}</div>)}</div><div className="support-help__topic"><small>Darbs ar sistēmu</small><h4>Kā orientēties darba vidē?</h4><p>Pieejamās sadaļas atbilst jūsu amatam un iestādes risinājumam.</p><div className="support-help__example"><Layers3/><span>Darba vides sadaļas</span><ChevronRight/></div><div className="support-help__info"><Info/><span>Jautājumus precizējam konkrētā darba procesa kontekstā.</span></div></div></div></Window>;
}
function SupportIssueReviewVisual() {
  return <div className="support-issue-composition"><Window className="support-issue"><WindowTitle icon={ListChecks}>Tehniskā jautājuma izvērtēšana</WindowTitle><div className="support-issue__body"><h4>Sadaļas darbības pārbaude</h4>{[["Problēmas apraksts","Ziņotās situācijas konteksts"],["Ietekmētā funkcionalitāte","Attiecīgās sadaļas darbība"],["Izvērtēšanas rezultāts","Turpmāko darbību noteikšana"]].map(([label,value],i)=><div className={i===1?"is-selected":""} key={label}><span>{label}</span><strong>{value}</strong>{i===1&&<Trace/>}</div>)}</div></Window><Window className="support-issue-details"><h4>Pārbaudes informācija</h4><div><FileText/><span>Situācijas konteksts</span></div><div><ListChecks/><span>Nepieciešamās pārbaudes</span></div></Window></div>;
}
export function SupportEditorialVisual({kind}: {kind:number}) {
  return <div className={`support-editorial-visual support-editorial-visual--${kind}`} role="img" aria-label={kind===0?"EIVIS palīdzības konceptuāls skaidrojums ar darba vides tēmu":"Tehniska jautājuma izvērtēšanas koncepcija ar situācijas aprakstu un pārbaudes informāciju"}><div className="support-editorial-visual__scene" aria-hidden="true">{kind===0?<SupportAssistanceVisual/>:<SupportIssueReviewVisual/>}</div></div>;
}
const chartPath="M20 88C38 91 45 76 63 79S83 65 101 70S125 60 143 66S167 48 188 53S211 46 230 51S253 33 273 42S299 30 320 35S344 20 366 25";
function SupportMonitoringVisual() {
  return <Window className="support-monitoring"><WindowTitle icon={Activity}>Sistēmas pārskats</WindowTitle><div className="support-monitoring__body"><div className="support-monitoring__chart-title"><h4>Sistēmas apmeklējums</h4><span>Perioda pārskats</span></div><svg className="support-monitoring__chart" viewBox="0 0 390 120" fill="none" preserveAspectRatio="none">{[25,55,85,110].map(y=><path key={y} d={`M20 ${y}H370`} stroke="#e9edf3" strokeDasharray="2 4"/>)}<path d={chartPath+"V110H20Z"} fill="#3777db" fillOpacity=".07"/><path d={chartPath} stroke="#3777db" strokeWidth="1.7"/><path className="support-chart-travel" d="M143 66C161 72 167 48 188 53" stroke="#3777db" strokeWidth="3" pathLength="100"/></svg><div className="support-monitoring__chart-labels"><span>Perioda sākums</span><span>Perioda beigas</span></div><div className="support-monitoring__integrations"><h4>Integrāciju stāvoklis</h4><div><span><CheckCircle2/><strong>Darbojas</strong></span><span><Info/><strong>Nepieciešama uzmanība</strong></span></div></div></div></Window>;
}
function SupportDevelopmentVisual() {
  return <div className="support-development-composition"><div className="support-development__context"><GitBranch/><span>Vajadzību izvērtēšana un saskaņošana</span></div><Window className="support-development"><WindowTitle icon={GitBranch}>EIVIS attīstība</WindowTitle><div className="support-development__body"><small>Plānotās izmaiņas</small>{["Funkcionalitātes papildinājums","Darba procesa pielāgojums","Lietojamības uzlabojums"].map((title,i)=><div className={i===1?"is-selected":""} key={title}><Circle/><span>{title}</span>{i===1&&<Trace/>}</div>)}<p><Info/>Izmaiņu apjoms tiek saskaņots individuāli.</p></div></Window></div>;
}
export function SupportProductVisual({kind}: {kind:number}) {
  return <figure className={`support-product-visual support-product-visual--${kind}`} role="img" aria-label={kind===0?"Sistēmas apmeklējuma un integrāciju stāvokļa ilustrācija bez skaitliskiem darbības solījumiem":"Attīstības darbu kategoriju koncepcija, kuru apjoms tiek izvērtēts un saskaņots individuāli"}><div className="support-product-visual__scene" aria-hidden="true">{kind===0?<SupportMonitoringVisual/>:<SupportDevelopmentVisual/>}</div></figure>;
}

