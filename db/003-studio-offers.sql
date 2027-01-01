CREATE TABLE IF NOT EXISTS studio_catalog (
 id uuid PRIMARY KEY,
 title varchar(120) NOT NULL,
 unit_price bigint NOT NULL CHECK (unit_price BETWEEN 0 AND 100000000),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS studio_offers (
 id uuid PRIMARY KEY,
 lead_id uuid NOT NULL REFERENCES studio_leads(id) ON DELETE CASCADE,
 title varchar(120) NOT NULL,
 items jsonb NOT NULL,
 pricing_mode text NOT NULL CHECK (pricing_mode IN ('net','gross')),
 vat_rate integer NOT NULL CHECK (vat_rate IN (0,5,18,27)),
 valid_until date NOT NULL,
 note varchar(1200) NOT NULL DEFAULT '',
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sending','sent','unknown','accepted','rejected')),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS studio_offers_lead_idx ON studio_offers (lead_id, created_at DESC);
CREATE INDEX IF NOT EXISTS studio_offers_created_idx ON studio_offers (created_at DESC);
