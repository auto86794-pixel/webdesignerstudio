import { projects } from './portfolio.mjs';

export const casePath = id => '/referenciak/' + id;
export const caseStudies = [
  {
    id: 'travelvia',
    title: 'TravelVia – utazási portál és webalkalmazás | Webdesigner Studio',
    description: 'TravelVia esettanulmány: utazási inspiráció, keresőfunkciók, útitervezés és magazin egy reszponzív, tartalomközpontú weboldalon.',
    heading: 'TravelVia – utazási portál',
    intro: 'Egy utazási célok köré szervezett digitális felület, amely a böngészést, az inspirációgyűjtést és az út megtervezéséhez szükséges eszközöket egy helyen mutatja be.',
    goal: 'Az utazási témájú weboldal tervezési kihívása, hogy az inspiráló képek és szerkesztett tartalmak mellett a keresési funkciók is jól megtalálhatók legyenek. A TravelVia nyilvános kezdőlapja ezeknek az eltérő látogatói igényeknek közös kiindulópontot ad.',
    design: 'Az utazási fotókkal, tengerparti vizuális világgal és jól elkülönített keresőterülettel kialakított kezdőlap a felfedezésre irányítja a figyelmet. A kategóriák és szerkesztett tartalmak többféle útvonalat kínálnak a további tájékozódáshoz.',
    decisions: [
      ['Keresés a nyitófelületen', 'A repülőjegykereső a kezdőlapon is elérhető, így a célzottan érkező látogatónak nem kell először a magazint végigböngésznie.'],
      ['Inspiráció és úti célok', 'A célállomásokhoz kapcsolódó tartalmak és vizuális ajánlók segítik az ötletgyűjtést, amikor az utazó még nem döntött.'],
      ['Tervezési funkciók', 'Az útitervezési és ajánló megoldások a tartalomfogyasztás mellett interaktív feladatokat is támogatnak.'],
      ['Tartalomközpontú szerkezet', 'A portál nem egyetlen ajánlat köré épül: a magazin és a funkcionális eszközök elkülönülő, de összekapcsolható szerepet kapnak.'],
    ],
    lesson: 'Hasonló portál esetén érdemes már a kezdetektől elkülöníteni a keresési, inspirációs és tervezési igényeket. Az összetett tartalmi szerkezet mellett az egyszerű navigáció és az egyértelmű első lépések fontosak.',
    related: ['weboldalkeszites','webalkalmazas','seo-geo'],
    questions: [
      ['Milyen jellegű projekt a TravelVia?', 'Utazási témájú tartalomközpontú portál és interaktív webes eszközök bemutatója.'],
      ['Mely funkciók ismerhetők meg a nyilvános felületen?', 'A kereső, az úti célok, az ajánlók, az útitervezés és a magazin területei. Az aktuális kínálat az élő oldalon ellenőrizhető.'],
    ],
  },
  {
    id: 'autodealercrm',
    title: 'AutoDealerCRM – üzleti rendszer termékoldala | Webdesigner Studio',
    description: 'AutoDealerCRM esettanulmány: autókereskedői CRM, készletkezelés, profitkalkuláció és a digitális termék nyilvános bemutatása.',
    heading: 'AutoDealerCRM – autókereskedői üzleti rendszer',
    intro: 'Egy autókereskedések számára kialakított digitális üzleti megoldás nyilvános bemutatója. A megjelenés célja a rendszer funkcióinak és felhasználási területének világos ismertetése.',
    goal: 'Összetettebb üzleti alkalmazások esetén a leendő felhasználó számára először azt kell egyértelművé tenni, milyen napi problémákra szolgálhat a megoldás. Az AutoDealerCRM bemutatóoldala a készletkezelés, az értékesítési folyamatok és az ügyfélkapcsolati funkciók köré szervezi az üzenetet.',
    design: 'A nyilvános termékoldalon a sötétzöld–arany arculat és az autós vizuális elemek az iparági fókuszt hangsúlyozzák. A termékfunkciók és a demóigénylés elkülönített tartalmi egységekben jelennek meg.',
    decisions: [
      ['Készletkezelés és értékesítés', 'A termékoldal bemutatja az autókészlet, a profitkalkuláció és az értékesítési folyamatok kezelésére szánt funkciókat.'],
      ['Ügyfélkapcsolati szemlélet', 'A CRM funkciók az érdeklődők és ügyfelek követésének üzleti célját ismertetik.'],
      ['Termék- és alkalmazásfelület elkülönítése', 'A nyilvános bemutató nem azonos a belső CRM kezelőfelületével. A referenciakép a termékoldalt mutatja, nem az adminisztrációs rendszert.'],
      ['Demóigénylés', 'A termékről tájékozódó érdeklődő számára a bemutató és a lehetőségek további egyeztetése külön következő lépés.'],
    ],
    lesson: 'Egy üzleti rendszer bemutatóoldala akkor közérthető, ha az összes funkció felsorolása helyett megmutatja, melyik feladatot támogatja a megoldás. A belső alkalmazás jogosultságait és az ügyféladatokat a nyilvános bemutatótól elkülönítve kell kezelni.',
    related: ['webalkalmazas','landing-oldal','weboldalkeszites'],
    questions: [
      ['A képernyőkép a belső CRM-et mutatja?', 'Nem, a kép a nyilvános termékoldalról készült. A belső kezelőfelület nem része ennek a nyilvános referenciának.'],
      ['Milyen felhasználási területet mutat be a projekt?', 'Autókereskedői készletkezelés, értékesítés és ügyfélkapcsolati folyamatok digitális támogatását.'],
    ],
  },
  {
    id: 'tortaai',
    title: 'TortaAI – prémium weboldal és AI-tortatervezés | Webdesigner Studio',
    description: 'TortaAI esettanulmány: prémium torták, inspirációs galéria, AI-támogatott tervezési élmény és ajánlatkérés egy weboldalon.',
    heading: 'TortaAI – prémium bemutatkozás és AI-élmény',
    intro: 'A TortaAI egy vizuális termékkínálatot, ötletgyűjtést és AI-támogatott tervezési lehetőséget kapcsol össze. A felület középpontjában az egyedi torták bemutatása áll.',
    goal: 'Az egyedi készítésű termékeknél a látogató gyakran elképzeléssel, nem pedig kész megrendelési specifikációval érkezik. A weboldalnak ezért egyszerre kell inspirációt adnia, segítenie a tájékozódást és egyértelműen megmutatnia a kapcsolatfelvétel következő lépését.',
    design: 'A bézs–arany színvilág, a hangsúlyos tortafotók és a letisztult elrendezés a termék vizuális értékét emelik ki. A nyilvános bemutató a termékjelleghez illeszkedő arculatot és az interaktív tervezési lehetőséget egy felületen jeleníti meg.',
    decisions: [
      ['Termékfotók és arculat', 'A hangsúlyos nyitókép és a visszafogott színek a kínálatra irányítják a figyelmet.'],
      ['Alkalom szerinti inspiráció', 'A kategóriák és a galéria a különböző eseményekhez keresett ötletek közötti tájékozódást támogatják.'],
      ['AI-támogatott tortatervezés', 'A tervezési lehetőség segíthet egy vizuális elképzelés megfogalmazásában. A végleges, elkészíthető torta részletei külön egyeztetést igényelhetnek.'],
      ['Kapcsolatfelvétel', 'A látogató a vizuális ötletek és a kínálat megismerése után ajánlatot kérhet.'],
    ],
    lesson: 'Vizuális termékek és személyre szabott szolgáltatások esetében az inspirációt és az ajánlatkérést érdemes összehangolni. Az interaktív funkció csak akkor ad valódi értéket, ha illeszkedik az ügyfél döntési folyamatához.',
    related: ['weboldalkeszites','landing-oldal','webalkalmazas'],
    questions: [
      ['Miben különbözik a TortaAI a hagyományos galériától?', 'A termékinspiráció mellett AI-támogatott tortatervezési lehetőséget is bemutat.'],
      ['Az AI-terv kész megrendelést jelent?', 'Nem feltétlenül. A tényleges megvalósíthatóságot, részleteket és ajánlatot külön kell egyeztetni.'],
    ],
  },
];
export const casePaths = caseStudies.map(s => casePath(s.id));
export function findCaseStudy(id) {
  const study = caseStudies.find(s => s.id === id);
  const project = projects.find(p => p.id === id);
  return study && project ? { ...study, project } : undefined;
}
