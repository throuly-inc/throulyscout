-- Waitlist popup asks "I'm buying / selling / an agent / a home pro".
ALTER TABLE throulyscout.waitlist ADD COLUMN IF NOT EXISTS role text;
ALTER TABLE throulyscout.waitlist DROP CONSTRAINT IF EXISTS waitlist_role_check;
ALTER TABLE throulyscout.waitlist ADD CONSTRAINT waitlist_role_check
  CHECK (role IS NULL OR role IN ('buyer', 'seller', 'agent', 'pro'));
