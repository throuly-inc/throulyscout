-- The queue triggers had been re-pointed at throuly.email_queue_wake, which calls the old
-- throuly-process-email-queue function (no Resend key), so queued emails were never sent.
-- Point them back at throulyscout.email_queue_wake (needs the edge_functions_url vault secret).
DROP TRIGGER IF EXISTS email_queue_wake_auth ON pgmq.q_auth_emails;
CREATE TRIGGER email_queue_wake_auth
  AFTER INSERT ON pgmq.q_auth_emails
  FOR EACH STATEMENT EXECUTE FUNCTION throulyscout.email_queue_wake();

DROP TRIGGER IF EXISTS email_queue_wake_transactional ON pgmq.q_transactional_emails;
CREATE TRIGGER email_queue_wake_transactional
  AFTER INSERT ON pgmq.q_transactional_emails
  FOR EACH STATEMENT EXECUTE FUNCTION throulyscout.email_queue_wake();
