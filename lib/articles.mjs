export const knowledgePath = '/tudastar';
export const articlePath = id => knowledgePath + '/' + id;
export const knowledgeTitle = 'Szakmai tudástár – weboldalkészítés, webapp és SEO | Webdesigner Studio';
export const knowledgeDescription = 'Gyakorlati útmutatók vállalkozásoknak weboldalkészítésről, költségekről, webalkalmazásokról, ügyfélszerzésről és keresőoptimalizálásról.';

export const articles = [
  {
    id: 'mennyibe-kerul-egy-ceges-weboldal',
    title: 'Mennyibe kerül egy céges weboldal?',
    category: 'Weboldaltervezés',
    description: 'Milyen tételekből áll a céges honlap ára? Ismerje meg a fejlesztés, tartalom, integrációk és üzemeltetés költségeit, valamint az ajánlatkérés szempontjait.',
    intro: 'A céges weboldal költsége nem pusztán az oldalak számától függ. Egy átgondolt ajánlatban az egyszeri fejlesztési feladatok mellett az üzemeltetés, a tartalom és a későbbi bővítés feltételei is világosan látszanak.',
    answer: 'A weboldal ára a projekt terjedelmétől és a szükséges funkcióktól függ. Érdemes az egyszeri fejlesztést, az ismétlődő kiadásokat és az esetleges későbbi bővítéseket külön összehasonlítani. Az alábbi útmutató nem árlista, hanem a személyre szabott ajánlat előkészítését segíti.',
    sections: [
      { id:'cel', heading:'Először a weboldal célját határozzuk meg', paragraphs:[
        'Egy egylapos bemutatkozásnak más a feladata, mint egy szerkeszthető, több szolgáltatást bemutató céges honlapnak. Ha a látogató időpontot foglal, ajánlatot számol vagy fiókban kezel adatokat, a projekt már részben webalkalmazási feladatokat is tartalmazhat.',
        'Az első egyeztetésen ezért azt érdemes meghatározni, milyen döntésre szeretnénk eljuttatni a látogatót. Ha egyetlen szolgáltatásra kérünk ajánlatot, a landing oldal lehet megfelelő; ha többféle szolgáltatást ismertetünk, külön aloldalak és átlátható navigáció lehet indokolt.'
      ]},
      { id:'egyszeri-koltsegek', heading:'Egyszeri fejlesztési költségek', paragraphs:[
        'Az árat befolyásolja a tervezés, az egyedi arculat, a mobilos kialakítás, a szükséges funkciók és az átadandó tartalom mennyisége. A kész szövegek, jogszerűen használható fényképek és már meglévő logó csökkenthetik az előkészítési feladatokat.'
      ], bullets:[
        'Oldaltervezés: milyen oldalakra, navigációra és tartalmi szerkezetre van szükség?',
        'Kivitelezés: sablonra épülő vagy egyedileg tervezett megjelenés, reszponzív elrendezés.',
        'Funkciók: kapcsolatfelvétel, galéria, keresés, külső szolgáltatások vagy adatbázis.',
        'Tartalom és ellenőrzés: szöveg, képek, metaadatok, mobilos próba és funkcionális tesztek.'
      ]},
      { id:'uzemeltetes', heading:'Ismétlődő költségek és éves tervezés', paragraphs:[
        'A domain megújítása, a tárhely, a fizetős szolgáltatások és bizonyos licencek külön tételt jelenthetnek. Az oldalmotor és a funkciók alapján karbantartási, mentési vagy támogatási feladatokra is szükség lehet.',
        'Kérdezze meg, ki fizeti a szolgáltatói díjakat, kié lesz a domain és a hozzáférések, illetve mi tartozik a támogatás körébe. Az egyéves összehasonlítás hasznos kiindulópont: egyszeri fejlesztés + az első év ismétlődő költségei + előre egyeztetett kiegészítések. Így nem csak a kezdőösszeget látja.'
      ]},
      { id:'ajanlat', heading:'Hogyan hasonlítsuk össze az ajánlatokat?', paragraphs:[
        'Kérjen azonos tartalmú ajánlatot több fejlesztőtől. Egy olcsóbb csomag nem feltétlenül rossz választás, de ellenőrizze, milyen feladatok maradnak ki belőle. Egy magasabb összeg sem garantál önmagában jobb üzleti eredményt.',
        'Fontos tisztázni az ár adótartalmát, a módosítások számát, a fizetési ütemet, az átadási feltételeket és a külön díjazott bővítéseket. Ha még nincs kész specifikáció, az első egyeztetés célja lehet maga a feladatlista pontosítása.'
      ]},
    ],
    checklist:['Sorolja fel a szükséges oldalakat és funkciókat.','Jelezze, hogy van-e domainje, logója és kész tartalma.','Kérjen bontást az egyszeri és az ismétlődő díjakról.','Tisztázza a hozzáféréseket, az átadást és a támogatást.'],
    faq:[
      ['Kell előre pontos költségkeretet megadnom?', 'Nem feltétlenül, de a reális keret segít kiválasztani, mi kerüljön az első változatba, és mi valósulhat meg később.'],
      ['Lehet fokozatosan bővíteni egy céges weboldalt?', 'Igen, ha a kiinduló technikai és tartalmi szerkezetet a későbbi igények figyelembevételével alakítják ki.'],
    ],
    services:['weboldalkeszites','landing-oldal','webalkalmazas'], cases:['tortaai'], related:['weboldal-vagy-webalkalmazas','hogyan-valasszunk-weboldalkeszitot'],
  },
  {
    id:'weboldal-vagy-webalkalmazas',
    title:'Mi a különbség a weboldal és a webalkalmazás között?',
    category:'Digitális fejlesztés',
    description:'Weboldal vagy webalkalmazás? Gyakorlati összehasonlítás célok, funkciók, adatkezelés, fejlesztési igények és üzleti példák alapján.',
    intro:'A weboldal és a webalkalmazás egyaránt böngészőben használható, de eltérő feladatokat helyez előtérbe. A jó választás attól függ, hogy elsősorban bemutatkozni vagy üzleti műveleteket támogatni szeretne.',
    answer:'A weboldal elsődleges célja általában az információátadás és a kapcsolatfelvétel. A webalkalmazás interaktív műveleteket végez: adatokat rögzít, kezel, számol, vagy egy munkafolyamatot támogat. A két kategória között lehet átfedés.',
    sections:[
      {id:'weboldal',heading:'Mikor elegendő egy céges weboldal?',paragraphs:[
        'Ha a vállalkozás szolgáltatásait, elérhetőségét, referenciáit és ajánlatait szeretné ismertetni, egy jól szervezett weboldal elegendő lehet. A weboldal is tartalmazhat űrlapot, galériát, keresőt vagy más egyszerű interaktív elemet.',
        'Például egy helyi szolgáltató bemutathatja a munkáit, leírhatja az együttműködés menetét, és ajánlatkérésre vezetheti az érdeklődőt. Ehhez nem feltétlenül kell belépési felület vagy összetett adatbázis.'
      ]},
      {id:'webalkalmazas',heading:'Mikor indokolt a webalkalmazás?',paragraphs:[
        'Ha rendszeresen ugyanazt a műveletet végzi több munkatárs, ügyfél vagy partner, érdemes megvizsgálni a digitalizálás lehetőségét. Egy kalkulátor elvégezheti az előre meghatározott számításokat, egy ügyfélkezelő pedig segíthet követni a megkereséseket.',
        'A tervezésnél nem elég az esztétikus kezelőfelület. Az üzleti szabályok, a hibakezelés, a jogosultságok és az adatmentési igények is meghatározzák a működést.'
      ],bullets:['Ügyfélkapcsolati és értékesítési nyilvántartás.','Készletkezelés, keresés és szűrés.','Ajánlatkészítés, kalkuláció vagy feladatkezelés.','Egyedi ügyfél- vagy munkatársi kezelőfelület.']},
      {id:'osszehasonlitas',heading:'A különbség az igényfelmérésben is látszik',paragraphs:[
        'Weboldalnál az első kérdés, hogy mit szeretnénk közölni a látogatóval és milyen következő lépést várunk tőle. Webalkalmazásnál azt is tisztázni kell, milyen adatok kerülnek be, ki láthatja azokat, milyen művelet végezhető el és hogyan kezeljük a kivételeket.'
      ], table:{headers:['Szempont','Weboldal','Webalkalmazás'],rows:[['Fő cél','Bemutatkozás, információ','Feladat vagy munkafolyamat'],['Interakció','Navigáció, kapcsolat','Adatkezelés, műveletek'],['Tartalom','Szolgáltatások, hírek','Nyilvántartás, státuszok'],['Tervezési fókusz','Érthető tartalom, arculat','Üzleti logika, jogosultság']]}},
      {id:'dontes',heading:'Hogyan döntsön a két megoldás között?',paragraphs:[
        'Képzeljen el egy konkrét munkanapot: honnan érkezik az érdeklődő, mit szeretne elvégezni, és mi történik az adataival? Ha az oldal feladata lezárul a kapcsolatfelvétellel, egy céges honlap megfelelő lehet. Ha a folyamatot tovább kell kezelni, külön alkalmazási modul kerülhet mellé.',
        'A két megoldás együtt is működhet: az üzleti termék nyilvános bemutatóoldala érdeklődőket gyűjt, a belső webalkalmazás pedig jogosultság alapján támogatja a napi munkát. Érdemes a legfontosabb funkciókkal kezdeni, majd valódi kipróbálás alapján bővíteni.'
      ]},
    ],
    checklist:['Írja le, mit szeretne elvégezni a felületen.','Azonosítsa a látogatók vagy munkatársak szerepeit.','Gondolja végig, szükséges-e nyilvántartás vagy belépés.','Határozza meg az első változat elengedhetetlen funkcióit.'],
    faq:[['Egy weboldalból később lehet webalkalmazás?', 'Bizonyos funkciók hozzáépíthetők, de összetettebb adatigény esetén a meglévő technikai alapokat külön át kell tekinteni.'],['Kell külön alkalmazást telepíteni?', 'A böngészőből használható megoldások jellemzően külön telepítés nélkül elérhetők; speciális eszközök esetén más feltételek is lehetnek.']],
    services:['weboldalkeszites','webalkalmazas'],cases:['autodealercrm','travelvia'],related:['mennyibe-kerul-egy-ceges-weboldal','hogyan-szerezhet-tobb-ugyfelet-egy-weboldal'],
  },
  {
    id:'hogyan-szerezhet-tobb-ugyfelet-egy-weboldal',
    title:'Hogyan szerezhet több ügyfelet egy jó weboldal?',
    category:'Ügyfélszerzés',
    description:'Gyakorlati útmutató a céges weboldal érdeklődőszerző szerepéhez: célzott ajánlat, bizalom, mobilos használhatóság és mérhető kapcsolatfelvétel.',
    intro:'Egy szép weboldal önmagában nem értékesítési stratégia. Akkor támogatja érdemben az ügyfélszerzést, ha a megfelelő látogató megtalálja, megérti az ajánlatot és könnyen eljut a kapcsolatfelvételig.',
    answer:'A weboldal három egymást követő feladatot támogathat: a releváns látogatók elérését, a bizalom felépítését és az érdeklődésből induló kapcsolatfelvételt. Az üzleti eredmény függ az ajánlattól, a forgalomtól és attól is, hogyan kezeli a vállalkozás a megkereséseket.',
    sections:[
      {id:'latogato',heading:'A megfelelő érdeklődő megtalálása',paragraphs:[
        'A látogatók keresőből, ajánlásokból, közösségi médiából, e-mailből vagy hirdetésekből érkezhetnek. Minden csatornán más lehet a kiinduló szándék, ezért az érkező oldal tartalmát célszerű az üzenethez igazítani.',
        'Egy új szolgáltatást bemutató kampányhoz külön landing oldal készülhet. Az általános céges honlap inkább több belépési pontot kínál, így a látogató maga választhatja ki a megfelelő szolgáltatást.'
      ]},
      {id:'bizalom',heading:'A bizalomépítés fontosabb a hangzatos ígéreteknél',paragraphs:[
        'A látogató néhány kérdésre keres választ: mit kínál a vállalkozás, kinek, miért megfelelő számára, és hogyan lehet vele kapcsolatba lépni? A szolgáltatás egyértelmű leírása és a valós referenciák többet mondhatnak, mint az általános felsőfokú jelzők.',
        'Mutassa be a folyamatot is. A várható egyeztetés, az ajánlat összeállítása és az átadás fő lépései csökkenthetik a bizonytalanságot. Ha nincs közzétehető ügyfélértékelés vagy mérési eredmény, ne helyettesítse kitalált állításokkal.'
      ]},
      {id:'kapcsolat',heading:'Tegye egyszerűvé a kapcsolatfelvételt',paragraphs:[
        'A mobilon is jól látható ajánlatkérő gomb, a működő e-mailes vagy telefonos kapcsolat és a célhoz illeszkedő űrlap segíti a következő lépést. A túl hosszú vagy nehezen értelmezhető űrlap felesleges akadály lehet.',
        'Ellenőrizze a teljes folyamatot a látogató szemszögéből. Sikeres beküldés után érthető visszajelzés jelenik meg? Az értesítés megérkezik a vállalkozás postafiókjába? A beérkező érdeklődést valaki fogadja és válaszol rá?'
      ]},
      {id:'meres',heading:'Eredményeket mérjünk, ne csak látogatottságot',paragraphs:[
        'Ha rendelkezésre állnak a megfelelő adatok, érdemes megkülönböztetni a látogatásokat, a kapcsolatfelvételeket és a ténylegesen megfelelő érdeklődéseket. Például 200 látogatásból 10 beérkezett megkeresés 5 százalékos megkeresési arányt jelent az adott, szemléltető időszakban. Ez nem iparági átlag és nem várható eredmény.',
        'A mérési tervet az üzleti célhoz és az alkalmazott adatkezeléshez kell igazítani. Az adatok alapján egyenként érdemes átgondolni, hogy a forgalom minősége, a nyitóüzenet, az ajánlat vagy a kapcsolatfelvételi folyamat fejlesztése hozhat-e javulást.'
      ]},
    ],
    checklist:['Legyen egyértelmű a fő ajánlat és a célközönség.','Mutasson be valódi referenciákat és elérhetőségeket.','Próbálja ki az ajánlatkérést mobilról is.','Kövesse a beérkezett és a valóban releváns megkereséseket.'],
    faq:[['Garantálható az ügyfélszám növekedése?', 'Nem. A weboldal segíthet az elérésben és a kapcsolatfelvételben, de a tényleges ügyfélszám több üzleti tényezőtől függ.'],['Mikor érdemes landing oldalt használni?', 'Amikor egy konkrét ajánlatot vagy kampányt szeretne bemutatni, és egy jól meghatározott következő lépést vár a látogatótól.']],
    services:['landing-oldal','weboldalkeszites','seo-geo'],cases:['tortaai','autodealercrm'],related:['seo-es-geo-kulonbseg','hogyan-valasszunk-weboldalkeszitot'],
  },
  {
    id:'seo-es-geo-kulonbseg',
    title:'Mi a SEO és a GEO közötti különbség?',
    category:'SEO és AI keresés',
    description:'SEO vagy GEO? A hagyományos keresési láthatóság és az AI-alapú válaszokban való megtalálhatóság közös alapjai, eltérései és gyakorlati ellenőrzése.',
    intro:'A keresés egyre többféle felületen zajlik. A hagyományos találati lista mellett a generatív keresők összefoglaló válaszokat is adhatnak. A tartalmi és technikai alapok mindkét esetben fontosak.',
    answer:'A SEO a weboldal keresőkben való organikus felfedezhetőségét támogatja. A GEO (generatív keresőoptimalizálás) az AI-alapú keresési válaszokban való megtalálhatóságot célzó megközelítés. A GEO nem váltja ki a SEO-t, és egyik sem garantál megjelenést.',
    sections:[
      {id:'seo',heading:'SEO: segítsük a keresőket és a látogatókat',paragraphs:[
        'A hagyományos keresőoptimalizálás feladata többek között az értelmezhető tartalmi szerkezet, a releváns oldalcímek, a követhető belső hivatkozások és a hozzáférhető nyilvános oldalak kialakítása. A Google útmutatója is a látogatók számára hasznos tartalmat és a keresés alapkövetelményeit hangsúlyozza.',
        'Egy céges weboldalon a szolgáltatásokhoz rendelt külön, tartalmas aloldalak lehetőséget adnak arra, hogy egy adott látogatói kérdésre pontosan válaszoljunk. Nem a kulcsszóismétlés, hanem a tényleges igény megválaszolása a cél.'
      ]},
      {id:'geo',heading:'GEO: érthető tartalom az AI-alapú válaszokhoz',paragraphs:[
        'A generatív keresési élmények különböző forrásokat használhatnak a kérdések megválaszolásához. A Google generatív keresési útmutatója szerint az alapvető SEO-gyakorlatok továbbra is fontosak. Az indexelésre és a keresési megjelenésre való alkalmasság azonban nem biztosít automatikus szereplést a generatív válaszokban.',
        'A saját tapasztalatokat és példákat bemutató, jól tagolt tartalom értéket adhat az olvasóknak. Érdemes közérthetően leírni, mit kínál a vállalkozás, hivatkozni a valós referenciákra, és pontosítani a szakmai fogalmakat. Kerülje a nem igazolt teljesítményígéreteket.'
      ]},
      {id:'technika',heading:'Technikai alapok és robotok',paragraphs:[
        'Az oldaltérkép, a canonical cím és az indexelési beállítások segíthetnek a weboldal URL-jeinek következetes kezelésében. A strukturált adatok a látható tartalomhoz illeszkedően írhatják le az oldalt és a szolgáltatásokat, de nem garantálnak kiemelt találatot.',
        'Az OpenAI hivatalos robotleírása megkülönbözteti a keresési célú OAI-SearchBotot és a GPTBotot. A keresési és tanítási célú robotokra külön szabályok alkalmazhatók. A nyilvános tartalom feltérképezésének engedélyezése nem jelent automatikus AI-ajánlást. A robots.txt-t ne használja bizalmas adatok védelmére.'
      ]},
      {id:'meres',heading:'Hogyan ellenőrizhető a felfedezhetőség?',paragraphs:[
        'A saját webhely tulajdonosaként a Google Search Console segítségével ellenőrizheti az indexelési állapotot és a rendelkezésre álló keresési teljesítményadatokat. A sitemap beküldése és az URL-ek ellenőrzése hasznos első lépés.',
        'Az AI-alapú megjelenés ettől eltérő felületeken és eltérő kérdéseknél változhat. Kövesse a rendelkezésre álló adatokat, vizsgálja meg a látogatóktól érkező konkrét kérdéseket, és a hiányzó témákra készítsen hasznos tartalmat. Egyetlen próbakérdésből nem érdemes általános helyezést vagy sikerességet megállapítani.'
      ]},
    ],
    checklist:['Ellenőrizze a fontos nyilvános oldalak indexelhetőségét.','A tartalom válaszoljon a valós ügyféligényekre.','Kössön össze szolgáltatásokat, referenciákat és útmutatókat.','Ellenőrizze a robotbeállításokat és a keresőkonzol adatait.'],
    faq:[['Kell külön AI-kulcsszólista?', 'Nincs olyan általános kulcsszólista, amely garantálná az AI-válaszokban a megjelenést. Az érthető és releváns szakmai tartalom az alap.'],['Biztosan ajánlani fogja a ChatGPT az oldalt?', 'Nem. Az AI-rendszerek forrásválasztása, a keresési kérdés és a hozzáférhetőség egyaránt befolyásolhatja a megjelenést.']],
    sources:[{label:'Google Search Central – SEO alapok',url:'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'},{label:'Google Search Central – generatív keresési útmutató',url:'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide'},{label:'OpenAI – webes feltérképező robotok',url:'https://developers.openai.com/api/docs/bots'}],
    services:['seo-geo','weboldalkeszites'],cases:[],related:['hogyan-szerezhet-tobb-ugyfelet-egy-weboldal','mennyibe-kerul-egy-ceges-weboldal'],
  },
  {
    id:'hogyan-valasszunk-weboldalkeszitot',
    title:'Hogyan válasszunk weboldalkészítőt?',
    category:'Projektindítás',
    description:'Ellenőrizhető szempontok weboldalkészítő választásához: valódi referenciák, feladatlista, tulajdonjog, ajánlat, átadás és támogatás.',
    intro:'A weboldalkészítő választásánál nem csak a látványtervet vagy az induló árat érdemes figyelni. A közös munka sikere nagyban függ attól, hogy a feladat, a hozzáférések és a későbbi üzemeltetés feltételei tisztázottak-e.',
    answer:'Választás előtt tekintse át a bemutatott élő munkákat, kérjen világos feladatlistát, és tisztázza a teljes költséget, az átadást és a hozzáféréseket. Az a jó megoldás, amely a vállalkozás céljához, erőforrásaihoz és későbbi igényeihez illeszkedik.',
    sections:[
      {id:'referenciak',heading:'Élő munkákat nézzen, ne csak látványterveket',paragraphs:[
        'Érdemes megnyitni a referenciákat telefonon és asztali számítógépen is. Nézze meg, jól olvasható-e a tartalom, átlátható-e a navigáció, és könnyen elérhetők-e a fontos funkciók. Egy statikus képből nem lehet megítélni minden működési részletet.',
        'Kérdezzen rá a fejlesztő szerepére: az adott projektben az arculatot, a felületet, a fejlesztést vagy több feladatot is ő készített? A bemutatott eredmények csak akkor tekinthetők bizonyítéknak, ha az állításoknak valós alapjuk és közzétételi engedélyük van.'
      ]},
      {id:'ajanlat',heading:'A feladatlistát és az árat együtt hasonlítsa össze',paragraphs:[
        'Az ajánlat tartalmazza a szükséges oldalak és funkciók körét, a tervezési lépéseket, a jóváhagyási pontokat és az átadás feltételeit. Külön tisztázandó, ki készíti a szövegeket, képeket, termékadatokat és egyéb tartalmakat.',
        'Ha több ajánlat érkezik, ne kizárólag a végösszeg alapján döntsön. Az eltérő csomagok más támogatást, módosítási keretet és funkciókat tartalmazhatnak. Kérjen egyértelmű tájékoztatást arról, mely költségek ismétlődnek.'
      ]},
      {id:'hozzaferes',heading:'Domain, forráskód és hozzáférések',paragraphs:[
        'Már a projektindításkor tisztázza, ki lesz a domain, a tárhely és a kapcsolódó szolgáltatói fiókok jogosult kezelője. Az átadandó forrásfájlok, licencek és felhasználási jogok feltételeit az együttműködésben rögzíteni kell.',
        'A hozzáféréseket biztonságos módon, a feladathoz szükséges jogosultságokkal érdemes kezelni. Átadáskor legyen világos, hogyan lehet módosítani a tartalmat, kinek a feladata a mentés, és mi történik, ha később más fejlesztő folytatja a munkát.'
      ]},
      {id:'atadas',heading:'Próba, átadás és későbbi együttműködés',paragraphs:[
        'Az átadás előtt a legfontosabb üzleti műveleteket is végig kell próbálni: működnek-e a linkek, az ajánlatkérés, a mobilos elrendezés és a vállalt integrációk. Összetett rendszerben a felhasználói szerepeket és az adatkezelési műveleteket is ellenőrizni kell.',
        'A keresőoptimalizálásnál a technikai alapok ellenőrizhetők, de az első helyezés nem garantálható. Érdemes olyan együttműködést keresni, amely a vállalásokat érthetően kezeli, és elkülöníti a kész munkát a későbbi fejlesztési lehetőségektől.'
      ]},
    ],
    checklist:['Nyisson meg valós, élő referenciákat.','Kérjen összehasonlítható feladatlistát és költségbontást.','Egyeztessen a domainről, forrásról és hozzáférésekről.','Rögzítse az átadás és a későbbi támogatás feltételeit.'],
    faq:[['A legolcsóbb ajánlatot válasszam?', 'Az ár mellett a feladattartalom, az átadás, az üzemeltetés és a támogatás feltételeit érdemes összevetni.'],['Milyen garanciát várhatok el SEO-ra?', 'A konkrét technikai és tartalmi feladatok rögzíthetők és ellenőrizhetők; keresőhelyezés vagy AI-ajánlás nem garantálható.']],
    services:['weboldalkeszites','webalkalmazas','seo-geo'],cases:['travelvia','tortaai','autodealercrm'],related:['mennyibe-kerul-egy-ceges-weboldal','weboldal-vagy-webalkalmazas'],
  },
];
export const articlePaths = articles.map(a => articlePath(a.id));
export const findArticle = id => articles.find(a => a.id === id);
export function articleMinutes(a) {
  const words = [a.intro,a.answer,...a.sections.flatMap(s=>[s.heading,...s.paragraphs,...(s.bullets||[]),...(s.table?.rows.flat()||[])]),...a.checklist,...a.faq.flat()].join(' ').trim().split(/\s+/).length;
  return Math.max(1,Math.ceil(words/180));
}
