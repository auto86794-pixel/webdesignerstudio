import ContentShell from '../content-shell';
import { findServicePage, servicePath } from '../../lib/service-pages.mjs';
import JsonLd from '../json-ld';
import { services, servicesTitle, servicesDescription, pageMetadata, servicesGraph } from '../../lib/seo.mjs';

export const metadata = pageMetadata({ path: '/szolgaltatasok', title: servicesTitle, description: servicesDescription });

export default function ServicesPage() {
  return <><JsonLd data={servicesGraph()}/><ContentShell current="Szolgáltatások" heading="Weboldalkészítés, webapp fejlesztés és SEO" intro="A vállalkozás célja határozza meg, milyen digitális megoldásra van szükség. Nézze meg, melyik szolgáltatás illik a projektjéhez.">
    <section className="section" id="szolgaltatasi-katalogus"><div className="wrap">
      <div className="section-heading"><h2>Válassza ki a megfelelő megoldást</h2><p>Öt különböző feladat, közös cél: használható, átgondolt digitális jelenlét.</p></div>
      <div className="service-detail-grid">{services.map(s => <article className="card service-detail" id={s.id} key={s.id}>
        <h3>{s.name}</h3><p>{s.description}</p><p className="audience"><strong>Kinek ajánljuk?</strong> {s.audience}</p>
        <ul className="feature-list">{s.features.map(f => <li key={f}>{f}</li>)}</ul>{findServicePage(s.id) && <a href={servicePath(s.id)} className="text-link">Részletek: {s.name}</a>}<a href="/#kapcsolat" className="text-link">Ajánlatkérés a projektre</a>
      </article>)}</div>
    </div></section>
    <section className="section portfolio"><div className="wrap"><div className="section-heading"><h2>Weboldal vagy webalkalmazás?</h2><p>Az eltérő célokhoz eltérő tervezési szempontok tartoznak.</p></div><div className="service-detail-grid">
      <article className="card service-detail"><h3>Weboldal</h3><p>Ha a cél szolgáltatások bemutatása, érdeklődők szerzése vagy egy ajánlat kommunikációja, először a közérthető tartalom, a navigáció és a kapcsolatfelvétel a fontos. Az Ön kínálata és referenciái segíthetik a látogató döntését.</p></article>
      <article className="card service-detail"><h3>Webalkalmazás</h3><p>Ha a látogatónak adatot kell rögzítenie, számolnia vagy kezelnie, az alkalmazás funkcióit a munkafolyamat alapján érdemes meghatározni. Az adatok kezelése, jogosultságok és rendszerkapcsolatok az igényfelmérés részei.</p></article>
    </div></div></section>
    <section className="section"><div className="wrap"><div className="section-heading"><h2>Mitől lesz keresőbarát a megoldás?</h2><p>Az oldal fejezze ki egyértelműen, mit kínál a vállalkozás, kinek és milyen problémára ad választ.</p></div><div className="services"><article className="card"><h3>Hasznos tartalom</h3><p>Világos szolgáltatásleírások, valódi referenciák és gyakori kérdések segítik az eligazodást.</p></article><article className="card"><h3>Technikai alapok</h3><p>Átgondolt URL-ek, címsorok, metaleírások és belső linkek támogatják a keresők feltérképezését.</p></article><article className="card"><h3>Használhatóság</h3><p>A mobilbarát felület és jól látható ajánlatkérési lehetőség segíti, hogy az érdeklődő tovább tudjon lépni.</p></article></div><div className="content-link-row"><a className="btn secondary" href="/referenciak">Ismerje meg a megvalósított projekteket</a></div></div></section>
  </ContentShell></>;
}
