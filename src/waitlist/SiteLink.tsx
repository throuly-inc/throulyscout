import type { MouseEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { track } from '../lib/analytics'

/* The waitlist site only has a few live pages. Links to anything else (Scout,
   List, Compass, pricing, sign-up…) open the "Join the waitlist" popup. */
const LIVE = ['/', '/scout', '/list', '/compass', '/professionals', '/cash-back', '/equity', '/about', '/resources', '/analyzer', '/news', '/auth', '/privacy', '/terms']

const OPEN_EVENT = 'throuly:open-waitlist'

export function openWaitlist(source = 'landing') {
  track('waitlist_opened', { source })
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: source }))
}

export function onOpenWaitlist(handler: (source: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail)
  window.addEventListener(OPEN_EVENT, listener)
  return () => window.removeEventListener(OPEN_EVENT, listener)
}

type ClassName = string | ((state: { isActive: boolean; isPending: boolean }) => string) | undefined

export function isLive(to: string) {
  if (to === '#waitlist') return false
  if (to.startsWith('#')) return true
  const path = to.split(/[?#]/)[0] || '/'
  if (path === '/analyzer/readiness') return false
  if (path === '/login') return true
  return LIVE.some((p) => (p === '/' ? path === '/' : path === p || path.startsWith(`${p}/`)))
}

export function SiteLink({ to, className, children, onClick, ...rest }: { to: string; className?: ClassName; children: ReactNode; onClick?: (e: MouseEvent<HTMLAnchorElement>) => void; [key: string]: unknown }) {
  const cls = typeof className === 'function' ? className({ isActive: false, isPending: false }) : className
  if (!isLive(to)) {
    return (
      <a
        href="#waitlist"
        className={cls}
        {...rest}
        onClick={(e) => {
          e.preventDefault()
          onClick?.(e)
          openWaitlist(to === '#waitlist' ? 'cta' : to.replace(/^\//, '') || 'cta')
        }}
      >
        {children}
      </a>
    )
  }
  if (to.startsWith('#')) return <a href={to} className={cls} {...rest}>{children}</a>
  const dest = to === '/login' ? '/auth' : to
  return <Link to={dest} className={cls} onClick={onClick} {...rest}>{children}</Link>
}
