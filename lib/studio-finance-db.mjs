import {neon} from '@neondatabase/serverless';
import {randomUUID} from 'node:crypto';
import {studioEnvValue} from './studio-config.mjs';
function db(){return neon(studioEnvValue('DATABASE_URL'),{fetchOptions:{signal:AbortSignal.timeout(8000),cache:'no-store'}});}
export async function financeReady(){const [r]=await db()`SELECT to_regclass('public.studio_finance_entries') IS NOT NULL AND to_regclass('public.studio_finance_summary') IS NOT NULL AS ready`;return r.ready===true;}
export async function financeDashboard(q,year){
 const sql=db(),start=year+'-01-01',end=(Number(year)+1)+'-01-01';
 const [projects,stats,months]=await Promise.all([
 sql`SELECT * FROM studio_finance_summary WHERE (${q}='' OR strpos(lower(concat_ws(' ',title,name)),lower(${q}))>0) ORDER BY CASE WHEN status='cancelled' THEN 1 ELSE 0 END,title,id LIMIT 100`,
 sql`SELECT count(*) AS project_count,
 COALESCE(sum(contract_gross) FILTER(WHERE status<>'cancelled'),0) AS contract_gross,
 COALESCE(sum(greatest(0,contract_gross-receipts+refunds)) FILTER(WHERE status<>'cancelled'),0) AS remaining,
 COALESCE(sum(greatest(0,receipts-refunds-contract_gross)) FILTER(WHERE status<>'cancelled'),0) AS overpaid,
 COALESCE(sum(receipts),0) AS receipts,COALESCE(sum(refunds),0) AS refunds,COALESCE(sum(expenses),0) AS expenses,
 COALESCE(sum(contract_net-net_costs) FILTER(WHERE status<>'cancelled'),0) AS estimated_margin FROM studio_finance_summary`,
 sql`SELECT extract(month FROM booked_on)::int AS month,COALESCE(sum(amount) FILTER(WHERE kind IN ('advance','installment','final')),0) AS receipts,COALESCE(sum(amount) FILTER(WHERE kind='refund'),0) AS refunds,COALESCE(sum(amount) FILTER(WHERE kind='expense'),0) AS expenses FROM studio_finance_entries WHERE voided_at IS NULL AND booked_on>=${start}::date AND booked_on<${end}::date GROUP BY 1 ORDER BY 1`]);
 return {projects,stats:stats[0],months};
}
export async function financeDetail(id){const sql=db();const [p,e]=await Promise.all([sql`SELECT * FROM studio_finance_summary WHERE id=${id}`,sql`SELECT id,project_id,kind,amount,net_cost,booked_on::text,label,voided_at,void_reason FROM studio_finance_entries WHERE project_id=${id} ORDER BY booked_on DESC,created_at DESC,id`]);return p[0]?{project:p[0],entries:e}:null;}
export async function createEntry(d,id=randomUUID()){const sql=db();return (await sql`INSERT INTO studio_finance_entries(id,project_id,kind,amount,net_cost,booked_on,label) SELECT ${id}::uuid,p.id,${d.kind},${d.amount},${d.netCost},${d.bookedOn}::date,${d.label} FROM studio_projects p WHERE p.id=${d.projectId} ON CONFLICT(id) DO NOTHING RETURNING id`).length>0;}
export async function voidEntry(id,projectId,reason){return (await db()`UPDATE studio_finance_entries SET voided_at=now(),void_reason=${reason} WHERE id=${id} AND project_id=${projectId} AND voided_at IS NULL RETURNING id`).length>0;}
