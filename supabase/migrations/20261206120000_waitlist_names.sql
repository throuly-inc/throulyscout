-- First and last name from the waitlist popup (used to greet people in the welcome email).
ALTER TABLE throulyscout.waitlist ADD COLUMN IF NOT EXISTS first_name text;
ALTER TABLE throulyscout.waitlist ADD COLUMN IF NOT EXISTS last_name text;
ALTER TABLE throulyscout.waitlist DROP CONSTRAINT IF EXISTS waitlist_names_length_check;
ALTER TABLE throulyscout.waitlist ADD CONSTRAINT waitlist_names_length_check
  CHECK (coalesce(length(first_name), 0) <= 80 AND coalesce(length(last_name), 0) <= 80);
