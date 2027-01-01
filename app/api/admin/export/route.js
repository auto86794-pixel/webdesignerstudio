import { normalizeFilter,csvCell,STATUSES,DELIVERY } from '../../../../lib/studio-config.mjs';
import { leadList } from '../../../../lib/studio-db.mjs';
import { json,authorized,privateHeaders } from '../../../../lib/studio-http.mjs';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export async function GET(request){
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 try{
  const rows=await leadList(normalizeFilter(request.nextUrl.searchParams),true);
  if(rows.length>5000)return json({message:'Túl sok találat. Szűkítse a szűrőt (maximum 5000 sor).'},413);
  const items=[['Azonosító','Beérkezés (UTC)','Név','E-mail','Telefon','Projekt','Leírás','Státusz','E-mail állapot','Tájékoztató verzió'],...rows.map(r=>[r.id,new Date(r.created_at).toISOString(),r.name,r.email,r.phone,r.project,r.message,STATUSES[r.status],DELIVERY[r.delivery],r.consent_version])];
  return new Response('\uFEFF'+items.map(r=>r.map(csvCell).join(';')).join('\r\n'),{headers:{...privateHeaders,'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="webdesigner-studio-erdeklodok.csv"'}});
 }catch{return json({message:'Exportálás sikertelen.'},503);}
}
