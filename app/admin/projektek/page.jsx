import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import {COOKIE,validSession} from '../../../lib/studio-auth.mjs';
import ProjectsClient from './projects-client';
import '../studio.css';
import '../ajanlatok/offers.css';
import './projects.css';
export const dynamic='force-dynamic';
export const metadata={title:'Projektek | Webdesigner Studio',robots:{index:false,follow:false,nocache:true}};
export default async function ProjectsPage(){const jar=await cookies();if(!validSession(jar.get(COOKIE)?.value))redirect('/admin');return <ProjectsClient/>;}
