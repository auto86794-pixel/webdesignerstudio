export const projects = [
  {
    id: 'travelvia',
    name: 'TravelVia',
    category: 'website',
    type: 'Utazási portál',
    status: 'Élő weboldal',
    image: '/references/travelvia.webp',
    imageAlt: 'TravelVia élő kezdőlapja, Szantorini és a repülőjegykereső',
    width: 1348,
    height: 926,
    description: 'Utazási inspiráció, repülőjegykereső és útitervezés egy modern, mobilbarát felületen.',
    tags: ['Weboldal', 'Utazástervező', 'Magazin'],
    detail: 'A TravelVia élő kezdőlapja utazási keresőt, útikalauzokat, ajánlót és tervező funkciókat kapcsol össze.',
    features: ['Repülőjegykereső és úti célok', 'Utazásajánló és útitervező', 'Magazin és mobilbarát felület'],
    url: 'https://www.travelvia.hu/',
    linkLabel: 'Élő weboldal: travelvia.hu',
  },
  {
    id: 'autodealercrm',
    name: 'AutoDealerCRM',
    category: 'app',
    type: 'Üzleti rendszer',
    status: 'Élő bemutatkozó oldal',
    image: '/references/autodealercrm.webp',
    imageAlt: 'AutoDealerCRM élő nyilvános bemutatkozó oldala sötétzöld arculattal és autóval',
    width: 1348,
    height: 926,
    description: 'Az autókereskedői készletkezelő és ügyfélkapcsolati rendszer funkcióinak prémium bemutatása.',
    tags: ['Webapp', 'CRM', 'Termékoldal'],
    detail: 'Az AutoDealerCRM nyilvános termékoldala sötétzöld–arany arculattal mutatja be az autókereskedői rendszer készletkezelési és ügyfélkapcsolati funkcióit. A kép nem a belső CRM kezelőfelülete.',
    features: ['Autókészlet és profitkalkuláció bemutatása', 'Ügyfélkapcsolati és értékesítési folyamatok', 'Csomagok és demóigénylés'],
    url: 'https://autodealercrm-web.vercel.app/',
    linkLabel: 'Élő bemutatkozó oldal',
  },
  {
    id: 'tortaai',
    name: 'TortaAI',
    category: 'website',
    type: 'Prémium céges oldal',
    status: 'Élő weboldal',
    image: '/references/tortaai.webp',
    imageAlt: 'TortaAI kezdőlapja, bézs–arany arculat és prémium torta',
    width: 1353,
    height: 929,
    description: 'Egyedi torták bemutatása, prémium arculat és AI-támogatott tortatervezési élmény egy modern oldalon.',
    tags: ['Weboldal', 'AI-tortatervező', 'Galéria'],
    detail: 'A tortaai.hu letisztult bézs–arany arculata prémium tortákat és AI-támogatott tervezési lehetőséget mutat be.',
    features: ['Prémium, reszponzív bemutatkozó felület', 'Alkalom szerinti kínálat és inspirációs galéria', 'AI-támogatott tortatervező és ajánlatkérés'],
    url: 'https://www.tortaai.hu/',
    linkLabel: 'Élő weboldal: tortaai.hu',
  },
];

export const filters = [
  { id: 'all', label: 'Összes' },
  { id: 'website', label: 'Weboldalak' },
  { id: 'app', label: 'Webalkalmazások' },
];

export function filterProjects(filter) {
  return filter === 'all' ? projects : projects.filter(p => p.category === filter);
}
