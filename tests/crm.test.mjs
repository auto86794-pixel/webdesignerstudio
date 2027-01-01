import test from 'node:test';
import assert from 'node:assert/strict';
import {validDate,validateCRM,localToday,crmFilter} from '../lib/studio-crm.mjs';
test('valid calendar dates, leap years and invalid rollover dates',()=>{assert.equal(validDate('2028-02-29'),true);for(const d of ['2027-02-29','2027-04-31','2027-13-01','2027-01-00','x',null])assert.equal(validDate(d),false)});
test('Budapest calendar day differs from UTC at midnight',()=>assert.equal(localToday(new Date('2027-01-01T23:15:00Z')),'2027-01-02'));
test('valid notes and clearing dates',()=>assert.deepEqual(validateCRM({note:'  Hívás  ',followup:'',lastContact:''},'2027-01-01'),{note:'Hívás',followup:null,lastContact:null}));
test('reject invalid and future last substantive date',()=>{assert.equal(validateCRM({note:'ok',lastContact:'2027-01-02'},'2027-01-01'),null);assert.equal(validateCRM({note:'a'.repeat(1501)},'2027-01-01'),null);assert.equal(validateCRM({note:'\u0000'},'2027-01-01'),null)});
test('allow future follow-up, reject invalid scope',()=>{assert.equal(validateCRM({note:'ok',followup:'2027-02-01'},'2027-01-01').followup,'2027-02-01');assert.equal(crmFilter('retention'),'retention');assert.equal(crmFilter('__proto__'),'all')});
test('reject non-string dates rather than clearing them',()=>{for(const bad of [false,0,[]])assert.equal(validateCRM({note:'ok',followup:bad},'2027-01-01'),null)});
