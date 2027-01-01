import {validDate,localToday} from './studio-crm.mjs';
import {UUID} from './studio-offer.mjs';
export const FINANCE_KINDS={advance:'Előleg',installment:'Részfizetés',final:'Végfizetés',refund:'Visszafizetés',expense:'Projektköltség'};
export const MAX_AMOUNT=1_000_000_000_000;
const clean=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max&&!/[\x00-\x1f\x7f]/.test(v)?v.trim():null;
const money=v=>Number.isSafeInteger(v)&&v>=0&&v<=MAX_AMOUNT;
export function validateEntry(d,today=localToday()){
 if(typeof d?.projectId!=='string'||!UUID.test(d.projectId)||!Object.hasOwn(FINANCE_KINDS,d.kind)||!money(d.amount)||d.amount===0||!validDate(d.bookedOn)||d.bookedOn>today)return null;
 const label=clean(d.label,160);if(!label)return null;
 const netCost=d.kind==='expense'?d.netCost:null;
 if(d.kind==='expense'&&(!money(netCost)||netCost>d.amount))return null;
 return {projectId:d.projectId,kind:d.kind,amount:d.amount,netCost,bookedOn:d.bookedOn,label};
}
export function validateVoid(d){return clean(d?.reason,300);}
export function normalizeYear(value,today=localToday()){return typeof value==='string'&&/^\d{4}$/.test(value)&&Number(value)>=1900&&Number(value)<=Number(today.slice(0,4))?value:today.slice(0,4);}
export function amounts(p){
 const gross=Number(p.contract_gross),net=Number(p.contract_net),receipts=Number(p.receipts),refunds=Number(p.refunds),expenses=Number(p.expenses),netCosts=Number(p.net_costs),paid=receipts-refunds;
 return {gross,net,receipts,refunds,expenses,netCosts,paid,remaining:Math.max(0,gross-paid),overpaid:Math.max(0,paid-gross),cash:paid-expenses,estimatedMargin:net-netCosts};
}
export function monthlyRows(rows){
 return Array.from({length:12},(_,i)=>{const month=i+1,r=rows.find(x=>Number(x.month)===month)||{},receipts=Number(r.receipts||0),refunds=Number(r.refunds||0),expenses=Number(r.expenses||0);return {month,receipts,refunds,expenses,cash:receipts-refunds-expenses};});
}
