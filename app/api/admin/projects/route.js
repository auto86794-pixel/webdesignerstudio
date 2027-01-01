import {sameOrigin} from '../../../../lib/studio-auth.mjs';
import {authorized,json,readJson} from '../../../../lib/studio-http.mjs';
import {UUID} from '../../../../lib/studio-offer.mjs';
import {localToday} from '../../../../lib/studio-crm.mjs';
import {PROJECT_FILTERS,validateProject,validateTask} from '../../../../lib/studio-project.mjs';
import {projectsReady,projectDashboard,projectDetail,projectForOffer,createProject,updateProject,saveTask,deleteTask,deleteProject} from '../../../../lib/studio-project-db.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const validId=v=>typeof v==='string'&&UUID.test(v);
const missing=()=>json({message:'A rekord nem található vagy már megváltozott.'},409);
export async function GET(request){
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 try{
  if(!await projectsReady())return json({ready:false});
  const p=request.nextUrl.searchParams,id=p.get('id'),today=localToday();
  if(id){if(!validId(id))return json({message:'Érvénytelen azonosító.'},400);const row=await projectDetail(id);return row?json({ready:true,today,...row}):json({message:'A projekt nem található.'},404);}
  const offer=p.get('offer');if(offer){if(!validId(offer))return json({message:'Érvénytelen azonosító.'},400);const row=await projectForOffer(offer);return row?json({ready:true,offer:row}):json({message:'Az elfogadott ajánlat nem található.'},404);}
  const filter=p.get('filter')||'all';return json({ready:true,today,...await projectDashboard((p.get('q')||'').trim().slice(0,100),Object.hasOwn(PROJECT_FILTERS,filter)?filter:'all',today)});
 }catch{console.warn('Studio project read failed');return json({message:'A projektmodul nem elérhető.'},503);}
}
export async function POST(request){
 if(!sameOrigin(request))return json({message:'Nem engedélyezett kérés.'},403);
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 let d;try{d=await readJson(request);}catch{return json({message:'Érvénytelen kérés.'},400);}
 if(!d||typeof d!=='object'||Array.isArray(d)||(d.id!=null&&!validId(d.id)))return json({message:'Érvénytelen kérés.'},400);
 try{
  if(!await projectsReady())return json({message:'Az SQL-bővítés még nincs telepítve.'},409);
  if(d.action==='create'||d.action==='update'){const v=validateProject(d,d.action==='create');if(!v)return json({message:'Ellenőrizze a projekt adatait és dátumait.'},400);if(d.action==='create'){const id=await createProject(v);return id?json({ok:true,id}):json({message:'Csak elfogadott, még projekthez nem rendelt ajánlatból indítható projekt.'},409);}if(d.id)return await updateProject(d.id,v)?json({ok:true}):missing();}
  if(d.action==='task'){const v=validateTask(d);if(!v)return json({message:'Ellenőrizze a feladat adatait.'},400);return await saveTask(v,d.id||null)?json({ok:true}):missing();}
  if(d.action==='deleteTask'&&d.confirm===true&&d.id&&validId(d.projectId))return await deleteTask(d.id,d.projectId)?json({ok:true}):missing();
  if(d.action==='deleteProject'&&d.confirm===true&&d.id)return await deleteProject(d.id)?json({ok:true}):missing();
  return json({message:'Érvénytelen művelet.'},400);
 }catch(e){if(e?.code==='23503')return json({message:'A kapcsolódó pénzügyi bejegyzések miatt a törlés blokkolt.'},409);console.warn('Studio project action failed');return json({message:'A művelet nem igazolt. Frissítse a listát.'},503);}
}
