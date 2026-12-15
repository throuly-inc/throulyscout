import type { ReactNode } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { ProductTabs } from '../MarketingTabs'
import { PlatformStart } from './PlatformStart'
import { QuoteBand, ReadyBand } from './MarketingBands'
import { pageScrollY, pageScrollTo } from '../pageScroll'

/* Compass, for agents: Figma "Compass / Desktop 1440" (Dec 2026). The agent
   dashboard, the two client views and the tool panels are exported from
   Figma at 2x; the client table is real HTML so it reads on phones. */

const STAGE_COLOR: Record<string, string> = {
  'New lead': '#2e3a66',
  Touring: '#2e3a66',
  'Under contract': '#a35f00',
  Closing: '#1d8a4c',
}

const POINTS = ['Client portal with live deal status', 'Transaction timeline from offer to keys', 'Private by default for every client']

const LEADS = [
  ['7Q', 'Buyer 7Q4K', 'New York, NY. Pre-approved $600K', 'Touring', 'Today, 9:12 AM', 'Send disclosures for 47th St', 'On throuly'],
  ['5L', 'Buyer 5LMN', 'Under contract on 7th Ave', 'Under contract', 'Yesterday', 'Confirm appraisal date', 'On throuly'],
  ['8K', 'Seller 8KD2', '3 bed in Ditmas Park', 'New lead', '2 days ago', 'Listing consult on Friday', 'Outside throuly'],
  ['M2', 'Buyer M21P', 'Up to $650K, financing verified', 'New lead', '2 hours ago', 'Reply to inquiry', 'On throuly'],
  ['2H', 'Buyer 2HQA', 'Closing Nov 20 on Ditmars Blvd', 'Closing', 'Oct 6', 'Book final walk-through', 'On throuly'],
]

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
  const from = pageScrollY()
  const to = from + target.getBoundingClientRect().top - offset
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pageScrollTo(to)
    return
  }
  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 600)
    pageScrollTo(from + (to - from) * easeInOut(t))
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// On phones the hero "Meet Compass" scrolls to the client portal instead of
// leaving the page (Figma mobile frame 58:15254, SCROLL_TO in 600ms).

export default function CompassPage() {
  return (
    <MarketingLayout>
      <ProductTabs active="compass" />
      <div className="cp">
        <section className="cp-hero">
          <div className="mkt-container cp-hero-grid">
            <div className="cp-hero-head">
              <p className="cp-eyebrow">
                <Icon name="building" size={16} />
                Compass, for agents
              </p>
              <h1 className="cp-h1">Good connections. Great possibilities.</h1>
            </div>
            <div className="cp-hero-side">
              <p>Keep clients, deals and tasks in one place. Follow every transaction from first call to closing, and let clients see where things stand.</p>
              <div className="cp-ctas">
                <Link className="mkt-btn cp-btn-white" to="/signup?role=represent">
                  Explore Compass <Icon name="arrowUpRight" size={20} />
                </Link>
                <button type="button" className="mkt-btn cp-btn-outline" onClick={scrollToHow}>
                  <Icon name="play" size={20} /> See how it works
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="cp-stage">
          <div className="cp-band" aria-hidden="true" />
          <div className="mkt-container">
            <div className="cp-mock" aria-hidden="true">
              <img className="cp-shot" src="/marketing/compass-window.webp" alt="" width={1280} height={620} />
              <div className="cp-callout is-ping">
                <span className="cp-callout-icon"><Icon name="bell" size={18} /></span>
                <span><b>New serious inquiry</b><small>Buyer M21P, financing verified</small></span>
              </div>
              <div className="cp-callout is-same">
                <span className="cp-callout-icon"><Icon name="flag" size={18} /></span>
                <span><b>Clients see the same timeline</b><small>No more “any update?” texts</small></span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ReadyBand
        title="Be the expert on call."
        line="Not every client wants full service. Buyers and sellers can book you for one step, like a showing, an offer review or a negotiation call. You set the rate. throuly books it, pays you and keeps a 5% platform fee."
        cta="Set your consult rate"
        to="/signup?role=represent"
      />

      <div className="cp">
        <section className="cp-portal" id="how-compass">
          <div className="mkt-container cp-portal-grid">
            <div className="cp-portal-copy">
              <div className="cp-heading">
                <h2 className="cp-h2">Your clients see what you see.</h2>
                <p className="cp-sub">One deal, one timeline. Buyers and sellers follow along in their own view, so you spend less time on update calls.</p>
              </div>
              <ul className="cp-points">
                {POINTS.map((point) => (
                  <li key={point}>
                    <span aria-hidden="true"><Icon name="check" size={14} /></span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link className="mkt-btn mkt-btn-primary cp-btn" to="/signup?role=represent">
                Meet Compass <Icon name="arrowUpRight" size={20} />
              </Link>
            </div>
            <img className="cp-views" src="/marketing/compass-views.webp" alt="" width={820} height={600} />
          </div>
        </section>

        <section className="cp-crm">
          <div className="mkt-container">
            <div className="cp-heading">
              <h2 className="cp-h2">Every lead, every conversation.</h2>
              <p className="cp-sub">Know who is serious, who is verified and what to do next. Track every client’s progress from first message to closing, without a spreadsheet.</p>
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
                      <td>
                        <div className="cp-client">
                          <span className="cp-avatar">{row[0]}</span>
                          <span>
                            <strong>{row[1]}</strong>
                            <small>{row[2]}</small>
                          </span>
                        </div>
                      </td>
                      <td data-label="Stage">
                        <span className="cp-stage-tag" style={{ color: STAGE_COLOR[row[3]] ?? '#2e3a66' }}>
                          <i aria-hidden="true" />
                          {row[3]}
                        </span>
                      </td>
                      <td className="cp-when" data-label="Last contact">{row[4]}</td>
                      <td className="cp-next" data-label="Next step">{row[5]}</td>
                      <td className="cp-source" data-label="Source">{row[6]}</td>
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
              <img src="/marketing/compass-tasks.webp" alt="" width={578} height={180} />
            </article>
            <article className="cp-tile">
              <h3>Performance insights</h3>
              <p>Know what is working. Sample view below.</p>
              <img src="/marketing/compass-insights.webp" alt="" width={578} height={222} />
            </article>
          </div>
        </section>
      </div>

      <QuoteBand
        quote="My clients stopped texting me for updates. They open the timeline and see exactly where the deal stands, and my work log shows what I did."
        name="Priya Nair"
        role="Agent, Brooklyn, NY"
        photo="/marketing/compass-quote.jpg"
      />
      <PlatformStart here="compass" />
      <ReadyBand title="Bring your clients along." line="Start free. Invite your first client in minutes." cta="Explore Compass" to="/signup?role=represent" />
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.cp { color: #000929; background: #fff; }
.cp * { box-sizing: border-box; }
:where(.cp) p, :where(.cp) h1, :where(.cp) h2, :where(.cp) h3, :where(.cp) ul { margin: 0; padding: 0; }
.cp svg { display: block; flex: none; }
.cp img { display: block; max-width: 100%; height: auto; }

.cp .cp-h1 { color: #fff; font-size: 40px; line-height: 48px; letter-spacing: -1.5px; font-weight: 600; }
.cp .cp-h2 { color: #000929; font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; }
.cp .cp-sub { color: #5f647c; font-size: 16px; line-height: 24px; }
.cp-heading { display: flex; flex-direction: column; gap: 12px; max-width: 760px; }

.mkt-root .cp .mkt-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 48px; padding: 0 16px; border-radius: 8px; font-size: 16px; line-height: 24px; font-weight: 500; cursor: pointer; transition: background-color 150ms ease-out, border-color 150ms ease-out; }
.mkt-root .cp .cp-btn-white { background: #fff; border: 1px solid #fff; color: #000929; -webkit-text-fill-color: #000929; }
.mkt-root .cp .cp-btn-white:hover { background: #edeef2; border-color: #edeef2; }
.mkt-root .cp .cp-btn-outline { background: transparent; border: 1px solid #c5c8d5; color: #fff; -webkit-text-fill-color: #fff; }
.mkt-root .cp .cp-btn-outline:hover { background: rgba(255, 255, 255, 0.08); border-color: #fff; }

/* Hero: photo under an 80% navy wash */
.cp-hero { background: linear-gradient(rgba(0, 9, 41, 0.8), rgba(0, 9, 41, 0.8)), url('/marketing/compass-hero.jpg') center 30% / cover no-repeat, #000929; padding: 48px 0; }
.cp-hero-grid { display: grid; gap: 24px; align-items: end; }
.cp-hero-head { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.cp-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; background: rgba(255, 255, 255, 0.12); border-radius: 999px; color: #fff; font-size: 14px; line-height: 20px; font-weight: 600; }
.cp-hero-side { display: flex; flex-direction: column; gap: 20px; }
.cp-hero-side p { color: #fff; font-size: 16px; line-height: 24px; }
.cp-ctas { display: flex; flex-wrap: wrap; gap: 12px; }

/* Dashboard stage: lavender band behind the top of the window */
.cp-stage { position: relative; background: #fff; padding: 0 0 40px; }
.cp-band { position: absolute; left: 0; right: 0; top: 0; height: 58%; background: #f7f7fc; }
.cp-mock { position: relative; }
.cp-shot { position: relative; width: 100%; border: 1px solid #e5e6ea; border-radius: 16px; box-shadow: 0 24px 48px -24px rgba(0, 9, 41, 0.5); }
.cp-callout { position: absolute; z-index: 2; display: none; align-items: center; gap: 12px; width: 265px; padding: 12px; background: #fff; border-radius: 12px; box-shadow: 0 12px 24px -4px rgba(0, 9, 41, 0.1), 0 4px 8px -2px rgba(0, 9, 41, 0.04); animation: cp-bob 1.6s cubic-bezier(0.42, 0, 0.58, 1) infinite alternate; }
.cp-callout > span:last-child { display: grid; min-width: 0; }
.cp-callout b { color: #000929; font-size: 14px; line-height: 20px; font-weight: 600; }
.cp-callout small { color: #5f647c; font-size: 12px; line-height: 16px; }
.cp-callout-icon { display: grid; place-items: center; flex: none; width: 36px; height: 36px; background: #f7f7fc; border-radius: 8px; color: #000929; }
.cp-callout.is-same { animation-delay: -1.6s; }
@keyframes cp-bob { from { transform: translateY(0); } to { transform: translateY(8px); } }

/* Client portal */
.cp-portal { background: #f7f7fc; padding: 64px 0; }
.cp-portal-grid { display: grid; gap: 40px; align-items: center; }
.cp-portal-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.cp-points { list-style: none; display: grid; gap: 16px; }
.cp-points li { display: flex; align-items: center; gap: 12px; color: #000929; font-size: 16px; line-height: 24px; font-weight: 500; }
.cp-points li > span { display: grid; place-items: center; width: 24px; height: 24px; flex: none; background: #000929; border-radius: 999px; color: #fff; }
.cp-views { width: 100%; }

/* Client table on a dark band */
.cp-crm { background: #000929; padding: 64px 0; }
.cp-crm .cp-h2 { color: #fff; }
.cp-crm .cp-sub { color: #bfc7db; }
.cp-table { margin-top: 28px; overflow-x: auto; background: #fff; border: 1px solid #e5e6ea; border-radius: 24px; }
.cp-table table { width: 100%; min-width: 860px; border-collapse: collapse; }
.cp-table th { padding: 12px 8px; background: #f6f7fa; color: #5f647c; font-size: 14px; line-height: 20px; font-weight: 600; text-align: left; }
.cp-table td { padding: 16px 8px; border-top: 1px solid #e5e6ea; color: #000929; font-size: 16px; line-height: 24px; vertical-align: middle; }
.cp-table th:first-child, .cp-table td:first-child { padding-left: 24px; width: 324px; }
.cp-table th:last-child, .cp-table td:last-child { padding-right: 24px; width: 164px; }
.cp-client { display: flex; align-items: center; gap: 12px; }
.cp-client > span:last-child { display: grid; gap: 2px; min-width: 0; }
.cp-client strong { font-size: 16px; line-height: 24px; font-weight: 600; }
.cp-client small { color: #5f647c; font-size: 12px; line-height: 16px; }
.cp-avatar { display: grid; place-items: center; width: 32px; height: 32px; flex: none; background: #f7f7fc; border-radius: 999px; color: #2e3a66; font-size: 12px; line-height: 16px; font-weight: 600; }
.cp-stage-tag { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; line-height: 16px; font-weight: 500; white-space: nowrap; }
.cp-stage-tag i { width: 6px; height: 6px; border-radius: 999px; background: currentColor; }
.cp-when { color: #5f647c !important; white-space: nowrap; }
.cp-next { font-weight: 500; }
.cp-source { font-size: 12px !important; line-height: 16px !important; font-weight: 500; white-space: nowrap; }

/* Tools */
.cp-tools { padding: 64px 0; }
.cp-tools-grid { display: grid; gap: 24px; align-items: start; }
.cp-tile { display: flex; flex-direction: column; gap: 8px; padding: 24px; background: #fff; border: 1px solid #e5e6ea; border-radius: 24px; }
.cp-tile h3 { color: #000929; font-size: 20px; line-height: 28px; letter-spacing: -0.3px; font-weight: 600; }
.cp-tile p { color: #5f647c; font-size: 16px; line-height: 24px; }
.cp-tile img { width: 100%; margin-top: 8px; border-radius: 16px; }

@media (min-width: 760px) {
  .cp .cp-h1 { font-size: 52px; line-height: 60px; letter-spacing: -2px; }
  .cp .cp-h2 { font-size: 40px; line-height: 48px; letter-spacing: -1.2px; }
  .cp .cp-sub, .cp-hero-side p { font-size: 18px; line-height: 28px; }
  .cp-heading { gap: 16px; }
  .cp-hero { padding: 64px 0; }
  .cp-eyebrow { font-size: 16px; }
  .cp-points li { font-size: 18px; line-height: 28px; }
  .cp-tools-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cp-shot { border-radius: 24px; }
  .cp-callout { display: flex; }
  .cp-callout.is-ping { right: -16px; top: 60px; }
  .cp-callout.is-same { left: 38%; bottom: 10%; }
}
@media (min-width: 1000px) {
  .cp-hero-grid { grid-template-columns: minmax(0, 720fr) minmax(0, 420fr); gap: 40px 120px; }
  .cp-portal-grid { grid-template-columns: minmax(0, 420fr) minmax(0, 820fr); }
}
@media (min-width: 1200px) {
  .cp .cp-h1 { font-size: 64px; line-height: 72px; letter-spacing: -2.5px; }
  .cp .cp-h2 { font-size: 48px; line-height: 56px; letter-spacing: -1.5px; }
  .cp-callout.is-ping { right: -70px; }
}
/* Exact Figma "Compass / Desktop 1440" from 1200px up */
@media (min-width: 1200px) {
  .cp-hero { background-position: center, center center, 0 0; }
  .cp-stage { padding-bottom: 60px; }
  /* client views: Figma's stage is 820 x 600; the exported picture carries 20/60px of card shadow past it */
  .cp-portal-grid { grid-template-columns: 420px 820px; gap: 40px; justify-content: start; }
  .cp-views { width: 840px; max-width: none; height: auto; margin: 0 -20px -44px 0; }
  /* tools: no top padding, 28px below; tiles 298 and 340 tall, the first sits 21px down */
  .cp-tools { padding: 0 0 28px; }
  .cp-tools-grid { grid-template-columns: 628px 628px; gap: 24px; align-items: start; }
  .cp-tile:first-child { margin-top: 21px; height: 298px; }
  .cp-tile:last-child { height: 340px; }
  .cp-tile img { width: 578px; height: auto; }
}
@media (max-width: 759px) {
  /* Phones: each client becomes a card, so no column hides off the right edge */
  .cp-table { overflow: visible; background: transparent; border: 0; border-radius: 0; }
  .cp-table table, .cp-table tbody, .cp-table tr, .cp-table td { display: block; width: auto !important; min-width: 0; }
  .cp-table thead { display: none; }
  .cp-table tr { margin-bottom: 12px; padding: 16px; background: #fff; border-radius: 16px; }
  .cp-table td { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0 !important; border-top: 1px solid #e5e6ea; font-size: 14px !important; line-height: 20px !important; }
  .cp-table td:first-child { border-top: 0; padding-top: 0 !important; }
  .cp-table td[data-label]::before { content: attr(data-label); color: #5f647c; font-size: 12px; line-height: 16px; font-weight: 500; }
  .cp-next { text-align: right; }
  .cp-ctas { flex-direction: column; align-self: stretch; }
  .mkt-root .cp .cp-ctas .mkt-btn { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .cp-callout { animation: none; }
}
`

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
