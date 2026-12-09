import { ArrowRight, Building2, FileText, GraduationCap, MessagesSquare, Wallet } from "lucide-react";
import Link from "next/link";
import { EivisWorkflowShowcase } from "./eivis-workflow-showcase";
import { PlatformSteps } from "./platform-steps";
import { IntegrationsCard } from "./integrations-card";
import { AnalyticsCard, UpdateCard, WorkflowCard } from "./update-card";
import { FormatWheel } from "./format-wheel";
import { MetallicLogo } from "./metallic-logo";
import { DeviceFeatureCard } from "./device-feature-card";
import { EivisMultiDeviceShowcase } from "./eivis-multi-device-showcase";
import { EivisMobileBentoVisual } from "./eivis-mobile-bento-visual";

export function HomeFeatureLayout() {
  return (
    <div className="home-feature-layout">
      <PlatformSteps />
      <div className="home-feature-layout__mosaic">
        <article className="home-feature-layout__block home-feature-layout__tall home-feature-layout__platform">
          <MetallicLogo />
          <h2>Jūsu organizācijas<br />digitālais pamats.</h2>
          <p className="home-feature-layout__platform-since">Izstrādē kopš 2020. gada.</p>
          <p>Viena modulāra platforma cilvēkiem, procesiem un informācijai — pielāgojama jūsu organizācijas vajadzībām.</p>
          <Link href="/produkts/parskats">Iepazīt EIVIS</Link>
        </article>
        <IntegrationsCard />
        <FormatWheel />
        <article className="home-feature-layout__block home-feature-layout__screen">
          <EivisMobileBentoVisual />
          <h2 className="mosaic-card-title">Viena sistēma.<br />Jebkurā ekrānā.</h2>
        </article>
      </div>
      <section className="home-feature-layout__intro" aria-labelledby="home-modules-title">
        <h2 id="home-modules-title">Viena sistēma<br />visai organizācijai</h2>
        <ul>
          <li><Link href="/moduli/zurnals-un-macibu-process"><GraduationCap size={16} aria-hidden="true" />Izglītība</Link></li>
          <li><Link href="/moduli/dokumenti"><FileText size={16} aria-hidden="true" />Dokumenti</Link></li>
          <li><Link href="/moduli/finanses"><Wallet size={16} aria-hidden="true" />Finanses</Link></li>
          <li><Link href="/moduli/sazina-un-pazinojumi"><MessagesSquare size={16} aria-hidden="true" />Saziņa un paziņojumi</Link></li>
          <li><Link href="/moduli/kopmitnes-un-telpas"><Building2 size={16} aria-hidden="true" />Kopmītnes un telpas</Link></li>
        </ul>
        <Link href="/moduli">Iepazīt moduļus <ArrowRight size={14} aria-hidden="true" /></Link>
      </section>
      <div className="home-feature-layout__sequence">
        <div className="home-feature-layout__card-pair">
          <DeviceFeatureCard />
          <UpdateCard />
        </div>
        <EivisMultiDeviceShowcase />
        <div className="home-feature-layout__card-pair home-feature-layout__card-pair--screenshots">
          <WorkflowCard />
          <AnalyticsCard />
        </div>
        <EivisWorkflowShowcase />
      </div>
    </div>
  );
}
