import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_URL, absoluteUrl, INDEXABLE_PATHS, ORGANIZATION_ID, WEBSITE_ID } from '../lib/site.mjs';
import { pageMetadata, siteGraph, homeGraph, servicesGraph, referencesGraph, faqs, services, safeJsonLd } from '../lib/seo.mjs';
import { PRIVACY_URL } from '../lib/privacy.mjs';
import { projects } from '../lib/portfolio.mjs';
import robots from '../app/robots.js';
import sitemap from '../app/sitemap.js';

test('canonical host matches production www domain and privacy URL',()=>{assert.equal(SITE_URL,'https://www.webdesignerstudio.hu');assert.equal(absoluteUrl('/'),'https://www.webdesignerstudio.hu/');assert.equal(PRIVACY_URL,'https://www.webdesignerstudio.hu/adatkezeles')});
test('unique indexable canonical and matching OG URL on every public page',()=>{for(const path of INDEXABLE_PATHS){const m=pageMetadata({path});assert.equal(m.alternates.canonical,absoluteUrl(path));assert.equal(m.openGraph.url,m.alternates.canonical);assert.equal(m.robots.index,true);assert.match(m.openGraph.images[0].url,/^https:\/\/www\.webdesignerstudio\.hu\//)}});
test('privacy stays noindex and outside sitemap',()=>{assert.equal(pageMetadata({path:'/adatkezeles',index:false}).robots.index,false);assert.ok(!sitemap().some(p=>p.url.endsWith('/adatkezeles')))});
test('sitemap lists exactly three canonical pages, no duplicate or API routes',()=>{assert.deepEqual(sitemap().map(x=>x.url),['https://www.webdesignerstudio.hu/','https://www.webdesignerstudio.hu/szolgaltatasok','https://www.webdesignerstudio.hu/referenciak']);assert.equal(new Set(sitemap().map(x=>x.url)).size,3)});
test('OAI SearchBot and default crawlers may access content but not API',()=>{const r=robots();assert.equal(r.sitemap,absoluteUrl('/sitemap.xml'));for(const agent of ['*','OAI-SearchBot']){const rule=r.rules.find(x=>x.userAgent===agent);assert.equal(rule.allow,'/');assert.equal(rule.disallow,'/api/')}});
test('organization and website identifiers match canonical',()=>{const [org,web]=siteGraph['@graph'];assert.equal(org['@id'],ORGANIZATION_ID);assert.equal(web['@id'],WEBSITE_ID);assert.equal(web.publisher['@id'],ORGANIZATION_ID);assert.ok(!org.aggregateRating);assert.ok(!org.address)});
test('home FAQ schema exactly matches visible FAQ data',()=>{const faq=homeGraph()['@graph'].find(n=>n['@type']==='FAQPage');assert.deepEqual(faq.mainEntity.map(x=>({question:x.name,answer:x.acceptedAnswer.text})),faqs);assert.equal(faq.mainEntity.length,7)});
test('catalog uses visible service content without invented prices',()=>{const c=servicesGraph()['@graph'].find(n=>n['@type']==='OfferCatalog');assert.equal(c.itemListElement.length,services.length);for(const [i,offer] of c.itemListElement.entries()){assert.equal(offer.itemOffered.name,services[i].name);assert.equal(offer.itemOffered.description,services[i].description);assert.equal(offer.itemOffered.provider['@id'],ORGANIZATION_ID);assert.equal(offer.price,undefined)}});
test('reference list contains only real supplied three project URLs and images',()=>{const list=referencesGraph()['@graph'].find(n=>n['@type']==='ItemList');assert.equal(list.numberOfItems,3);assert.deepEqual(list.itemListElement.map(x=>x.item.url),projects.map(p=>p.url));assert.ok(list.itemListElement.every(x=>x.item.image.startsWith(SITE_URL+'/references/')))});
test('structured data serializes without raw HTML script injection',()=>{const s=safeJsonLd({text:'</script><script>alert(1)</script>'});assert.ok(!s.includes('<'));assert.deepEqual(JSON.parse(s),{text:'</script><script>alert(1)</script>'})});
