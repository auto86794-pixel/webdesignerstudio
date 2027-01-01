export const CONSENT_VERSION = '1.8.0';
export const STATUSES = {new:'Új',contacted:'Kapcsolatfelvétel',quoted:'Ajánlat elküldve',won:'Megnyert',closed:'Lezárt'};
export const DELIVERY = {pending:'Nem igazolt',accepted:'Brevo befogadta',failed:'E-mail sikertelen'};
export function studioConfig(env=process.env) {
 const database = typeof env.DATABASE_URL === 'string' && /^postgres(?:ql)?:\/\//.test(env.DATABASE_URL);
 const hash = /^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$/.test(env.STUDIO_ADMIN_PASSWORD_HASH || '');
 const secret = /^[a-f0-9]{64,}$/i.test(env.STUDIO_SESSION_SECRET || '');
 const adminReady = Boolean(database && hash && secret);
 const approved = env.LEAD_PRIVACY_APPROVED === 'true' && Boolean(env.LEAD_STORAGE_NOTICE?.trim());
 return {adminReady, storageEnabled: Boolean(adminReady && env.LEAD_STORAGE_ENABLED === 'true' && approved), notice: env.LEAD_STORAGE_NOTICE?.trim() || ''};
}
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
