import Image from "next/image";
import Link from "next/link";
import { Bell, Check, ChevronDown, ChevronRight, ClipboardList, FileCheck2, FileText, GitBranch, GraduationCap, Home, Link2, ListChecks, Settings2, Users, UserRound } from "lucide-react";
import "./eivis-workflow-showcase.css";

const navigation = [
  { title: "Pārvaldība", items: [{ icon: Home, label: "Pārskats" }, { icon: ListChecks, label: "Uzdevumi" }, { icon: Bell, label: "Paziņojumi" }] },
  { title: "Izglītība", items: [{ icon: ClipboardList, label: "Uzņemšana" }, { icon: UserRound, label: "Studenti" }, { icon: Users, label: "Studiju grupas" }, { icon: FileText, label: "Dokumenti" }] },
  { title: "Sistēma", items: [{ icon: Link2, label: "Integrācijas" }, { icon: Settings2, label: "Iestatījumi" }] },
];
const steps = [
  { icon: FileText, title: "Pieteikums saņemts", status: "Saņemts" },
  { icon: FileCheck2, title: "Dokumentu pārbaude", status: "Pārbaudīts" },
  { icon: ListChecks, title: "Lēmums par uzņemšanu", status: "Apstiprināts" },
  { icon: GraduationCap, title: "Studenta ieraksts", status: "Izveidots" },
];
const outcomes = [{ icon: Users, title: "Studiju grupa" }, { icon: FileText, title: "Dokumentu sagatavošana" }, { icon: Bell, title: "Paziņojums studentam" }];
const summary = [{ label: "Statuss", value: "Pabeigts" }, { label: "Solis", value: "4 no 4" }, { label: "Atbildīgais", value: "Uzņemšanas komisija" }, { label: "Pēdējā darbība", value: "Šodien, 11:08" }];
const desktopPaths = ["M226 48H258", "M484 48H516", "M742 48H774", "M887 96V120Q887 128 879 128H379Q371 128 371 136V160", "M887 96V120Q887 128 879 128H637Q629 128 629 136V160", "M887 96V160"];
const mobilePaths = ["M500 76V96", "M500 172V192", "M500 268V288", "M500 364V374Q500 382 492 382H58Q50 382 50 390V424H100", "M50 424V488H100", "M50 488V552H100"];

function Connectors({ mobile = false }: { mobile?: boolean }) {
  const paths = mobile ? mobilePaths : desktopPaths;
  return <svg className={`workflow-connectors${mobile ? " workflow-connectors--mobile" : " workflow-connectors--desktop"}`} viewBox={`0 0 1000 ${mobile ? 580 : 230}`} preserveAspectRatio="none" fill="none">
    {paths.map((d, index) => <g key={d}><path d={d} /><path className={`workflow-signal workflow-signal--${index}`} d={d} pathLength="100" /></g>)}
  </svg>;
}

export function EivisWorkflowShowcase() {
  return <article className="home-feature-layout__block home-feature-layout__wide home-feature-layout__wide-feature workflow-showcase">
    <h2>Viena darbība.<br />Vairāki procesi.</h2>
    <p>No pirmā pieteikuma līdz ikdienas pārvaldībai — EIVIS savieno procesus un ļauj izmantot informāciju tur, kur tā nepieciešama.</p>
    <Link href="/produkts/eivis-iespejas" className="update-card__link">Iepazīt iespējas <ChevronRight size={16} aria-hidden="true" /></Link>
    <div className="workflow-browser" role="img" aria-label="EIVIS uzņemšanas darbplūsmas piemērs: pieteikums, dokumentu pārbaude, lēmums un studenta ieraksts, kas saistīts ar studiju grupu, dokumentiem un paziņojumu. Darbplūsma ir pielāgojama iestādei.">
      <div aria-hidden="true">
        <div className="workflow-toolbar"><span className="workflow-dots"><i /><i /><i /></span><span className="workflow-address"><Link2 />EIVIS / Uzņemšana / Procesa pārskats</span></div>
        <div className="workflow-app">
          <aside className="workflow-sidebar">
            <Image className="workflow-brand" src="/eivis-logo-full-black.svg" alt="" width={908} height={188} unoptimized />
            <div className="workflow-institution"><GraduationCap /><div><strong>Izglītības iestāde</strong><span>Administratīvā vide</span></div><ChevronDown /></div>
            {navigation.map(group => <div className="workflow-nav-group" key={group.title}><span>{group.title}</span>{group.items.map(({ icon: Icon, label }) => <div className={`workflow-nav-row${label === "Uzņemšana" ? " workflow-nav-row--selected" : ""}`} key={label}><Icon />{label}</div>)}</div>)}
            <div className="workflow-user"><UserRound /><span>Administrators<small>Pārvaldības vide</small></span></div>
          </aside>
          <div className="workflow-main">
            <div className="workflow-breadcrumb"><Home />Uzņemšana <span>/</span><strong>Procesa pārskats</strong></div>
            <h3>Studenta uzņemšanas process</h3>
            <div className="workflow-subtitle">Pieteikuma apstrāde un studenta reģistrācija</div>
            <div className="workflow-summary"><div className="workflow-summary-top"><span>Procesa kopsavilkums</span><span className="workflow-complete"><Check />Pabeigts</span></div><div className="workflow-summary-grid">{summary.map(item => <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong></div>)}</div></div>
            <div className="workflow-panel">
              <div className="workflow-tabs"><span><GitBranch />Darbplūsmas diagramma</span><span><FileText />Pieteikuma dati</span><small><i />Pabeigts</small></div>
              <div className="workflow-diagram-body"><div className="workflow-diagram-label"><i />Uzņemšanas darbplūsma</div>
                <div className="workflow-diagram"><Connectors /><Connectors mobile />
                  <div className="workflow-main-nodes">{steps.map(({ icon: Icon, title, status }, index) => <div className={`workflow-node${index === 3 ? " workflow-node--selected" : ""}`} key={title}><Icon className="workflow-node-icon" /><Check className="workflow-node-check" /><strong>{title}</strong><span>{status}</span></div>)}</div>
                  <div className="workflow-outcomes">{outcomes.map(({ icon: Icon, title }) => <div className="workflow-outcome" key={title}><Icon /><div><strong>{title}</strong><span>Saistīts process</span></div></div>)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </article>;
}
