import test from 'node:test';
import assert from 'node:assert/strict';
import { authorizeTest, getTestConfig, sendTestEmail, providerDiagnostic } from '../lib/contact-test.mjs';
const now = 1798750000000;
const token = String(now + 600000) + '.' + 'a'.repeat(64);
test('test route auth fails when token unset',()=>assert.equal(authorizeTest('', 'Bearer '+token,now),false));
test('test route auth fails on invalid token',()=>assert.equal(authorizeTest(token,'Bearer '+token.slice(0,-1)+'b',now),false));
test('valid secret enables test for the short window',()=>assert.equal(authorizeTest(token,'Bearer '+token,now),true));
test('expired secret rejected',()=>assert.equal(authorizeTest(token,'Bearer '+token,now+600001),false));
test('overlong test window rejected',()=>{const t=String(now+86400001)+'.'+'a'.repeat(64);assert.equal(authorizeTest(t,'Bearer '+t,now),false);});
test('test only requires existing three Brevo variables',()=>assert.equal(getTestConfig({BREVO_API_KEY:'fake',BREVO_SENDER_EMAIL:'a@example.com',BREVO_TO_EMAIL:'b@example.com'}).ready,true));
test('test sends only fixed message to configured recipient; real network not called',async()=>{
 const cfg=getTestConfig({BREVO_API_KEY:'fake',BREVO_SENDER_EMAIL:'a@example.com',BREVO_TO_EMAIL:'b@example.com'});
 const result=await sendTestEmail(cfg,async(url,r)=>{
  assert.equal(url,'https://api.brevo.com/v3/smtp/email');
  const body=JSON.parse(r.body);
  assert.deepEqual(body.to,[{email:'b@example.com'}]);
  assert.match(body.subject,/\[TESZT\]/);
  assert.match(body.textContent,/Nem valódi ügyfélmegkeresés/);
  assert.equal(body.replyTo,undefined);
  return {status:201};
 });
 assert.deepEqual(result,{accepted:true,status:201});
});
test('provider rejection returns its numeric status',async()=>assert.deepEqual(await sendTestEmail({apiKey:'x',sender:'a@example.com',receiver:'b@example.com'},async()=>({status:403})),{accepted:false,status:403,diagnostic:{category:'forbidden',code:'',message:''}}));

test('IP rejection identified',()=>assert.equal(providerDiagnostic(401,{code:'unauthorized',message:'We have detected you are using an unrecognised IP address 192.0.2.1'}).category,'ip_not_authorized'));
test('key rejection identified',()=>assert.equal(providerDiagnostic(401,{message:'Invalid API key'}).category,'api_key_invalid'));
test('permission rejection identified',()=>assert.equal(providerDiagnostic(403,{message:'Access denied for resource transactional email'}).category,'permission_denied'));
test('sensitive values redacted from provider message',()=>{const d=providerDiagnostic(401,{message:'invalid API key xkeysib-secret-123 for owner@example.com'},{apiKey:'xkeysib-secret-123'});assert.ok(!d.message.includes('secret-123'));assert.ok(!d.message.includes('owner@example.com'));});
