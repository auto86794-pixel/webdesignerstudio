import ContentShell from '../content-shell';
import JsonLd from '../json-ld';
import { ArticleCard } from '../knowledge-preview';
import { articles, knowledgeTitle, knowledgeDescription } from '../../lib/articles.mjs';
import { knowledgeGraph, pageMetadata } from '../../lib/seo.mjs';

export const metadata=pageMetadata({path:'/tudastar',title:knowledgeTitle,description:knowledgeDescription});
export default function KnowledgePage() {
  return <><JsonLd data={knowledgeGraph()}/><ContentShell current="Tudástár" heading="Szakmai tudástár vállalkozásoknak" intro="Gyakorlati útmutatók weboldaltervezésről, digitális fejlesztésről, ügyfélszerzésről és keresőoptimalizálásról. Ismerje meg a döntéshez szükséges szempontokat, mielőtt belevágna a projektjébe.">
    <section className="section" id="cikkek"><div className="wrap"><div className="section-heading"><h2>Útmutatók és szakmai cikkek</h2></div>
      <div className="knowledge-grid knowledge-grid-index">{articles.map(a=><ArticleCard article={a} key={a.id}/>)}</div>
    </div></section>
  </ContentShell></>;
}
