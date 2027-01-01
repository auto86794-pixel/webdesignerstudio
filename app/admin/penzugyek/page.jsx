import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {COOKIE,validSession} from '../../../lib/studio-auth.mjs';
import FinanceClient from './finance-client';
import '../studio.css';
import '../ajanlatok/offers.css';
import '../projektek/projects.css';
import './finance.css';
export const dynamic='force-dynamic';
export const metadata={title:'Pénzügyek | Webdesigner Studio',robots:{index:false,follow:false,nocache:true}};
export default async function FinancePage(){const jar=await cookies();if(!validSession(jar.get(COOKIE)?.value))redirect('/admin');return <FinanceClient/>;}
