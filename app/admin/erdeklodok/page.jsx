import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {COOKIE,validSession} from '../../../lib/studio-auth.mjs';
import {crmFilter} from '../../../lib/studio-crm.mjs';
import {STATUSES} from '../../../lib/studio-shared.mjs';
import {studioConfig} from '../../../lib/studio-config.mjs';
import AdminClient from '../studio-client';
export const dynamic='force-dynamic';
export const metadata={title:'Érdeklődők | Webdesigner Studio',robots:{index:false,follow:false,nocache:true}};
export default async function CRMPage({searchParams}){
 const jar=await cookies();if(!validSession(jar.get(COOKIE)?.value))redirect('/admin');
 const p=await searchParams;const scope=crmFilter(p.scope),status=typeof p.status==='string'&&Object.hasOwn(STATUSES,p.status)?p.status:'',q=typeof p.q==='string'?p.q.trim().slice(0,100):'';
 return <AdminClient configured={studioConfig().adminReady} initialAuth={true} initialScope={scope} initialStatus={status} initialQuery={q}/>;
}
