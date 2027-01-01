CREATE TABLE IF NOT EXISTS studio_leads (
 id uuid PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 name varchar(100) NOT NULL,
 email varchar(254) NOT NULL,
 phone varchar(40) NOT NULL DEFAULT '',
 project varchar(150) NOT NULL,
 message varchar(2000) NOT NULL,
 consent_version text NOT NULL,
 status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','quoted','won','closed')),
 delivery text NOT NULL DEFAULT 'pending' CHECK (delivery IN ('pending','accepted','failed'))
);
CREATE INDEX IF NOT EXISTS studio_leads_created_idx ON studio_leads (created_at DESC);
CREATE INDEX IF NOT EXISTS studio_leads_status_idx ON studio_leads (status, created_at DESC);
CREATE TABLE IF NOT EXISTS studio_login_limit (
 id integer PRIMARY KEY CHECK (id = 1),
 attempts integer NOT NULL,
 expires_at timestamptz NOT NULL
);
