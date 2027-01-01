import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {COOKIE,validSession} from '../../../lib/studio-auth.mjs';
import OffersClient from './offers-client';
import '../studio.css';
import './offers.css';
export const dynamic='force-dynamic';
export const metadata={title:'Ajánlatok | Webdesigner Studio',robots:{index:false,follow:false,nocache:true}};
export default async function OffersPage(){const jar=await cookies();if(!validSession(jar.get(COOKIE)?.value))redirect('/admin');return <OffersClient/>;}
