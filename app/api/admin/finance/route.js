import {sameOrigin} from '../../../../lib/studio-auth.mjs';
import {authorized,json,readJson} from '../../../../lib/studio-http.mjs';
import {UUID} from '../../../../lib/studio-offer.mjs';
import {localToday} from '../../../../lib/studio-crm.mjs';
import {validateEntry,validateVoid,normalizeYear} from '../../../../lib/studio-finance.mjs';
import {financeReady,financeDashboard,financeDetail,createEntry,voidEntry} from '../../../../lib/studio-finance-db.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const validId=v=>typeof v==='string'&&UUID.test(v);
export async function GET(request){
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 try{
  if(!await financeReady())return json({ready:false});
  const p=request.nextUrl.searchParams,id=p.get('id'),today=localToday();
  if(id){if(!validId(id))return json({message:'Érvénytelen azonosító.'},400);const row=await financeDetail(id);return row?json({ready:true,today,...row}):json({message:'A projekt nem található.'},404);}
  const year=normalizeYear(p.get('year'),today);return json({ready:true,today,year,...await financeDashboard((p.get('q')||'').trim().slice(0,100),year)});
 }catch{console.warn('Studio finance read failed');return json({message:'A pénzügyi modul nem elérhető.'},503);}
}
export async function POST(request){
 if(!sameOrigin(request))return json({message:'Nem engedélyezett kérés.'},403);
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 let d;try{d=await readJson(request);}catch{return json({message:'Érvénytelen kérés.'},400);}
 if(!d||typeof d!=='object'||Array.isArray(d)||!validId(d.id)||!validId(d.projectId))return json({message:'Érvénytelen kérés.'},400);
 try{
  if(!await financeReady())return json({message:'Az SQL-bővítés még nincs telepítve.'},409);
  if(d.action==='record'&&d.confirm===true){const v=validateEntry(d);if(!v)return json({message:'Ellenőrizze az összeget, dátumot és megnevezést.'},400);return await createEntry(v,d.id)?json({ok:true}):json({message:'A tétel már rögzítésre került vagy a projekt nem található. Frissítse a listát.'},409);}
  if(d.action==='void'&&d.confirm===true){const reason=validateVoid(d);if(!reason)return json({message:'Adja meg az érvénytelenítés okát.'},400);return await voidEntry(d.id,d.projectId,reason)?json({ok:true}):json({message:'A tétel nem található vagy már érvénytelen.'},409);}
  return json({message:'Érvénytelen művelet.'},400);
 }catch{console.warn('Studio finance action failed');return json({message:'A művelet nem igazolt. Frissítse a listát, mielőtt újra rögzítene.'},503);}
}
