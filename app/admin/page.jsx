import {cookies} from 'next/headers';
import {COOKIE,validSession} from '../../lib/studio-auth.mjs';
import {studioConfig,studioDiagnostics} from '../../lib/studio-config.mjs';
import AdminClient from './studio-client';
import './studio.css';
export const dynamic='force-dynamic';
export const metadata={title:'Studio Management | Webdesigner Studio',robots:{index:false,follow:false,nocache:true}};
export default async function AdminPage(){
 const jar=await cookies();
 const configured=studioConfig().adminReady;
 if(!configured)console.warn('[studio-config-1.8.1] '+JSON.stringify(studioDiagnostics()));
 return <AdminClient configured={configured} initialAuth={validSession(jar.get(COOKIE)?.value)}/>;
}
