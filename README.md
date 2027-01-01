# Webdesigner Studio 1.3.0

Reszponzív Next.js webapp, éles domain: https://webdesignerstudio.hu.
- Next.js 16.2.12, React 19.3.1, Node 24 LTS.
- Prémium mélyzöld–bézs–arany arculat, megújult W-logó és megosztási kép; Facebook-kapcsolat változatlan.
- Az ajánlatkérő űrlap Brevo tranzakciós e-mailt használ; adatbázis nem szükséges.
- Javított domain: canonical, OG / megosztási kép, JSON-LD, sitemap, robots, lábléc és e-mailszöveg.
- Saját adatkezelési aloldal: /adatkezeles.

## Meglévő GitHub–Vercel projekt frissítése

A ZIP-et csomagold ki a meglévő projektmappába felülírással, majd CMD:
```cmd
git add .
git commit -m "Webdesigner Studio 1.3.0 - premium arculat"
git push
```
A Vercel automatikusan deployol. A project Settings → Domains részében ellenőrizd a **webdesignerstudio.hu** egyéni domaint; az adott projekthez mutatott DNS rekordokat a domain-szolgáltatónál add meg. A www.webdesignerstudio.hu opcionálisan átirányítható a fő domainre. Ne töröld a levelezési rekordokat. A domain DNS- és HTTPS-ellenőrzése külön lépés.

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

A CONTACT_PRIVACY_URL régi változót a kód nem használja. Az adatkezelés linkje automatikusan a saját /adatkezeles oldalra vezet. Az értesítő e-mailbe már a https://webdesignerstudio.hu/adatkezeles cím kerül.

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
