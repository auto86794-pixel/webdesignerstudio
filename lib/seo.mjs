import { articles, knowledgePath, articlePath, knowledgeTitle, knowledgeDescription } from './articles.mjs';
import { casePath } from './case-studies.mjs';
import { SITE_URL, SITE_NAME, SITE_EMAIL, FACEBOOK_URL, HOME_TITLE, HOME_DESCRIPTION, absoluteUrl, ORGANIZATION_ID, WEBSITE_ID, offerId } from './site.mjs';
import { findServicePage, servicePath } from './service-pages.mjs';
import { projects } from './portfolio.mjs';

export const services = [
  { id: 'weboldalkeszites', name: 'Céges weboldalkészítés', description: 'Reszponzív bemutatkozó oldalak és céges honlapok, amelyek világosan ismertetik a vállalkozás szolgáltatásait, referenciáit és kapcsolatfelvételi lehetőségeit.', audience: 'Vállalkozásoknak, amelyek professzionális online megjelenést szeretnének.', features: ['Átlátható tartalmi szerkezet és mobilbarát felület', 'Szolgáltatások, referenciák és kapcsolatfelvétel', 'Keresőbarát címsorok, oldalcímek és metaleírások'] },
  { id: 'landing-oldal', name: 'Landing oldal készítése', description: 'Egy célra épített oldal, amely egy szolgáltatást, kampányt vagy ajánlatot mutat be, és egyértelmű következő lépéshez vezeti a látogatót.', audience: 'Új szolgáltatás, kampány vagy termék bemutatásához.', features: ['Célzott üzenet és logikus tartalmi sorrend', 'Egyértelmű ajánlatkérési lehetőség', 'Asztali és mobil használhatóság'] },
  { id: 'webalkalmazas', name: 'Egyedi webalkalmazás fejlesztése', description: 'A vállalkozás konkrét munkafolyamatára szabott böngészős eszközök, kalkulátorok, adminfelületek vagy ügyfélkezelési megoldások.', audience: 'Olyan cégeknek, amelyek egy üzleti folyamatot szeretnének digitalizálni.', features: ['Igényfelmérés és funkciótervezés', 'Adatkezelési és jogosultsági igények tisztázása', 'A szükséges funkciókhoz illeszkedő kezelőfelület'] },
  { id: 'weboldal-megujitas', name: 'Weboldal megújítása és továbbfejlesztése', description: 'Meglévő weboldalak és webappok tartalmi, vizuális és funkcionális korszerűsítése az aktuális igények alapján.', audience: 'Már működő, de nehezen használható vagy elavult weboldal esetén.', features: ['A meglévő oldal és célok áttekintése', 'Mobilos használhatóság és tartalmi struktúra javítása', 'URL-ek és fontos meglévő funkciók megőrzésének megtervezése'] },
  { id: 'seo-geo', name: 'SEO és AI keresőoptimalizálás', description: 'Technikai és tartalmi fejlesztések a keresők és AI-alapú keresési rendszerek számára érthető, feltérképezhető weboldalért.', audience: 'Vállalkozásoknak, amelyek javítani szeretnék organikus online felfedezhetőségüket.', features: ['Technikai SEO és indexelési beállítások', 'Hasznos tartalom, belső linkek és strukturált adatok', 'Keresőkonzol-adatok alapján tervezett követés'] },
];

export const faqs = [
  { question: 'Mennyibe kerül egy weboldal?', answer: 'Az ár az oldalak számától, a tartalomtól, a funkcióktól és az egyedi igényektől függ. Az egyeztetést követő személyre szabott ajánlatban rögzíthetők a feladatok és a költségek.' },
  { question: 'Mennyi idő alatt készül el?', answer: 'A határidőt az igények és a szükséges tartalmak ismeretében határozzuk meg. Egy egyszerű landing oldal általában gyorsabban elkészíthető, mint egy összetett webalkalmazás.' },
  { question: 'Meglévő weboldalt is át lehet alakítani?', answer: 'Igen. A Webdesigner Studio meglévő weboldalak és webalkalmazások továbbfejlesztésével is foglalkozik. Áttekintjük, mely elemeket érdemes megőrizni, és mi szorul megújításra.' },
  { question: 'Telefonon is jól fog működni?', answer: 'A tervezésnél a mobilos, tabletes és asztali használhatóságot is figyelembe vesszük. A tartalmi és kezelőfelületi elrendezést a különböző kijelzőméretekhez igazítjuk.' },
  { question: 'Mi a különbség a weboldal és a webalkalmazás között?', answer: 'Egy céges weboldal elsősorban információt nyújt és segíti a kapcsolatfelvételt. Egy webalkalmazás interaktív üzleti feladatot is végezhet, például kalkulációt, nyilvántartást vagy adatkezelést.' },
  { question: 'Mitől található meg egy weboldal a Google és az AI-keresők találataiban?', answer: 'A feltérképezhető oldalak, a valódi és jól tagolt szakmai tartalom, az egyértelmű címek, a belső linkek és a hiteles referenciák segítik a felfedezhetőséget. A találati helyezés és az AI-ajánlás nem garantálható.' },
  { question: 'Hogyan kérhetek ajánlatot?', answer: 'Az online ajánlatkérőben adja meg elérhetőségét, a projekt típusát és rövid leírását. Közvetlenül e-mailben is írhat a Webdesigner Studiónak.' },
];

export function pageMetadata({ path = '/', title = HOME_TITLE, description = HOME_DESCRIPTION, index = true, image, type = 'website' } = {}) {
  const url = absoluteUrl(path);
  const socialImage = image ? { url: absoluteUrl(image.image), width: image.width, height: image.height, alt: image.imageAlt } : { url: absoluteUrl('/og-image.png'), width: 1200, height: 630, alt: 'Webdesigner Studio – Ötletét valóra váltjuk!' };
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, locale: 'hu_HU', type, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description, images: [socialImage.url] },
    robots: { index, follow: true, ...(index ? { googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } } : {}) },
  };
}

export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_NAME, url: absoluteUrl('/'), logo: absoluteUrl('/logo-w.svg'), description: HOME_DESCRIPTION, email: SITE_EMAIL, sameAs: [FACEBOOK_URL], hasOfferCatalog: { '@id': offerId } },
    { '@type': 'WebSite', '@id': WEBSITE_ID, name: SITE_NAME, url: absoluteUrl('/'), inLanguage: 'hu-HU', publisher: { '@id': ORGANIZATION_ID } },
  ],
};

function webPage(path, name, description, type = 'WebPage') {
  const url = absoluteUrl(path);
  return { '@type': type, '@id': url + '#webpage', url, name, description, inLanguage: 'hu-HU', isPartOf: { '@id': WEBSITE_ID }, about: { '@id': ORGANIZATION_ID } };
}
function breadcrumbs(path, name, parent) {
  return { '@type': 'BreadcrumbList', '@id': absoluteUrl(path) + '#breadcrumb', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Kezdőlap', item: absoluteUrl('/') }, ...(parent ? [{ '@type': 'ListItem', position: 2, name: parent.name, item: absoluteUrl(parent.path) }] : []), { '@type': 'ListItem', position: parent ? 3 : 2, name, item: absoluteUrl(path) }] };
}
export function homeGraph() {
  return { '@context': 'https://schema.org', '@graph': [webPage('/', HOME_TITLE, HOME_DESCRIPTION), { '@type': 'FAQPage', '@id': absoluteUrl('/#gyik'), url: absoluteUrl('/#gyik'), mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }] };
}
export const servicesTitle = 'Weboldalkészítés, webapp fejlesztés és SEO | Webdesigner Studio';
export const servicesDescription = 'Céges weboldal, landing oldal, egyedi webalkalmazás, SEO és meglévő oldal megújítása: ismerje meg a Webdesigner Studio szolgáltatásait és a választás szempontjait.';
export function servicesGraph() {
  const page = webPage('/szolgaltatasok', servicesTitle, servicesDescription, 'CollectionPage');
  page.breadcrumb = { '@id': absoluteUrl('/szolgaltatasok#breadcrumb') };
  page.mainEntity = { '@id': offerId };
  const catalog = { '@type': 'OfferCatalog', '@id': offerId, name: 'Webdesigner Studio szolgáltatások', itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': serviceEntityId(s.id), name: s.name, description: s.description, serviceType: s.name, url: absoluteUrl(findServicePage(s.id) ? servicePath(s.id) : '/szolgaltatasok#' + s.id), provider: { '@id': ORGANIZATION_ID } } })) };
  return { '@context': 'https://schema.org', '@graph': [page, breadcrumbs('/szolgaltatasok','Szolgáltatások'), catalog] };
}
export const referencesTitle = 'Weboldal és webalkalmazás referenciák | Webdesigner Studio';
export const referencesDescription = 'A Webdesigner Studio három bemutatott digitális projektje: TravelVia, AutoDealerCRM és TortaAI. Fedezze fel a nyilvános weboldalakat és bemutatott funkcióikat.';
export function referencesGraph() {
  const path = '/referenciak';
  const page = webPage(path, referencesTitle, referencesDescription, 'CollectionPage');
  page.breadcrumb = { '@id': absoluteUrl(path + '#breadcrumb') };
  page.mainEntity = { '@id': absoluteUrl(path + '#projektek') };
  return { '@context': 'https://schema.org', '@graph': [page, breadcrumbs(path,'Referenciák'), { '@type': 'ItemList', '@id': absoluteUrl(path + '#projektek'), name: 'Bemutatott projektek', numberOfItems: projects.length, itemListElement: projects.map((p,i) => ({ '@type': 'ListItem', position: i + 1, item: projectEntity(p) })) }] };
}
export function safeJsonLd(value) { return JSON.stringify(value).replace(/</g, '\\u003c'); }

export function serviceEntityId(id) {
  return findServicePage(id) ? absoluteUrl(servicePath(id) + '#service') : absoluteUrl('/szolgaltatasok#' + id);
}
export function serviceGraph(detail) {
  const path = servicePath(detail.id);
  const page = webPage(path, detail.title, detail.description);
  page.breadcrumb = { '@id': absoluteUrl(path + '#breadcrumb') };
  page.mainEntity = { '@id': serviceEntityId(detail.id) };
  const entry = services.find(s => s.id === detail.id);
  return { '@context': 'https://schema.org', '@graph': [
    page, breadcrumbs(path, detail.name, { name: 'Szolgáltatások', path: '/szolgaltatasok' }),
    { '@type': 'Service', '@id': serviceEntityId(detail.id), name: detail.name, description: entry.description, serviceType: detail.name, url: absoluteUrl(path), provider: { '@id': ORGANIZATION_ID } },
    { '@type': 'FAQPage', '@id': absoluteUrl(path + '#gyik'), url: absoluteUrl(path + '#gyik'), mainEntity: detail.faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
  ] };
}

export function projectEntity(p) {
  return { '@type': 'CreativeWork', '@id': absoluteUrl(casePath(p.id) + '#project'), name: p.name, description: p.detail, url: p.url, image: absoluteUrl(p.image), subjectOf: { '@id': absoluteUrl(casePath(p.id) + '#article') } };
}
export function caseGraph(study) {
  const path = casePath(study.id), url = absoluteUrl(path), p = study.project;
  const page = webPage(path, study.title, study.description);
  page.breadcrumb = { '@id': url + '#breadcrumb' };
  page.mainEntity = { '@id': url + '#article' };
  const article = { '@type': 'Article', '@id': url + '#article', headline: study.heading, description: study.description, url, mainEntityOfPage: { '@id': page['@id'] }, inLanguage: 'hu-HU', author: { '@id': ORGANIZATION_ID }, publisher: { '@id': ORGANIZATION_ID }, image: absoluteUrl(p.image), about: { '@id': projectEntity(p)['@id'] } };
  return { '@context': 'https://schema.org', '@graph': [page, breadcrumbs(path, p.name, { name: 'Referenciák', path: '/referenciak' }), article, projectEntity(p), { '@type': 'FAQPage', '@id': url + '#gyik', url: url + '#gyik', mainEntity: study.questions.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }] };
}

export function articleEntity(a) {
  const url = absoluteUrl(articlePath(a.id));
  return { '@type': 'BlogPosting', '@id': url + '#article', headline: a.title, description: a.description, url, mainEntityOfPage: { '@id': url + '#webpage' }, inLanguage: 'hu-HU', articleSection: a.category, author: { '@id': ORGANIZATION_ID }, publisher: { '@id': ORGANIZATION_ID }, image: absoluteUrl('/og-image.png') };
}
export function knowledgeGraph() {
  const url = absoluteUrl(knowledgePath);
  const page = webPage(knowledgePath, knowledgeTitle, knowledgeDescription, 'CollectionPage');
  page.breadcrumb = { '@id': url + '#breadcrumb' };
  page.mainEntity = { '@id': url + '#cikkek' };
  return { '@context': 'https://schema.org', '@graph': [page, breadcrumbs(knowledgePath, 'Tudástár'), { '@type': 'ItemList', '@id': url + '#cikkek', name: 'Szakmai cikkek', numberOfItems: articles.length, itemListElement: articles.map((a,i)=>({ '@type':'ListItem', position:i+1, item:articleEntity(a) })) }] };
}
export function articleGraph(a) {
  const path = articlePath(a.id), url = absoluteUrl(path);
  const page = webPage(path, a.title, a.description);
  page.breadcrumb = { '@id': url + '#breadcrumb' };
  page.mainEntity = { '@id': url + '#article' };
  return { '@context':'https://schema.org', '@graph': [page, breadcrumbs(path, a.title, { name:'Tudástár', path:knowledgePath }), { ...articleEntity(a), ...(a.sources ? { citation: a.sources.map(s=>s.url) } : {}) }, { '@type':'FAQPage', '@id':url + '#gyik', url:url + '#gyik', mainEntity:a.faq.map(([question, answer])=>({ '@type':'Question', name:question, acceptedAnswer:{ '@type':'Answer', text:answer } })) }] };
}
