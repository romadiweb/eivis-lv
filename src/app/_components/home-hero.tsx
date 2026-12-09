import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { EivisParticleHeroVisual } from "./eivis-particle-hero-visual";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__stage">
        <div className="home-hero__lead">
          <h1 id="home-hero-title">EIVIS izglītības pārvaldībai</h1>
          <div className="home-hero__actions">
            <Link scroll={false} href="/kontakti#contact-form" className="pill-button pill-button--primary">Pieteikt demonstrāciju <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link href="/produkts" className="pill-button pill-button--secondary">Iepazīt EIVIS</Link>
          </div>
        </div>
        <EivisParticleHeroVisual />
        <div className="home-hero__detail">
          <Link className="home-hero__announcement" href="/produkts/eivis-iespejas">
            <span className="home-hero__new">Jaunums</span>
            EIVIS iespējas <ArrowRight size={12} aria-hidden="true" />
          </Link>
          <p>Savienojiet mācības, administrēšanu un ikdienas darbu. No uzņemšanas līdz studiju noslēgumam katram ir pieejama vajadzīgā informācija un rīki.</p>
        </div>
      </div>
      <div className="home-hero__belt">
        <p>EIVIS izvēlas izglītības kopiena</p>
        <ul>
          <li>
            <a className="home-hero__community-link" href="https://mans.ljk.lv" target="_blank" rel="noopener noreferrer">
              <Image src="/ljk-logo.png" alt="Liepājas Jūrniecības koledža" width={500} height={500} sizes="32px" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
