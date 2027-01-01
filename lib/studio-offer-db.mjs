import {neon} from '@neondatabase/serverless';
import {randomUUID} from 'node:crypto';
import {studioEnvValue} from './studio-config.mjs';
function db(){return neon(studioEnvValue('DATABASE_URL'),{fetchOptions:{signal:AbortSignal.timeout(8000),cache:'no-store'}});}
export async function offersReady(){const sql=db();const [r]=await sql`SELECT to_regclass('public.studio_catalog') IS NOT NULL AND to_regclass('public.studio_offers') IS NOT NULL AS ready`;return r.ready===true;}
export async function offerDashboard(q=''){
 const sql=db();
 const [leads,offers,catalog]=await Promise.all([
 sql`SELECT id,name,email,project FROM studio_leads WHERE (${q}='' OR strpos(lower(concat_ws(' ',name,email,project)),lower(${q}))>0) ORDER BY created_at DESC LIMIT 100`,
 sql`SELECT o.id,o.lead_id,o.title,o.status,o.pricing_mode,o.vat_rate,o.items,o.valid_until::text,o.created_at,l.name,l.email FROM studio_offers o JOIN studio_leads l ON l.id=o.lead_id ORDER BY o.created_at DESC LIMIT 100`,
 sql`SELECT id,title,unit_price FROM studio_catalog ORDER BY title,id LIMIT 200`]);
 return {leads,offers,catalog};
}
export async function getOffer(id){const sql=db();const [r]=await sql`SELECT o.id,o.lead_id,o.title,o.items,o.pricing_mode,o.vat_rate,o.valid_until::text,o.note,o.status,o.created_at,o.updated_at,o.updated_at::text AS revision,l.name,l.email FROM studio_offers o JOIN studio_leads l ON l.id=o.lead_id WHERE o.id=${id}`;return r;}
export async function saveOffer(d,id=null){
 const sql=db();
 if(id){const rows=await sql`UPDATE studio_offers SET title=${d.title},items=${JSON.stringify(d.items)}::jsonb,pricing_mode=${d.pricingMode},vat_rate=${d.vatRate},valid_until=${d.validUntil}::date,note=${d.note},updated_at=now() WHERE id=${id} AND lead_id=${d.leadId} AND status='draft' RETURNING id`;return rows[0]?.id;}
 const rows=await sql`INSERT INTO studio_offers (id,lead_id,title,items,pricing_mode,vat_rate,valid_until,note) SELECT ${randomUUID()}::uuid,id,${d.title},${JSON.stringify(d.items)}::jsonb,${d.pricingMode},${d.vatRate},${d.validUntil}::date,${d.note} FROM studio_leads WHERE id=${d.leadId} RETURNING id`;return rows[0]?.id;
}
export async function saveCatalog(d,id=null){const sql=db();if(id)return (await sql`UPDATE studio_catalog SET title=${d.title},unit_price=${d.unitPrice} WHERE id=${id} RETURNING id`).length>0;await sql`INSERT INTO studio_catalog (id,title,unit_price) VALUES (${randomUUID()},${d.title},${d.unitPrice})`;return true;}
export async function deleteCatalog(id){const sql=db();return (await sql`DELETE FROM studio_catalog WHERE id=${id} RETURNING id`).length>0}
export async function deleteOffer(id){const sql=db();return (await sql`DELETE FROM studio_offers WHERE id=${id} AND status<>'sending' RETURNING id`).length>0;}
export async function setOfferStatus(id,from,to){const sql=db();return (await sql`UPDATE studio_offers SET status=${to},updated_at=now() WHERE id=${id} AND status=${from} RETURNING id`).length>0}

export async function claimOffer(id,revision){const sql=db();return (await sql`UPDATE studio_offers SET status='sending',updated_at=now() WHERE id=${id} AND status='draft' AND updated_at::text=${revision} RETURNING id`).length>0;}
