import posthog from 'posthog-js'

/* PostHog visitor analytics. Runs only when VITE_POSTHOG_KEY is set (Netlify env),
   so local builds and previews send nothing. Bots that don't run JavaScript never appear. */
const KEY = import.meta.env.VITE_POSTHOG_KEY as string | undefined
const HOST = (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || 'https://us.i.posthog.com'

let ready = false

export function initAnalytics() {
  if (!KEY || ready || typeof window === 'undefined') return
  posthog.init(KEY, {
    api_host: HOST,
    defaults: '2025-05-24', // page views on every route change in the single-page app
    person_profiles: 'identified_only',
    session_recording: { maskAllInputs: true }, // never record what people type (emails, names)
  })
  ready = true
}

export function track(event: string, props?: Record<string, unknown>) {
  if (ready) posthog.capture(event, props)
}
