import {validDate,localToday} from './studio-crm.mjs';
export const OFFER_STATES={draft:'Tervezet',sending:'Küldés folyamatban',sent:'Elküldve',unknown:'Küldés nem igazolt',accepted:'Elfogadva',rejected:'Elutasítva'};
export const UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
export const MONEY_MAX=100000000;
const plain=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.trim().length<=max&&!/[\x00-\x1f\x7f]/.test(v);
const validPrice=v=>Number.isSafeInteger(v)&&v>=0&&v<=MONEY_MAX;
export function validateCatalog(d){return plain(d?.title,120)&&validPrice(d?.unitPrice)?{title:d.title.trim(),unitPrice:d.unitPrice}:null}
export function validateOffer(d,today=localToday()){
 if(typeof d?.leadId!=='string'||!UUID.test(d.leadId)||!plain(d.title,120)||!['net','gross'].includes(d.pricingMode)||![0,5,18,27].includes(d.vatRate)||!validDate(d.validUntil)||d.validUntil<today||typeof d.note!=='string'||d.note.length>1200||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(d.note)||!Array.isArray(d.items)||d.items.length<1||d.items.length>15)return null;
 const items=[];
 for(const item of d.items){
  if(!plain(item?.title,120)||!Number.isSafeInteger(item.quantity)||item.quantity<1||item.quantity>100||!validPrice(item.unitPrice))return null;
  items.push({title:item.title.trim(),quantity:item.quantity,unitPrice:item.unitPrice});
 }
 return {leadId:d.leadId,title:d.title.trim(),items,pricingMode:d.pricingMode,vatRate:d.vatRate,validUntil:d.validUntil,note:d.note.trim()};
}
export function totals(items,mode,vat){
 vat=Number(vat);
 const lines=items.map(i=>{const base=i.quantity*i.unitPrice;const net=mode==='gross'?Math.round(base*100/(100+vat)):base;const gross=mode==='gross'?base:Math.round(net*(100+vat)/100);return {...i,net,vat:gross-net,gross}});
 return {lines,net:lines.reduce((s,i)=>s+i.net,0),vat:lines.reduce((s,i)=>s+i.vat,0),gross:lines.reduce((s,i)=>s+i.gross,0)};
}
export const ft=v=>new Intl.NumberFormat('hu-HU',{maximumFractionDigits:0}).format(v)+' Ft';
export const offerNumber=id=>'WDS-'+id.slice(0,8).toUpperCase();
export function allowedTransition(from,to){return (from==='draft'&&to==='sent')||(['sent','unknown'].includes(from)&&['accepted','rejected'].includes(to))||(from==='unknown'&&to==='sent');}
