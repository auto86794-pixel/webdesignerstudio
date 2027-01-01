CREATE TABLE IF NOT EXISTS studio_finance_entries (
 id uuid PRIMARY KEY,
 project_id uuid NOT NULL REFERENCES studio_projects(id) ON DELETE RESTRICT,
 kind text NOT NULL CHECK (kind IN ('advance','installment','final','refund','expense')),
 amount bigint NOT NULL CHECK (amount BETWEEN 1 AND 1000000000000),
 net_cost bigint CHECK (net_cost BETWEEN 0 AND 1000000000000),
 booked_on date NOT NULL,
 label varchar(160) NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 voided_at timestamptz,
 void_reason varchar(300),
 CHECK ((kind='expense' AND net_cost IS NOT NULL AND net_cost<=amount) OR (kind<>'expense' AND net_cost IS NULL)),
 CHECK ((voided_at IS NULL AND void_reason IS NULL) OR (voided_at IS NOT NULL AND void_reason IS NOT NULL))
);
CREATE INDEX IF NOT EXISTS studio_finance_entries_project_idx ON studio_finance_entries (project_id,booked_on DESC);
CREATE INDEX IF NOT EXISTS studio_finance_entries_booked_idx ON studio_finance_entries (booked_on) WHERE voided_at IS NULL;
CREATE OR REPLACE VIEW studio_finance_summary AS
SELECT p.id,p.title,p.status,l.name,p.offer_id,
 COALESCE(a.net,0) AS contract_net,COALESCE(a.gross,0) AS contract_gross,
 COALESCE(f.receipts,0) AS receipts,COALESCE(f.refunds,0) AS refunds,COALESCE(f.expenses,0) AS expenses,COALESCE(f.net_costs,0) AS net_costs
FROM studio_projects p JOIN studio_offers o ON o.id=p.offer_id JOIN studio_leads l ON l.id=o.lead_id
CROSS JOIN LATERAL (
 SELECT SUM(CASE WHEN o.pricing_mode='gross' THEN round(v.base*100/(100+o.vat_rate)) ELSE v.base END) AS net,
 SUM(CASE WHEN o.pricing_mode='gross' THEN v.base ELSE round(v.base*(100+o.vat_rate)/100) END) AS gross
 FROM (SELECT (j->>'quantity')::numeric*(j->>'unitPrice')::numeric AS base FROM jsonb_array_elements(o.items) AS j) v
) a
LEFT JOIN (SELECT project_id,
 SUM(amount) FILTER (WHERE kind IN ('advance','installment','final')) AS receipts,
 SUM(amount) FILTER (WHERE kind='refund') AS refunds,
 SUM(amount) FILTER (WHERE kind='expense') AS expenses,
 SUM(net_cost) FILTER (WHERE kind='expense') AS net_costs
 FROM studio_finance_entries WHERE voided_at IS NULL GROUP BY project_id) f ON f.project_id=p.id;
