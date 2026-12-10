import Image from "next/image";
import { ArrowUp, Bell, CalendarDays, ChevronDown, Filter, MessageSquare, MessagesSquare, Paperclip, Plus, Search, Settings2, Users } from "lucide-react";

function Chrome({ brand = false }: { brand?: boolean }) {
  return <div className="communication-chrome">{brand ? <Image src="/eivis-logo-full-black.svg" alt="" width={908} height={188} unoptimized /> : <span><i /><i /><i /></span>}<small>EIVIS / Saziņa</small><Settings2 /></div>;
}
const conversations = [
  { icon: MessageSquare, title: "Mācību daļa", preview: "Par nodarbību grafiku", time: "10:15", active: true },
  { icon: Users, title: "Studiju jautājumi", preview: "Informācija par konsultāciju", time: "09:40" },
  { icon: MessagesSquare, title: "Administrācija", preview: "Jautājums par iesniegumu", time: "Vakar" },
  { icon: CalendarDays, title: "Konsultāciju laiki", preview: "Paldies par informāciju!", time: "Vakar" },
];
export function ConversationWorkspace({ hero = false }: { hero?: boolean }) {
  return <div className={`communication-window communication-messages${hero ? " communication-messages--hero" : ""}`}><Chrome brand={hero} /><div className="communication-workspace"><aside className="communication-inbox"><div className="communication-inbox__title"><MessagesSquare /><strong>Saziņa</strong><span><Plus /></span></div><div className="communication-search"><Search /><span>Meklēt</span><Filter /></div><div className="communication-threads">{conversations.map(({ icon: Icon, title, preview, time, active }) => <div className="communication-thread" data-active={active} key={title}><span className="communication-avatar"><Icon /></span><div><strong>{title}</strong><small>{preview}</small></div><span className="communication-thread__time">{time}{active && <i />}</span></div>)}</div></aside><div className="communication-conversation"><div className="communication-conversation__heading"><span className="communication-avatar"><MessageSquare /></span><div><strong>Mācību daļa</strong><small>Par nodarbību grafiku</small></div><ChevronDown /></div><div className="communication-conversation__body"><span className="communication-day">Šodien</span><div className="communication-bubble communication-bubble--outgoing"><p>Labdien! Kur pieejams aktuālais nodarbību grafiks?</p><small>10:12</small></div><div className="communication-bubble"><p>Labdien! Aktuālais grafiks ir sadaļā “Nodarbību saraksts”.</p><small>10:15</small></div><div className="communication-context"><CalendarDays /><div><strong>Nodarbību saraksts</strong><span>Informācija mācību ikdienai</span></div></div></div><div className="communication-composer"><Paperclip /><span>Rakstīt ziņu...</span><span className="communication-send"><ArrowUp /></span></div></div></div></div>;
}
const notices = [
  { title: "Nodarbību grafika izmaiņu kopsavilkums", category: "Nodarbību grafika izmaiņas", detail: "M-12 · Informātika · 10:05–11:30 · 203", time: "Šodien, 09:06", unread: true },
  { title: "Nodarbību grafika izmaiņu kopsavilkums", category: "Nodarbību grafika izmaiņas", detail: "S-12 · Informātika · 08:30–09:55 · 203", time: "Vakar, 16:20", unread: false },
  { title: "Nodarbību grafika izmaiņu kopsavilkums", category: "Nodarbību grafika izmaiņas", detail: "S-11 · Informātika · 12:00–13:25 · 203", time: "Vakar, 15:20", unread: false },
];
export function NotificationWorkspace() {
  return <div className="communication-window communication-notifications"><Chrome /><div className="communication-notifications__heading"><Bell /><strong>Paziņojumi</strong><span><Plus /></span></div><div className="communication-notification-toolbar"><div><span>Nelasīts</span><span className="is-current">Saņemtie</span><span>Nosūtītie</span></div><div className="communication-search"><Search /><span>Virsraksts, teksts...</span></div></div><div className="communication-notices">{notices.map((notice, index) => <div className="communication-notice" data-unread={notice.unread} key={notice.time}><div><strong>{notice.title}</strong><span>{notice.unread ? "Nelasīts" : "Lasīts"}</span></div><small>{notice.category}</small><p>{notice.detail}</p><footer><span>Saņemts: {notice.time}</span><span>Nosūtīja: Sistēma</span></footer>{index === 0 && <svg className="communication-notice-accent" viewBox="0 0 300 50" preserveAspectRatio="none" fill="none"><path d="M1 49V8Q1 1 8 1H292Q299 1 299 8V49" pathLength="100" /></svg>}</div>)}</div></div>;
}
export function CommunicationHeroVisual() {
  return <div className="communication-hero-visual" role="img" aria-label="EIVIS sarakstu vide ar nepersonisku sarunas piemēru un atsevišķu paziņojumu par nodarbību grafiku."><div className="communication-hero-visual__surface" aria-hidden="true"><ConversationWorkspace hero /><div className="communication-hero-notice"><span><Bell /></span><div><strong>Nodarbību grafika izmaiņas</strong><p>Aktuālā informācija paziņojumu sadaļā.</p><small>Paziņojumi</small></div><svg viewBox="0 0 300 50" preserveAspectRatio="none" fill="none"><path d="M1 49V8Q1 1 8 1H292Q299 1 299 8V49" pathLength="100" /></svg></div></div></div>;
}
export function CommunicationEditorialVisual({ kind }: { kind: "messages" | "notifications" }) {
  return <div className={`communication-visual communication-visual--${kind}`} role="img" aria-label={kind === "messages" ? "Sarakstes un ziņu rakstīšanas konceptuāls skats bez reālu lietotāju datiem" : "Saņemto paziņojumu skats ar meklēšanu, lasīšanas statusu un sistēmas paziņojumu piemēriem"}><div className="communication-visual__foreground" aria-hidden="true">{kind === "messages" ? <ConversationWorkspace /> : <NotificationWorkspace />}</div></div>;
}
