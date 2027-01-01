import {cookies} from 'next/headers';
import {COOKIE,validSession} from '../../lib/studio-auth.mjs';
import {studioConfig,studioDiagnostics} from '../../lib/studio-config.mjs';
import StudioLogin from './studio-login';
import DashboardClient from './dashboard-client';
import './dashboard.css';
export const dynamic='force-dynamic';
export const metadata={title:'Studio Management | Webdesigner Studio',robots:{index:false,follow:false,nocache:true}};
export default async function AdminPage(){
 const jar=await cookies();const configured=studioConfig().adminReady;
 if(!configured)console.warn('[studio-config] '+JSON.stringify(studioDiagnostics()));
 if(!validSession(jar.get(COOKIE)?.value))return <StudioLogin configured={configured}/>;
 return <DashboardClient/>;
}
