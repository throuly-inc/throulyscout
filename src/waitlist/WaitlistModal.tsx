import { useEffect, useRef, useState, type FormEvent } from 'react'
import { onOpenWaitlist } from './SiteLink'
import { joinWaitlist } from './joinWaitlist'
import { pageScroller } from './pageScroll'
import { track } from '../lib/analytics'

/* Figma "Waitlist popup / Join" (1384:40575) and "/ You're on the list" (1384:40601). */
export const SHARE_URL = 'https://throuly.com/?ref=share'
const shareUrl = (code: string | null) => (code ? `https://throuly.com/?ref=${code}` : SHARE_URL)
const ROLES = [
  { id: 'buyer', label: 'Buying' },
  { id: 'seller', label: 'Selling' },
] as const

export function WaitlistModal() {
  const [open, setOpen] = useState(false)
  const [source, setSource] = useState('landing')
  const [role, setRole] = useState<(typeof ROLES)[number]['id']>('buyer')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'form' | 'sending' | 'done'>('form')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [refCode, setRefCode] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => onOpenWaitlist((src) => {
    lastFocus.current = document.activeElement as HTMLElement | null
    setSource(src); setOpen(true)
    const r = /role=sell|^list|^cash-back/.test(src) ? 'seller' : /role=buy|^scout/.test(src) ? 'buyer' : null
    if (r) setRole(r); setError(''); setCopied(false)
    setState((s) => (s === 'done' ? 'done' : 'form'))
  }), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>(state === 'done' ? 'button.wl-primary' : '.wl-field input')?.focus())
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      // The page scrolls inside .mkt-root, so the window itself must stay at the top. iOS shifts the
      // window to show a focused field above the keyboard; put it back once the popup (and keyboard) close.
      const resetWindow = () => { if (pageScroller() === document.scrollingElement) return; if (window.scrollY !== 0 || document.documentElement.scrollTop !== 0) window.scrollTo(0, 0) }
      resetWindow()
      setTimeout(resetWindow, 350)
      setTimeout(resetWindow, 800)
    }
  }, [open, state])

  function close() {
    setOpen(false)
    lastFocus.current?.focus?.()
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setState('sending')
    try {
      setRefCode(await joinWaitlist({ email: email.trim(), role, source, firstName: firstName.trim(), lastName: lastName.trim() }))
      setState('done')
      track('waitlist_joined', { role, source })
    } catch {
      setState('form')
      setError('That didn’t go through. Check your connection and try again.')
    }
  }

  async function copy() {
    try { await navigator.clipboard.writeText(shareUrl(refCode)); setCopied(true) } catch { setCopied(false) }
  }

  if (!open) return null
  return (
    <div className="wl-bg" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <style>{css}</style>
      <div ref={dialogRef} className="wl-card" role="dialog" aria-modal="true" aria-labelledby="wl-title">
        <button type="button" className="wl-x" aria-label="Close" onClick={close}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
        {state === 'done' ? (
          <div className="wl-done">
            <span className="wl-check" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <h2 id="wl-title">You’re on the list.</h2>
            <p className="wl-sub">We sent a confirmation to your email. We’ll write again when throuly opens near you.</p>
            <div className="wl-share">
              <p>Know someone buying or selling? Share the waitlist.</p>
              <div className="wl-share-row">
                <input readOnly value={shareUrl(refCode)} aria-label="Waitlist link" onFocus={(e) => e.currentTarget.select()} />
                <button type="button" className="wl-copy" onClick={copy}>{copied ? 'Copied' : 'Copy link'}</button>
              </div>
            </div>
            <button type="button" className="wl-primary" onClick={close}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate={false}>
            <h2 id="wl-title">We’re creating the Future for Real Estate Journeys</h2>
            <p className="wl-sub">From buying and selling to finding agent we’re bringing the entire real estate journey to one place</p>
            <fieldset className="wl-roles">
              <legend>I’m</legend>
              <div>
                {ROLES.map((r) => (
                  <button key={r.id} type="button" aria-pressed={role === r.id} className={role === r.id ? 'is-on' : ''} onClick={() => setRole(r.id)}>{r.label}</button>
                ))}
              </div>
            </fieldset>
            <div className="wl-names">
              <label className="wl-field">
                <span>First name</span>
                <input type="text" required autoComplete="given-name" maxLength={80} placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              </label>
              <label className="wl-field">
                <span>Last name</span>
                <input type="text" required autoComplete="family-name" maxLength={80} placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </label>
            </div>
            <label className="wl-field">
              <span>Email</span>
              <input type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            {error && <p className="wl-error" role="alert">{error}</p>}
            <button type="submit" className="wl-primary" disabled={state === 'sending'}>{state === 'sending' ? 'Joining…' : 'Join the waitlist'}</button>
            <p className="wl-note">Enter your email address</p>
          </form>
        )}
      </div>
    </div>
  )
}

const css = `
.wl-bg { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 16px; background: rgba(0, 9, 41, 0.86); font-family: var(--mkt-sans, 'DM Sans', system-ui, sans-serif); }
.wl-card { position: relative; width: min(480px, 100%); max-height: calc(100svh - 32px); overflow-y: auto; background: #fff; color: #000929; border-radius: 16px; padding: 32px; box-shadow: 0 24px 64px rgba(0, 9, 41, 0.3); animation: wl-in 200ms ease-out both; }
.wl-card h2 { font-family: inherit; margin: 0 40px 8px 0; font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -0.01em; }
.wl-sub { margin: 0 0 20px; color: #5f647c; font-size: 14px; line-height: 20px; }
.wl-x { position: absolute; top: 20px; right: 20px; display: grid; place-items: center; width: 32px; height: 32px; border: 0; border-radius: 50%; background: #f3f4f8; color: #000929; cursor: pointer; }
.wl-card form { margin-top: 24px; }
.wl-roles { border: 0; padding: 0; margin: 0 0 16px; }
.wl-roles legend { padding: 0; margin-bottom: 8px; font-size: 14px; font-weight: 500; }
.wl-roles div { display: flex; flex-wrap: wrap; gap: 8px; }
.wl-roles button { height: 36px; padding: 0 16px; border: 1px solid #e3e5ee; border-radius: 999px; background: #fff; color: #000929; font: 500 14px/1 inherit; font-family: inherit; cursor: pointer; }
.wl-roles button.is-on { background: #000929; border-color: #000929; color: #fff; }
.wl-names { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 380px) { .wl-names { grid-template-columns: 1fr; gap: 0; } }
.wl-field { display: grid; gap: 8px; margin-bottom: 16px; font-size: 14px; font-weight: 500; }
.wl-field input, .wl-share input { height: 48px; padding: 0 14px; border: 1px solid #e3e5ee; border-radius: 10px; font: 400 15px inherit; font-family: inherit; color: #000929; background: #fff; width: 100%; box-sizing: border-box; }
.wl-field input:focus, .wl-share input:focus { outline: 2px solid #2a2470; outline-offset: 1px; }
.wl-primary { width: 100%; height: 48px; border: 0; border-radius: 10px; background: #000929; color: #fff; font: 500 15px inherit; font-family: inherit; cursor: pointer; }
.wl-primary:disabled { opacity: 0.6; cursor: default; }
.wl-note { margin: 14px 0 0; color: #5f647c; font-size: 12px; }
.wl-error { margin: 0 0 12px; color: #b42318; font-size: 13px; }
.wl-done { display: grid; justify-items: center; text-align: center; padding-top: 8px; }
.wl-check { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: #16803c; margin-bottom: 16px; }
.wl-done h2 { margin: 0 0 8px; font-size: 28px; line-height: 36px; }
.wl-share { width: 100%; box-sizing: border-box; text-align: left; background: #f5f6fa; border-radius: 12px; padding: 14px 14px 16px; margin-bottom: 20px; }
.wl-share p { margin: 0 0 10px; font-size: 13px; font-weight: 500; }
.wl-share-row { display: flex; gap: 8px; }
.wl-share input { height: 40px; font-size: 14px; }
.wl-copy { flex: none; height: 40px; padding: 0 14px; border: 1px solid #e3e5ee; border-radius: 8px; background: #fff; color: #000929; font: 500 14px inherit; font-family: inherit; cursor: pointer; }
@media (max-width: 520px) {
  .wl-bg { place-items: end center; padding: 0; }
  .wl-card { width: 100%; border-radius: 20px 20px 0 0; padding: 28px 20px calc(24px + env(safe-area-inset-bottom)); max-height: 92svh; }
}
@keyframes wl-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .wl-card { animation: none; } }
`
