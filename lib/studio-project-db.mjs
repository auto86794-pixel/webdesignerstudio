import {neon} from '@neondatabase/serverless';
import {randomUUID} from 'node:crypto';
import {studioEnvValue} from './studio-config.mjs';
function db(){return neon(studioEnvValue('DATABASE_URL'),{fetchOptions:{signal:AbortSignal.timeout(8000),cache:'no-store'}});}
export async function projectsReady(){const [r]=await db()`SELECT to_regclass('public.studio_projects') IS NOT NULL AND to_regclass('public.studio_project_tasks') IS NOT NULL AS ready`;return r.ready===true;}
export async function projectDashboard(q,filter,today){
 const sql=db();
 const [projects,eligible,stats]=await Promise.all([
 sql`SELECT p.id,p.offer_id,p.title,p.status,p.start_date::text,p.due_date::text,p.updated_at,l.name,o.title AS offer_title,
 (SELECT count(*) FROM studio_project_tasks t WHERE t.project_id=p.id) AS task_count,
 (SELECT count(*) FROM studio_project_tasks t WHERE t.project_id=p.id AND t.status='done') AS done_count,
 (SELECT count(*) FROM studio_project_tasks t WHERE t.project_id=p.id AND t.status<>'done' AND t.due_date<${today}::date) AS overdue_tasks
 FROM studio_projects p JOIN studio_offers o ON o.id=p.offer_id JOIN studio_leads l ON l.id=o.lead_id
 WHERE (${q}='' OR strpos(lower(concat_ws(' ',p.title,l.name,o.title)),lower(${q}))>0)
 AND (${filter}='all' OR (${filter}='open' AND p.status NOT IN ('completed','cancelled')) OR (${filter}='due' AND p.status NOT IN ('completed','cancelled') AND (p.due_date<=${today}::date OR EXISTS(SELECT 1 FROM studio_project_tasks t WHERE t.project_id=p.id AND t.status<>'done' AND t.due_date<=${today}::date))) OR (${filter}='overdue' AND p.status NOT IN ('completed','cancelled') AND (p.due_date<${today}::date OR EXISTS(SELECT 1 FROM studio_project_tasks t WHERE t.project_id=p.id AND t.status<>'done' AND t.due_date<${today}::date))) OR p.status=${filter})
 ORDER BY CASE WHEN p.status IN ('completed','cancelled') THEN 1 ELSE 0 END,p.due_date NULLS LAST,p.updated_at DESC LIMIT 100`,
 sql`SELECT o.id,o.title,l.name FROM studio_offers o JOIN studio_leads l ON l.id=o.lead_id WHERE o.status='accepted' AND NOT EXISTS(SELECT 1 FROM studio_projects p WHERE p.offer_id=o.id) AND (${q}='' OR strpos(lower(concat_ws(' ',o.title,l.name)),lower(${q}))>0) ORDER BY o.updated_at DESC LIMIT 100`,
 sql`SELECT count(*) FILTER(WHERE status NOT IN ('completed','cancelled')) AS open,count(*) FILTER(WHERE status='waiting') AS waiting,count(*) FILTER(WHERE status NOT IN ('completed','cancelled') AND due_date<${today}::date) AS overdue,count(*) FILTER(WHERE status='completed') AS completed FROM studio_projects`]);
 return {projects,eligible,stats:stats[0]};
}
export async function projectDetail(id){const sql=db();const [rows,tasks]=await Promise.all([sql`SELECT p.id,p.offer_id,p.title,p.status,p.start_date::text,p.due_date::text,p.note,p.updated_at,l.name,o.title AS offer_title FROM studio_projects p JOIN studio_offers o ON o.id=p.offer_id JOIN studio_leads l ON l.id=o.lead_id WHERE p.id=${id}`,sql`SELECT id,project_id,title,kind,status,due_date::text FROM studio_project_tasks WHERE project_id=${id} ORDER BY status='done',due_date NULLS LAST,created_at,id`]);return rows[0]?{project:rows[0],tasks}:null;}
export async function createProject(d){const sql=db();const [r]=await sql`INSERT INTO studio_projects(id,offer_id,title,status,start_date,due_date,note) SELECT ${randomUUID()}::uuid,id,${d.title},${d.status},${d.startDate}::date,${d.dueDate}::date,${d.note} FROM studio_offers WHERE id=${d.offerId} AND status='accepted' ON CONFLICT(offer_id) DO NOTHING RETURNING id`;return r?.id;}
export async function updateProject(id,d){const sql=db();return (await sql`UPDATE studio_projects SET title=${d.title},status=${d.status},start_date=${d.startDate}::date,due_date=${d.dueDate}::date,note=${d.note},updated_at=now() WHERE id=${id} RETURNING id`).length>0;}
export async function saveTask(d,id){const sql=db();if(id)return (await sql`UPDATE studio_project_tasks SET title=${d.title},kind=${d.kind},status=${d.status},due_date=${d.dueDate}::date,updated_at=now() WHERE id=${id} AND project_id=${d.projectId} RETURNING id`).length>0;return (await sql`INSERT INTO studio_project_tasks(id,project_id,title,kind,status,due_date) SELECT ${randomUUID()}::uuid,id,${d.title},${d.kind},${d.status},${d.dueDate}::date FROM studio_projects WHERE id=${d.projectId} RETURNING id`).length>0;}
export async function deleteTask(id,projectId){return (await db()`DELETE FROM studio_project_tasks WHERE id=${id} AND project_id=${projectId} RETURNING id`).length>0;}
export async function deleteProject(id){return (await db()`DELETE FROM studio_projects WHERE id=${id} RETURNING id`).length>0;}

export async function projectForOffer(id){const sql=db();const [r]=await sql`SELECT o.id,o.title,l.name,p.id AS project_id FROM studio_offers o JOIN studio_leads l ON l.id=o.lead_id LEFT JOIN studio_projects p ON p.offer_id=o.id WHERE o.id=${id} AND o.status='accepted'`;return r;}
