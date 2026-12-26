-- Expand-contract: add phone_new safely
BEGIN;
ALTER TABLE users ADD COLUMN phone_new VARCHAR(20);
COMMIT;

-- Backfill (batched for large tables)
UPDATE users SET phone_new = phone WHERE phone_new IS NULL AND id BETWEEN 1 AND 10000;

-- After app deploys that use phone_new:
-- ALTER TABLE users DROP COLUMN phone;
