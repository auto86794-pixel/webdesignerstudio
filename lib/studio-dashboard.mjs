import {localToday} from './studio-crm.mjs';
export const DASHBOARD_SECTIONS=['crm','offers','projects','finance'];
export function monthBounds(today=localToday()){
 const year=Number(today.slice(0,4)),month=Number(today.slice(5,7));
 return {start:today.slice(0,7)+'-01',end:(year+(month===12?1:0))+'-'+String(month===12?1:month+1).padStart(2,'0')+'-01'};
}
export function acceptanceRate(accepted,rejected){const a=Number(accepted),r=Number(rejected);return a+r>0?Math.round(a*100/(a+r)):null;}
export function dashboardSections(results){return Object.fromEntries(DASHBOARD_SECTIONS.map((k,i)=>[k,results[i]?.status==='fulfilled'?{available:true,...results[i].value}:{available:false}]));}
export function dueLabel(date,today){return date<today?'Lejárt':date===today?'Ma esedékes':'Tervezett';}
export function taskProgress(done,total){return Number(total)>0?Math.round(Number(done)*100/Number(total)):0;}
