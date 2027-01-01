import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { studioConfig, studioEnvValue } from './studio-config.mjs';
export const COOKIE = 'studio_session';
export const SESSION_SECONDS = 8*60*60;
const equal = (a,b) => a.length===b.length && timingSafeEqual(a,b);
export function verifyPassword(password, env=process.env) {
 if (!studioConfig(env).adminReady || typeof password !== 'string' || password.length > 256) return false;
 const [,salt,hash] = studioEnvValue('STUDIO_ADMIN_PASSWORD_HASH',env).split(':');
 return equal(scryptSync(password,Buffer.from(salt,'hex'),64),Buffer.from(hash,'hex'));
}
function sign(payload, env) {
 return createHmac('sha256',studioEnvValue('STUDIO_SESSION_SECRET',env)).update(payload).update(':').update(studioEnvValue('STUDIO_ADMIN_PASSWORD_HASH',env)).digest('hex');
}
export function createSession(env=process.env, now=Date.now()) {
 if (!studioConfig(env).adminReady) throw new Error('Not configured');
 const p = Math.floor(now/1000+SESSION_SECONDS)+'.'+randomBytes(16).toString('hex');
 return p+'.'+sign(p,env);
}
export function validSession(token,env=process.env,now=Date.now()) {
 if (!studioConfig(env).adminReady || typeof token!=='string' || !/^\d{10,12}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(token)) return false;
 const [expires,nonce,sig]=token.split('.');
 const time=Math.floor(now/1000);
 return +expires>time && +expires<=time+SESSION_SECONDS && equal(Buffer.from(sig,'hex'),Buffer.from(sign(expires+'.'+nonce,env),'hex'));
}
export function sameOrigin(request) {
 try { const origin=new URL(request.headers.get('origin')||''); const host=request.headers.get('host'); return origin.host===host && (origin.protocol==='https:' || (process.env.NODE_ENV!=='production'&&origin.protocol==='http:')); } catch {return false;}
}
