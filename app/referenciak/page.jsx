import ContentShell from '../content-shell';
import JsonLd from '../json-ld';
import { projects } from '../../lib/portfolio.mjs';
import { referencesTitle, referencesDescription, pageMetadata, referencesGraph } from '../../lib/seo.mjs';

export const metadata = pageMetadata({ path: '/referenciak', title: referencesTitle, description: referencesDescription });
const relevance = {
  travelvia: 'A példa olyan tartalomközpontú weboldal tervezéséhez ad inspirációt, ahol keresőfunkció, úti célok és szerkesztett tartalmak kapcsolódnak egymáshoz.',
  autodealercrm: 'A példa azt mutatja be, hogyan lehet egy összetettebb üzleti termék funkcióit és célcsoportját nyilvános, áttekinthető termékoldalon ismertetni.',
  tortaai: 'A példa szemlélteti, hogyan kapcsolható össze egy vizuális termékkínálat, inspirációs felület és személyre szabott érdeklődési lehetőség.',
};

export default function ReferencesPage() {
  return <><JsonLd data={referencesGraph()}/><ContentShell current="Referenciák" heading="Weboldal és webalkalmazás referenciák" intro="Három különböző felhasználási terület, három digitális koncepció. Ismerje meg a megoldások célját, felépítését, funkcióit és részletes esettanulmányait.">
    <section className="section" id="projektek"><div className="wrap reference-detail-list">
      {projects.map(p => <article className="card reference-detail" id={p.id} key={p.id}>
        <a className="reference-image" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} élő oldalának megnyitása`}><img src={p.image} alt={p.imageAlt} width={p.width} height={p.height} loading="lazy" decoding="async"/></a>
        <div><p className="eyebrow">{p.type} · {p.status}</p><h2>{p.name}</h2><p>{p.detail}</p><h3>Bemutatott funkciók</h3><ul className="feature-list">{p.features.map(f => <li key={f}>{f}</li>)}</ul><p>{relevance[p.id]}</p><div className="case-actions"><a className="btn" href={'/referenciak/' + p.id}>Esettanulmány: {p.name}</a><a className="btn secondary" href={p.url} target="_blank" rel="noopener noreferrer">{p.linkLabel}</a></div></div>
      </article>)}
      <p className="reference-note">A képek a nyilvános weboldalak korábban rögzített képernyőképei. Az aktuális megjelenés és működés az élő hivatkozásokon ellenőrizhető; a bemutatók nem tartalmaznak nem igazolt eredmény- vagy forgalmi adatokat.</p>
    </div></section>
  </ContentShell></>;
}
