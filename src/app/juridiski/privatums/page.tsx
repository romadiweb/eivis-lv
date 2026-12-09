import type { Metadata } from "next";
import Link from "next/link";
import { PrivacyChoicesButton } from "@/components/privacy/privacy-controls";
import "./privacy-page.css";

export const metadata: Metadata = {
  title: "Privātums un sīkdatnes | EIVIS",
  description: "Informācija par EIVIS publiskās vietnes sīkdatnēm, privātuma izvēļu saglabāšanu un to maiņu.",
};

export default function PrivacyPage() {
  return <main className="privacy-page">
    <header><h1>Privātums un sīkdatnes</h1><p>Informācija par EIVIS publiskās vietnes privātuma izvēlēm un datu glabāšanu jūsu pārlūkā.</p><span>Atjaunināts 2026. gada 9. decembrī</span></header>
    <section><h2>Uz ko attiecas šī informācija?</h2><p>Šī lapa attiecas uz EIVIS publisko informatīvo vietni. Konkrētas izglītības iestādes EIVIS darba vidē veiktā personas datu apstrāde ir atkarīga no attiecīgās iestādes procesiem un tās sniegtās privātuma informācijas.</p><p>Par šīs vietnes privātuma jautājumiem sazinieties ar EIVIS: <a href="mailto:info@eivis.lv">info@eivis.lv</a>.</p></section>
    <section><h2>Sīkdatnes un līdzīgas tehnoloģijas</h2><p>Sīkdatnes ir nelieli ieraksti, ko vietne var saglabāt pārlūkā. Līdzīgu funkciju var nodrošināt pārlūka lokālā glabātuve (localStorage). Šajā vietnes versijā privātuma izvēles saglabāšanai izmantojam lokālo glabātuvi.</p><p>Vietnes kodā pašlaik nav pievienoti analītikas vai reklāmas izsekošanas rīki. Poga “Pieņemt visas” neieslēdz neesošus rīkus: pašlaik visas pieejamās kategorijas ietver tikai nepieciešamo glabāšanu. Pirms jaunu neobligātu rīku izmantošanas piekrišana būs jāiegūst no jauna.</p></section>
    <section><h2>Ko saglabājam jūsu ierīcē?</h2><div className="privacy-page__table"><table><caption>Privātuma izvēles glabāšana</caption><tbody><tr><th scope="row">Nosaukums</th><td><code>eivis-privacy-v1</code></td></tr><tr><th scope="row">Tehnoloģija</th><td>Pārlūka lokālā glabātuve (localStorage)</td></tr><tr><th scope="row">Mērķis</th><td>Atcerēties jūsu izvēli, lai logs nebūtu jāaizpilda katrā apmeklējumā.</td></tr><tr><th scope="row">Saturs</th><td>Izvēles veids, kategoriju iestatījumi, versija, saglabāšanas un derīguma laiks. Ierakstā netiek iekļauts vārds, e-pasts vai unikāls apmeklētāja identifikators.</td></tr><tr><th scope="row">Derīgums</th><td>180 dienas. Pēc derīguma beigām nākamajā apmeklējumā izvēle tiek prasīta atkārtoti. Ierakstu var dzēst arī pārlūka iestatījumos.</td></tr><tr><th scope="row">Pārsūtīšana</th><td>Šo izvēles ierakstu vietnes kods nenosūta uz serveri vai trešajām personām.</td></tr></tbody></table></div><p>Ja pārlūks bloķē lokālo glabāšanu, izvēle darbojas tikai pašreizējā atvērtās lapas sesijā.</p></section>
    <section><h2>Kā mainīt vai atsaukt izvēli?</h2><p>Atveriet “Privātuma izvēles” jebkuras lapas kājenē. Lai atteiktos no neobligātām kategorijām, izvēlieties “Tikai nepieciešamās”. Izvēles pārskatīšana ir pieejama arī šeit.</p><PrivacyChoicesButton className="pill-button pill-button--secondary">Pārskatīt privātuma izvēles</PrivacyChoicesButton><p>Vietnes pārlūkošana nav atkarīga no neobligātu kategoriju pieņemšanas. Lokālos ierakstus varat dzēst pārlūka iestatījumos; pēc dzēšanas izvēles logs parādīsies atkārtoti.</p></section>
    <section><h2>Ārējās vietnes</h2><p>Saites uz izglītības iestāžu portāliem un citām vietnēm ved uz atsevišķiem pakalpojumiem. Pārejot uz tiem, iepazīstieties ar attiecīgā pakalpojuma privātuma un sīkdatņu informāciju.</p></section>
    <section><h2>Jautājumi un papildu informācija</h2><p>Ja jums ir jautājums par datu apstrādi vai vēlaties īstenot savas datu aizsardzības tiesības, rakstiet uz <a href="mailto:info@eivis.lv">info@eivis.lv</a>, aprakstot jautājumu. Par personas datu aizsardzību Latvijā informāciju sniedz <a href="https://www.dvi.gov.lv/lv" target="_blank" rel="noopener noreferrer">Datu valsts inspekcija</a>, kurā var vērsties arī ar sūdzību.</p><p>Skaidrojums par sīkdatņu izvēlēm un piekrišanas atsaukšanu: <a href="https://www.dvi.gov.lv/lv/jaunums/dviskaidro-ka-nodrosinat-lietotajiem-iespeju-viegli-atsaukt-piekrisanu-sikdatnem" target="_blank" rel="noopener noreferrer">DVI norādes</a>.</p></section>
    <Link href="/" className="privacy-page__back">Atgriezties sākumā →</Link>
  </main>;
}
