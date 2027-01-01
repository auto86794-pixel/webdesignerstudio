import {neon} from '@neondatabase/serverless';
import {studioEnvValue} from './studio-config.mjs';
import {monthBounds,dashboardSections} from './studio-dashboard.mjs';
function db(){return neon(studioEnvValue('DATABASE_URL'),{fetchOptions:{signal:AbortSignal.timeout(8000),cache:'no-store'}});}
export async function dashboardCRM(today){
 const sql=db(),{start,end}=monthBounds(today);
 const [stats,due]=await Promise.all([
 sql`SELECT count(*)::int AS all_count,count(*) FILTER(WHERE status='new')::int AS new_count,
 count(*) FILTER(WHERE status='contacted')::int AS contacted_count,count(*) FILTER(WHERE status='quoted')::int AS quoted_count,count(*) FILTER(WHERE status='won')::int AS won_count,count(*) FILTER(WHERE status='closed')::int AS closed_count,
 count(*) FILTER(WHERE (created_at AT TIME ZONE 'Europe/Budapest')::date>=${start}::date AND (created_at AT TIME ZONE 'Europe/Budapest')::date<${end}::date)::int AS month_count,
 count(*) FILTER(WHERE status<>'closed' AND followup_on<=${today}::date)::int AS due_count,
 count(*) FILTER(WHERE status<>'won' AND coalesce(last_contact_on,(created_at AT TIME ZONE 'Europe/Budapest')::date)+90<=${today}::date+7)::int AS retention_count
 FROM studio_leads`,
 sql`SELECT id,name,project,followup_on::text AS due_date FROM studio_leads WHERE status<>'closed' AND followup_on<=${today}::date ORDER BY followup_on,id LIMIT 8`]);return {stats:stats[0],due};
}
export async function dashboardOffers(today){
 const sql=db();const [stats,expiring]=await Promise.all([
 sql`SELECT count(*)::int AS all_count,count(*) FILTER(WHERE status='draft')::int AS draft_count,count(*) FILTER(WHERE status='sent')::int AS sent_count,count(*) FILTER(WHERE status='accepted')::int AS accepted_count,count(*) FILTER(WHERE status='rejected')::int AS rejected_count,count(*) FILTER(WHERE status IN ('sending','unknown'))::int AS review_count,count(*) FILTER(WHERE status IN ('draft','sent','unknown') AND valid_until>=${today}::date AND valid_until<=${today}::date+7)::int AS expiring_count,count(*) FILTER(WHERE status IN ('draft','sent','unknown') AND valid_until<${today}::date)::int AS expired_count FROM studio_offers`,
 sql`SELECT o.id,o.title,o.valid_until::text AS due_date,o.status,l.name FROM studio_offers o JOIN studio_leads l ON l.id=o.lead_id WHERE o.status IN ('draft','sent','unknown') AND o.valid_until<=${today}::date+7 ORDER BY o.valid_until,o.id LIMIT 8`]);return {stats:stats[0],expiring};
}
export async function dashboardProjects(today){
 const sql=db();const [stats,tasks,active]=await Promise.all([
 sql`SELECT count(*) FILTER(WHERE status NOT IN ('completed','cancelled'))::int AS open_count,count(*) FILTER(WHERE status='waiting')::int AS waiting_count,count(*) FILTER(WHERE status='completed')::int AS completed_count,count(*) FILTER(WHERE status NOT IN ('completed','cancelled') AND due_date<=${today}::date)::int AS due_count,
 (SELECT count(*)::int FROM studio_project_tasks t JOIN studio_projects p ON p.id=t.project_id WHERE p.status NOT IN ('completed','cancelled') AND t.status<>'done' AND t.due_date<=${today}::date) AS due_tasks FROM studio_projects`,
 sql`SELECT t.id,t.project_id,t.title,t.kind,p.title AS project_title,t.due_date::text AS due_date FROM studio_project_tasks t JOIN studio_projects p ON p.id=t.project_id WHERE p.status NOT IN ('completed','cancelled') AND t.status<>'done' AND t.due_date<=${today}::date ORDER BY t.due_date,t.id LIMIT 8`,
 sql`SELECT p.id,p.title,p.status,p.due_date::text AS due_date,l.name,(SELECT count(*)::int FROM studio_project_tasks t WHERE t.project_id=p.id) AS task_count,(SELECT count(*)::int FROM studio_project_tasks t WHERE t.project_id=p.id AND t.status='done') AS done_count FROM studio_projects p JOIN studio_offers o ON o.id=p.offer_id JOIN studio_leads l ON l.id=o.lead_id WHERE p.status NOT IN ('completed','cancelled') ORDER BY p.due_date NULLS LAST,p.updated_at DESC,p.id LIMIT 8`]);return {stats:stats[0],tasks,active};
}
export async function dashboardFinance(today){
 const sql=db(),{start,end}=monthBounds(today);const [summary,cash]=await Promise.all([
 sql`SELECT COALESCE(sum(contract_gross) FILTER(WHERE status<>'cancelled'),0) AS contract_gross,COALESCE(sum(greatest(0,contract_gross-receipts+refunds)) FILTER(WHERE status<>'cancelled'),0) AS remaining,COALESCE(sum(receipts-refunds),0) AS received FROM studio_finance_summary`,
 sql`SELECT COALESCE(sum(amount) FILTER(WHERE kind IN ('advance','installment','final')),0) AS receipts,COALESCE(sum(amount) FILTER(WHERE kind='refund'),0) AS refunds,COALESCE(sum(amount) FILTER(WHERE kind='expense'),0) AS expenses FROM studio_finance_entries WHERE voided_at IS NULL AND booked_on>=${start}::date AND booked_on<${end}::date`]);return {summary:summary[0],cash:cash[0]};
}
export async function dashboardData(today,sections=[dashboardCRM,dashboardOffers,dashboardProjects,dashboardFinance]){const results=await Promise.allSettled(sections.map(fn=>Promise.resolve().then(()=>fn(today))));return {today,...dashboardSections(results)};}
