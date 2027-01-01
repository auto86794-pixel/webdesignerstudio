import { notFound } from 'next/navigation';
import ContentShell from '../../content-shell';
import JsonLd from '../../json-ld';
import { ArticleCard } from '../../knowledge-preview';
import { articles, findArticle, articlePath, articleMinutes } from '../../../lib/articles.mjs';
import { articleGraph, pageMetadata } from '../../../lib/seo.mjs';
import { findServicePage, servicePath } from '../../../lib/service-pages.mjs';
import { projects } from '../../../lib/portfolio.mjs';

export const dynamicParams = false;
export function generateStaticParams() { return articles.map(a=>({slug:a.id})); }
export async function generateMetadata({params}) {
  const a=findArticle((await params).slug);
  if(!a) notFound();
  return pageMetadata({path:articlePath(a.id),title:a.title+' | Webdesigner Studio',description:a.description,type:'article'});
}
export default async function ArticlePage({params}) {
  const a=findArticle((await params).slug);
  if(!a) notFound();
  return <><JsonLd data={articleGraph(a)}/><ContentShell current={a.title} heading={a.title} intro={a.intro} parent={{name:'Tudástár',path:'/tudastar'}} article>
    <section className="section"><div className="wrap editorial-layout">
      <article className="editorial">
        <div className="knowledge-meta article-byline"><span>Webdesigner Studio</span><span>{a.category}</span><span>{articleMinutes(a)} perc olvasás</span></div>
        <div className="article-answer"><h2>Röviden</h2><p>{a.answer}</p></div>
        {a.sections.map(s=><section className="article-section" id={s.id} key={s.id}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map(p=><p key={p}>{p}</p>)}
          {s.bullets && <ul>{s.bullets.map(b=><li key={b}>{b}</li>)}</ul>}
          {s.table && <div className="article-table-wrap" role="region" aria-label="Összehasonlító táblázat" tabIndex={0}><table className="article-table"><thead><tr>{s.table.headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{s.table.rows.map(([label,...cells])=><tr key={label}><th scope="row">{label}</th>{cells.map((c,i)=><td key={i}>{c}</td>)}</tr>)}</tbody></table></div>}
        </section>)}
        <section className="article-section article-checklist" id="ellenorzolista"><h2>Gyakorlati ellenőrzőlista</h2><ul>{a.checklist.map(item=><li key={item}>{item}</li>)}</ul></section>
        <section className="article-section" id="gyik"><h2>Gyakori kérdések</h2><div className="faq-list">{a.faq.map(([q,answer])=><details key={q}><summary>{q}</summary><p>{answer}</p></details>)}</div></section>
        {a.sources && <section className="article-section" id="forrasok"><h2>Hivatalos szakmai források</h2><ul>{a.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul></section>}
      </article>
      <aside className="article-sidebar">
        <nav className="card article-toc" aria-label="Cikk tartalomjegyzéke"><h2>Tartalom</h2><ol>{a.sections.map(s=><li key={s.id}><a href={'#'+s.id}>{s.heading}</a></li>)}<li><a href="#ellenorzolista">Gyakorlati ellenőrzőlista</a></li><li><a href="#gyik">Gyakori kérdések</a></li>{a.sources && <li><a href="#forrasok">Hivatalos szakmai források</a></li>}</ol></nav>
        <div className="card article-side-cta"><h3>Tervezze meg weboldalát!</h3><p>Írja le, mire van szüksége, és egyeztessünk a lehetőségekről.</p><a className="btn" href="/#kapcsolat">Ajánlatot kérek</a></div>
      </aside>
    </div></section>
    <section className="section related-services"><div className="wrap"><div className="section-heading"><h2>Kapcsolódó szolgáltatások</h2></div><div className="service-quick-links">{a.services.map(findServicePage).map(s=><a href={servicePath(s.id)} key={s.id}>{s.name}<span aria-hidden="true"> →</span></a>)}</div></div></section>
    {a.cases.length>0&&<section className="section portfolio"><div className="wrap"><div className="section-heading"><h2>Kapcsolódó esettanulmányok</h2></div><div className="service-quick-links">{a.cases.map(id=>projects.find(p=>p.id===id)).map(p=><a href={'/referenciak/'+p.id} key={p.id}>{p.name} – {p.type}<span aria-hidden="true"> →</span></a>)}</div></div></section>}
    <section className="section"><div className="wrap"><div className="section-heading"><h2>További szakmai cikkek</h2></div><div className="service-detail-grid">{a.related.map(findArticle).map(r=><ArticleCard article={r} key={r.id}/>)}</div><div className="content-link-row"><a className="btn secondary" href="/tudastar">Vissza a tudástárhoz</a></div></div></section>
  </ContentShell></>;
}
