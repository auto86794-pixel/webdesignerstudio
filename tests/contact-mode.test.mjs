import test from 'node:test';
import assert from 'node:assert/strict';
import { getContactMode, makeEmailDraft, PUBLIC_EMAIL } from '../lib/contact-mode.mjs';
test('email draft is the safe default',()=>assert.equal(getContactMode({}),'email'));
test('Brevo mode requires explicit server configuration',()=>assert.equal(getContactMode({CONTACT_MODE:'brevo'}),'brevo'));
test('draft link points to confirmed public email and encodes contents',()=>{const x=makeEmailDraft({name:'Teszt Elek',project:'Landing oldal',message:'Kék & zöld.'});assert.equal(PUBLIC_EMAIL,'infowebstudiox@gmail.com');assert.ok(x.mailto.startsWith('mailto:infowebstudiox@gmail.com?subject='));assert.match(decodeURIComponent(x.mailto),/Kék & zöld/);assert.match(x.body,/Teszt Elek/);});
