import test from 'node:test';
import assert from 'node:assert/strict';
import {scryptSync} from 'node:crypto';
import {studioConfig,csvCell,normalizeFilter} from '../lib/studio-config.mjs';
import {verifyPassword,createSession,validSession,SESSION_SECONDS,sameOrigin} from '../lib/studio-auth.mjs';
import {deliverLead} from '../lib/studio-intake.mjs';
const salt=Buffer.alloc(16,10), password='test-not-production';
const env={DATABASE_URL:'postgresql://test:test@localhost/test',STUDIO_ADMIN_PASSWORD_HASH:'scrypt:'+salt.toString('hex')+':'+scryptSync(password,salt,64).toString('hex'),STUDIO_SESSION_SECRET:'a'.repeat(64)};
test('storage defaults off and requires full setup plus explicit approval',()=>{assert.equal(studioConfig({}).adminReady,false);assert.equal(studioConfig(env).adminReady,true);assert.equal(studioConfig({...env,LEAD_STORAGE_ENABLED:'true',LEAD_PRIVACY_APPROVED:'true'}).storageEnabled,false);assert.equal(studioConfig({...env,LEAD_STORAGE_ENABLED:'true',LEAD_PRIVACY_APPROVED:'true',LEAD_STORAGE_NOTICE:'reviewed'}).storageEnabled,true)});
test('password verification and max length',()=>{assert.equal(verifyPassword(password,env),true);assert.equal(verifyPassword('wrong',env),false);assert.equal(verifyPassword('x'.repeat(257),env),false)});
test('session accepts correct signature only, expires, rotation invalidates',()=>{const now=Date.now();const t=createSession(env,now);assert.equal(validSession(t,env,now),true);assert.equal(validSession(t.slice(0,-1)+(t.endsWith('a')?'b':'a'),env,now),false);assert.equal(validSession(t,env,now+SESSION_SECONDS*1000),false);assert.equal(validSession(t,{...env,STUDIO_SESSION_SECRET:'b'.repeat(64)},now),false)});
test('origin rejects other hosts and absent origin',()=>{const r=(origin)=>({headers:new Headers({host:'example.com',...(origin?{origin}:{})})});assert.equal(sameOrigin(r('https://example.com')),true);assert.equal(sameOrigin(r('https://evil.com')),false);assert.equal(sameOrigin(r()),false)});
test('CSV escapes formula prefixes and quotes',()=>{for(const t of ['=SUM(1)','+361234',' -2','@A','\tX'])assert.ok(csvCell(t).startsWith('"\''));assert.equal(csvCell('A "B"'),'"A ""B"""')});
test('filters reject unknown status and invalid page',()=>{assert.deepEqual(normalizeFilter(new URLSearchParams('status=__proto__&page=-2&q=x')),{q:'x',status:'',page:1});assert.equal(normalizeFilter(new URLSearchParams('page=NaN')).page,1)});
test('disabled storage never invokes database',async()=>{const res=await deliverLead({}, {}, {storageEnabled:false,insertLead:()=>assert.fail(),setDelivery:()=>assert.fail(),sendContact:async()=>true});assert.deepEqual(res,{accepted:true,stored:false})});
test('stored lead survives failed email and records failure',async()=>{let updated;const res=await deliverLead({}, {}, {storageEnabled:true,insertLead:async()=> 'id',setDelivery:async(...a)=>updated=a,sendContact:async()=>{throw Error()}});assert.deepEqual(res,{accepted:false,stored:true});assert.deepEqual(updated,['id','failed'])});
test('email still works if database unavailable',async()=>{const res=await deliverLead({}, {}, {storageEnabled:true,insertLead:async()=>{throw Error()},setDelivery:()=>assert.fail(),sendContact:async()=>true});assert.deepEqual(res,{accepted:true,stored:false})});
test('both channels failing returns failure',async()=>{const res=await deliverLead({}, {}, {storageEnabled:true,insertLead:async()=>{throw Error()},setDelivery:()=>assert.fail(),sendContact:async()=>false});assert.deepEqual(res,{accepted:false,stored:false})});
test('copy-paste prefixes, surrounding quotes and whitespace preserve auth',async()=>{
 const {studioDiagnostics}=await import('../lib/studio-config.mjs');
 const formatted=Object.fromEntries(Object.entries(env).map(([k,v])=>[k,'  '+k+'="'+v+'"\n']));
 assert.deepEqual(studioDiagnostics(formatted),{DATABASE_URL:'ok',STUDIO_ADMIN_PASSWORD_HASH:'ok',STUDIO_SESSION_SECRET:'ok'});
 assert.equal(verifyPassword(password,formatted),true);
 assert.equal(validSession(createSession(formatted),env),true);
});
test('diagnostics only return statuses, never values',async()=>{
 const {studioDiagnostics}=await import('../lib/studio-config.mjs');
 const result=studioDiagnostics({DATABASE_URL:'postgresql://',STUDIO_ADMIN_PASSWORD_HASH:'secret-bad',STUDIO_SESSION_SECRET:''});
 assert.deepEqual(result,{DATABASE_URL:'invalid-format',STUDIO_ADMIN_PASSWORD_HASH:'invalid-format',STUDIO_SESSION_SECRET:'missing'});
 assert.ok(!JSON.stringify(result).includes('secret-bad'));
});
test('invalid format never enables login',()=>{
 assert.equal(studioConfig({...env,STUDIO_ADMIN_PASSWORD_HASH:'password'}).adminReady,false);
 assert.equal(studioConfig({...env,STUDIO_SESSION_SECRET:'a'.repeat(63)}).adminReady,false);
});
