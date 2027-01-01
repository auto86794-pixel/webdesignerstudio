import { NextResponse } from 'next/server';
import { COOKIE,validSession } from './studio-auth.mjs';
export const privateHeaders={'Cache-Control':'private, no-store, max-age=0','X-Robots-Tag':'noindex, nofollow'};
export function json(data,status=200){return NextResponse.json(data,{status,headers:privateHeaders});}
export function authorized(request){return validSession(request.cookies.get(COOKIE)?.value);}
export async function readJson(request){
 if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json') || Number(request.headers.get('content-length')||0)>16384) throw new Error('Invalid request');
 const body=await request.text();if(body.length>16384)throw new Error('Invalid request');return JSON.parse(body);
}
