import {validDate,localToday} from './studio-crm.mjs';
import {UUID} from './studio-offer.mjs';
export const PROJECT_STATES={planned:'Tervezett',active:'Folyamatban',waiting:'Ügyfélre vár',review:'Átadás / ellenőrzés',completed:'Befejezett',cancelled:'Lezárt / törölt'};
export const TASK_STATES={todo:'Teendő',doing:'Folyamatban',done:'Kész'};
export const TASK_KINDS={task:'Feladat',milestone:'Mérföldkő'};
export const PROJECT_FILTERS={all:'Összes',open:'Nyitott',due:'Esedékes / lejárt',overdue:'Lejárt',waiting:'Ügyfélre vár',completed:'Befejezett',cancelled:'Lezárt'};
export const isOpen=s=>!['completed','cancelled'].includes(s);
export const isOverdue=(r,today=localToday())=>isOpen(r.status)&&!!r.due_date&&r.due_date<today;
export const taskOverdue=(r,today=localToday())=>r.status!=='done'&&!!r.due_date&&r.due_date<today;
export function progress(done,total){return total>0?Math.round(Number(done)*100/Number(total)):0;}
function str(v,max,required=false){return typeof v==='string'&&v.length<=max&&!v.includes('\0')&&(!required||v.trim())?v.trim():null;}
function date(v){return v==null||v===''?null:validDate(v)?v:undefined;}
export function validateProject(d,creating=false){
 const title=str(d?.title,120,true),note=str(d?.note,1500),startDate=date(d?.startDate),dueDate=date(d?.dueDate);
 if(!title||note===null||startDate===undefined||dueDate===undefined||(startDate&&dueDate&&startDate>dueDate)||!Object.hasOwn(PROJECT_STATES,d?.status))return null;
 if(creating&&(typeof d.offerId!=='string'||!UUID.test(d.offerId)))return null;
 return {title,note,startDate,dueDate,status:d.status,...(creating?{offerId:d.offerId}:{})};
}
export function validateTask(d){
 const title=str(d?.title,160,true),dueDate=date(d?.dueDate);
 if(!title||dueDate===undefined||!Object.hasOwn(TASK_KINDS,d?.kind)||!Object.hasOwn(TASK_STATES,d?.status)||typeof d.projectId!=='string'||!UUID.test(d.projectId))return null;
 return {title,dueDate,kind:d.kind,status:d.status,projectId:d.projectId};
}
