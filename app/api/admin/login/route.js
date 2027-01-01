import { studioConfig } from '../../../../lib/studio-config.mjs';
import { COOKIE,SESSION_SECONDS,verifyPassword,createSession,sameOrigin } from '../../../../lib/studio-auth.mjs';
import { takeLoginAttempt,clearLoginAttempts } from '../../../../lib/studio-db.mjs';
import { json,readJson } from '../../../../lib/studio-http.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(request){
 if(!sameOrigin(request))return json({message:'Nem engedélyezett kérés.'},403);
 if(!studioConfig().adminReady)return json({message:'Az admin még nincs beállítva.'},503);
 let data;try{data=await readJson(request);}catch{return json({message:'Érvénytelen kérés.'},400);}
 if(typeof data?.password!=='string'||data.password.length>256)return json({message:'Érvénytelen jelszó.'},400);
 try{
  if(!await takeLoginAttempt())return json({message:'Túl sok próbálkozás. Várjon 10 percet.'},429);
  if(!verifyPassword(data.password))return json({message:'Hibás jelszó.'},401);
  await clearLoginAttempts();
  const response=json({ok:true});
  response.cookies.set(COOKIE,createSession(),{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/',maxAge:SESSION_SECONDS});
  return response;
 }catch{return json({message:'A belépés átmenetileg nem elérhető.'},503);}
}
