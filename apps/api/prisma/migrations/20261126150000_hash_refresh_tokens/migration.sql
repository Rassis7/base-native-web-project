-- This boilerplate has no production sessions, so invalidate old sessions rather than retain plaintext tokens.
DELETE FROM "sessions";

DROP INDEX "sessions_refresh_token_idx";

ALTER TABLE "sessions" DROP COLUMN "refresh_token";
ALTER TABLE "sessions" ADD COLUMN "refresh_token_hash" TEXT NOT NULL;

CREATE INDEX "sessions_refresh_token_hash_idx" ON "sessions"("refresh_token_hash");
