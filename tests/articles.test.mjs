import test from 'node:test';
import assert from 'node:assert/strict';
import { articles, articlePath, articlePaths, articleMinutes, findArticle, knowledgePath, knowledgeTitle, knowledgeDescription } from '../lib/articles.mjs';
import { articleEntity, articleGraph, knowledgeGraph, pageMetadata } from '../lib/seo.mjs';
import { absoluteUrl, INDEXABLE_PATHS, ORGANIZATION_ID } from '../lib/site.mjs';
import { findServicePage } from '../lib/service-pages.mjs';
import { projects } from '../lib/portfolio.mjs';

test('five substantive unique editorial articles plus a knowledge hub in sitemap',()=>{
  assert.equal(articles.length,5);
  assert.equal(new Set(articlePaths).size,5);
  assert.ok([knowledgePath,...articlePaths].every(path=>INDEXABLE_PATHS.includes(path)));
  for(const key of ['title','description','intro','answer']) assert.equal(new Set(articles.map(a=>a[key])).size,5);
  assert.equal(findArticle('unknown'),undefined);
  assert.ok(knowledgeTitle && knowledgeDescription);
  const items=knowledgeGraph()['@graph'].find(n=>n['@type']==='ItemList');
  assert.equal(items.numberOfItems,5);
  assert.deepEqual(items.itemListElement.map(x=>x.item.url),articlePaths.map(absoluteUrl));
});
for(const a of articles) {
  test(a.id+': readable sections and valid related links',()=>{
    assert.ok(a.sections.length>=4 && a.checklist.length>=4 && a.faq.length>=2);
    assert.ok(a.sections.every(s=>/^[a-z0-9-]+$/.test(s.id)&&s.paragraphs.length>=1));
    assert.equal(new Set(a.sections.map(s=>s.id)).size,a.sections.length);
    assert.ok(a.services.length>=2 && a.services.every(id=>findServicePage(id)));
    assert.ok(a.cases.every(id=>projects.some(p=>p.id===id)));
    assert.ok(a.related.length>=2 && a.related.every(id=>id!==a.id && findArticle(id)));
    assert.ok(articleMinutes(a)>=2);
  });
  test(a.id+': canonical and Article metadata and breadcrumb match',()=>{
    const path=articlePath(a.id), url=absoluteUrl(path);
    const m=pageMetadata({path, title:a.title+' | Webdesigner Studio', description:a.description,type:'article'});
    assert.equal(m.openGraph.type,'article');
    assert.equal(m.alternates.canonical,url);
    assert.equal(m.openGraph.url,url);
    assert.equal(m.robots.index,true);
    const graph=articleGraph(a)['@graph'];
    const page=graph.find(n=>n['@type']==='WebPage'), entity=graph.find(n=>n['@type']==='BlogPosting');
    assert.equal(entity.headline,a.title);
    assert.equal(page.mainEntity['@id'],entity['@id']);
    assert.equal(entity.mainEntityOfPage['@id'],page['@id']);
    assert.equal(entity.author['@id'],ORGANIZATION_ID);
    assert.equal(entity.datePublished,undefined);
    assert.deepEqual(knowledgeGraph()['@graph'].find(x=>x['@type']==='ItemList').itemListElement.find(x=>x.item.url===url).item,articleEntity(a));
    const crumbs=graph.find(x=>x['@type']==='BreadcrumbList').itemListElement;
    assert.deepEqual(crumbs.map(x=>x.item),['/','/tudastar',path].map(absoluteUrl));
    assert.deepEqual(crumbs.map(x=>x.position),[1,2,3]);
    assert.deepEqual(graph.find(x=>x['@type']==='FAQPage').mainEntity.map(x=>[x.name,x.acceptedAnswer.text]),a.faq);
  });
}
test('SEO article cites official Google and OpenAI sources, not invented ranking promises',()=>{
  const a=findArticle('seo-es-geo-kulonbseg');
  assert.equal(a.sources.length,3);
  assert.ok(a.sources.every(s=>['developers.google.com','developers.openai.com'].includes(new URL(s.url).hostname)));
  assert.deepEqual(articleGraph(a)['@graph'].find(n=>n['@type']==='BlogPosting').citation,a.sources.map(s=>s.url));
});
