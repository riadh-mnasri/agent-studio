ALTER TABLE relay ADD COLUMN target TEXT NOT NULL DEFAULT 'local';
--> statement-breakpoint
CREATE INDEX relay_claim ON relay (target, claimed, expires);
