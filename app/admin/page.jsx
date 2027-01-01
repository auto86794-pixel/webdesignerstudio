import {cookies} from 'next/headers';
import {COOKIE,validSession} from '../../lib/studio-auth.mjs';
import {studioConfig} from '../../lib/studio-config.mjs';
import AdminClient from './studio-client';
import './studio.css';
export const dynamic='force-dynamic';
export const metadata={title:'Studio Management | Webdesigner Studio',robots:{index:false,follow:false,nocache:true}};
export default async function AdminPage(){
 const jar=await cookies();
 return <AdminClient configured={studioConfig().adminReady} initialAuth={validSession(jar.get(COOKIE)?.value)}/>;
}
