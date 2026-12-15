import { supabase } from '@/integrations/supabase/client'

/* Server-side signup (throulyscout-waitlist-signup): validates, rate-limits,
   de-duplicates and queues the confirmation email. `?ref=` on the URL is kept
   as the source so shared links can be counted. */
export async function joinWaitlist({ email, role, source, firstName, lastName }: { email: string; role?: string; source: string; firstName?: string; lastName?: string }) {
  let ref: string | null = null
  try { ref = new URLSearchParams(window.location.search).get('ref') } catch { /* no URL */ }
  const tag = ref ? `${source}:ref-${ref}`.slice(0, 64) : source.slice(0, 64)
  const { data, error } = await supabase.functions.invoke('throulyscout-waitlist-signup', { body: { email, role, source: tag, list: 'waitlist', first_name: firstName, last_name: lastName } })
  if (error) throw error
  const code = (data as { ref?: unknown } | null)?.ref
  return typeof code === 'string' && /^[A-Z0-9]{4,16}$/.test(code) ? code : null
}
