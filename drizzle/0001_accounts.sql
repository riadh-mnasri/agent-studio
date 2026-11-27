CREATE TABLE owner_account (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  username TEXT NOT NULL,
  salt TEXT NOT NULL,
  verifier TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE browser_sessions (
  token_hash TEXT PRIMARY KEY,
  expires INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE auth_attempts (
  client TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  expires INTEGER NOT NULL
);
