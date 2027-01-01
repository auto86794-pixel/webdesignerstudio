import test from 'node:test';
import assert from 'node:assert/strict';
import { getContactConfig, validateContact, sendContact } from '../lib/contact.mjs';
const valid = { name:'Teszt Elek',email:'teszt@example.com',phone:'',project:'Landing oldal',message:'Teszt projektleírás.',consent:true,companyWebsite:'' };
const env={CONTACT_MODE:'brevo',BREVO_API_KEY:'test-key',BREVO_SENDER_EMAIL:'sender@example.com',BREVO_TO_EMAIL:'owner@example.com',CONTACT_CONTROLLER_NAME:'Teszt üzemeltető',CONTACT_CONTROLLER_ADDRESS:'Teszt cím',CONTACT_CONTROLLER_EMAIL:'privacy@example.com',CONTACT_RETENTION:'Teszt retention',CONTACT_TRANSFER_NOTICE:'Teszt transfer',CONTACT_PRIVACY_APPROVED:'true'};
test('missing configuration disables contact',()=>assert.equal(getContactConfig({}).ready,false));
test('complete configuration enables contact',()=>assert.equal(getContactConfig(env).ready,true));
test('incomplete privacy details disable contact',()=>assert.equal(getContactConfig({...env,CONTACT_CONTROLLER_ADDRESS:''}).ready,false));
test('privacy approval is required',()=>assert.equal(getContactConfig({...env,CONTACT_PRIVACY_APPROVED:'false'}).ready,false));
test('internal privacy link independent of stale URL',()=>{const c=getContactConfig({...env,CONTACT_PRIVACY_URL:'webdesignerstudio.hu'});assert.equal(c.ready,true);assert.equal(c.privacyLink,'/adatkezeles');assert.equal(c.privacyUrl,'https://www.webdesignerstudio.hu/adatkezeles');});
test('valid inquiry with optional empty phone',()=>assert.equal(validateContact(valid).value.email,valid.email));
test('rejects invalid email',()=>assert.ok(validateContact({...valid,email:'invalid'}).error));
test('rejects missing consent',()=>assert.ok(validateContact({...valid,consent:false}).error));
test('rejects unknown project',()=>assert.ok(validateContact({...valid,project:'<script>'}).error));
test('rejects honeypot',()=>assert.ok(validateContact({...valid,companyWebsite:'bot'}).error));
test('rejects oversized description',()=>assert.ok(validateContact({...valid,message:'a'.repeat(2001)}).error));
test('rejects invalid phone',()=>assert.ok(validateContact({...valid,phone:'hello'}).error));
test('Brevo contract, approved sender, fixed recipient, reply-to, notice and message; no real outbound call',async()=>{
 const config=getContactConfig(env);
 const ok=await sendContact(validateContact(valid).value,config,async(url,request)=>{
   assert.equal(url,'https://api.brevo.com/v3/smtp/email');
   assert.equal(request.headers['api-key'],'test-key');
   const body=JSON.parse(request.body);
   assert.equal(body.sender.email,'sender@example.com');
   assert.deepEqual(body.to,[{email:'owner@example.com'}]);
   assert.equal(body.replyTo.email,'teszt@example.com');
   assert.match(body.textContent,/Adatkezelési hozzájárulás/);
   assert.match(body.textContent,/Teszt projektleírás/);
   assert.match(body.textContent,/https:\/\/www\.webdesignerstudio\.hu\/adatkezeles/);
   return {status:201};
 });
 assert.equal(ok,true);
});
test('provider rejection returns failure',async()=>assert.equal(await sendContact(valid,getContactConfig(env),async()=>({status:401})),false));

test('email mode never enables server contact',()=>assert.equal(getContactConfig({...env,CONTACT_MODE:'email'}).ready,false));
