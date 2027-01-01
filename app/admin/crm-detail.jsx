'use client';
export default function CRMDetail({record,today,busy,onSave,onDelete,enabled}){
 const r=record;
 return <div className="studio-detail">
 <div className="crm-contact"><div><small>Kapcsolat</small><a href={'mailto:'+r.email}>{r.email}</a>{r.phone&&<a href={'tel:'+r.phone}>{r.phone}</a>}</div><div><small>Projekt</small><strong>{r.project}</strong></div></div>
 <div className="crm-message"><small>Eredeti ajánlatkérés</small><p className="preserve-lines">{r.message}</p></div>
 {enabled&&<form className="crm-form" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);onSave({action:'crm',id:r.id,note:f.get('note'),followup:f.get('followup'),lastContact:f.get('lastContact')});}}>
 <label className="crm-note">Belső jegyzet<textarea name="note" defaultValue={r.crm_note||''} maxLength={1500} rows={4} placeholder="Csak az ajánlatkéréshez szükséges egyeztetési információk."/></label>
 <div className="crm-date-grid"><label>Visszahívás napja<input type="date" name="followup" defaultValue={r.followup_on||''}/></label>
 <label>Utolsó érdemi egyeztetés<input type="date" name="lastContact" max={today} defaultValue={r.last_contact_on||''}/></label></div>
 <p className="crm-retention">{r.status==='won'?'Szerződéses adatok: külön megőrzési felülvizsgálat szükséges.':<>Megőrzési felülvizsgálat: <strong>{r.retention_on}</strong>{!r.last_contact_on&&' (a beérkezéstől számított irányadó dátum)'}. A határidőt csak tényleges egyeztetéskor módosítsa.</>}</p>
 <button className="btn" disabled={busy}>Adatlap mentése</button>
 </form>}
 <div className="crm-detail-footer"><small>Tájékoztató verzió: {r.consent_version}</small><button className="studio-delete" disabled={busy} onClick={onDelete}>Törlés</button></div>
 </div>;
}
