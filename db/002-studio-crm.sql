ALTER TABLE studio_leads ADD COLUMN IF NOT EXISTS crm_note varchar(1500) NOT NULL DEFAULT '';
ALTER TABLE studio_leads ADD COLUMN IF NOT EXISTS followup_on date;
ALTER TABLE studio_leads ADD COLUMN IF NOT EXISTS last_contact_on date;
CREATE INDEX IF NOT EXISTS studio_leads_followup_idx ON studio_leads (followup_on) WHERE followup_on IS NOT NULL;
