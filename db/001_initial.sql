CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS admins (
 id uuid PRIMARY KEY, email text NOT NULL UNIQUE, password_hash text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash text PRIMARY KEY, admin_id uuid NOT NULL REFERENCES admins(id) ON DELETE CASCADE, expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires_at);
CREATE TABLE IF NOT EXISTS login_limits (
 key text PRIMARY KEY, attempts integer NOT NULL, reset_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS media (
 id uuid PRIMARY KEY, mime text NOT NULL, bytes bytea, object_key text, alt_en text NOT NULL DEFAULT '', alt_ar text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now(),
 CHECK ((bytes IS NOT NULL) <> (object_key IS NOT NULL))
);
CREATE TABLE IF NOT EXISTS entries (
 id uuid PRIMARY KEY, kind text NOT NULL CHECK (kind IN ('products','categories','offers','services','banners','testimonials')),
 slug text NOT NULL, data jsonb NOT NULL, visible boolean NOT NULL DEFAULT false, featured boolean NOT NULL DEFAULT false,
 sort_order integer NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(kind,slug)
);
CREATE INDEX IF NOT EXISTS entries_public ON entries(kind,visible,sort_order);
CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value jsonb NOT NULL);
CREATE TABLE IF NOT EXISTS audit_events (
 id bigserial PRIMARY KEY, admin_id uuid REFERENCES admins(id) ON DELETE SET NULL, action text NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);

