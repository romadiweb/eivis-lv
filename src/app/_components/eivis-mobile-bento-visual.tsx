import Image from "next/image";
import { Bell, CalendarDays, CheckCircle2, ChevronDown, ChevronRight, GraduationCap, Megaphone, Menu, MoreVertical, Signal, UserRound, Wifi } from "lucide-react";
import "./eivis-mobile-bento-visual.css";

export function EivisMobileBentoVisual() {
  return <div className="mobile-bento" role="img" aria-label="EIVIS administrācijas darba vides piemērs tālrunī ar jaunumiem un paziņojumiem"><div className="mobile-bento__scene" aria-hidden="true"><div className="mobile-bento__phone"><span className="mobile-bento__side mobile-bento__side--left"/><span className="mobile-bento__side mobile-bento__side--right"/><div className="mobile-bento__screen">
    <div className="mobile-bento__header"><div className="mobile-bento__status"><strong>9:41</strong><div><Signal/><Wifi/><span className="mobile-bento__battery"><i/></span></div></div><div className="mobile-bento__island"><i/></div><div className="mobile-bento__navigation"><Menu/><span className="mobile-bento__avatar"><UserRound/></span><strong>Administrācija</strong><ChevronDown/><span className="mobile-bento__nav-spacer"/><Image className="mobile-bento__logo" src="/eivis-logo-icon-white.svg" width={231} height={188} alt="" unoptimized/><span className="mobile-bento__utility"><CalendarDays/></span><span className="mobile-bento__utility"><CheckCircle2/></span><MoreVertical/></div></div>
    <div className="mobile-bento__dashboard"><div className="mobile-bento__greeting"><h3>Labdien!</h3><span>Otrdiena, 17. novembris</span></div><div className="mobile-bento__counters"><span><CalendarDays/>5</span><span><CheckCircle2/>1</span><span><GraduationCap/>0</span></div>
      <div className="mobile-bento__announcement"><div className="mobile-bento__announcement-icon"><Megaphone/></div><div className="mobile-bento__announcement-copy"><span className="mobile-bento__new">Jauna</span><h4>Piesprausts raksts bez attēla.</h4><p>Svarīgākā informācija iestādes ikdienai.</p><span className="mobile-bento__date">17.11.2026</span></div><svg className="mobile-bento__accent" viewBox="0 0 240 90" fill="none" preserveAspectRatio="none"><path d="M1 30V7Q1 1 7 1H24" pathLength="100"/></svg></div>
      <div className="mobile-bento__notice"><Bell/><div><strong>Personāla izmaiņas gaida apstiprinājumu</strong><span>Administrācijas paziņojums</span></div></div><div className="mobile-bento__unread">Vēl nelasīti<ChevronRight/></div><div className="mobile-bento__calendar"><CalendarDays/><strong>Kalendārs</strong><span>Šodienas notikumi</span></div>
    </div>
  </div></div></div></div>;
}

