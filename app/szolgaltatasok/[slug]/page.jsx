import { notFound } from 'next/navigation';
import ContentShell from '../../content-shell';
import JsonLd from '../../json-ld';
import { servicePages, findServicePage, servicePath } from '../../../lib/service-pages.mjs';
import { pageMetadata, serviceGraph } from '../../../lib/seo.mjs';
import { articles, articlePath } from '../../../lib/articles.mjs';
import { projects } from '../../../lib/portfolio.mjs';

export const dynamicParams = false;
export function generateStaticParams() { return servicePages.map(s => ({ slug: s.id })); }
export async function generateMetadata({ params }) {
  const s = findServicePage((await params).slug);
  if (!s) notFound();
  return pageMetadata({ path: servicePath(s.id), title: s.title, description: s.description });
}

export default async function ServiceDetailPage({ params }) {
  const s = findServicePage((await params).slug);
  if (!s) notFound();
  const refs = s.refs.map(id => projects.find(p => p.id === id));
  return <><JsonLd data={serviceGraph(s)}/><ContentShell current={s.name} heading={s.name} intro={s.intro} parent={{ name: 'Szolgáltatások', path: '/szolgaltatasok' }}>
    <section className="section"><div className="wrap">
      <div className="section-heading"><h2>{s.benefitTitle}</h2></div>
      <div className="service-detail-grid">{s.benefits.map(([name, text]) => <article className="card service-detail" key={name}><h3>{name}</h3><p>{text}</p></article>)}</div>
      <div className="service-scope"><h3>Mikor érdemes ezt választani?</h3><p>{s.scope}</p></div>
    </div></section>
    <section className="section dark"><div className="wrap">
      <div className="section-heading"><h2>Hogyan dolgozunk?</h2></div>
      <div className="steps">{s.steps.map(([name, text], i) => <article className="step" key={name}><b>{String(i + 1).padStart(2, '0')}</b><h3>{name}</h3><p>{text}</p></article>)}</div>
    </div></section>
    <section className="section"><div className="wrap service-detail-grid">
      <article className="card service-detail"><h3>Mit készítsen elő?</h3><ul className="feature-list">{s.prep.map(t => <li key={t}>{t}</li>)}</ul></article>
      <article className="card service-detail"><h3>Ár és határidő</h3><p>{s.estimate}</p><a href="/#kapcsolat" className="text-link">Személyre szabott ajánlatot kérek</a></article>
    </div></section>
    {refs.length > 0 && <section className="section portfolio"><div className="wrap">
      <div className="section-heading"><h2>Kapcsolódó referenciák</h2><p>{s.refIntro}</p></div>
      <div className="service-detail-grid">{refs.map(p => <article className="card service-detail" key={p.id}><a href={'/referenciak/' + p.id} className="reference-image" aria-label={p.name + ' referencia megtekintése'}><img src={p.image} alt={p.imageAlt} width={p.width} height={p.height} loading="lazy" decoding="async"/></a><h3>{p.name}</h3><p>{p.detail}</p><a href={'/referenciak/' + p.id} className="text-link">Esettanulmány megtekintése</a></article>)}</div>
    </div></section>}
    <section className="section" id="gyik"><div className="wrap faq">
      <div className="section-heading"><h2>Gyakori kérdések</h2></div>
      <div className="faq-list">{s.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </div></section>
    <section className="section related-services"><div className="wrap"><div className="section-heading"><h2>Kapcsolódó szakmai cikkek</h2></div><div className="service-quick-links">{articles.filter(a=>a.services.includes(s.id)).map(a=><a href={articlePath(a.id)} key={a.id}>{a.title}<span aria-hidden="true"> →</span></a>)}</div></div></section><section className="section related-services"><div className="wrap">
      <div className="section-heading"><h2>Kapcsolódó szolgáltatások</h2></div>
      <div className="service-quick-links">{servicePages.filter(p=>p.id!==s.id).map(p => <a href={servicePath(p.id)} key={p.id}>{p.name}<span aria-hidden="true"> →</span></a>)}<a href="/szolgaltatasok#weboldal-megujitas">Meglévő weboldal megújítása<span aria-hidden="true"> →</span></a></div>
    </div></section>
  </ContentShell></>;
}
