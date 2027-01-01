import test from 'node:test';
import assert from 'node:assert/strict';
import { getBrevoConfig, sendSmtpEmail, smtpDiagnostic } from '../lib/brevo-transport.mjs';
import { getContactConfig, sendContact } from '../lib/contact.mjs';
import { getTestConfig, sendTestEmail } from '../lib/contact-test.mjs';
const env = { BREVO_TRANSPORT:'smtp', BREVO_SMTP_LOGIN:'smtp@example.com', BREVO_SMTP_KEY:'fake-smtp-key', BREVO_SENDER_EMAIL:'sender@example.com', BREVO_TO_EMAIL:'owner@example.com', CONTACT_MODE:'brevo', CONTACT_CONTROLLER_NAME:'Teszt', CONTACT_CONTROLLER_ADDRESS:'Cím', CONTACT_CONTROLLER_EMAIL:'privacy@example.com', CONTACT_RETENTION:'Teszt', CONTACT_TRANSFER_NOTICE:'Teszt', CONTACT_PRIVACY_APPROVED:'true' };
const data = { name:'Teszt Elek', email:'visitor@example.com', phone:'', project:'Weboldal', message:'Fiktív tesztüzenet.' };
test('SMTP enabled without API key',()=>{assert.equal(getBrevoConfig(env).ready,true);assert.equal(getContactConfig(env).ready,true);assert.equal(getTestConfig(env).ready,true)});
test('missing SMTP login or key prevents sending',()=>{for(const key of ['BREVO_SMTP_LOGIN','BREVO_SMTP_KEY'])assert.equal(getContactConfig({...env,[key]:''}).ready,false)});
test('invalid port or transport prevents sending',()=>{assert.equal(getBrevoConfig({...env,BREVO_SMTP_PORT:'25'}).ready,false);assert.equal(getBrevoConfig({...env,BREVO_TRANSPORT:'typo'}).ready,false)});
test('SMTP privacy approval and mode are still required',()=>{assert.equal(getContactConfig({...env,CONTACT_PRIVACY_APPROVED:'false'}).ready,false);assert.equal(getContactConfig({...env,CONTACT_MODE:'email'}).ready,false)});
test('SMTP uses fixed TLS host, no pooling, fixed recipient and visitor reply-to',async()=>{
 let closed=false;
 const result=await sendSmtpEmail(getBrevoConfig(env),{subject:'Teszt',textContent:'Szöveg',replyTo:{email:data.email,name:data.name}},options=>{
  assert.equal(options.host,'smtp-relay.brevo.com');assert.equal(options.port,587);assert.equal(options.requireTLS,true);assert.equal(options.secure,false);assert.equal(options.pool,false);assert.equal(options.auth.pass,'fake-smtp-key');
  return {sendMail:async m=>{assert.equal(m.from.address,'sender@example.com');assert.deepEqual(m.to,[{address:'owner@example.com'}]);assert.equal(m.replyTo.address,data.email);assert.equal(m.disableFileAccess,true);assert.equal(m.disableUrlAccess,true);return {accepted:['owner@example.com'],rejected:[]}}, close(){closed=true}};
 }); assert.equal(result.accepted,true);assert.equal(closed,true);
});
test('465 uses implicit TLS',async()=>{await sendSmtpEmail(getBrevoConfig({...env,BREVO_SMTP_PORT:'465'}),{subject:'t',textContent:'t'},options=>{assert.equal(options.secure,true);assert.equal(options.port,465);return {sendMail:async()=>({accepted:[],rejected:['owner@example.com']})}})});
test('SMTP rejects empty accepted list and always closes on exceptions',async()=>{let closed=false;let r=await sendSmtpEmail(getBrevoConfig(env),{subject:'t',textContent:'t'},()=>({sendMail:async()=>({accepted:[],rejected:['owner@example.com']})}));assert.equal(r.accepted,false);await assert.rejects(sendSmtpEmail(getBrevoConfig(env),{subject:'t',textContent:'t'},()=>({sendMail:async()=>{throw new Error('test')},close(){closed=true}})));assert.equal(closed,true)});
test('public SMTP send awaits provider and never calls HTTP API',async()=>{const r=await sendContact(data,getContactConfig(env),()=>{throw Error('HTTP API must not be used')},async(config,mail)=>{assert.equal(config.transport,'smtp');assert.equal(mail.replyTo.email,data.email);assert.match(mail.textContent,/Adatkezelési hozzájárulás/);return {accepted:true}});assert.equal(r,true)});
test('SMTP failure does not fall back to another provider or claim success',async()=>{assert.equal(await sendContact(data,getContactConfig(env),()=>{throw Error('HTTP API must not be used')},async()=>({accepted:false})),false)});
test('protected SMTP test sends fixed fictitious message',async()=>{const r=await sendTestEmail(getTestConfig(env),()=>{throw Error('HTTP API must not be used')},async(config,mail)=>{assert.match(mail.subject,/\[TESZT\]/);assert.equal(mail.replyTo,undefined);return {accepted:true}});assert.deepEqual(r,{accepted:true,transport:'smtp'})});
test('SMTP diagnostics omit error text and credentials',async()=>{const error=Object.assign(new Error('fake-smtp-key owner@example.com'),{code:'EAUTH',responseCode:535});assert.deepEqual(smtpDiagnostic(error),{category:'smtp_authentication',code:'EAUTH',status:535});const r=await sendTestEmail(getTestConfig(env),()=>{},async()=>{throw error});assert.equal(r.accepted,false);assert.ok(!JSON.stringify(r).includes('fake-smtp-key'))});
