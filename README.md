# Webdesigner Studio 1.1.0

A Facebook-oldal arculatához készült, mobilbarát magyar landing webapp. Éles domain: `https://webdesigner.hu`.

## Technológia
- Next.js 16.2.12 (App Router)
- React 19.3.1
- Node.js 24 LTS
- Saját CSS és SVG illusztrációk
- SEO: canonical, Open Graph kép, Twitter Card, sitemap.xml, robots.txt, JSON-LD
- Külső adatbázis nem szükséges. Az online ajánlatkéréshez Brevo-kulcs, feladó, címzett és közzétett adatkezelési tájékoztató szükséges.

## Helyi teszt (Windows CMD vagy PowerShell)

```bash
npm ci
npm run dev
```

Böngésző: http://localhost:3000
Éles build: `npm run build`, majd `npm start`.

## GitHub és Vercel
1. Csomagold ki a ZIP-et a projektmappába.
2. Új GitHub repository esetén a projekt gyökeréből:
   ```bash
   git init
   git add .
   git commit -m "Webdesigner Studio 1.0.1"
   git branch -M main
   git remote add origin https://github.com/FELHASZNALO/webdesigner-studio.git
   git push -u origin main
   ```
   A remote URL-t a saját, előre létrehozott repository tényleges URL-jére cseréld. Meglévő repo esetén ne futtasd újra a git init és remote add parancsokat.
3. Vercel: Add New → Project → a GitHub repository importálása. Framework: Next.js, Root Directory: a package.json-t tartalmazó könyvtár. A build/install parancsok maradhatnak automatikusak. Environment Variables: az ajánlatkéréshez állítsd be az alábbi négy változót.
4. Sikeres deploy után: a projekt Settings → Domains részében add hozzá a webdesigner.hu domaint. Ha a www változatot is használod, add hozzá a www.webdesigner.hu címet és állítsd átirányításra a fő domainre.
5. A domain DNS-szolgáltatójánál a Vercel által az adott projekthez mutatott rekordokat add meg; ne töröld a levelezési MX és kapcsolódó TXT rekordokat. Ellenőrizd az HTTPS-t és a domain állapotát.
6. Élesítés után add meg a Facebook-oldal webhely mezőjében a https://webdesigner.hu címet. Ellenőrizd a /robots.txt és /sitemap.xml végpontokat.

## Tartalom módosítása
- app/page.jsx: oldal szövege és szerkezete, Facebook-kapcsolat
- app/globals.css: arculat, reszponzív dizájn
- app/layout.jsx: kereső- és közösségi metadata
- app/sitemap.js, app/robots.js: keresőrobotok beállítása
- public/icon.svg, public/og-image.png: arculati grafika

A Facebook-kapcsolat továbbra is elérhető. A 1.1.0 űrlap a megadott e-mail-címre küldi az ajánlatkérést a Brevo tranzakciós API-ján keresztül. Az app nem tárolja adatbázisban a beérkezett adatokat.

## 1.0.1 változások
- A Facebook-arculatra épülő, kör és alsó felirat nélküli kék–lila W embléma, mellette a Webdesigner Studio név.
- A webhely ikonja és közösségi megosztási képe is az új W jelhez igazodik.

## 1.1.0 – ajánlatkérő űrlap

### Vercel környezeti változók
A projekt Settings → Environment Variables menüjében add hozzá (Production környezet):

| Név | Érték |
|---|---|
| BREVO_API_KEY | Saját Brevo API-kulcs; ne osszd meg és ne commitold. |
| BREVO_SENDER_EMAIL | Brevo által hitelesített saját feladó e-mail-címe. |
| BREVO_TO_EMAIL | Az ajánlatkéréseket fogadó e-mail-cím. |
| CONTACT_PRIVACY_URL | Az üzemeltető végleges, nyilvános, HTTPS adatkezelési tájékoztatójának pontos címe. |

A beállítások után Redeploy szükséges. Amíg bármelyik érték hiányzik vagy érvénytelen, az űrlap **nem küld adatot**; a Facebook-gomb továbbra is használható. A CONTACT_PRIVACY_URL nem lehet mintacím: élesítés előtt a tájékoztatót az üzemeltetőnek véglegesítenie és közzétennie kell. Az ADATKEZELES-MINTA.md csak egy kitöltendő tervezet, nem éles tájékoztató.

Helyileg a .env.example másolatát nevezd át .env.local-ra, töltsd ki, majd futtasd az npm run dev parancsot. A .env.local nem kerülhet a GitHubra.

### Működés
- Az ajánlatkérés a /api/contact szerveroldali végpontra érkezik; a Brevo API-kulcs nem kerül a böngészőbe.
- Név, e-mail, projekt, leírás és adatkezelési hozzájárulás szükséges; telefonszám opcionális.
- Nincs automatikus marketingüzenet vagy adatbázis. A beérkező levélben a Reply-To a kitöltő e-mail-címe.
- A sikerjelzés csak Brevo 201 (küldésre elfogadva) válasz esetén jelenik meg, nem garantálja a címzett postaládájába érkezést.
- Szerveroldali validáció, azonos eredetű kérések ellenőrzése, rejtett honeypot mező és egyszerű, példányonkénti küldési korlátozás (5 kérés / 10 perc). Ez nem globális rate limit; később indokolt Vercel Firewall vagy tartós korlátozás, ha spam jelenik meg.
- Teszt: npm test && npm run build. A tesztcsomag nem küld valódi levelet. Az első éles próba az üzemeltető által megadott fiókban szükséges.

Brevo API dokumentáció: https://developers.brevo.com/reference/send-transac-email

Frissítés meglévő Git repository-ban: csomagold ki felülírással, majd:
```cmd
git add .
git commit -m "Webdesigner Studio 1.1.0 - ajanlatkero urlap"
git push
```
