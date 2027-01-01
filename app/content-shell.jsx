import { SITE_NAME, FACEBOOK_URL, SITE_EMAIL } from '../lib/site.mjs';

export default function ContentShell({ current, heading, intro, children, parent, article = false }) {
  return <>
    <header className="header"><div className="wrap">
      <a className="brand" href="/" aria-label={`${SITE_NAME} kezdőlap`}><img className="brand-mark" src="/logo-w.svg" alt="" width="68" height="44" aria-hidden="true"/><span><strong>Web<span className="brand-accent">designer</span></strong><small>STUDIO</small></span></a>
      <nav className="nav" aria-label="Fő navigáció"><a href="/szolgaltatasok" aria-current={current === 'Szolgáltatások' ? 'page' : undefined}>Szolgáltatások</a><a href="/referenciak" aria-current={current === 'Referenciák' ? 'page' : undefined}>Munkáink</a><a className="knowledge-nav" href="/tudastar" aria-current={current === 'Tudástár' ? 'page' : undefined}>Tudástár</a><a href="/#folyamat">Hogyan dolgozunk?</a><a href="/#gyik">GYIK</a><a href="/#kapcsolat" className="btn">Ajánlatkérés</a></nav>
    </div></header>
    <main>
      <section className="content-hero"><div className="wrap">
        <nav className="breadcrumbs" aria-label="Morzsamenü"><a href="/">Kezdőlap</a><span aria-hidden="true"> / </span>{parent && <><a href={parent.path}>{parent.name}</a><span aria-hidden="true"> / </span></>}<span aria-current="page">{current}</span></nav>
        <h1>{heading}</h1><p className="lead">{intro}</p>
        {article ? <div className="actions"><a className="btn secondary" href="/tudastar">Összes cikk</a></div> : <div className="actions"><a className="btn" href="/#kapcsolat">Ajánlatot kérek</a><a className="btn secondary" href={current === 'Szolgáltatások' ? '/referenciak' : '/szolgaltatasok'}>{current === 'Szolgáltatások' ? 'Referenciák' : 'Szolgáltatások'}</a></div>}
      </div></section>
      {children}
      <section className="section content-cta"><div className="wrap"><div className="portfolio-cta"><div><strong>Beszéljük át az Ön projektjét!</strong><p>Írja le elképzelését az ajánlatkérő űrlapon, vagy írjon közvetlenül e-mailt.</p></div><div className="portfolio-cta-actions"><a className="btn secondary" href={'mailto:' + SITE_EMAIL}>E-mail küldése</a><a className="btn" href="/#kapcsolat">Ajánlatot kérek</a></div></div></div></section>
    </main>
    <footer className="footer"><div className="wrap"><div><strong>{SITE_NAME}</strong> · www.webdesignerstudio.hu</div><div className="footer-links"><a href="/">Kezdőlap</a><a href="/szolgaltatasok">Szolgáltatások</a><a href="/referenciak">Referenciák</a><a href="/tudastar">Tudástár</a><a href="/adatkezeles">Adatkezelés</a><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Facebook-oldal</a></div></div></footer>
  </>;
}
