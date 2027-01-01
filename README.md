# Webdesigner Studio 1.7.0

Reszponzív Next.js webapp, éles domain: https://www.webdesignerstudio.hu.
- Next.js 16.2.12, React 19.3.1, Node 24 LTS.
- Prémium mélyzöld–bézs–arany arculat, megújult W-logó és megosztási kép; Facebook-kapcsolat változatlan.
- Az ajánlatkérő űrlap Brevo tranzakciós e-mailt használ; adatbázis nem szükséges.
- Javított domain: canonical, OG / megosztási kép, JSON-LD, sitemap, robots, lábléc és e-mailszöveg.
- Saját adatkezelési aloldal: /adatkezeles.

## Meglévő GitHub–Vercel projekt frissítése

A ZIP-et csomagold ki a meglévő projektmappába felülírással, majd CMD:
```cmd
git add .
git commit -m "Webdesigner Studio 1.7.0 - Szakmai tudastar"
git push
```
A Vercel automatikusan deployol. A project Settings → Domains részében ellenőrizd a **webdesignerstudio.hu** egyéni domaint; az adott projekthez mutatott DNS rekordokat a domain-szolgáltatónál add meg. Az elsődleges domain a www.webdesignerstudio.hu; a www nélküli domain erre irányít át (308). Ne töröld a levelezési rekordokat. A domain DNS- és HTTPS-ellenőrzése külön lépés.

## Vercel / Environment Variables

A meglévő három Brevo-változó nem változik:
- BREVO_API_KEY – a saját titkos Brevo API-kulcs
- BREVO_SENDER_EMAIL – hitelesített saját feladó
- BREVO_TO_EMAIL – az ajánlatkéréseket fogadó postafiók

Az új, **nyilvános** adatkezelési oldalhoz:
- CONTACT_CONTROLLER_NAME – az üzemeltető hivatalos neve
- CONTACT_CONTROLLER_ADDRESS – az üzleti székhely vagy cím
- CONTACT_CONTROLLER_EMAIL – nyilvános adatkezelési kapcsolattartó e-mail
- CONTACT_RETENTION – az üzemeltető által ténylegesen alkalmazott megőrzési idő és kezdőpont / törlési feltételek szövege
- CONTACT_TRANSFER_NOTICE – az üzemeltető szolgáltatói feltételei alapján ellenőrzött adattovábbítási, harmadik országbeli továbbítási és garanciákról szóló tájékoztatás; szükség esetén a szolgáltatói elérhetőségek és adatvédelmi tisztviselő adatai
- CONTACT_PRIVACY_APPROVED – kezdetben false (vagy nincs beállítva); csak a teljes szöveg ellenőrzése és jóváhagyása után true

A CONTACT_PRIVACY_URL régi változót a kód nem használja. Az adatkezelés linkje automatikusan a saját /adatkezeles oldalra vezet. Az értesítő e-mailbe már a https://www.webdesignerstudio.hu/adatkezeles cím kerül.

**Az üzemeltető adatai nyilvánosan megjelennek a tájékoztató oldalon.** Ne adjon meg titkos vagy nem nyilvánosságra szánt adatokat. A szolgáltatók adattovábbítási és adatmegőrzési gyakorlatát a saját szerződések, beállítások alapján kell ellenőrizni (GDPR 13. cikk). Az adatkezelési oldal szövege az adott vállalkozás körülményei szerint jóváhagyandó. Ha hiányzik bármelyik érték vagy a jóváhagyás, az űrlap tiltott, nem küld adatot, a Facebook-gomb azonban működik. Az értékek mentése után szükséges a Redeploy.

A beépített tájékoztató az ajánlatkérő űrlap adatkezelésére vonatkozik. Más funkciókhoz (pl. analitika, marketing, Facebook, CRM) külön tájékoztatás lehet szükséges. A megőrzési időt a postaláda és a szolgáltatók beállításaiban is ténylegesen alkalmazni kell.

## Helyi fejlesztés és teszt
```cmd
npm ci
npm test
npm run build
npm run dev
```
Helyi URL: http://localhost:3000. A .env.example másolatát helyileg .env.local néven töltsd ki. Titkos kulcsot ne commitolj!

Az űrlap szerveroldali validációt, honeypot mezőt, azonos eredetű kérések ellenőrzését és példányonkénti egyszerű küldési korlátozást használ (nem globális rate limit).
A tesztek nem küldenek valódi levelet. Az e-mail-sikerjelzés Brevo 201 választ jelent, a kézbesítést az üzemeltető postafiókjában szükséges ellenőrizni.

Hivatkozások:
- Brevo tranzakciós API: https://developers.brevo.com/reference/send-transac-email
- GDPR 13. cikk: https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=hu

## 1.1.2 – védett Brevo-teszt
A publikus ajánlatkérő változatlanul csak a jóváhagyott adatkezelési oldal után aktív. Az /api/contact-test külön POST végpont, amely időkorlátos, 256 bites titkos token nélkül 404 választ ad. A token formátuma: lejárat Unix milliszekundumban, pont, 64 kisbetűs hexadecimális karakter. Legfeljebb 24 óráig érvényes; a teszt egyetlen előre megadott, fiktív üzenetet küld a meglévő BREVO_TO_EMAIL címre, nem fogad űrlapadatokat.
A CONTACT_TEST_TOKEN csak ideiglenesen, Sensitive típusú szerveroldali Vercel környezeti változóként szükséges. A teszt után törlendő. A teszt üzenete [TESZT] Webdesigner Studio – Brevo ellenőrzés tárgyú. Az API 201 elfogadást ellenőrzi, a kézbesítést a címzett postaládájában kell megerősíteni.

## 1.1.3
A jelszóval védett tesztvégpont a szolgáltató hibakódját és a kitakart hibaüzenetet is megmutatja, és elkülöníti az IP-jogosultságot, az API-kulcsot, a hozzáférési jogosultságot és a feladóhibát. A publikus űrlap nem teszi közzé ezeket az adatokat, annak működése változatlan.

## 1.1.4 – közvetlen e-mail kapcsolat
Alapértelmezett a helyi e-mail-tervezet és közvetlen e-mail-gomb az infowebstudiox@gmail.com címre, valamint a Facebook-kapcsolat. A tervezetet a látogató saját levelezőprogramjában küldi el, vagy kimásolhatja; az oldal nem küldi automatikusan és nem menti szerverre az adatokat. A /api/contact és a védett teszt végpont ebben a módban tiltott. A Brevo-konfiguráció megmarad későbbi javításhoz. Csak működő, ellenőrzött Brevo-kapcsolat esetén, az adatkezelési tájékoztató jóváhagyásával állítsd CONTACT_MODE=brevo értékre.
A tájékoztató a kapcsolati módot követi; az üzemeltető ellenőrizze a módosított szöveget.

## 1.2.0 – éles referencia-galéria
Három jóváhagyott projekt: TravelVia, AutoDealerCRM, TortaAI. A borítóképek a nyilvános kezdőlapokról rögzített, optimalizált WebP-fájlok. Kategóriaszűrő, nagyítható előnézet, billentyűzettel bezárható modális ablak és ellenőrzött élő hivatkozások. Nem szükséges új környezeti változó vagy adatbázis. A korábbi közvetlen e-mailes és Facebookos kapcsolatfelvétel változatlan.
- Tartalom: lib/portfolio.mjs
- Felület: app/portfolio.jsx
- Képek: public/references/

## 1.3.0 – Prémium arculat

- A jóváhagyott demó színvilága a teljes főoldalon, a referenciaablakokon, az ajánlatkérőn és az adatkezelési aloldalon.
- Az egységes W-embléma, favicon és közösségi megosztási kép.
- A három valódi referenciakép, a szűrők, a kinagyítás, az e-mail-tervezet, a Facebook-link és a korábbi konfiguráció változatlan.
- Nem szükséges új környezeti változó vagy adatbázis.

## 1.3.1 – Brevo SMTP (választható)

A prémium arculat, a három referencia, az adatkezelési jóváhagyás, a spamvédelem és a meglévő Brevo HTTP API mód változatlan. Az új Brevo SMTP mód a meglévő jóváhagyott feladót és címzettet használja, külön SMTP-hitelesítéssel. A két mód között nincs automatikus átváltás: ez megakadályozza, hogy bizonytalan küldési eredménynél duplikált e-mailt küldjünk.

1. Brevo → Settings → SMTP & API → SMTP. Hozz létre egy külön SMTP-kulcsot (Webdesigner Studio), és másold ki a Brevo által megadott SMTP login értéket.
2. Vercel → webdesignerstudio → Settings → Environment Variables, Production:
   - `BREVO_SMTP_LOGIN`: a Brevo SMTP login (nem feltétlenül a feladó e-mail-címe).
   - `BREVO_SMTP_KEY`: az új SMTP-kulcs, Secret/Sensitive típus. Ne küldd chatben, ne írd a Git-be.
   - `BREVO_TRANSPORT=smtp`
   - `BREVO_SMTP_PORT=587` (opcionális; alapértelmezés 587, csak 465/587/2525 megengedett).
   - `CONTACT_MODE=brevo` (meglévő), a BREVO_SENDER_EMAIL és BREVO_TO_EMAIL változatlan.
3. Az új 1.3.1 ZIP-et csomagold ki a meglévő projektmappába felülírással, majd:

```cmd
git add .
git commit -m "Webdesigner Studio 1.3.1 - Brevo SMTP"
git push
```

4. Zöld deploy után védett teszt vagy fiktív ajánlatkérés. A Brevo SMTP elfogadása nem bizonyítja önmagában a postaládába érkezést; ellenőrizd a címzett postaládáját is. Az SMTP-küldés idejére a Vercel-függvény megvárja a választ, kötelező TLS-t használ és nem tart fenn poololt kapcsolatot. Az éles Vercel-egress és a Brevo-hitelesítés külön ellenőrzendő. Ha port 587 nem működik, az alternatív portot csak a konkrét hiba ismeretében próbáld ki. A használati korlátok a Brevo csomagtól függenek.

A `BREVO_TRANSPORT=api` értékkel visszatérhetsz a régi integrációhoz, `CONTACT_MODE=email` esetén pedig a helyi e-mail-tervezethez. Már élesített környezeti változó módosítása után Redeploy szükséges. A Brevo biztonsági beállításait nem kell módosítani az SMTP meglévő, engedélyezett konfigurációjához. A védett teszt token időkorlátos; a teszt után távolítsd el.

## 1.4.0 – SEO & GEO Premium

- Az éles, hitelesített **https://www.webdesignerstudio.hu** a canonical host; a sitemap, robots, megosztási metaadatok, strukturált adatok és ajánlatkérő értesítés adatkezelési linkje ehhez igazodik. A Vercelben már működő non-www → www 308 átirányítást őrizd meg.
- A kezdőoldal egyértelmű keresési célú H1-et és 7, látható gyakori kérdést kapott. A már meglévő logó, színvilág, referenciák, űrlap és Brevo SMTP-konfiguráció megmarad.
- Két indexelhető, egyedi tartalmú áttekintő oldal: `/szolgaltatasok` és `/referenciak`. A szolgáltatások részletes önálló aloldalai és esettanulmányok későbbi bővítési lépések. Az adatkezelési oldal `noindex`, ezért nincs a sitemapben.
- Organization, WebSite, WebPage, CollectionPage, BreadcrumbList, OfferCatalog/Service, ItemList és a látható kérdésekhez igazodó FAQPage JSON-LD. Nem állítunk nem igazolt árakat, üzleti címet, értékeléseket vagy forgalmi eredményeket. A FAQ strukturált adat nem garantál Google-bővített találatot vagy AI-ajánlást.
- Az OAI-SearchBot és a normál feltérképezők a nyilvános tartalmat elérhetik; az API-k nem feltérképezendő tartalmak. A robots.txt nem hozzáférés-védelem.
- Opcionális keresőkonzol HTML-verifikáció: `GOOGLE_SITE_VERIFICATION` és `BING_SITE_VERIFICATION`; nem szükségesek, ha DNS TXT-vel igazoljuk a domaint. Nem telepítettünk követőszkriptet vagy sütit.
- A helyi célzás, helyi vállalkozási Schema, pontos árak és teljesítményadatok csak jóváhagyott, valós üzleti információk alapján bővíthetők.

### Élesítés utáni SEO ellenőrzés
1. Vercel zöld deploy után ellenőrizd a kezdőlapot, a két áttekintő oldalt, a `robots.txt` és `sitemap.xml` fájlokat a www domainen.
2. Google Search Console: Domain-tulajdonként `webdesignerstudio.hu` felvétele; a kijelzett TXT rekord hozzáadása a Rackhost DNS-kezelőjében a meglévő rekordok törlése nélkül. Ha URL-prefix tulajdont használsz, az legyen `https://www.webdesignerstudio.hu/`.
3. Az ellenőrzött tulajdonhoz küldd be a `https://www.webdesignerstudio.hu/sitemap.xml` sitemapet. A 3 indexelhető oldalhoz kérj URL-ellenőrzést és szükség szerint indexelést. Az indexelés és az AI-ajánlás időpontja nem garantálható.
4. Bing Webmaster Tools: webhely igazolása és ugyanazon sitemap beküldése.
5. Ellenőrizd a Brevo éles tesztlevelet a postaládában. Nincs új kötelező Vercel-változó, a korábbi SMTP-kulcsokat nem kell módosítani.

Hivatalos útmutatók:
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.openai.com/api/docs/bots


## 1.5.0 – SEO & GEO Plus
Négy új, statikusan előállított, önálló szolgáltatási oldal:
- /szolgaltatasok/weboldalkeszites
- /szolgaltatasok/landing-oldal
- /szolgaltatasok/webalkalmazas
- /szolgaltatasok/seo-geo

Mindegyik önálló címet, leírást, canonical URL-t, Open Graph metaadatot, háromszintű morzsamenüt, Service és látható FAQ JSON-LD-t, saját szakmai tartalmat és ajánlatkérési hivatkozást kapott. A kezdőlapról, az áttekintőről és egymásról is elérhetők. A meglévő weboldal-megújítás szolgáltatás továbbra is szerepel az áttekintőben. A SEO/GEO szolgáltatás külön szerepel a katalógusban. Az ajánlatkérőben SEO/GEO érdeklődésnél az Egyéb projekttípus választható.

A sitemap hét nyilvános canonical URL-t tartalmaz; a meglévő három nem változott. A Search Console-ban a már beküldött sitemap URL-je változatlan, nincs szükség új domainigazolásra. A négy új URL-t a deploy után ellenőrizzük, szükség szerint indexelést kérünk. Nem garantálunk találati helyezést vagy AI-ajánlást. Az adatkezelés noindex, a Brevo SMTP, az API, az űrlap és a referenciák változatlanok. Nem kell új Vercel-változó, adatbázis vagy DNS-rekord.


## 1.6.0 – Prémium referencia-esettanulmányok
Három új, önálló statikus oldal:
- /referenciak/travelvia
- /referenciak/autodealercrm
- /referenciak/tortaai

Mindegyik egyedi címmel, leírással, canonical URL-lel, a meglévő valódi referenciafotóval, háromszintű morzsamenüvel, Article/CreativeWork és látható FAQ JSON-LD-vel rendelkezik. A főoldali galéria, a modal, a referencia-áttekintő és a kapcsolódó szolgáltatások közvetlenül elérhetővé teszik az esettanulmányokat. A korábbi külső élő hivatkozások, szűrők, eredeti #anchor URL-ek, főcím és a kapcsolati űrlap megmaradtak. A tartalomban nem szerepel nem igazolt ügyfélvélemény, teljesítménymutató, bevétel vagy eredmény; AutoDealerCRM esetében a nyilvános termékoldalt mutatjuk be, nem a belső CRM-et.

A sitemap immár tíz indexelhető URL-t tartalmaz; a meglévő Search Console tulajdon, sitemap URL és DNS-beállítások változatlanok. Élesítés után ellenőrizendő a három új URL, az OG metaadat, a mobilos megjelenés és az indexelési állapot. Az organikus helyezés és az AI-ajánlás nem garantálható. Nincs új Vercel-változó, adatbázis vagy e-mail konfiguráció.


## 1.7.0 – Szakmai tudástár
Új /tudastar áttekintő, öt statikusan előállított szakmai cikk:
- /tudastar/mennyibe-kerul-egy-ceges-weboldal
- /tudastar/weboldal-vagy-webalkalmazas
- /tudastar/hogyan-szerezhet-tobb-ugyfelet-egy-weboldal
- /tudastar/seo-es-geo-kulonbseg
- /tudastar/hogyan-valasszunk-weboldalkeszitot

A kezdőlap, a navigáció és a lábléc elvezet a tudástárhoz. A cikkekből és a szolgáltatásokról kapcsolódó hivatkozások vezetnek egymásra, valamint valódi esettanulmányokra. Minden cikk külön title, description, canonical, Open Graph article, BlogPosting, morzsamenü és a látható kérdésekhez igazodó FAQ JSON-LD-t kap. A SEO/GEO cikk hivatalos Google és OpenAI dokumentációs hivatkozásokat tartalmaz. Az árakról szóló anyag nem tartalmaz nem jóváhagyott árlistát; nincs kitalált forgalmi eredmény vagy helyezési garancia. A cikkek statikusak: szerkesztés a lib/articles.mjs fájlban, majd Git–Vercel deploy. Dátumot nem állítunk a strukturált adatokban a tényleges publikáció igazolása nélkül.

A sitemap immár 16 indexelhető URL-t tartalmaz; a meglévő Search Console tulajdon és sitemap URL változatlan. Az eddigi 10 URL, a főcím, a prémium arculat, a három referencia, az adatkezelés és SMTP-konfiguráció megmarad. Nincs új Vercel-változó, adatbázis, követőkód vagy DNS-módosítás.

## 1.8.0 – Studio Management

A publikus oldal, a 16 sitemap URL és a működő Brevo-konfiguráció változatlan.
Az új admin a /admin címen érhető el. Nem része a sitemapnek, nincs nyilvános navigációs linkje,
noindex jelölést kap; az adatokat csak hitelesített API-k szolgálják ki.

### Telepítés

1. A Neon külön webdesigner-studio projektjében futtasd a db/001-studio-management.sql fájlt
   (először tesztágon; a meglévő projekteket nem kell módosítani).
2. A Neon Connect felületén válaszd ki az új projektet, a production ágat és a neondb adatbázist.
   A Vercel webdesigner-studio projekt Production környezetében add meg a DATABASE_URL
   változót a Neon pooled kapcsolati URL-jével. Ne másold be nyilvános chatbe vagy Gitbe.
3. CMD a projekt mappájában: node scripts/studio-credentials.mjs
   A program egy véletlen jelszót ad (mentsd jelszókezelőbe) és két külön Vercel értéket:
   STUDIO_ADMIN_PASSWORD_HASH és STUDIO_SESSION_SECRET. A változó neve előtti = jelet ne másold
   az értékbe. Ezek csak szerveroldali Production változók, ne NEXT_PUBLIC_ előtaggal.
4. Új deploy után nyisd meg a https://www.webdesignerstudio.hu/admin oldalt, jelentkezz be.
   A tárolás még kikapcsolt állapotban marad. Teszteld az üres listát és kijelentkezést.
5. Új érdeklődők adatbázisos tárolása előtt ellenőrizd a Neon adatfeldolgozási szerződést,
   tényleges régiót/adattovábbítási feltételeket, megőrzési időt és törlési folyamatot.
   A LEAD_STORAGE_NOTICE publikus adatkezelési kiegészítésbe írd a tényleges adatokat,
   a kapcsolódó CONTACT_RETENTION és CONTACT_TRANSFER_NOTICE értékeket is ellenőrizd.
   Csak ezt követően LEAD_PRIVACY_APPROVED=true és LEAD_STORAGE_ENABLED=true, majd redeploy.
6. Végezz saját, kitalált tesztadatokkal ajánlatkérést, ellenőrizd az e-mailt és az admin listát,
   majd töröld a próbarekordot és próba e-mailt. Korábbi e-mailek nem kerülnek automatikusan
   az adatbázisba.

### Üzemeltetés

* Admin: globális 20 belépési kísérlet / 10 perc, adatbázisban személyazonosító nélkül,
  8 órás aláírt HttpOnly/SameSite Strict cookie; élesben Secure. A jelszó vagy a titok
  megváltoztatása minden korábbi munkamenetet érvénytelenít.
* Új érdeklődő tárolásakor, ha a Brevo sikertelen, a rögzített érdeklődő megmarad,
  és az adminban sikertelen e-mail állapot jelenik meg. Ha a DB sikertelen, de a Brevo
  befogadta az e-mailt, az ajánlatkérés sikeres, kizárólag a postaládában lesz elérhető.
  Mindkettő hibája esetén az űrlap hibát jelez. Nincs automatikus újraküldés.
* A Brevo befogadás nem kézbesítési bizonyíték. A 'Nem igazolt' státusz azt jelenti,
  hogy az e-mail eredménye nem került rögzítésre.
* A jelszót ne oszd meg, az exportot személyes adatként kezeld. A CSV szűrt, legfeljebb
  5000 találatot exportál (nagyobb lista esetén szűkítsd a keresést).
* A megőrzési határidőt az üzemeltetőnek kell betartania: a részleteknél végleges,
  megerősítést igénylő törlés elérhető; nincs ütemezett automatikus törlés ebben a verzióban.
  A postaláda, exportok, mentések és szolgáltatói megőrzési idő külön kezelendők.
* A tárolás utólag kikapcsolható, az adminban a régi rekordok továbbra is kezelhetők.


## 1.8.1 – Admin konfiguráció javítása

A konfiguráció az érték körüli szóközöket, idézőjeleket és a pontos változónév= előtagot
automatikusan eltávolítja. A scrypt hash és a munkamenetkulcs biztonsági validációja megmarad.
Hibás konfiguráció esetén a /admin betöltésekor a Vercel Runtime Logs
[studio-config-1.8.1] sorában a három változó 'missing', 'invalid-format' vagy 'ok' állapota
olvasható. A naplóban nincs titkos érték, a nyilvános oldal továbbra is általános üzenetet mutat.
Ha újra generálod a jelszót, mindkét új értéket ugyanabból a futtatásból állítsd be.
A DB és a Brevo változók módosítása, illetve új SQL nem szükséges.

## 1.9.0 – Studio CRM
A db/002-studio-crm.sql adatmegőrző bővítés három mezőt és indexet ad hozzá.
Főágon csak jóváhagyás után alkalmazható. Új adatbázis nem kell.
SQL nélkül az 1.8-as ajánlatkérés, adminlista és CSV megmarad, az új CRM mezők inaktívak.
A lista és Kanban az aktuális 25 találatot mutatja; a szerver oldali teendőszűrők az összes rekordot vizsgálják.
A CSV a meglévő, státusz/keresés szerinti export, nem tartalmazza a belső jegyzetet és dátumokat.
A visszahívás az adminban jelenik meg, nem küld automatikus értesítést.
Az utolsó érdemi egyeztetést kézzel kell rögzíteni; ennek hiányában a beérkezés dátuma az irányadó.
A 90 napos megőrzési felülvizsgálat a következő hét napon belül esedékes és lejárt rekordokat mutatja,
kivéve a megnyert státuszt (szerződéses adatok külön felülvizsgálata szükséges).
Nincs automatikus törlés: a felülvizsgálat, az adatlap törlése és a postaláda/CSV/mentések kezelése az adatkezelő feladata.
A belső jegyzet csak az egyeztetéshez szükséges adatot tartalmazhat. A tájékoztató kiegészül ezzel a kezeléssel.

## 2.0.0 – Prémium ajánlatkészítő
Az admin Ajánlatok menüje az érdeklődőkhöz kapcsolódik. Telepítsd a db/003-studio-offers.sql
migrációt a meglévő Neon projektbe (előbb tesztágon). Az SQL nélkül a régi CRM működik.
Árlista: saját nettó egységárak HUF-ban, nincs kitalált ár. Tételenként 1–100 darab, maximum 15 tétel.
Az ajánlat összesítése a választott nettó/bruttó ármód és adókulcs alapján, forintra kerekítve történik.
Az alkalmazandó áfakulcsot az üzemeltető állítja be. A PDF nem számla.
A PDF a mentett ajánlatból készül; elküldött ajánlat nem szerkeszthető. Az árlistatételek utólagos
módosítása nem módosítja az ajánlatban rögzített árakat.
Valódi e-mail küldése csak külön megerősítéssel, az érdeklődő rögzített e-mail-címére, a meglévő Brevo
beállításokkal történik. Nem igazolt küldés esetén nincs automatikus ismétlés; a postaládát ellenőrizni kell.
A kézzel elküldött ajánlat, elfogadás és elutasítás kézi státusz. Az ajánlat PDF-ként is letölthető.
Az érdeklődő törlése a hozzá kapcsolt ajánlatokat is törli; az exportált PDF és e-mail külön kezelendő.
Az ajánlatlista a legutóbbi 100 rekordot, az érdeklődőkereső legfeljebb 100 találatot mutat.

## 2.1.0 – Projektmenedzsment

Telepítés előtt a `db/004-studio-projects.sql` migráció futtatandó (csak új táblák és indexek). Új környezeti változó nincs. Az adminban a **Projektek** menüpontból vagy egy elfogadott ajánlatból nyitható meg. Egy ajánlathoz egy projekt, adatbázis-szintű egyedi kulccsal. A meglévő ajánlatok és érdeklődők változatlanok.

A feladatok és mérföldkövek állapota, a projekt státusza, kezdése és határideje manuálisan módosítható. A készültség a befejezett feladatok és mérföldkövek aránya; nem munkaidő vagy pénzügyi teljesítés. A projekt állapota nem változik automatikusan, nincsenek automatikus értesítések. A lejárt szűrő a nyitott projekt vagy a nem kész feladat lejárt határidejét mutatja. A lista kereshető, legfeljebb 100 találatot mutat.

Adatmegőrzés: érdeklődő vagy hozzá tartozó ajánlat törlése a projektet és minden feladatát is törli. Projekt törlésekor az ajánlat megmarad. A 90 napos CRM felülvizsgálati logika változatlan, manuálisan felülvizsgálandó, különös tekintettel a folyamatban lévő projektekre; az üzemeltető ellenőrizze a szerződéses és adatmegőrzési feltételeket. A tájékoztató az új modulra kiegészítve, az új beküldések tájékoztató-verziója 2.1.0, a régebbi verziók megmaradnak.

## 2.2.0 – Pénzügyi irányítópult

Telepítés előtt a `db/005-studio-finance.sql` migráció futtatandó. Egy új tábla, két index és egy nézet; a meglévő adatok nem módosulnak. Új Vercel-változó nincs. Az adminban a **Pénzügyek** menüpontból vagy a projekt adatlapjáról nyitható meg.

A bruttó és nettó ajánlati érték az elfogadott ajánlat tételeiből származik, a 2.0.0 soronkénti kerekítéssel. A fennmaradó érték nem számlakövetelés, hanem a bruttó ajánlat mínusz a rögzített beérkezések és visszafizetések egyenlege (minimum 0). A törölt/lezárt (cancelled) projektek az ajánlati állományból kimaradnak, a tényleges pénzmozgások megmaradnak. A valódi beérkezéseket, előleget, rész- és végfizetést, visszafizetést és költséget kézzel, bruttó HUF összeggel rögzítjük. Költségnél a nettó összeget is meg kell adni. A várható közvetlen fedezet nettó ajánlati érték mínusz eddig rögzített nettó közvetlen költség, nem adózott nyereség; a pénzforgalmi egyenleg bruttó beérkezés mínusz visszafizetés és bruttó költség. Az év szerinti havi kimutatás az összes projekt tényleges pénzmozgásait mutatja. Sem számlázás, sem adószámítás, sem banki integráció nincs.

Rögzített tétel nem szerkeszthető közvetlenül: téves bejegyzés indoklással érvényteleníthető, majd helyes tétellel pótolható. A tényleges visszautalás külön visszafizetésként rögzítendő. Érvénytelen tétel nem számít a kimutatásokba, de az előzmény megmarad. Pénzügyi bejegyzés (még érvénytelenített is) esetén az érintett projekt, ajánlat és érdeklődő törlését az idegen kulcs blokkolja. Ezt a rendszer kezeli; az üzemeltetőnek a személyes adatok megőrzési és törlési kérelmeit külön, a vonatkozó feltételek szerint kell kezelnie. Az új tájékoztató-verzió 2.2.0; a meglévő rekordok verziója változatlan.

## 2.3.0 – Vezetői irányítópult

Nincs új SQL-migráció és nincs új környezeti változó. A 2.2.0 adatbázissémáját használja.

A belépés után az `/admin` a vezetői irányítópultot mutatja. Az érdeklődőkezelés a `/admin/erdeklodok` útvonalon érhető el, a többi modul útvonala és az admin API-k változatlanok. Az egységes oldalsáv minden modulban elérhető; mobilon felső, tördelhető navigációvá alakul. A belépésvédelem és a szerveroldali API-jogosultságok megmaradnak.

A dashboard csak olvas: esedékes/lejárt visszahívások, nyitott projektek esedékes határideje és feladatai, ajánlati státuszok és lejáratok, aktuális havi pénzforgalom és teljes ajánlati állomány. Az elfogadási arány az elfogadott és elutasított ajánlatokból számolódik, nem látogatói vagy lead-konverzió. A napi teendők és aktív projektek listája kategóriánként legfeljebb 8 találatot jelenít meg; a teljes listák a modulokban érhetők el. Lejárt vagy átmenetileg elérhetetlen modul nem ad hamis nullát; a többi modul adatai külön megjelennek. A havi pénzügyi adatok a budapesti naptári hónaphoz igazodnak. A pénzügyi összesítő nem könyvelési nyereség.

Nem vezetünk be új személyesadat-tárolást vagy új adatkezelési célt, így az adatkezelési verzió változatlanul 2.2.0.
