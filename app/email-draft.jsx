'use client';
import { useState } from 'react';
import { projectTypes } from '../lib/project-types.mjs';
import { makeEmailDraft } from '../lib/contact-mode.mjs';

export default function EmailDraft({ email, privacyUrl }) {
  const [draft,setDraft] = useState(null);
  const [feedback,setFeedback] = useState('');
  function prepare(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setDraft(makeEmailDraft(Object.fromEntries(fd),email));
    setFeedback('Az e-mail-tervezet elkészült. Nyissa meg a levelezőprogramját, vagy másolja a szöveget.');
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText('Címzett: '+email+'\nTárgy: '+draft.subject+'\n\n'+draft.body);
      setFeedback('A tervezetet a vágólapra másoltuk. Illessze be egy e-mailbe, és küldje el.');
    } catch {
      setFeedback('A szöveget jelöléssel és másolással is kimásolhatja.');
    }
  }
  return (
    <form className="quote-form" onSubmit={prepare} aria-labelledby="email-draft-title">
      <div className="quote-form-heading"><h3 id="email-draft-title">Készítse elő az ajánlatkérését</h3><p>Töltse ki, majd küldje el a tervezetet a saját levelezőprogramjából.</p></div>
      <div className="form-grid">
        <label>Név <span aria-hidden="true">*</span><input name="name" autoComplete="name" placeholder="Teljes név" required minLength={2} maxLength={100}/></label>
        <label>E-mail-cím <small>(opcionális)</small><input name="email" type="email" autoComplete="email" placeholder="nev@pelda.hu" maxLength={254}/></label>
        <label>Telefonszám <small>(opcionális)</small><input name="phone" type="tel" autoComplete="tel" placeholder="+36…" maxLength={40}/></label>
        <label>Projekt típusa <span aria-hidden="true">*</span><select name="project" defaultValue="" required><option value="" disabled>Válasszon projektet</option>{projectTypes.map(type=><option key={type} value={type}>{type}</option>)}</select></label>
        <label className="form-wide">Rövid projektleírás <span aria-hidden="true">*</span><textarea name="message" rows={4} minLength={10} maxLength={1200} required placeholder="Milyen weboldalra vagy webalkalmazásra van szüksége?"/></label>
      </div>
      <p className="email-draft-note">Az adatok egyelőre csak az eszközén maradnak; az oldal nem küld e-mailt automatikusan. <a href={privacyUrl} target="_blank" rel="noopener noreferrer">Adatkezelési tájékoztató</a>.</p>
      <button className="btn form-submit" type="submit">E-mail-tervezet készítése</button>
      {draft && <div className="draft-result"><strong>Elkészült a tervezet</strong><p><b>Címzett:</b> {email}<br/><b>Tárgy:</b> {draft.subject}</p><textarea aria-label="Másolható e-mail-tervezet" readOnly rows={6} value={draft.body}/><div className="draft-actions"><a className="btn" href={draft.mailto}>Megnyitás levelezőben</a><button type="button" className="btn secondary" onClick={copy}>Szöveg másolása</button></div></div>}
      <p className="form-status" role="status" aria-live="polite">{feedback}</p>
    </form>
  );
}
