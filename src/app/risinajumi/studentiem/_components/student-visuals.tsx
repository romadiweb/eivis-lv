import type { ReactNode } from "react";
import { Bell, BookOpen, CalendarDays, CalendarCheck, CheckCheck, ChevronLeft, ChevronRight, ClipboardCheck, ClipboardList, Clock3, DoorOpen, FileCheck2, FilePenLine, GraduationCap, Info, UserRound } from "lucide-react";

function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`student-panel ${className}`}>{children}</div>;
}
function Tag({ children, tone = "mint" }: { children: ReactNode; tone?: "mint" | "amber" | "neutral" }) {
  return <span className={`student-tag student-tag--${tone}`}>{children}</span>;
}
function Guides() {
  return <svg className="student-guides" viewBox="0 0 500 430" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M65 0V430M435 0V430M0 75H500M0 355H500" stroke="currentColor" strokeDasharray="2 4" /><path d="M60 75h10m-5-5v10M430 355h10m-5-5v10M430 75h10m-5-5v10" stroke="currentColor" /><path className="student-line-accent" d="M0 75H65V145" stroke="#3178e7" pathLength="100" /></svg>;
}
function Calendar() {
  return <div className="student-calendar"><div className="student-mini-heading"><CalendarDays /><strong>Decembris 2026</strong></div><div className="student-calendar__grid">{["P", "O", "T", "C", "Pk", "S", "Sv"].map(d => <span className="student-calendar__weekday" key={d}>{d}</span>)}{Array.from({length: 35}, (_, i) => <span className={`${i === 1 ? "is-today" : ""} ${i === 4 ? "has-task" : ""} ${i === 0 || i > 31 ? "is-outside" : ""}`} key={i}>{i === 0 ? 30 : i > 31 ? i - 31 : i}{i === 4 && <i />}</span>)}</div><div className="student-calendar__legend"><i /> Mājasdarbi un pārbaudes darbi</div></div>;
}

export function StudentHomeVisual() {
  return <figure className="student-home" aria-label="Ilustratīva studenta darba vide ar kalendāru un tuvākajiem termiņiem">
    <div className="student-home__stage"><Guides /><Panel className="student-home__dashboard">
      <div className="student-home__toolbar"><div><GraduationCap /><strong>Studenta darba vide</strong></div><span>14. mācību nedēļa</span><Bell /></div>
      <div className="student-home__body"><Calendar /><div className="student-deadlines"><div className="student-mini-heading"><strong>Tuvākie termiņi</strong><span>2</span></div><div className="student-task student-task--amber"><ClipboardList /><div><small>Mājasdarbs <span>4. dec.</span></small><strong>Lietišķā fizika</strong><p>Prezentācijas sagatavošana</p></div></div><div className="student-task"><ClipboardCheck /><div><small>Pārbaudes darbs <span>4. dec.</span></small><strong>Jūrniecības angļu valoda</strong><p>Drošība darba vidē</p></div></div><div className="student-home__notification"><CheckCheck /> Nelasītu paziņojumu nav</div></div></div>
    </Panel></div>
  </figure>;
}

function StudentScheduleVisual() {
  const lessons = [
    {title: "Darba tiesības", time: "08:30–09:55", room: "215", type: "Kontroldarbs"},
    {title: "Termodinamika un siltumpārvade", time: "10:05–11:30", room: "207", type: "Mācību stunda"},
    {title: "Informācijas tehnoloģijas", time: "12:00–13:25", room: "203", type: "Mācību stunda"},
  ];
  return <><Panel className="student-schedule"><div className="student-mini-toolbar"><ChevronLeft /><CalendarDays /><strong>30. nov. – 6. dec.</strong><ChevronRight /></div><div className="student-schedule__day">Pirmdiena, 30. novembris</div>{lessons.map(({title,time,room,type},i) => <div className="student-lesson" key={title}><span className="student-lesson__number">{i+1}</span><div><div className="student-lesson__title"><strong>{title}</strong><Tag tone="neutral">{type}</Tag></div><p><Clock3 />{time}<DoorOpen />{room}. kabinets</p>{i===0 && <div className="student-lesson__detail">Jūrnieka darbs un labklājība</div>}</div></div>)}</Panel><div className="student-deadline-chip"><ClipboardList /><span>Mājasdarbs</span><strong>4. dec.</strong></div></>;
}
function StudentCoursesVisual() {
  return <Panel className="student-courses"><div className="student-mini-toolbar"><BookOpen /><strong>Studijas</strong><span>2026./2027.</span></div><div className="student-courses__body"><div className="student-course-list"><h3>Mani studiju kursi</h3>{["Augstākā matemātika", "Darba tiesības", "Informācijas tehnoloģijas", "Drošības pamatkurss"].map((title,i) => <div className={i===2 ? "is-selected" : ""} key={title}><BookOpen /><span>{title}</span></div>)}</div><div className="student-course-detail"><small>Studiju kurss</small><h3>Informācijas tehnoloģijas</h3><p>INF.TEH · 2026./2027.</p><Tag tone="neutral">Pamata</Tag><div className="student-course-empty"><ClipboardCheck /><strong>Vērtējumi vēl nav pieejami</strong><span>Pieejamie rezultāti būs redzami hronoloģiskā secībā.</span></div></div></div></Panel>;
}
function StudentAttendanceVisual() {
  return <div className="student-attendance"><Panel className="student-attendance__summary"><div className="student-mini-heading"><strong>Apmeklējums</strong><span>2026./2027.</span></div><div className="student-donut"><svg viewBox="0 0 180 180" aria-hidden="true"><circle cx="90" cy="90" r="68" fill="none" stroke="#0cb981" strokeWidth="19" /></svg><div><strong>100%</strong><span>Kopējais</span></div></div><div className="student-attendance__metrics">{[["Novadītās","176"],["Apmeklētās","176"],["Attaisnoti","0"],["Neattaisnoti","0"]].map(([label,value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></Panel><Panel className="student-attendance__empty"><div className="student-mini-heading"><strong>Neattaisnotie kavējumi</strong><span>0</span></div><CheckCheck /><p>Neattaisnotu kavējumu nav</p></Panel></div>;
}
function StudentProgressVisual() {
  return <Panel className="student-progress"><div className="student-mini-toolbar"><GraduationCap /><strong>Mans progress</strong><span>MA</span></div><div className="student-progress__intro"><small>Studiju plāna izpilde</small><h3>Kas vēl jānokārto?</h3><div className="student-progress__credits"><span>Iegūtie kredītpunkti</span><strong>0 <span>/ 111 KP</span></strong></div></div><div className="student-progress__alert"><Info /><div><strong>Studiju plāns vēl nav izpildīts</strong><span>Atlikušās prasības redzamas pārskatā.</span></div></div><div className="student-requirements">{["Lietišķā fizika", "Profesionālā prakse", "Kvalifikācijas darbs"].map(title => <div key={title}><span>{title}</span><Tag tone="amber">Nav vērtējuma</Tag></div>)}</div><div className="student-progress__footer">Vēl jānokārto <span>Prasības pēc studiju plāna</span></div></Panel>;
}
function StudentConsultationVisual() {
  return <div className="student-consultations"><div className="student-consultations__heading"><CalendarCheck /><strong>Pieejamās konsultācijas</strong></div>{[false,true].map(conflict => <Panel className={`student-consultation ${conflict ? "student-consultation--conflict" : ""}`} key={String(conflict)}><div className="student-mini-heading"><Tag tone={conflict ? "amber" : "mint"}>{conflict ? "Pārklājas ar nodarbību" : "Pieejama"}</Tag><strong>{conflict ? "02." : "01."} dec.</strong></div><h3>Konsultācija</h3><div className="student-consultation__fields"><span><Clock3 />{conflict ? "15:00–16:30" : "16:35–17:15"}</span><span><DoorOpen />{conflict ? "206" : "301A"}</span><span><UserRound />Priekšmeta pasniedzējs</span></div>{conflict && <p>Šajā laikā ieplānota nodarbība.</p>}</Panel>)}<div className="student-consultations__booked">Pieteiktās konsultācijas <span>0</span></div></div>;
}
function StudentGradeImprovementVisual() {
  return <div className="student-application"><svg className="student-application__paths" viewBox="0 0 500 430" fill="none" aria-hidden="true"><path d="M150 154V210Q150 225 170 225H250M250 282V323H340" stroke="#ccd2db" /><path className="student-line-accent" d="M150 154V210Q150 225 170 225H250" stroke="#3178e7" pathLength="100" /></svg><Panel className="student-application__grade"><div className="student-mini-heading"><BookOpen /><strong>Mani vērtējumi</strong></div><h3>Informātika</h3><Tag>Pieejama pieteikšanās</Tag></Panel><Panel className="student-application__request"><div className="student-mini-heading"><FilePenLine /><strong>Vērtējuma labošana</strong></div><p>Nesekmīga vērtējuma labošana</p><div className="student-application__submitted"><FileCheck2 /> Pieteikums iesniegts</div></Panel><Panel className="student-application__status"><small>Pieteikuma statuss</small><Tag tone="amber">Izskatīšanā</Tag><p><Clock3 /> Pasniedzēja apstiprinājums</p></Panel></div>;
}

const visuals = [StudentScheduleVisual,StudentCoursesVisual,StudentAttendanceVisual,StudentProgressVisual,StudentConsultationVisual,StudentGradeImprovementVisual];
const descriptions = ["Nedēļas grafika piemērs ar trim nodarbībām, laikiem, telpām un mājasdarba termiņu", "Studiju kursu saraksts un izvēlētā kursa informācija bez ievadītiem vērtējumiem", "Apmeklējuma demonstrācijas piemērs: 176 apmeklētas nodarbības un nav kavējumu", "Neizpildīta studiju plāna piemērs ar atlikušajām prasībām un kredītpunktiem", "Pieejama konsultācija un konsultācija, kura pārklājas ar nodarbību", "Ilustratīvs vērtējuma labošanas pieteikums, kas gaida pasniedzēja izskatīšanu"];
export function StudentFeatureVisual({kind}: {kind: number}) {
  const Visual = visuals[kind];
  return <figure className={`student-visual student-visual--${kind}`} aria-label={descriptions[kind]}><div className="student-visual__stage">{[0,1,3,5].includes(kind) && <Guides />}<Visual /></div></figure>;
}


