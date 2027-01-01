import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { caseStudies, casePaths, casePath, findCaseStudy } from '../lib/case-studies.mjs';
import { caseGraph, referencesGraph, pageMetadata, projectEntity } from '../lib/seo.mjs';
import { projects } from '../lib/portfolio.mjs';
import { findServicePage } from '../lib/service-pages.mjs';
import { absoluteUrl, INDEXABLE_PATHS, ORGANIZATION_ID } from '../lib/site.mjs';

test('one distinct static case for each of the three approved projects',()=>{
  assert.deepEqual(caseStudies.map(s=>s.id),projects.map(p=>p.id));
  assert.equal(new Set(casePaths).size,3);
  assert.ok(casePaths.every(p=>INDEXABLE_PATHS.includes(p)));
  for(const key of ['title','description','heading','intro','goal','design','lesson']) assert.equal(new Set(caseStudies.map(s=>s[key])).size,3);
  assert.equal(findCaseStudy('unknown'),undefined);
});
for (const study of caseStudies) {
  const s=findCaseStudy(study.id), p=s.project, path=casePath(s.id), url=absoluteUrl(path);
  test(s.id + ': project data, related service links and image are the approved sources',()=>{
    assert.equal(p, projects.find(x=>x.id===study.id));
    assert.ok(existsSync('public'+p.image));
    assert.ok(s.related.every(id=>findServicePage(id)));
    assert.equal(s.decisions.length,4);
    assert.equal(s.questions.length,2);
  });
  test(s.id + ': unique canonical, social image and Article schema match case content',()=>{
    const m=pageMetadata({path,title:s.title,description:s.description,image:p});
    assert.equal(m.alternates.canonical,url);
    assert.equal(m.openGraph.url,url);
    assert.equal(m.openGraph.images[0].url,absoluteUrl(p.image));
    assert.equal(m.twitter.images[0],absoluteUrl(p.image));
    assert.equal(m.robots.index,true);
    const graph=caseGraph(s)['@graph'];
    const page=graph.find(x=>x['@type']==='WebPage'), article=graph.find(x=>x['@type']==='Article'), project=graph.find(x=>x['@type']==='CreativeWork');
    assert.equal(page.mainEntity['@id'],article['@id']);
    assert.equal(article.headline,s.heading);
    assert.equal(article.author['@id'],ORGANIZATION_ID);
    assert.equal(article.about['@id'],project['@id']);
    assert.equal(project.url,p.url);
    assert.equal(project.subjectOf['@id'],article['@id']);
    assert.equal(article.datePublished,undefined);
    assert.equal(project.aggregateRating,undefined);
    const list=referencesGraph()['@graph'].find(x=>x['@type']==='ItemList');
    assert.deepEqual(list.itemListElement.find(x=>x.item.name===p.name).item,projectEntity(p));
  });
  test(s.id + ': three-level breadcrumb and visible FAQ content',()=>{
    const g=caseGraph(s)['@graph'];
    const crumbs=g.find(x=>x['@type']==='BreadcrumbList').itemListElement;
    assert.deepEqual(crumbs.map(x=>x.position),[1,2,3]);
    assert.deepEqual(crumbs.map(x=>x.item),['/','/referenciak',path].map(absoluteUrl));
    assert.deepEqual(g.find(x=>x['@type']==='FAQPage').mainEntity.map(x=>[x.name,x.acceptedAnswer.text]),s.questions);
  });
}
