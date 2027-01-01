CREATE TABLE IF NOT EXISTS studio_projects (
 id uuid PRIMARY KEY,
 offer_id uuid NOT NULL UNIQUE REFERENCES studio_offers(id) ON DELETE CASCADE,
 title varchar(120) NOT NULL,
 status text NOT NULL DEFAULT 'planned' CHECK (status IN ('planned','active','waiting','review','completed','cancelled')),
 start_date date,
 due_date date,
 note varchar(1500) NOT NULL DEFAULT '',
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK (start_date IS NULL OR due_date IS NULL OR start_date <= due_date)
);
CREATE TABLE IF NOT EXISTS studio_project_tasks (
 id uuid PRIMARY KEY,
 project_id uuid NOT NULL REFERENCES studio_projects(id) ON DELETE CASCADE,
 title varchar(160) NOT NULL,
 kind text NOT NULL CHECK (kind IN ('task','milestone')),
 status text NOT NULL DEFAULT 'todo' CHECK (status IN ('todo','doing','done')),
 due_date date,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS studio_projects_status_due_idx ON studio_projects (status,due_date);
CREATE INDEX IF NOT EXISTS studio_project_tasks_project_idx ON studio_project_tasks (project_id,due_date);
