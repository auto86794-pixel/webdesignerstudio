import {authorized,json} from '../../../../lib/studio-http.mjs';
import {localToday} from '../../../../lib/studio-crm.mjs';
import {dashboardData} from '../../../../lib/studio-dashboard-db.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(request){
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 try{return json(await dashboardData(localToday()));}catch{console.warn('Studio dashboard read failed');return json({message:'Az irányítópult nem elérhető.'},503);}
}
