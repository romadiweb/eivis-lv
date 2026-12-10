import Image from "next/image";
import { BedDouble, CalendarDays, ChevronRight, DoorOpen, Download, Filter, List, Plus, Search, Users } from "lucide-react";

const rows = [
  { person: "Students A", group: "M-11", room: "308", from: "01.09.2026", until: "30.06.2027", unit: "Izglītojamajiem", note: "M-11" },
  { person: "Students B", group: "S-12", room: "415", from: "01.09.2026", until: "30.06.2027", unit: "Izglītojamajiem", note: "" },
  { person: "Viesis A", group: "—", room: "106", from: "10.12.2026", until: "12.12.2026", unit: "Par vienu vietu diennaktī", note: "Kursi" },
  { person: "Students C", group: "M-12", room: "314", from: "01.10.2026", until: "30.06.2027", unit: "Izglītojamajiem", note: "M-12" },
];
function Topbar() {
  return <div className="accommodation-chrome"><Image src="/eivis-logo-full-black.svg" width={908} height={188} alt="" unoptimized /><span>Kopmītnes un telpas</span><small>Demonstrācijas dati</small></div>;
}
function ReservationTable({ filtered = false }: { filtered?: boolean }) {
  return <><div className="accommodation-toolbar"><strong>Rezervācijas</strong><span className="accommodation-search"><Search /><span>{filtered ? "308" : "Meklēt rezervāciju"}</span></span><span className="accommodation-tool"><Filter /></span><span className="accommodation-tool"><Download /></span><span className="accommodation-tool accommodation-tool--add"><Plus /></span></div><div className="accommodation-table"><div className="accommodation-table__head"><span>Persona</span><span>Grupa</span><span>Telpa</span><span>No</span><span>Līdz</span><span>Maksājuma vienība</span><span>Komentārs</span></div>{(filtered ? rows.slice(0, 1) : rows).map(row => <div className="accommodation-row" key={row.person}><span className="accommodation-person"><i><Users /></i><b>{row.person}</b></span><span>{row.group}</span><strong>{row.room}</strong><span>{row.from}</span><span>{row.until}</span><span>{row.unit}</span><span>{row.note || "—"}</span></div>)}</div><div className="accommodation-table__footer"><span>{filtered ? "1 ieraksts" : "4 ieraksti"}</span><span>Rezervāciju pārskats</span></div></>;
}
function ReservationDetail() {
  return <div className="accommodation-record"><div className="accommodation-record__heading"><span><BedDouble /></span><div><small>Rezervācija</small><strong>Istaba 308</strong></div></div><dl><div><dt>Persona</dt><dd>Students A</dd></div><div><dt>Grupa</dt><dd>M-11</dd></div><div className="accommodation-period"><dt><CalendarDays />Uzturēšanās periods</dt><dd>01.09.2026 <ChevronRight /> 30.06.2027</dd></div><div><dt>Maksājuma vienība</dt><dd>Izglītojamajiem</dd></div><div><dt>Komentārs</dt><dd>M-11</dd></div></dl></div>;
}
export function AccommodationVisual({ kind }: { kind: "hero" | "detail" | "search" }) {
  return <div className={`accommodation-visual accommodation-visual--${kind}`} role="img" aria-label={kind === "hero" ? "EIVIS kopmītņu rezervāciju pārskats ar demonstrācijas datiem" : kind === "detail" ? "Rezervācijas telpa, persona, periods un maksājuma vienība" : "Rezervāciju meklēšanas piemērs pēc telpas numura"}><div className="accommodation-visual__content" aria-hidden="true"><div className="accommodation-window"><Topbar />{kind === "hero" ? <div className="accommodation-workspace"><aside className="accommodation-sidebar"><strong>Hosteļa rezervācijas</strong>{[{ icon: BedDouble, title: "Rezervācijas" }, { icon: DoorOpen, title: "Istabas" }, { icon: Users, title: "Uzņemšanas rezervācijas" }, { icon: List, title: "Rezervāciju saraksts" }].map(({ icon: Icon, title }, index) => <div data-current={index === 0} key={title}><Icon /><span>{title}</span></div>)}</aside><div className="accommodation-main"><ReservationTable /></div></div> : kind === "detail" ? <ReservationDetail /> : <div className="accommodation-filtered"><ReservationTable filtered /><div className="accommodation-result"><DoorOpen /><div><strong>Telpa 308</strong><span>Students A · M-11</span><small>01.09.2026 — 30.06.2027</small></div></div></div>}</div></div></div>;
}
