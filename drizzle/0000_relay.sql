CREATE TABLE relay (
  id TEXT PRIMARY KEY,
  expires INTEGER NOT NULL,
  request TEXT,
  response TEXT,
  claimed INTEGER NOT NULL DEFAULT 0
);
