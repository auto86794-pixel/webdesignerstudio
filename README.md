# Webdesigner Studio 1.0.1

A Facebook-oldal arculatához készült, mobilbarát magyar landing webapp. Éles domain: `https://webdesigner.hu`.

## Technológia
- Next.js 16.2.12 (App Router)
- React 19.3.1
- Node.js 24 LTS
- Saját CSS és SVG illusztrációk
- SEO: canonical, Open Graph kép, Twitter Card, sitemap.xml, robots.txt, JSON-LD
- Külső adatbázis, API-kulcs és környezeti változó nem szükséges.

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
3. Vercel: Add New → Project → a GitHub repository importálása. Framework: Next.js, Root Directory: a package.json-t tartalmazó könyvtár. A build/install parancsok maradhatnak automatikusak. Environment Variables: nincs szükség változókra.
4. Sikeres deploy után: a projekt Settings → Domains részében add hozzá a webdesigner.hu domaint. Ha a www változatot is használod, add hozzá a www.webdesigner.hu címet és állítsd átirányításra a fő domainre.
5. A domain DNS-szolgáltatójánál a Vercel által az adott projekthez mutatott rekordokat add meg; ne töröld a levelezési MX és kapcsolódó TXT rekordokat. Ellenőrizd az HTTPS-t és a domain állapotát.
6. Élesítés után add meg a Facebook-oldal webhely mezőjében a https://webdesigner.hu címet. Ellenőrizd a /robots.txt és /sitemap.xml végpontokat.

## Tartalom módosítása
- app/page.jsx: oldal szövege és szerkezete, Facebook-kapcsolat
- app/globals.css: arculat, reszponzív dizájn
- app/layout.jsx: kereső- és közösségi metadata
- app/sitemap.js, app/robots.js: keresőrobotok beállítása
- public/icon.svg, public/og-image.png: arculati grafika

A kapcsolatfelvétel a meglévő Facebook-oldalra vezet. Ez a verzió nem gyűjt vagy továbbít ajánlatkérő űrlapadatokat. Az éles domainbeállítást és a Facebook-linket az üzemeltető végzi.

## 1.0.1 változások
- A Facebook-arculatra épülő, kör és alsó felirat nélküli kék–lila W embléma, mellette a Webdesigner Studio név.
- A webhely ikonja és közösségi megosztási képe is az új W jelhez igazodik.
