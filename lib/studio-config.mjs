export {CONSENT_VERSION,STATUSES,DELIVERY,normalizeFilter,csvCell} from './studio-shared.mjs';

// Accept harmless copy/paste formatting, never weaken credential validation.
export function studioEnvValue(key,env=process.env) {
 const raw=env[key];
 if(typeof raw!=='string')return '';
 let value=raw.trim();
 if(value.startsWith(key+'='))value=value.slice(key.length+1).trim();
 if((value.startsWith('"')&&value.endsWith('"'))||(value.startsWith("'")&&value.endsWith("'")))value=value.slice(1,-1).trim();
 return value;
}
export function studioDiagnostics(env=process.env) {
 const db=studioEnvValue('DATABASE_URL',env);
 const hash=studioEnvValue('STUDIO_ADMIN_PASSWORD_HASH',env);
 const secret=studioEnvValue('STUDIO_SESSION_SECRET',env);
 let validDb=false;
 try{const u=new URL(db);validDb=['postgres:','postgresql:'].includes(u.protocol)&&Boolean(u.hostname&&u.username&&u.password&&u.pathname.length>1);}catch{}
 const state=(value,ok)=>!value?'missing':ok?'ok':'invalid-format';
 return {
  DATABASE_URL:state(db,validDb),
  STUDIO_ADMIN_PASSWORD_HASH:state(hash,/^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$/i.test(hash)&&hash.startsWith('scrypt:')),
  STUDIO_SESSION_SECRET:state(secret,/^[a-f0-9]{64,}$/i.test(secret)),
 };
}
export function studioConfig(env=process.env) {
 const adminReady=Object.values(studioDiagnostics(env)).every(s=>s==='ok');
 const approved = env.LEAD_PRIVACY_APPROVED === 'true' && Boolean(env.LEAD_STORAGE_NOTICE?.trim());
 return {adminReady, storageEnabled: Boolean(adminReady && env.LEAD_STORAGE_ENABLED === 'true' && approved), notice: env.LEAD_STORAGE_NOTICE?.trim() || ''};
}
