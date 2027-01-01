import { COOKIE,sameOrigin } from '../../../../lib/studio-auth.mjs';
import { json } from '../../../../lib/studio-http.mjs';
export const dynamic='force-dynamic';
export async function POST(request){
 if(!sameOrigin(request))return json({message:'Nem engedélyezett kérés.'},403);
 const r=json({ok:true});r.cookies.set(COOKIE,'',{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/',maxAge:0});return r;
}
