@'
CREATE TABLE IF NOT EXISTS users (
  user_id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) UNIQUE,
  phone VARCHAR(20) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'tourist' CHECK (role IN ('tourist', 'provider', 'admin')),
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'suspended')),
  preferred_language CHAR(2) NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'am')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
'@ | Set-Content -Path .\db\init.sql -Encoding UTF8