import { studioConfig } from '../../lib/studio-config.mjs';
import { getPrivacyConfig } from '../../lib/privacy.mjs';
import { getContactMode } from '../../lib/contact-mode.mjs';

export const dynamic = 'force-dynamic';
import { pageMetadata } from '../../lib/seo.mjs';

export const metadata = pageMetadata({ path: '/adatkezeles', title: 'Adatkezelési tájékoztató | Webdesigner Studio', description: 'Tájékoztató a Webdesigner Studio webes ajánlatkérő űrlapjának adatkezeléséről.', index: false });

export default function PrivacyPage() {
  const c = getPrivacyConfig();
  const mode = getContactMode();
  const studio = studioConfig();
  return (
    <>
      <header className="header"><div className="wrap"><a className="brand" href="/" aria-label="Webdesigner Studio kezdőlap"><img className="brand-mark" src="/logo-w.svg" alt="" width="68" height="44"/><span><strong>Web<span className="brand-accent">designer</span></strong><small>STUDIO</small></span></a><a className="btn secondary" href="/#kapcsolat">Vissza az ajánlatkéréshez</a></div></header>
      <main className="privacy-layout">
        <div className="wrap">
          <div className="privacy-sheet">
            <span className="eyebrow">Webdesigner Studio</span>
            <h1>Adatkezelési tájékoztató</h1>
            {!c.ready && <div className="form-notice" role="status">A tájékoztató előkészítés alatt áll; az online ajánlatkérő űrlap még nem fogad adatokat. Ez a szöveg az üzemeltető jóváhagyásáig tájékoztatótervezet.</div>}
            {c.complete ? (
              <>
                <p>Ez a tájékoztató a webdesignerstudio.hu oldalon kezdeményezett ajánlatkéréshez kapcsolódik.</p>{mode === 'email' && <p><strong>Jelenlegi kapcsolatfelvétel:</strong> az oldal e-mail-tervezetet készít a látogató böngészőjében; nem továbbítja automatikusan a kitöltött adatokat. Az üzenet csak akkor kerül az adatkezelőhöz, ha a látogató elküldi a saját levelezőprogramjából.</p>}
                <h2>1. Adatkezelő</h2>
                <dl><dt>Hivatalos név</dt><dd>{c.name}</dd><dt>Cím / székhely</dt><dd>{c.address}</dd><dt>Adatkezelési kapcsolattartás</dt><dd><a href={'mailto:' + c.email}>{c.email}</a></dd></dl>
                <h2>2. Az adatkezelés célja és jogalapja</h2>
                {mode === 'email' ? <p>A közvetlen e-mailben elküldött ajánlatkérésben szereplő adatokat a kért ajánlat előkészítésére, az érdeklődés megválaszolására és projektegyeztetésre kezeljük. A kifejezetten kért ajánlat előkészítésére irányuló adatkezelés a szerződéskötést megelőző, az érintett kérésére tett lépésekhez kapcsolódik (GDPR 6. cikk (1) bekezdés b) pont).</p> : <p>Az űrlap adatait a beérkezett érdeklődés megválaszolására, a kért projekt egyeztetésére és ajánlat előkészítésére használjuk. Az űrlap a kitöltő önkéntes hozzájárulásán alapul (GDPR 6. cikk (1) bekezdés a) pont). A hozzájárulás bármikor visszavonható a fenti e-mail-címen; ez a korábbi adatkezelés jogszerűségét nem érinti.</p>}
                <p>Az ajánlatkérés nem jelent hírlevél-feliratkozást, és nem eredményez automatizált marketingüzeneteket.</p>
                <h2>3. Kezelt adatok</h2>
                <ul><li>Név és e-mail-cím.</li><li>Telefonszám, ha a kitöltő megadja.</li><li>Projekt típusa és az üzenetben megadott részletek.</li>{mode === 'brevo' ? <li>A hozzájárulás megjelölése, a beküldés ideje és a tájékoztató címe.</li> : <li>Az e-mail feladója, tárgya, elküldési ideje és az üzenetben szereplő egyéb, önként megadott adatok.</li>}</ul>
                <p>Az adatközlés önkéntes, nem jogszabályi vagy szerződéses kötelezettség. A kötelező mezők nélkül az űrlap nem továbbítható. Kérjük, ne adjon meg különleges személyes adatot vagy bizalmas belépési adatot a projektleírásban.</p>
                <h2>4. A továbbítás és a címzettek</h2>
                {mode === 'email' ? <p>Az e-mail-tervezet elkészítésekor az alkalmazás nem továbbítja az adatokat a szerverre. A látogató saját levelezőszolgáltatója és az adatkezelő levelezőszolgáltatója az elküldött e-mail kézbesítésében vesz részt. A Vercel tárhelyszolgáltató a webhely működéséhez szükséges műszaki naplókat kezelheti. A Brevo automatikus küldése jelenleg nincs használatban.</p> : <p>Az alkalmazás a megadott adatokat tranzakciós e-mail formájában, a Brevo e-mail-küldő szolgáltatásán keresztül továbbítja az adatkezelő által kijelölt postaládába. {studio.storageEnabled ? 'Az ajánlatkérés adatait a Neon adatbázisban is tároljuk, a beérkezett megkeresések nyomon követése, státuszkezelése és megválaszolása céljából. A hozzáférés védett, kizárólag az arra jogosult üzemeltető részére biztosított. A belső ügyfélkezelés során az ajánlatkéréshez kapcsolódó egyeztetési jegyzeteket és időpontokat, valamint a visszahívás tervezett dátumát is rögzíthetjük, kizárólag az ajánlatkérés megválaszolása és követése céljából. A készített ajánlatok tételeit, árait, érvényességét, megjegyzését és ügyintézési státuszát az érdeklődéshez kapcsolva tároljuk; az ajánlat PDF formátumban e-mailben is továbbítható a megadott elérhetőségre. Elfogadott ajánlat esetén a kapcsolódó projekt nevét, állapotát, határidőit, munkajegyzeteit, feladatait és mérföldköveit a munka megszervezése és teljesítése céljából kezeljük. A projektadatokat az érdeklődőhöz kapcsolva tároljuk; törlésekor a kapcsolódó adatbázisrekordok is törlődnek, amennyiben nincs megőrzendő pénzügyi bejegyzés. A projekthez kapcsolódó belső pénzügyi nyilvántartásban a tényleges beérkezések, visszafizetések, kiadások összege, dátuma, megnevezése és az esetleges érvénytelenítés oka szerepelhet. Pénzügyi bejegyzés esetén az összekapcsolt rekordok automatikus törlése blokkolt; a megőrzés és az érintetti kérelmek kezelése az adatkezelő feladata.' : 'Az alkalmazás jelenleg nem menti az új ajánlatkéréseket külön adatbázisba.'} A Vercel tárhelyszolgáltató, a Brevo tranzakciós e-mail szolgáltató és az adatkezelő levelezési szolgáltatója a szolgáltatások teljesítéséhez szükséges mértékben kezelhet adatokat és műszaki naplókat.</p>}
                <p className="preserve-lines">{c.transfers}</p>{studio.notice && <p className="preserve-lines">{studio.notice}</p>}
                <h2>5. Megőrzés és biztonság</h2>
                <p className="preserve-lines">{c.retention}</p>
                {mode === 'email' ? <p>A tervezetet az oldal nem menti adatbázisba, és automatikusan nem küldi el. Az adatkezelő felel a beérkezett e-mailek megőrzéséért és a szolgáltatói naplók megfelelő megőrzési beállításaiért.</p> : <p>A webes űrlap a visszaélések korlátozásához átmeneti technikai azonosítót használ (hash-elt IP-adat, 10 perces korlátozási időablak az alkalmazáspéldány memóriájában; a lejárt bejegyzéseket a következő kéréskor törli). A levelezési hitelesítő adatok szerveroldaliak; az adatokat a szolgáltatók titkosított HTTPS- vagy SMTP/TLS-kapcsolaton továbbítják. Az adatkezelő felel a postaláda és a szolgáltatói naplók megfelelő megőrzési beállításaiért.</p>}
                <h2>6. Az érintettek jogai</h2>
                <p>Az alkalmazandó feltételek szerint kérhető hozzáférés, helyesbítés, törlés, az adatkezelés korlátozása, adathordozhatóság, illetve az adatkezelés elleni tiltakozás. A hozzájárulás visszavonható. A kérelmeket a fenti adatkezelési e-mail-címen lehet benyújtani.</p>
                <p>Az érintett panaszt nyújthat be a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (<a href="https://naih.hu/" target="_blank" rel="noopener noreferrer">naih.hu</a>), illetve bírósági jogorvoslatot vehet igénybe.</p>
                <h2>7. Automatizált döntéshozatal</h2>
                <p>Az ajánlatkérő űrlap nem végez profilalkotást vagy automatizált döntéshozatalt.</p>
              </>
            ) : <p>Az üzemeltető adatai, a megőrzési és adattovábbítási feltételek véglegesítés alatt állnak. Az online ajánlatkérő addig inaktív.</p>}
            <a className="btn" href="/#kapcsolat">Vissza a kapcsolatfelvételhez</a>
          </div>
        </div>
      </main>
      <footer className="footer"><div className="wrap"><strong>Webdesigner Studio · webdesignerstudio.hu</strong><a href="/">Főoldal</a></div></footer>
    </>
  );
}
