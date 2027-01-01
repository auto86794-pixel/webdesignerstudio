export const CONSENT_VERSION = '2.0.0';
export const STATUSES = {new:'Új',contacted:'Kapcsolatfelvétel',quoted:'Ajánlat elküldve',won:'Megnyert',closed:'Lezárt'};
export const DELIVERY = {pending:'Nem igazolt',accepted:'Brevo befogadta',failed:'E-mail sikertelen'};
export function normalizeFilter(searchParams) {
 const q = String(searchParams.get('q') || '').trim().slice(0,100);
 const s = searchParams.get('status') || '';
 const p = Number(searchParams.get('page') || 1);
 return {q, status: Object.hasOwn(STATUSES,s) ? s : '', page: Number.isSafeInteger(p) ? Math.min(10000, Math.max(1,p)) : 1};
}
export function csvCell(value) {
 let s=String(value ?? '');
 if (/^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/u.test(s)) s="'"+s;
 return '"'+s.replaceAll('"','""')+'"';
}
