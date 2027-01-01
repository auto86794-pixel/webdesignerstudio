import { articles, articleMinutes, articlePath } from '../lib/articles.mjs';

export function ArticleCard({ article:a }) {
  return <article className="card knowledge-card">
    <div className="knowledge-meta"><span>{a.category}</span><span>{articleMinutes(a)} perc olvasás</span></div>
    <h3><a href={articlePath(a.id)}>{a.title}</a></h3>
    <p>{a.intro}</p>
    <a className="text-link" href={articlePath(a.id)} aria-label={a.title + ' – cikk olvasása'}>Cikk olvasása <span aria-hidden="true">→</span></a>
  </article>;
}
export default function KnowledgePreview() {
  return <section className="section knowledge-preview" id="tudastar"><div className="wrap">
    <div className="section-heading"><h2>Szakmai tudástár</h2><p>Gyakorlati útmutatók, amelyek segítenek megtervezni a következő digitális projektjét.</p></div>
    <div className="knowledge-grid">{[articles[0],articles[1],articles[3]].map(a=><ArticleCard article={a} key={a.id}/>)}</div>
    <div className="content-link-row"><a href="/tudastar" className="btn secondary">Összes szakmai cikk</a></div>
  </div></section>;
}
