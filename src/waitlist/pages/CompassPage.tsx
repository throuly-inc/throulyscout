import type { MouseEvent, ReactNode } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { ProductTabs } from '../MarketingTabs'
import { PlatformStart } from './PlatformStart'
import './CompassPage.css'

type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'info' | 'brand'
type Tag = { label: string; tone: Tone; dot?: boolean }
type Deal = { initials: string; who: string; detail: string; tags: Tag[] }

const COLUMNS: { name: string; deals: Deal[] }[] = [
  {
    name: 'New leads',
    deals: [
      { initials: 'M2', who: 'Buyer M21P', detail: 'Looking in Ditmas Park, up to $650K', tags: [{ label: 'Serious inquiry', tone: 'success', dot: true }] },
      { initials: '3X', who: 'Buyer 3XRA', detail: 'Asked about 865 Sterling Pl', tags: [{ label: 'Casual inquiry', tone: 'neutral', dot: true }] },
      { initials: '8K', who: 'Seller 8KD2', detail: 'Listing consult on Friday', tags: [{ label: 'New seller', tone: 'accent', dot: true }] },
    ],
  },
  {
    name: 'Touring',
    deals: [
      {
        initials: '7Q',
        who: 'Buyer 7Q4K',
        detail: '43-12 47th St',
        tags: [
          { label: 'Showing Sat 11 AM', tone: 'info', dot: true },
          { label: 'Financing verified', tone: 'success' },
        ],
      },
      { initials: 'Q1', who: 'Buyer Q19T', detail: '2 showings booked', tags: [{ label: 'This week', tone: 'info', dot: true }] },
    ],
  },
  {
    name: 'Under contract',
    deals: [
      {
        initials: '5L',
        who: 'Buyer 5LMN',
        detail: '412 7th Ave',
        tags: [
          { label: 'Under contract', tone: 'brand', dot: true },
          { label: 'Appraisal next', tone: 'warning' },
        ],
      },
      { initials: '9T', who: 'Buyer 9TRW', detail: '865 Sterling Pl', tags: [{ label: 'Under contract', tone: 'brand', dot: true }] },
    ],
  },
  {
    name: 'Closing',
    deals: [
      {
        initials: '2H',
        who: 'Buyer 2HQA',
        detail: '31-18 Ditmars Blvd',
        tags: [
          { label: 'Closes Nov 20', tone: 'warning', dot: true },
          { label: '7 days', tone: 'neutral' },
        ],
      },
    ],
  },
]

const TODAY = [
  { label: 'Send disclosures to Buyer 7Q4K', done: true },
  { label: 'Confirm appraisal for 7th Ave', done: false },
  { label: 'Call Seller 8KD2 back', done: false },
  { label: 'Book final walk-through', done: false },
]

const UP_NEXT = [
  { icon: 'calendar' as const, title: 'Showing, 43-12 47th St', time: 'Sat 11:00 AM' },
  { icon: 'clock' as const, title: 'Appraisal, 412 7th Ave', time: 'Mon 9:30 AM' },
]

const STAGE_TONE: Record<string, Tone> = {
  'New lead': 'accent',
  Touring: 'info',
  'Under contract': 'warning',
  Closing: 'success',
}

const LEADS = [
  ['7Q', 'Buyer 7Q4K', 'New York, NY. Pre-approved $600K', 'Touring', 'Today, 9:12 AM', 'Send disclosures for 47th St', 'On throuly'],
  ['5L', 'Buyer 5LMN', 'Under contract on 7th Ave', 'Under contract', 'Yesterday', 'Confirm appraisal date', 'On throuly'],
  ['8K', 'Seller 8KD2', '3 bed in Ditmas Park', 'New lead', '2 days ago', 'Listing consult on Friday', 'Outside throuly'],
  ['M2', 'Buyer M21P', 'Up to $650K, financing verified', 'New lead', '2 hours ago', 'Reply to inquiry', 'On throuly'],
  ['2H', 'Buyer 2HQA', 'Closing Nov 20 on Ditmars Blvd', 'Closing', 'Oct 6', 'Book final walk-through', 'On throuly'],
]

// Figma bar heights (px of a 120px track), May to Oct.
const MONTHS: [string, number][] = [
  ['May', 40],
  ['Jun', 56],
  ['Jul', 48],
  ['Aug', 72],
  ['Sep', 64],
  ['Oct', 96],
]

// "See how it works" scrolls to the client portal in 600ms ease-in-out (Figma
// SCROLL_ANIMATE). EASE_IN_AND_OUT is cubic-bezier(0.42, 0, 0.58, 1).
function easeInOut(t: number) {
  const x1 = 0.42
  const x2 = 0.58
  const bez = (s: number, a: number, b: number) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3
  let s = t
  for (let i = 0; i < 6; i++) {
    const dx = 3 * x1 * (1 - s) ** 2 + 6 * (x2 - x1) * s * (1 - s) + 3 * (1 - x2) * s * s
    if (Math.abs(dx) < 1e-6) break
    s -= (bez(s, x1, x2) - t) / dx
    s = Math.min(1, Math.max(0, s))
  }
  return bez(s, 0, 1)
}

function scrollToHow() {
  const target = document.getElementById('how-compass')
  if (!target) return
  const header = document.querySelector('.mkt-header')
  const offset = header ? header.getBoundingClientRect().height : 0
  const from = window.scrollY
  const to = from + target.getBoundingClientRect().top - offset
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, to)
    return
  }
  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 600)
    window.scrollTo(0, from + (to - from) * easeInOut(t))
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// On phones the hero "Meet Compass" scrolls to the client portal instead of
// leaving the page (Figma mobile frame 58:15254, SCROLL_TO in 600ms).
function meetOnPhone(e: MouseEvent<HTMLAnchorElement>) {
  if (!window.matchMedia('(max-width: 759px)').matches) return
  e.preventDefault()
  scrollToHow()
}

const TIMELINE = [
  { title: 'Offer accepted', detail: 'Done Nov 4', state: 'done' },
  { title: 'Inspection', detail: 'Done Nov 4', state: 'done' },
  { title: 'Appraisal', detail: 'Due Nov 8 · Lender', state: 'current' },
  { title: 'Closing', detail: 'Due Nov 12 · Lender', state: 'upcoming' },
]

export default function CompassPage() {
  return (
    <MarketingLayout>
      <div className="compass-page">
        <ProductTabs active="compass" />
        <section className="cp-hero">
          <div className="mkt-container cp-hero-inner">
            <div className="cp-hero-head">
              <p className="cp-eyebrow">
                <Icon name="building" size={16} />
                Compass, for agents
              </p>
              <h1 className="cp-h1">Good connections. Great possibilities.</h1>
            </div>
            <div className="cp-hero-side">
              <p className="cp-hero-lead">
                Keep clients, deals and tasks in one place<span className="cp-d-only">. Follow every transaction from first call to closing</span>, and let clients see where things stand.
              </p>
              <div className="cp-ctas">
                <Link className="mkt-btn cp-inverse" to="/signup?role=represent" onClick={meetOnPhone}>
                  Meet Compass <Icon name="arrowUpRight" size={20} />
                </Link>
                <button type="button" className="mkt-btn cp-ghost" onClick={scrollToHow}>
                  <Icon name="play" size={20} />
                  See how it works
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="cp-stage">
          <div className="mkt-container">
            <Pipeline />
            <div className="cp-today-out" aria-hidden="true">
              <TodayPanel />
            </div>
          </div>
        </div>

        <section className="cp-portal" id="how-compass">
          <div className="mkt-container cp-portal-inner">
            <div className="cp-portal-copy">
              <div className="cp-heading">
                <p className="cp-kicker">What you see</p>
                <h2 className="cp-h2">Your clients see what you see.</h2>
                <p className="cp-lead">
                  One deal, one timeline.<span className="cp-d-only"> Buyers and sellers follow along in their own view, so you spend less time on update calls.</span><span className="cp-p-only"> Fewer update calls.</span>
                </p>
              </div>
              <ul className="cp-points">
                <li>
                  <span className="cp-check"><Icon name="check" size={14} /></span>
                  Client portal with live deal status
                </li>
                <li>
                  <span className="cp-check"><Icon name="check" size={14} /></span>
                  Transaction timeline from offer to keys
                </li>
                <li>
                  <span className="cp-check"><Icon name="check" size={14} /></span>
                  Private by default for every client
                </li>
              </ul>
              <Link className="mkt-btn mkt-btn-primary cp-btn" to="/signup?role=represent">
                Meet Compass <Icon name="arrowUpRight" size={20} />
              </Link>
            </div>
            <div className="cp-views">
              <article className="cp-timeline">
                <div className="cp-timeline-top">
                  <span>What your client sees</span>
                  <span className="cp-badge is-info"><i />Live</span>
                </div>
                <h3>412 7th Ave</h3>
                <ol>
                  {TIMELINE.map((step) => (
                    <li key={step.title} className={`is-${step.state}`}>
                      <span className="cp-marker">{step.state === 'done' ? <Icon name="check" size={14} /> : null}</span>
                      <span>
                        <b>{step.title}</b>
                        <small>{step.detail}</small>
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
              <div className="cp-view">
                <span className="cp-view-label is-dark">Your view</span>
                <DealCard
                  parties={[
                    { text: 'Buyer 7Q4K (Jordan Ellis)' },
                    { text: 'Seller · contact hidden', locked: true },
                  ]}
                  task="Confirm the appraisal date with the lender"
                  due="Due Nov 8"
                />
              </div>
              <div className="cp-view is-client">
                <span className="cp-view-label">What your client sees</span>
                <DealCard
                  parties={[
                    { text: 'Seller of 412 7th Ave', locked: true },
                    { text: 'Maya Reyes · your agent' },
                  ]}
                  task="Book the final walk-through"
                  due="Due Nov 18"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="cp-crm">
          <div className="mkt-container">
            <div className="cp-heading cp-crm-head">
              <h2 className="cp-h2">Every lead, every conversation.</h2>
              <p className="cp-lead">Know who is serious, who is verified and what to do next, without a spreadsheet.</p>
            </div>
            <div className="cp-table">
              <table>
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Stage</th>
                    <th>Last contact</th>
                    <th>Next step</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  {LEADS.map((row) => (
                    <tr key={row[1]}>
                      <td className="cp-td-client">
                        <div className="cp-client">
                          <span className="cp-avatar is-lg">{row[0]}</span>
                          <span>
                            <strong>{row[1]}</strong>
                            <small className="cp-m-next" aria-hidden="true">{row[5]}</small>
                            <small>{row[2]}</small>
                          </span>
                        </div>
                      </td>
                      <td className="cp-td-stage">
                        <Badge label={row[3]} tone={STAGE_TONE[row[3]] ?? 'neutral'} dot />
                      </td>
                      <td className="cp-td-when">{row[4]}</td>
                      <td className="cp-td-next">{row[5]}</td>
                      <td className="cp-td-source">
                        <span className={row[6] === 'On throuly' ? 'cp-source is-on' : 'cp-source'}>{row[6]}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="cp-tools">
          <div className="mkt-container cp-tools-grid">
            <article className="cp-tile">
              <h3>Tasks and reminders</h3>
              <p>Nothing slips through. Deadlines from every deal land on one list.</p>
              <div className="cp-visual">
                <ul className="cp-notes">
                  <li className="is-unread">
                    <span className="cp-note-icon"><Icon name="calendar" size={18} /></span>
                    <span className="cp-note-text">
                      <strong>Showing confirmed for Sat, Oct 10 at 11:00 AM</strong>
                      <span>412 7th Ave · 2 hours ago</span>
                    </span>
                    <i className="cp-unread" aria-label="Unread" />
                  </li>
                  <li>
                    <span className="cp-note-icon"><Icon name="calendar" size={18} /></span>
                    <span className="cp-note-text">
                      <strong>Showing confirmed for Sat, Oct 10 at 11:00 AM</strong>
                      <span>412 7th Ave · 2 hours ago</span>
                    </span>
                  </li>
                </ul>
              </div>
            </article>
            <article className="cp-tile">
              <h3>Performance insights</h3>
              <p>Know what is working. Sample view below.</p>
              <div className="cp-visual">
                <div className="cp-perf">
                  <div><span>Closed this year</span><strong>14 deals</strong></div>
                  <div><span>Avg. days to close</span><strong>38 days</strong></div>
                </div>
                <div className="cp-bars" aria-hidden="true">
                  {MONTHS.map(([month, h], i) => (
                    <span key={month}>
                      <i className={i === MONTHS.length - 1 ? 'is-now' : undefined} style={{ height: `${h}px` }} />
                      {month}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="cp-ready">
          <div className="mkt-container">
            <div className="cp-band">
              <div className="cp-band-copy">
                <h2>Bring your clients along.</h2>
                <p>Start free. Invite your first client in minutes.</p>
              </div>
              <Link className="mkt-btn cp-inverse" to="/signup?role=represent">
                Explore Compass <Icon name="arrowUpRight" size={20} />
              </Link>
            </div>
          </div>
        </section>
        <PlatformStart here="compass" quiet />
      </div>
    </MarketingLayout>
  )
}

function Badge({ label, tone, dot }: Tag) {
  return (
    <span className={`cp-badge is-${tone}`}>
      {dot ? <i /> : null}
      {label}
    </span>
  )
}

function DealCard({ parties, task, due }: { parties: { text: string; locked?: boolean }[]; task: string; due: string }) {
  return (
    <article className="cp-deal">
      <div className="cp-deal-top">
        <span className="cp-thumb"><Icon name="home" size={24} /></span>
        <div className="cp-deal-title">
          <h3>412 7th Ave</h3>
          <p>$576,000 · Closing Nov 20</p>
        </div>
        <Badge label="Under contract" tone="brand" dot />
      </div>
      <div className="cp-parties">
        <p className="cp-overline">People on this deal</p>
        {parties.map((p) => (
          <p key={p.text} className="cp-party">
            {p.locked ? <Icon name="lock" size={14} /> : null}
            {p.text}
          </p>
        ))}
      </div>
      <div className="cp-next">
        <div>
          <span>Your next task</span>
          <strong>{task}</strong>
        </div>
        <small>{due}</small>
        <Icon name="arrowRight" size={16} />
      </div>
    </article>
  )
}

function Pipeline() {
  return (
    <div className="cp-window" aria-hidden="true">
      <div className="cp-chrome">
        <span className="cp-dots"><i /><i /><i /></span>
        <span className="cp-url"><Icon name="lock" size={12} />throuly.com/compass/pipeline</span>
        <span className="cp-dots-spacer" />
      </div>
      <div className="cp-app">
        <nav className="cp-rail">
          <span className="cp-mark">C</span>
          <span className="cp-rail-item"><Icon name="dashboard" size={20} /></span>
          <span className="cp-rail-item is-active"><Icon name="users" size={20} /></span>
          <span className="cp-rail-item"><Icon name="flag" size={20} /></span>
          <span className="cp-rail-item"><Icon name="chat" size={20} /></span>
          <span className="cp-rail-item"><Icon name="calendar" size={20} /></span>
        </nav>
        <div className="cp-content">
          <div className="cp-top">
            <div>
              <h3>Pipeline</h3>
              <p>8 active clients<span className="cp-d-only">. 2 closings this month.</span></p>
            </div>
            <div className="cp-actions">
              <span className="cp-mini is-primary"><Icon name="plus" size={16} />Add client</span>
            </div>
          </div>
          <div className="cp-board-wrap">
            <div className="cp-board">
              {COLUMNS.map((col) => (
                <section key={col.name} className="cp-col">
                  <header>
                    <span>{col.name}</span>
                    <span className="cp-badge is-neutral">{col.deals.length}</span>
                  </header>
                  {col.deals.map((deal) => (
                    <article key={deal.who} className="cp-card">
                      <div className="cp-who">
                        <span className="cp-avatar">{deal.initials}</span>
                        <b>{deal.who}</b>
                      </div>
                      <p>{deal.detail}</p>
                      <div className="cp-tags">
                        {deal.tags.map((tag) => (
                          <Badge key={tag.label} {...tag} />
                        ))}
                      </div>
                    </article>
                  ))}
                </section>
              ))}
            </div>
            <TodayPanel />
          </div>
        </div>
      </div>
      <Callout className="cp-callout is-ping" icon="bell" title="New serious inquiry" detail="Buyer M21P, financing verified" />
      <Callout className="cp-callout is-same" icon="flag" title="Clients see the same timeline" detail="No more “any update?” texts" />
    </div>
  )
}

function TodayPanel() {
  return (
    <aside className="cp-today">
      <div className="cp-today-block">
        <h4>Today</h4>
        <ul className="cp-tasks">
          {TODAY.map((t) => (
            <li key={t.label}>
              <span className={t.done ? 'cp-box is-done' : 'cp-box'}>{t.done ? <Icon name="check" size={16} /> : null}</span>
              {t.label}
            </li>
          ))}
        </ul>
      </div>
      <hr />
      <div className="cp-today-block">
        <h5>Up next</h5>
        <ul className="cp-events">
          {UP_NEXT.map((e) => (
            <li key={e.title}>
              <span className="cp-event-icon"><Icon name={e.icon} size={14} /></span>
              <span>
                <b>{e.title}</b>
                <small>{e.time}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

function Callout({ className, icon, title, detail }: { className: string; icon: IconName; title: string; detail: string }) {
  return (
    <div className={className}>
      <span className="cp-callout-icon"><Icon name={icon} size={18} /></span>
      <span>
        <b>{title}</b>
        <small>{detail}</small>
      </span>
    </div>
  )
}

type IconName =
  | 'building'
  | 'arrowUpRight'
  | 'arrowRight'
  | 'play'
  | 'plus'
  | 'dashboard'
  | 'users'
  | 'flag'
  | 'chat'
  | 'calendar'
  | 'clock'
  | 'bell'
  | 'home'
  | 'lock'
  | 'check'

const PATHS: Record<IconName, ReactNode> = {
  building: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <path d="M9 7h1.5M13.5 7H15M9 11h1.5M13.5 11H15M9 15h1.5M13.5 15H15M10 21v-3h4v3" />
    </>
  ),
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  play: <path d="M8 5.5v13a.6.6 0 0 0 .9.5l10.4-6.5a.6.6 0 0 0 0-1L8.9 5a.6.6 0 0 0-.9.5z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  dashboard: (
    <>
      <rect x="3.5" y="3.5" width="7" height="9" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="5" rx="1.5" />
      <rect x="13.5" y="11.5" width="7" height="9" rx="1.5" />
      <rect x="3.5" y="15.5" width="7" height="5" rx="1.5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.6.9 2.7 2.6 3 5.2" />
    </>
  ),
  flag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  chat: <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v10a1.5 1.5 0 0 1-1.5 1.5H9l-5 4V5.5z" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  bell: <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16zM10 20.5a2 2 0 0 0 4 0" />,
  home: <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5z" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  check: <path d="M5 12.5 10 17l9-10" />,
}

function Icon({ name, size }: { name: IconName; size: number }) {
  return (
    <svg
      className="cp-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'check' ? 2.5 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  )
}
