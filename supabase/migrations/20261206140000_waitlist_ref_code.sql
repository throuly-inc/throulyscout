-- Each waitlist signup gets its own share code: throuly.com/?ref=<ref_code>.
-- Signups that arrive through a shared link keep "...:ref-<code>" in their source.
ALTER TABLE throulyscout.waitlist ADD COLUMN IF NOT EXISTS ref_code text;
CREATE UNIQUE INDEX IF NOT EXISTS idx_waitlist_ref_code ON throulyscout.waitlist(ref_code);
