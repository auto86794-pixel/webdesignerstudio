import { notFound } from 'next/navigation';
import ContentShell from '../../content-shell';
import JsonLd from '../../json-ld';
import { caseStudies, findCaseStudy, casePath } from '../../../lib/case-studies.mjs';
import { pageMetadata, caseGraph } from '../../../lib/seo.mjs';
import { findServicePage, servicePath } from '../../../lib/service-pages.mjs';
import { projects } from '../../../lib/portfolio.mjs';

export const dynamicParams = false;
export function generateStaticParams() { return caseStudies.map(s => ({ slug: s.id })); }
export async function generateMetadata({ params }) {
  const s = findCaseStudy((await params).slug);
  if (!s) notFound();
  return pageMetadata({ path: casePath(s.id), title: s.title, description: s.description, image: s.project });
}

export default async function CasePage({ params }) {
  const s = findCaseStudy((await params).slug);
  if (!s) notFound();
  const p = s.project;
  const related = s.related.map(findServicePage);
  return <><JsonLd data={caseGraph(s)}/><ContentShell current={p.name} heading={s.heading} intro={s.intro} parent={{ name: 'Referenciák', path: '/referenciak' }}>
    <article aria-label={p.name + ' esettanulmány'}>
      <section className="section"><div className="wrap case-overview">
        <figure className="case-figure">
          <a className="reference-image" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.name + ' nyilvános oldalának megnyitása'}><img src={p.image} alt={p.imageAlt} width={p.width} height={p.height} decoding="async" fetchPriority="high"/></a>
          <figcaption className="reference-note">A nyilvános kezdőlap korábban rögzített képernyőképe. Az aktuális megjelenés az élő oldalon ellenőrizhető.</figcaption>
        </figure>
        <div className="card case-summary">
          <p className="eyebrow">{p.type} · {p.status}</p><h2>A projekt röviden</h2><p>{p.detail}</p>
          <h3>Bemutatott funkciók</h3><ul className="feature-list">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
          <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">{p.linkLabel} <span aria-hidden="true">↗</span></a>
        </div>
      </div></section>
      <section className="section portfolio"><div className="wrap service-detail-grid">
        <article className="card service-detail"><h3>Projektcél és tervezési kihívás</h3><p>{s.goal}</p></article>
        <article className="card service-detail"><h3>Arculati és felületi megoldás</h3><p>{s.design}</p></article>
      </div></section>
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Funkciók és tervezési döntések</h2></div>
        <div className="service-detail-grid">{s.decisions.map(([name, text]) => <article className="card service-detail" key={name}><h3>{name}</h3><p>{text}</p></article>)}</div>
        <div className="service-scope"><h3>Mit érdemes megfontolni egy hasonló projektnél?</h3><p>{s.lesson}</p></div>
      </div></section>
      <section className="section dark"><div className="wrap">
        <div className="section-heading"><h2>Kapcsolódó szolgáltatások</h2><p>Hasonló digitális megoldást keres? Ismerje meg a releváns fejlesztési lehetőségeket.</p></div>
        <div className="service-quick-links">{related.map(r => <a href={servicePath(r.id)} key={r.id}>{r.name}<span aria-hidden="true"> →</span></a>)}</div>
      </div></section>
      <section className="section" id="gyik"><div className="wrap faq">
        <div className="section-heading"><h2>Gyakori kérdések</h2></div>
        <div className="faq-list">{s.questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </div></section>
    </article>
    <section className="section related-services"><div className="wrap">
      <div className="section-heading"><h2>További esettanulmányok</h2></div>
      <div className="service-detail-grid">{projects.filter(x=>x.id!==p.id).map(x=><article className="card service-detail" key={x.id}><a className="reference-image" href={casePath(x.id)} aria-label={x.name + ' esettanulmány'}><img src={x.image} alt={x.imageAlt} width={x.width} height={x.height} loading="lazy" decoding="async"/></a><h3>{x.name}</h3><p>{x.description}</p><a className="text-link" href={casePath(x.id)}>Esettanulmány: {x.name}</a></article>)}</div>
      <div className="content-link-row"><a className="btn secondary" href="/referenciak">Összes referencia</a></div>
    </div></section>
  </ContentShell></>;
}
