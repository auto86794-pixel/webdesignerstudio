import { neon } from '@neondatabase/serverless';
import { randomUUID } from 'node:crypto';
import { CONSENT_VERSION, studioEnvValue } from './studio-config.mjs';
function db(){return neon(studioEnvValue('DATABASE_URL'),{fetchOptions:{signal:AbortSignal.timeout(8000),cache:'no-store'}});}
export async function insertLead(data) {
 const sql=db(), id=randomUUID();
 await sql`INSERT INTO studio_leads (id,name,email,phone,project,message,consent_version) VALUES (${id},${data.name},${data.email},${data.phone},${data.project},${data.message},${CONSENT_VERSION})`;
 return id;
}
export async function setDelivery(id,delivery){const sql=db();await sql`UPDATE studio_leads SET delivery=${delivery},updated_at=now() WHERE id=${id}`;}
export async function takeLoginAttempt(){
 const sql=db();
 const [row]=await sql`INSERT INTO studio_login_limit (id,attempts,expires_at) VALUES (1,1,now()+interval '10 minutes')
 ON CONFLICT (id) DO UPDATE SET attempts=CASE WHEN studio_login_limit.expires_at<=now() THEN 1 ELSE least(studio_login_limit.attempts+1, 21) END,
 expires_at=CASE WHEN studio_login_limit.expires_at<=now() THEN now()+interval '10 minutes' ELSE studio_login_limit.expires_at END RETURNING attempts`;
 return Number(row.attempts)<=20;
}
export async function clearLoginAttempts(){const sql=db();await sql`DELETE FROM studio_login_limit WHERE id=1`;}
export async function leadList({q,status,page},exportAll=false){
 const sql=db();
 const rows=await sql`SELECT id,created_at,name,email,phone,project,message,status,delivery,consent_version FROM studio_leads
 WHERE (${status}='' OR status=${status}) AND (${q}='' OR strpos(lower(concat_ws(' ',name,email,phone,project,message)),lower(${q}))>0)
 ORDER BY created_at DESC,id DESC LIMIT ${exportAll?5001:25} OFFSET ${exportAll?0:(page-1)*25}`;
 return rows;
}
export async function leadCounts({q,status}){
 const sql=db();
 const [stats]=await sql`SELECT count(*)::int AS all_count,
 count(*) FILTER (WHERE status='new')::int AS new_count,
 count(*) FILTER (WHERE created_at >= date_trunc('week',now() AT TIME ZONE 'Europe/Budapest') AT TIME ZONE 'Europe/Budapest')::int AS week_count,
 count(*) FILTER (WHERE created_at >= date_trunc('month',now() AT TIME ZONE 'Europe/Budapest') AT TIME ZONE 'Europe/Budapest')::int AS month_count,
 count(*) FILTER (WHERE (${status}='' OR status=${status}) AND (${q}='' OR strpos(lower(concat_ws(' ',name,email,phone,project,message)),lower(${q}))>0))::int AS filtered
 FROM studio_leads`;
 return stats;
}
export async function updateLead(id,status){const sql=db();return (await sql`UPDATE studio_leads SET status=${status},updated_at=now() WHERE id=${id} RETURNING id`).length>0;}
export async function deleteLead(id){const sql=db();return (await sql`DELETE FROM studio_leads WHERE id=${id} RETURNING id`).length>0;}

// Separate CRM read: the original list, export and intake remain compatible with 1.8.
export async function crmReady(){
 const sql=db();
 const [row]=await sql`SELECT count(*)::int AS n FROM information_schema.columns WHERE table_schema='public' AND table_name='studio_leads' AND column_name IN ('crm_note','followup_on','last_contact_on')`;
 return Number(row.n)===3;
}
export async function crmData({q,status,page},scope,today){
 const sql=db();
 const [leads,rows]=await Promise.all([
 sql`SELECT id,created_at,name,email,phone,project,message,status,delivery,consent_version,crm_note,
 followup_on::text AS followup_on,last_contact_on::text AS last_contact_on,
 (coalesce(last_contact_on,(created_at AT TIME ZONE 'Europe/Budapest')::date)+90)::text AS retention_on
 FROM studio_leads WHERE (${status}='' OR status=${status})
 AND (${q}='' OR strpos(lower(concat_ws(' ',name,email,phone,project,message)),lower(${q}))>0)
 AND (${scope}='all' OR (${scope}='due' AND followup_on<=${today}::date AND status<>'closed') OR (${scope}='upcoming' AND followup_on>${today}::date AND status<>'closed') OR (${scope}='retention' AND status<>'won' AND coalesce(last_contact_on,(created_at AT TIME ZONE 'Europe/Budapest')::date)+90<=${today}::date+7))
 ORDER BY CASE WHEN ${scope} IN ('due','upcoming') THEN followup_on END ASC,
 CASE WHEN ${scope}='retention' THEN coalesce(last_contact_on,(created_at AT TIME ZONE 'Europe/Budapest')::date)+90 END ASC,created_at DESC,id DESC LIMIT 25 OFFSET ${(page-1)*25}`,
 sql`SELECT count(*)::int AS all_count,
 count(*) FILTER (WHERE status='new')::int AS new_count,
 count(*) FILTER (WHERE created_at >= date_trunc('week',now() AT TIME ZONE 'Europe/Budapest') AT TIME ZONE 'Europe/Budapest')::int AS week_count,
 count(*) FILTER (WHERE created_at >= date_trunc('month',now() AT TIME ZONE 'Europe/Budapest') AT TIME ZONE 'Europe/Budapest')::int AS month_count,
 count(*) FILTER (WHERE followup_on<=${today}::date AND status<>'closed')::int AS due_count,
 count(*) FILTER (WHERE followup_on>${today}::date AND status<>'closed')::int AS upcoming_count,
 count(*) FILTER (WHERE status<>'won' AND coalesce(last_contact_on,(created_at AT TIME ZONE 'Europe/Budapest')::date)+90<=${today}::date+7)::int AS retention_count,
 count(*) FILTER (WHERE (${status}='' OR status=${status}) AND (${q}='' OR strpos(lower(concat_ws(' ',name,email,phone,project,message)),lower(${q}))>0)
 AND (${scope}='all' OR (${scope}='due' AND followup_on<=${today}::date AND status<>'closed') OR (${scope}='upcoming' AND followup_on>${today}::date AND status<>'closed') OR (${scope}='retention' AND status<>'won' AND coalesce(last_contact_on,(created_at AT TIME ZONE 'Europe/Budapest')::date)+90<=${today}::date+7)))::int AS filtered
 FROM studio_leads`]);
 return {leads,stats:rows[0]};
}
export async function updateCRM(id,data){
 const sql=db();
 return (await sql`UPDATE studio_leads SET crm_note=${data.note},followup_on=${data.followup}::date,last_contact_on=${data.lastContact}::date,updated_at=now()
 WHERE id=${id} AND (${data.lastContact}::date IS NULL OR ${data.lastContact}::date >= (created_at AT TIME ZONE 'Europe/Budapest')::date) RETURNING id`).length>0;
}
