import Image from "next/image";
import Link from "next/link";
import { BarChart3, Bell, CalendarDays, CheckSquare, ChevronLeft, ChevronRight, ClipboardCheck, GraduationCap, Home, LockKeyhole, MapPin, Megaphone, MoreVertical, RotateCw, Settings2, Signal, UserRound, Users, Wifi } from "lucide-react";
import "./eivis-multi-device-showcase.css";

function Brand() {
  return <Image className="eivis-showcase__brand" src="/eivis-logo-full-black.svg" width={908} height={188} alt="" unoptimized />;
}
function Accent({className=""}: {className?:string}) {
  return <svg className={`eivis-showcase__accent ${className}`} viewBox="0 0 300 50" preserveAspectRatio="none" fill="none"><path d="M1 49V4Q1 1 5 1H295Q299 1 299 5V49" pathLength="100" /></svg>;
}
const lessons = [
  {time:"09:00",subject:"Angļu valoda",room:"208"},
  {time:"10:00",subject:"Matemātika",room:"214"},
  {time:"11:00",subject:"Programmēšana",room:"305"},
];
function EivisDesktopPreview() {
  const navigation=[{icon:Home,label:"Sākums"},{icon:CalendarDays,label:"Nodarbības"},{icon:Users,label:"Dalībnieki"},{icon:BarChart3,label:"Atskaites"},{icon:Settings2,label:"Iestatījumi"}];
  return <div className="eivis-showcase__desktop-group"><div className="eivis-showcase__browser">
    <div className="eivis-showcase__browser-chrome"><span className="eivis-showcase__window-dots"><i/><i/><i/></span><span className="eivis-showcase__address"><LockKeyhole/>eivis.lv</span><RotateCw/></div>
    <div className="eivis-showcase__desktop-app"><div className="eivis-showcase__desktop-sidebar"><Brand/><div>{navigation.map(({icon:Icon,label})=><span className={label==="Nodarbības"?"is-selected":""} key={label}><Icon/>{label}</span>)}</div></div><div className="eivis-showcase__desktop-main"><h3>Nodarbību pārvaldība</h3><div className="eivis-showcase__desktop-toolbar"><span><CalendarDays/>Šodien</span><span><i/>Dienas plāns</span></div><div className="eivis-showcase__desktop-lessons">{lessons.map(({time,subject,room},i)=><div className={i===1?"is-selected":""} key={time}><strong>{time} — {subject}</strong><span><MapPin/>{room}. kab.</span><MoreVertical/>{i===1&&<Accent/>}</div>)}</div></div></div>
    </div><div className="eivis-showcase__supporting"><EivisMiniCalendar/><EivisNotificationPreview/></div></div>;
}
function EivisMiniCalendar() {
  return <div className="eivis-showcase__mini-card"><div className="eivis-showcase__mini-title"><CalendarDays/><strong>Nedēļas kalendārs</strong><ChevronLeft/><ChevronRight/></div><div className="eivis-showcase__week">{["P","O","T","C","Pk"].map((day,i)=><div key={day}><span>{day}</span><strong className={i===1?"is-selected":""}>{27+i}</strong></div>)}</div><div className="eivis-showcase__calendar-entry"><span>10:00</span><strong>Matemātika</strong></div><div className="eivis-showcase__calendar-entry"><span>11:00</span><strong>Programmēšana</strong></div></div>;
}
function EivisNotificationPreview() {
  return <div className="eivis-showcase__mini-card"><div className="eivis-showcase__mini-title"><Bell/><strong>Paziņojumi</strong></div><div className="eivis-showcase__notification"><i/><div><strong>Stundu izmaiņas</strong><span>Informācija par nodarbībām</span></div></div><div className="eivis-showcase__notification"><i/><div><strong>Semestra informācija</strong><span>Jaunumi darba vidē</span></div></div></div>;
}
function EivisMobilePreview() {
  return <div className="eivis-showcase__phone"><span className="eivis-showcase__phone-key eivis-showcase__phone-key--left"/><span className="eivis-showcase__phone-key eivis-showcase__phone-key--right"/><div className="eivis-showcase__phone-screen"><div className="eivis-showcase__phone-status"><strong>9:41</strong><div><Signal/><Wifi/><span className="eivis-showcase__battery"><i/></span></div></div><div className="eivis-showcase__island"><i/></div><div className="eivis-showcase__phone-content"><div className="eivis-showcase__phone-header"><Brand/><span><Bell/><i/></span></div><h3>Mans pārskats</h3><span className="eivis-showcase__role"><GraduationCap/>Pasniedzējs</span><div className="eivis-showcase__today"><div className="eivis-showcase__phone-card-heading"><CalendarDays/><strong>Šodienas plāns</strong><ChevronRight/></div><div className="eivis-showcase__phone-lesson"><strong>10:00 — Matemātika</strong><span><MapPin/>214. kabinets</span><Accent/></div></div><div className="eivis-showcase__phone-card-heading eivis-showcase__phone-card"><ClipboardCheck/><strong>Mani uzdevumi <span>— 3 aktīvi</span></strong><ChevronRight/></div><div className="eivis-showcase__phone-card-heading eivis-showcase__phone-card"><Bell/><strong>Paziņojumi <span>— 2 jauni</span></strong><ChevronRight/></div></div><div className="eivis-showcase__phone-nav">{[{icon:Home,label:"Sākums"},{icon:CalendarDays,label:"Kalendārs"},{icon:CheckSquare,label:"Uzdevumi"},{icon:UserRound,label:"Profils"}].map(({icon:Icon,label},i)=><span className={i===0?"is-selected":""} key={label}><Icon/><span>{label}</span></span>)}</div><div className="eivis-showcase__home-indicator"/></div></div>;
}
function EivisInformationDisplay() {
  return <div className="eivis-showcase__display"><div className="eivis-showcase__display-screen"><div className="eivis-showcase__display-header"><Brand/><strong>Informācijas ekrāns</strong><span><i/>Aktīvs</span></div><div className="eivis-showcase__display-timetable">{[{time:"10:00",subject:"Matemātika",room:"214"},{time:"11:00",subject:"Programmēšana",room:"305"},{time:"12:00",subject:"Angļu valoda",room:"208"}].map(({time,subject,room},i)=><div className={i===0?"is-selected":""} key={time}><strong>{time}</strong><span>{subject}</span><span>{room}</span>{i===0&&<Accent/>}</div>)}</div><div className="eivis-showcase__display-notice"><div><Megaphone/><strong>Paziņojumi</strong></div><p>Semestra darba grafiks ir publicēts.</p></div></div></div>;
}
export function EivisMultiDeviceShowcase() {
  return <article className="home-feature-layout__block eivis-showcase" aria-labelledby="eivis-showcase-title"><div className="eivis-showcase__copy"><h2 id="eivis-showcase-title">Svarīgais vienmēr<br/>sasniedzams.</h2><p>Vienota informācija dažādās darba vidēs — no personīgā tālruņa līdz organizācijas digitālajiem ekrāniem.</p><Link className="update-card__link" href="/produkts/parskats">Iepazīt platformu <ChevronRight size={16} aria-hidden="true"/></Link></div><div className="eivis-showcase__visual" role="img" aria-label="EIVIS darba vides datorā un tālrunī līdzās organizācijas informācijas ekrānam"><div className="eivis-showcase__stage" aria-hidden="true"><EivisDesktopPreview/><EivisMobilePreview/><EivisInformationDisplay/></div></div></article>;
}
