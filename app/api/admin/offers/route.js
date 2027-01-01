import {sameOrigin} from '../../../../lib/studio-auth.mjs';
import {authorized,json,readJson,privateHeaders} from '../../../../lib/studio-http.mjs';
import {offersReady,offerDashboard,getOffer,saveOffer,saveCatalog,deleteCatalog,deleteOffer,setOfferStatus,claimOffer} from '../../../../lib/studio-offer-db.mjs';
import {UUID,validateOffer,validateCatalog,offerNumber,allowedTransition} from '../../../../lib/studio-offer.mjs';
import {offerPDF} from '../../../../lib/studio-offer-pdf.mjs';
import {sendOffer} from '../../../../lib/studio-offer-mail.mjs';
import {localToday} from '../../../../lib/studio-crm.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export const maxDuration=45;
export async function GET(request){
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 try{
  if(!await offersReady())return json({ready:false});
  const p=request.nextUrl.searchParams,id=p.get('id');
  if(id){if(!UUID.test(id))return json({message:'Érvénytelen azonosító.'},400);const row=await getOffer(id);if(!row)return json({message:'Az ajánlat nem található.'},404);if(p.get('pdf')==='1'){const pdf=await offerPDF(row);return new Response(pdf,{headers:{...privateHeaders,'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="'+offerNumber(id)+'.pdf"'}});}return json({offer:row});}
  return json({ready:true,today:localToday(),...await offerDashboard(String(p.get('q')||'').trim().slice(0,100))});
 }catch{console.warn('Studio offer read failed');return json({message:'Az ajánlatmodul nem elérhető.'},503);}
}
export async function POST(request){
 if(!sameOrigin(request))return json({message:'Nem engedélyezett kérés.'},403);
 if(!authorized(request))return json({message:'Belépés szükséges.'},401);
 try{
  if(!await offersReady())return json({message:'Az SQL-bővítés még nincs telepítve.'},409);
  const d=await readJson(request);
  if(!d||typeof d!=='object'||(d.id!=null&&(typeof d.id!=='string'||!UUID.test(d.id))))return json({message:'Érvénytelen kérés.'},400);
  if(d.action==='save'){const value=validateOffer(d);if(!value)return json({message:'Ellenőrizze a tételeket, az árakat és az érvényességet.'},400);const id=await saveOffer(value,d.id||null);return id?json({ok:true,id}):json({message:'Csak létező érdeklődőhöz kapcsolt tervezet menthető.'},409);}
  if(d.action==='catalog'){const value=validateCatalog(d);if(!value)return json({message:'Érvénytelen tétel vagy ár.'},400);return await saveCatalog(value,d.id||null)?json({ok:true}):json({message:'Nem található.'},404);}
  if(d.action==='deleteCatalog'&&d.id&&d.confirm===true)return await deleteCatalog(d.id)?json({ok:true}):json({message:'Nem található.'},404);
  if(!d.id)return json({message:'Azonosító szükséges.'},400);
  if(d.action==='delete'&&d.confirm===true)return await deleteOffer(d.id)?json({ok:true}):json({message:'Nem törölhető.'},409);
  const row=await getOffer(d.id);if(!row)return json({message:'Az ajánlat nem található.'},404);
  if(d.action==='status'&&d.confirm===true&&allowedTransition(row.status,d.status))return await setOfferStatus(d.id,row.status,d.status)?json({ok:true}):json({message:'Az állapot megváltozott, frissítsen.'},409);
  if(d.action==='resolve'&&row.status==='sending'&&d.confirm===true&&Date.now()-new Date(row.updated_at).getTime()>120000)return await setOfferStatus(d.id,'sending','unknown')?json({ok:true}):json({message:'Frissítsen.'},409);
  if(d.action==='send'&&d.confirm===true&&d.recipient===row.email&&row.status==='draft'&&row.valid_until>=localToday()){
   const pdf=await offerPDF(row); // Render first, claim atomically before transmitting.
   if(!await claimOffer(d.id,row.revision))return json({message:'Az ajánlat állapota megváltozott.'},409);
   let accepted=false;try{accepted=await sendOffer(row,pdf);}catch{}
   await setOfferStatus(d.id,'sending',accepted?'sent':'unknown');
   return accepted?json({ok:true,message:'A Brevo befogadta az ajánlatot.'}):json({message:'A küldés nem igazolt. Ellenőrizze a levelezést; nincs automatikus újraküldés.'},502);
  }
  return json({message:'Érvénytelen művelet vagy lejárt ajánlat.'},400);
 }catch(e){if(e?.code==='23503')return json({message:'A kapcsolódó pénzügyi bejegyzések miatt a törlés blokkolt.'},409);console.warn('Studio offer action failed');return json({message:'A művelet nem igazolt. Frissítse a listát.'},503);}
}
