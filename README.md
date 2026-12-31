# Webdesigner Studio 1.1.1

Reszponzív Next.js webapp, éles domain: https://webdesignerstudio.hu.
- Next.js 16.2.12, React 19.3.1, Node 24 LTS.
- A már működő dizájn, W-logó és Facebook-kapcsolat változatlan.
- Az ajánlatkérő űrlap Brevo tranzakciós e-mailt használ; adatbázis nem szükséges.
- Javított domain: canonical, OG / megosztási kép, JSON-LD, sitemap, robots, lábléc és e-mailszöveg.
- Saját adatkezelési aloldal: /adatkezeles.

## Meglévő GitHub–Vercel projekt frissítése

A ZIP-et csomagold ki a meglévő projektmappába felülírással, majd CMD:
```cmd
git add .
git commit -m "Webdesigner Studio 1.1.1 - domain es adatkezeles"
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
