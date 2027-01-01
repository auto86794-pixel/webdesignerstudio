export const CRM_FILTERS = {all:'Minden érdeklődő',due:'Esedékes visszahívások',upcoming:'Tervezett visszahívások',retention:'Megőrzési felülvizsgálat'};
export function crmFilter(value){return Object.hasOwn(CRM_FILTERS,value)?value:'all';}
export function localToday(now=new Date()){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Budapest',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const part=t=>parts.find(p=>p.type===t).value;
 return part('year')+'-'+part('month')+'-'+part('day');
}
export function validDate(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<'1900-01-01'||value>'9999-12-31')return false;
 const d=new Date(value+'T00:00:00Z');
 return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value;
}
export function validateCRM(data,today=localToday()){
 if(typeof data?.note!=='string'||data.note.length>1500||data.note.includes('\u0000'))return null;
 const optionalDate=v=>v===''||v==null?null:v;
 const followup=optionalDate(data.followup),lastContact=optionalDate(data.lastContact);
 if(followup!==null&&!validDate(followup))return null;
 if(lastContact!==null&&(!validDate(lastContact)||lastContact>today))return null;
 return {note:data.note.trim(),followup,lastContact};
}
