import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { SiteLink } from './SiteLink'

type DropItem = { label: string; to: string; desc: string; icon: DropIconName; tone: 'violet' | 'green' | 'blue' }

const PRODUCT: readonly DropItem[] = [
  { label: 'Scout', to: '/scout', desc: 'For buyers and investors. Search with real numbers.', icon: 'compass', tone: 'violet' },
  { label: 'List', to: '/list', desc: 'For sellers. Price it right and reach buyers fast.', icon: 'home', tone: 'green' },
  { label: 'Compass', to: '/compass', desc: 'For agents. Manage clients and listings in one place.', icon: 'building', tone: 'blue' },
  { label: 'Professionals', to: '/professionals', desc: 'For home pros. Get booked for inspections and repairs.', icon: 'tool', tone: 'violet' },
]

const ANALYZER: readonly DropItem[] = [
  { label: 'Home readiness', to: '/analyzer/readiness', desc: 'Your buying readiness score and budget, free.', icon: 'calculator', tone: 'violet' },
  { label: 'Market analysis', to: '/analyzer', desc: 'Prices, costs and returns for any US area.', icon: 'chart', tone: 'violet' },
  { label: 'Rent vs buy', to: '/analyzer/rent-vs-buy', desc: 'Compare both paths, year by year.', icon: 'calculator', tone: 'violet' },
]

type DropIconName = 'compass' | 'home' | 'building' | 'chart' | 'calculator' | 'tool'

const DROP_ICON_PATHS: Record<DropIconName, string> = {
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15.5 8.5l-2 5-5 2 2-5 5-2Z',
  home: 'M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4v-9.5Z',
  building: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3',
  tool: 'M14.7 6.3a4 4 0 0 0-5.4 5.1L3.6 17.1a1.9 1.9 0 0 0 2.7 2.7l5.7-5.7a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.3-.4-.4-2.3z',
  chart: 'M4 20h16M7 16v-5M12 16V7M17 16v-8',
  calculator: 'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM9 7h6M9 11h.01M12 11h.01M15 11h.01M9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01M15 17h.01',
}

function DropIcon({ name }: { name: DropIconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d={DROP_ICON_PATHS[name]} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function onPath(pathname: string, to: string) {
  return pathname === to || pathname.startsWith(`${to}/`)
}

function itemActive(pathname: string, to: string) {
  if (to === '/analyzer') return pathname === '/analyzer' || pathname.startsWith('/analyzer/market')
  return onPath(pathname, to)
}

function accountLink(): { to: string; label: string } {
  return { to: '/auth', label: 'Log in' }
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg className="mkt-chevron" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none">
      <path d="M4 4l10 10M14 4 4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none">
      <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function Drop({
  label,
  items,
  active,
  pathname,
  footer,
}: {
  label: string
  items: readonly DropItem[]
  active: boolean
  pathname: string
  footer: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <div
      className={`mkt-drop${open ? ' is-open' : ''}${active ? ' is-active' : ''}`}
      ref={ref}
      onBlur={(event) => {
        if (!ref.current?.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <button
        type="button"
        className={`mkt-nav-link${active ? ' is-active' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <Chevron />
      </button>
      <div className="mkt-drop-panel" role="menu">
        {items.map((item) => (
          <SiteLink
            key={item.to}
            to={item.to}
            role="menuitem"
            className={`mkt-drop-item${itemActive(pathname, item.to) ? ' is-active' : ''}`}
            onClick={() => setOpen(false)}
          >
            <span className={`mkt-drop-icon is-${item.tone}`}>
              <DropIcon name={item.icon} />
            </span>
            <span className="mkt-drop-text">
              <strong>{item.label}</strong>
              <span>{item.desc}</span>
            </span>
            <span className="mkt-drop-go">
              <ArrowIcon />
            </span>
          </SiteLink>
        ))}
        <div className="mkt-drop-foot">{footer}</div>
      </div>
    </div>
  )
}

export function MarketingHeader() {
  const { pathname } = useLocation()
  const menuId = useId()
  const barRef = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [compact, setCompact] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const account = accountLink()
  const measureAccount = account.label
  const productActive = PRODUCT.some((item) => onPath(pathname, item.to))
  const analyzerActive = pathname === '/analyzer' || pathname.startsWith('/analyzer/')

  useLayoutEffect(() => {
    const apply = () => {
      const width = window.innerWidth
      if (width < 760) {
        setCompact(true)
        return
      }
      if (width >= 1100) {
        setCompact(false)
        return
      }
      const bar = barRef.current
      const measure = measureRef.current
      if (!bar || !measure) return
      setCompact(measure.scrollWidth > bar.clientWidth)
    }

    let cancelled = false
    const measure = () => {
      if (!cancelled) apply()
    }
    measure()
    window.addEventListener('resize', measure)
    void document.fonts?.ready.then(measure)
    return () => {
      cancelled = true
      window.removeEventListener('resize', measure)
    }
  }, [measureAccount])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!compact) setMenuOpen(false)
  }, [compact])

  useEffect(() => {
    if (!menuOpen) return
    panelRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className={`mkt-header${compact ? ' is-compact' : ''}`}>
      <div className="mkt-container mkt-header-bar" ref={barRef}>
        <div className="mkt-header-measure-clip" aria-hidden="true">
        <div className="mkt-header-measure" ref={measureRef}>
          <span className="mkt-wordmark">
            <img src="/marketing/throuly-wordmark.png" alt="throuly" />
          </span>
          <span className="mkt-nav-row">
            <span className="mkt-nav-link">
              Product <Chevron />
            </span>
            <span className="mkt-nav-link">Resources</span>
            <span className="mkt-nav-link">
              Analyzer <Chevron />
            </span>
            <span className="mkt-nav-link">Pricing</span>
          </span>
          <span className="mkt-header-actions">
            <span className="mkt-nav-link">
              {measureAccount} <ArrowIcon />
            </span>
            <span className="mkt-btn mkt-btn-primary">
              Get started <ArrowUpRightIcon />
            </span>
          </span>
        </div>
        </div>

        <SiteLink to="/" className="mkt-wordmark">
          <img src="/marketing/throuly-wordmark.png" alt="throuly" />
        </SiteLink>

        <nav className="mkt-nav-desktop" aria-label="Primary">
          <Drop
            label="Product"
            items={PRODUCT}
            active={productActive}
            pathname={pathname}
            footer={
              <>
                Not sure where to start?{' '}
                <SiteLink to="/pricing" role="menuitem">
                  Compare plans
                </SiteLink>
              </>
            }
          />
          <SiteLink
            to="/resources"
            className={({ isActive }) => `mkt-nav-link${isActive ? ' is-active' : ''}`}
          >
            Resources
          </SiteLink>
          <Drop
            label="Analyzer"
            items={ANALYZER}
            active={analyzerActive}
            pathname={pathname}
            footer="Free in every plan. No account needed."
          />
          <SiteLink
            to="/pricing"
            className={({ isActive }) => `mkt-nav-link${isActive ? ' is-active' : ''}`}
          >
            Pricing
          </SiteLink>
        </nav>

        <div className="mkt-header-actions">
          <SiteLink to={account.to} className="mkt-nav-link">
            {account.label} <ArrowIcon />
          </SiteLink>
          <SiteLink to="#waitlist" className="mkt-btn mkt-btn-primary">
            Get started <ArrowUpRightIcon />
          </SiteLink>
        </div>

        <button
          type="button"
          className="mkt-burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {compact && menuOpen ? (
        <div className="mkt-menu" id={menuId} ref={panelRef} tabIndex={-1}>
          <div className="mkt-container mkt-menu-inner">
            <p className="mkt-menu-label">Product</p>
            <div className="mkt-menu-sub">
              {PRODUCT.map((item) => (
                <SiteLink key={item.to} to={item.to} className={onPath(pathname, item.to) ? 'is-active' : undefined}>
                  {item.label}
                </SiteLink>
              ))}
            </div>
            <SiteLink to="/resources" className={`mkt-menu-top${onPath(pathname, '/resources') ? ' is-active' : ''}`}>
              Resources
            </SiteLink>
            <p className="mkt-menu-label">Analyzer</p>
            <div className="mkt-menu-sub">
              {ANALYZER.map((item) => (
                <SiteLink key={item.to} to={item.to} className={itemActive(pathname, item.to) ? 'is-active' : undefined}>
                  {item.label}
                </SiteLink>
              ))}
            </div>
            <SiteLink to="/pricing" className={`mkt-menu-top${onPath(pathname, '/pricing') ? ' is-active' : ''}`}>
              Pricing
            </SiteLink>
            <div className="mkt-menu-actions">
              <SiteLink to={account.to} className="mkt-btn mkt-btn-secondary">
                {account.label} <ArrowIcon />
              </SiteLink>
              <SiteLink to="#waitlist" className="mkt-btn mkt-btn-primary">
                Get started <ArrowUpRightIcon />
              </SiteLink>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
