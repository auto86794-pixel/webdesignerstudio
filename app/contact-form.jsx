'use client';

import { useState } from 'react';
import { projectTypes } from '../lib/project-types.mjs';

export default function ContactForm({ ready, privacyUrl }) {
  const [status, setStatus] = useState({ kind: 'idle', message: '' });
  async function submit(event) {
    event.preventDefault();
    if (!ready || status.kind === 'pending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      phone: String(data.get('phone') || ''),
      project: String(data.get('project') || ''),
      message: String(data.get('message') || ''),
      companyWebsite: String(data.get('companyWebsite') || ''),
      consent: data.get('consent') === 'on',
    };
    setStatus({ kind: 'pending', message: 'Küldés folyamatban…' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setStatus({ kind: 'error', message: result.message || 'Az üzenetet nem sikerült elküldeni.' });
        return;
      }
      form.reset();
      setStatus({ kind: 'success', message: result.message });
    } catch {
      setStatus({ kind: 'error', message: 'Hálózati hiba történt. Kérjük, próbálkozzon újra vagy írjon közvetlenül e-mailt.' });
    }
  }
  return (
    <form className="quote-form" onSubmit={submit} aria-labelledby="quote-title">
      <div className="quote-form-heading">
        <h3 id="quote-title">Kérjen személyre szabott ajánlatot</h3>
        <p>Adja meg az elérhetőségét és röviden írja le az elképzelését.</p>
      </div>
      {!ready && <div className="form-notice" role="status">Az online űrlap hamarosan elérhető. Addig Facebookon tud kapcsolatba lépni velünk.</div>}
      <fieldset disabled={!ready || status.kind === 'pending'}>
        <div className="form-grid">
          <label>Név <span aria-hidden="true">*</span><input name="name" autoComplete="name" placeholder="Teljes név" required minLength={2} maxLength={100}/></label>
          <label>E-mail-cím <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" placeholder="nev@pelda.hu" required maxLength={254}/></label>
          <label>Telefonszám <small>(opcionális)</small><input name="phone" type="tel" autoComplete="tel" placeholder="+36…" maxLength={40}/></label>
          <label>Projekt típusa <span aria-hidden="true">*</span><select name="project" defaultValue="" required><option value="" disabled>Válasszon projektet</option>{projectTypes.map(type => <option key={type} value={type}>{type}</option>)}</select></label>
          <label className="form-wide">Rövid projektleírás <span aria-hidden="true">*</span><textarea name="message" rows={4} minLength={10} maxLength={2000} required placeholder="Milyen weboldalra vagy webalkalmazásra van szüksége?"/></label>
        </div>
        <div className="honeypot" aria-hidden="true"><label>Webhely<input name="companyWebsite" tabIndex={-1} autoComplete="off"/></label></div>
        <label className="consent-row"><input type="checkbox" name="consent" required/><span>Elolvastam az {privacyUrl ? <a href={privacyUrl} target="_blank" rel="noopener noreferrer">adatkezelési tájékoztatót</a> : 'adatkezelési tájékoztatót'}, és hozzájárulok adataim kezeléséhez az ajánlatkérésem megválaszolása céljából.</span></label>
        <button className="btn form-submit" type="submit">{status.kind === 'pending' ? 'Küldés folyamatban…' : 'Ajánlatot kérek'}</button>
      </fieldset>
      <p className={'form-status ' + status.kind} role={status.kind === 'error' ? 'alert' : 'status'} aria-live="polite">{status.message}</p>
    </form>
  );
}
