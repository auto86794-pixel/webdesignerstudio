import test from 'node:test';
import assert from 'node:assert/strict';
import { servicePages, servicePaths, servicePath, findServicePage } from '../lib/service-pages.mjs';
import { services, serviceGraph, servicesGraph, serviceEntityId, pageMetadata } from '../lib/seo.mjs';
import { absoluteUrl, INDEXABLE_PATHS, ORGANIZATION_ID } from '../lib/site.mjs';
import { projects } from '../lib/portfolio.mjs';

test('four static pages have unique paths, titles, descriptions and substantive content', () => {
  assert.equal(servicePages.length,4);
  for(const key of ['id','title','description','intro','scope']) assert.equal(new Set(servicePages.map(s=>s[key])).size,4);
  for(const s of servicePages) {
    assert.equal(findServicePage(s.id),s);
    assert.ok(s.benefits.length>=4 && s.steps.length===3 && s.faq.length===3 && s.prep.length===3);
    assert.ok(s.title.length<85 && s.description.length<190);
    assert.ok(INDEXABLE_PATHS.includes(servicePath(s.id)));
  }
  assert.equal(findServicePage('unknown'),undefined);
  assert.equal(new Set(servicePaths).size,4);
});
test('existing renovation service remains available alongside the new SEO offering',()=>{
  assert.equal(services.length,5);
  assert.ok(services.some(s=>s.id==='weboldal-megujitas'));
  assert.ok(services.some(s=>s.id==='seo-geo'));
});
for(const s of servicePages) {
  test(s.id + ': consistent Service entity and unique canonical metadata',()=>{
    const path=servicePath(s.id), url=absoluteUrl(path);
    const m=pageMetadata({path,title:s.title,description:s.description});
    const graph=serviceGraph(s)['@graph'];
    const page=graph.find(x=>x['@type']==='WebPage');
    const service=graph.find(x=>x['@type']==='Service');
    const catalog=servicesGraph()['@graph'].find(x=>x['@type']==='OfferCatalog').itemListElement.find(x=>x.itemOffered['@id']===serviceEntityId(s.id)).itemOffered;
    assert.equal(m.alternates.canonical,url);
    assert.equal(m.openGraph.url,url);
    assert.equal(m.robots.index,true);
    assert.equal(page.mainEntity['@id'],service['@id']);
    assert.equal(service['@id'],catalog['@id']);
    assert.equal(service.url,catalog.url);
    assert.equal(service.description,catalog.description);
    assert.equal(service.provider['@id'],ORGANIZATION_ID);
    assert.equal(service.aggregateRating,undefined);
    assert.equal(service.price,undefined);
  });
  test(s.id + ': breadcrumb and FAQ reflect visible page content',()=>{
    const graph=serviceGraph(s)['@graph'];
    const crumbs=graph.find(x=>x['@type']==='BreadcrumbList').itemListElement;
    assert.deepEqual(crumbs.map(x=>x.position),[1,2,3]);
    assert.deepEqual(crumbs.map(x=>x.item),['/','/szolgaltatasok',servicePath(s.id)].map(absoluteUrl));
    assert.deepEqual(graph.find(x=>x['@type']==='FAQPage').mainEntity.map(x=>[x.name,x.acceptedAnswer.text]),s.faq);
    assert.ok(s.refs.every(id=>projects.some(x=>x.id===id)));
  });
}
