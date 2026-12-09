import Image from "next/image";
import Link from "next/link";
import { PrivacyChoicesButton } from "@/components/privacy/privacy-controls";
import { mainNavigation } from "@/lib/navigation";

// Keep the footer focused on completed pages, independently of the main menu.
const unfinishedPages = new Set(["/risinajumi/macibu-dalai", "/risinajumi/vecakiem"]);
const footerGroups = ["Produkts", "Resursi", "Risinājumi"].map(title => {
  const group = mainNavigation.find(item => item.title === title)!;
  return { title: group.title, items: group.items!.filter(item => !unfinishedPages.has(item.href)) };
});

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-footer__inner">
      <div className="site-footer__newsletter">
        <Link className="site-footer__brand-card" href="/" aria-label="EIVIS sākums"><Image src="/eivis-logo-icon-white.svg" alt="" width={24} height={20} unoptimized /></Link>
        <p>Viena platforma cilvēkiem, procesiem un informācijai.</p>
        <a className="site-footer__email" href="mailto:info@eivis.lv">info@eivis.lv</a>
        <Link className="pill-button pill-button--secondary" href="/kontakti">Sazināties</Link>
      </div>
      <nav className="site-footer__nav" aria-label="Kājenes navigācija">
        {footerGroups.map(group => <div className="site-footer__group" key={group.title}><h2>{group.title}</h2><ul>{group.items.map(item => <li key={item.href}><Link href={item.href}>{item.title}</Link></li>)}</ul></div>)}
      </nav>
    </div>
    <div className="site-footer__bottom">
      <p>© 2026 EIVIS. Visas tiesības aizsargātas.</p>
      <Link href="/juridiski/privatums">Privātums un sīkdatnes</Link>
      <PrivacyChoicesButton className="site-footer__privacy" />
      <div className="site-footer__social"><a className="site-footer__romadi" href="https://romadi.lv" aria-label="Designed and built by ROMADI"><Image src="/romadifootersignatureFINAL.svg" alt="" width={96} height={15} /></a></div>
    </div>
  </footer>;
}
