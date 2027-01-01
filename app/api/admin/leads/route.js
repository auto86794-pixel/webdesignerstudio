import { studioConfig,normalizeFilter,STATUSES } from '../../../../lib/studio-config.mjs';
import { sameOrigin } from '../../../../lib/studio-auth.mjs';
import { leadList,leadCounts,updateLead,deleteLead } from '../../../../lib/studio-db.mjs';
import { json,authorized,readJson } from '../../../../lib/studio-http.mjs';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export async function GET(request){
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 try{
  const filters=normalizeFilter(request.nextUrl.searchParams);
  const [leads,stats]=await Promise.all([leadList(filters),leadCounts(filters)]);
  return json({leads,stats,storageEnabled:studioConfig().storageEnabled});
 }catch{return json({message:'Az adatbázis nem elérhető.'},503);}
}
export async function POST(request){
 if(!sameOrigin(request))return json({message:'Nem engedélyezett kérés.'},403);
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 let data;try{data=await readJson(request);}catch{return json({message:'Érvénytelen kérés.'},400);}
 if(typeof data?.id!=='string'||! /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(data.id))return json({message:'Érvénytelen azonosító.'},400);
 try{
  let ok;
  if(data.action==='status'&&Object.hasOwn(STATUSES,data.status))ok=await updateLead(data.id,data.status);
  else if(data.action==='delete'&&data.confirm===true)ok=await deleteLead(data.id);
  else return json({message:'Érvénytelen művelet.'},400);
  return ok?json({ok:true}):json({message:'Nem található.'},404);
 }catch{return json({message:'A mentés nem sikerült.'},503);}
}
