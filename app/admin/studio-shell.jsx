'use client';
import {useState} from 'react';
const links=[['dashboard','/admin','Áttekintés'],['crm','/admin/erdeklodok','Érdeklődők'],['offers','/admin/ajanlatok','Ajánlatok'],['projects','/admin/projektek','Projektek'],['finance','/admin/penzugyek','Pénzügyek']];
export default function StudioShell({active,children}){
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 async function logout(){setBusy(true);setError('');try{const r=await fetch('/api/admin/logout',{method:'POST'});if(!r.ok)throw Error('Kijelentkezés sikertelen.');location.replace('/admin');}catch(e){setError(e.message);setBusy(false);}}
 return <div className="studio-app studio-shell"><aside className="studio-sidebar"><a className="studio-side-brand" href="/admin"><img src="/logo-w.svg" alt="" width="58" height="42"/><span>Webdesigner Studio<small>STUDIO MANAGEMENT</small></span></a><nav aria-label="Stúdió navigáció" className="studio-side-nav">{links.map(([key,url,label])=><a key={key} href={url} aria-current={active===key?'page':undefined}>{label}</a>)}</nav><div className="studio-side-bottom"><a href="/" className="studio-public-link">Nyilvános weboldal ↗</a><button type="button" className="studio-signout" disabled={busy} onClick={logout}>{busy?'Kijelentkezés…':'Kijelentkezés'}</button>{error&&<p role="alert" className="studio-side-error">{error}</p>}</div></aside><main className="studio-workspace">{children}</main></div>;
}
