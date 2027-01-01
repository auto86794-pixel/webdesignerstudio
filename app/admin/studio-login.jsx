'use client';
import {useState} from 'react';
export default function StudioLogin({configured}){
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 async function login(e){e.preventDefault();const password=new FormData(e.currentTarget).get('password');setError('');setBusy(true);try{const r=await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});const j=await r.json();if(!r.ok)throw Error(j.message);location.replace('/admin');}catch(e){setError(e.message);setBusy(false);}}
 return <main className="studio-login"><section className="studio-login-card"><a className="studio-brand" href="/"><img src="/logo-w.svg" alt="" width="58" height="42"/><span>Webdesigner Studio<small>STUDIO MANAGEMENT</small></span></a><h1>Üdvözöljük!</h1><p>Belépés a stúdió vezetői és ügyviteli felületére.</p>{configured?<form onSubmit={login}><label>Admin jelszó<input name="password" type="password" autoComplete="current-password" required maxLength={256}/></label><button className="btn" disabled={busy}>{busy?'Belépés…':'Belépés'}</button></form>:<p className="studio-alert">Az adminfelület még nincs konfigurálva.</p>}{error&&<p role="alert" className="studio-alert">{error}</p>}<a className="studio-back" href="/">Vissza a weboldalra</a></section></main>;
}
