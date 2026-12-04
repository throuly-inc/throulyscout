import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { ProductTabs } from '../MarketingTabs'
import { PlatformStart } from './PlatformStart'
import { Shot } from './shots'

const HOUSE = '/marketing/list-house-thumb.jpg'

const STEPS = [
  { n: '1', title: 'List your home', meta: '6 of 6', state: 'done' },
  { n: '2', title: 'Get inquiries', meta: '6 of 6', state: 'done' },
  { n: '3', title: 'Host showings', meta: '0 of 2', state: 'now' },
  { n: '4', title: 'Compare offers', meta: '0 of 1', state: 'next' },
  { n: '5', title: 'Close the sale', meta: '0 of 1', state: 'next' },
]

// Figma shows Countered and Waiting side by side.
const OFFERS = [
  { status: 'Countered', tone: 'info', price: '$598,000', action: 'Review counter' },
  { status: 'Waiting', tone: 'warning', price: '$605,000', action: 'Nudge the buyer' },
]

const FILES = [
  ['seller-disclosure.pdf', '1.2 MB · Shared only with verified buyers'],
  ['preliminary-title-report.pdf', '1.2 MB · Shared only with verified buyers'],
  ['home-inspection.pdf', '1.2 MB · Uploading 64%'],
]

const KPIS = [
  ['Views', '1,284', '+18% this week'],
  ['Saves', '96', '+12 this week'],
  ['Inquiries', '18', '5 new'],
  ['Showings', '6', '2 booked'],
]

const BARS = [
  ['M', 46],
  ['T', 62],
  ['W', 58],
  ['T', 80],
  ['F', 74],
  ['S', 104],
  ['S', 128],
] as const

const INQUIRIES = [
  { who: 'Buyer 7Q4K', when: '2h ago', status: 'Serious inquiry', tone: 'success' },
  { who: 'Buyer M21P', when: '5h ago', status: 'Serious inquiry', tone: 'success' },
  { who: 'Buyer 3XRA', when: '1d ago', status: 'Casual inquiry', tone: 'muted' },
]

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

// October 2026: the 8th is today, the 10th is picked, earlier days are past.
const DAYS: [string, string][] = [
  ['27', 'outside'], ['28', 'outside'], ['29', 'outside'], ['30', 'outside'], ['1', 'disabled'], ['2', 'disabled'], ['3', 'disabled'],
  ['4', 'disabled'], ['5', 'disabled'], ['6', 'disabled'], ['7', 'disabled'], ['8', 'today'], ['9', ''], ['10', 'selected'],
  ...Array.from({ length: 21 }, (_, i): [string, string] => [String(i + 11), '']),
]

const TIMES = [
  ['10:00 AM', 'unavailable'],
  ['11:00 AM', 'selected'],
  ['1:00 PM', ''],
  ['3:30 PM', ''],
]

// Figma's EASE_IN_AND_OUT is cubic-bezier(0.42, 0, 0.58, 1).
function easeInOut(x: number) {
  let t = x
  for (let i = 0; i < 6; i++) {
    const bx = 3 * 0.42 * t * (1 - t) ** 2 + 3 * 0.58 * t ** 2 * (1 - t) + t ** 3
    const dx = 3 * 0.42 * (1 - t) ** 2 + 6 * (0.58 - 0.42) * t * (1 - t) + 3 * (1 - 0.58) * t ** 2
    if (Math.abs(dx) < 1e-6) break
    t = Math.min(1, Math.max(0, t - (bx - x) / dx))
  }
  return 3 * t ** 2 * (1 - t) + t ** 3
}

// "See how it works" scroll-animates to the journey in 600ms ease-in-out.
function scrollToHow() {
  const el = document.getElementById('how-list')
  if (!el) return
  const header = document.querySelector<HTMLElement>('.mkt-header')
  const target = el.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 0)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, target)
    return
  }
  const start = window.scrollY
  const t0 = performance.now()
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / 600)
    window.scrollTo(0, start + (target - start) * easeInOut(p))
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

function Ico({ name, size = 16 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  const paths: Record<string, ReactNode> = {
    home: <path d="M4 11.2 12 5l8 6.2V20a1 1 0 0 1-1 1h-5.2v-6.2h-3.6V21H5a1 1 0 0 1-1-1v-8.8z" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
    shield: (
      <>
        <path d="M12 3 5 6v6c0 4.2 2.8 7.2 7 9 4.2-1.8 7-4.8 7-9V6l-7-3z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </>
    ),
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    play: <path d="M8 5.5v13l10-6.5-10-6.5z" fill="currentColor" />,
    chevronLeft: <path d="m15 6-6 6 6 6" />,
    chevronRight: <path d="m9 6 6 6-6 6" />,
    document: (
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </>
    ),
  }
  return <svg {...common}>{paths[name]}</svg>
}

function Tag({ tone, children }: { tone: string; children: ReactNode }) {
  return (
    <span className={`lst-tag is-${tone}`}>
      <i aria-hidden="true" />
      {children}
    </span>
  )
}

function OfferCard({ status, tone, price, action, onAction, className = '' }: { status: string; tone: string; price: string; action: string; onAction: () => void; className?: string }) {
  return (
    <article className={`lst-offer ${className}`}>
      <div className="lst-offer-top">
        <div>
          <p className="lst-offer-home">412 7th Ave</p>
          <p className="lst-offer-sent">Sent as Buyer 7Q4K · Oct 9</p>
        </div>
        <Tag tone={tone}>{status}</Tag>
      </div>
      <p className="lst-offer-price">{price}</p>
      <dl className="lst-terms">
        <div><dt>Earnest money</dt><dd>$11,000</dd></div>
        <div><dt>Contingencies</dt><dd>Inspection, financing</dd></div>
        <div><dt>Closing date</dt><dd>Nov 20</dd></div>
      </dl>
      <button type="button" className="lst-sbtn" onClick={onAction}>{action}</button>
    </article>
  )
}

// Offer actions open the "Account needed" modal, a 200ms ease-out dissolve.
function AccountModal({ closing, onClose }: { closing: boolean; onClose: () => void }) {
  const first = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    first.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      opener?.focus()
    }
  }, [onClose])
  return (
    <div className={closing ? 'lst-modal is-closing' : 'lst-modal'}>
      <div className="lst-scrim" onClick={onClose} />
      <div className="lst-dialog" role="dialog" aria-modal="true" aria-labelledby="lst-ask-title" aria-describedby="lst-ask-body">
        <span className="lst-dialog-icon"><Ico name="lock" size={24} /></span>
        <div className="lst-dialog-text">
          <h2 id="lst-ask-title">Create a free account first</h2>
          <p id="lst-ask-body">Showings, offers, saved analyses and messages need an account. Your name and number stay private until you choose to share them.</p>
        </div>
        <div className="lst-dialog-actions">
          <Link ref={first} className="mkt-btn mkt-btn-primary" to="/signup?role=sell">Create account</Link>
          <button type="button" className="mkt-btn mkt-btn-secondary" onClick={onClose}>Not now</button>
        </div>
      </div>
    </div>
  )
}

export default function ListPage() {
  const [ask, setAsk] = useState<'open' | 'closing' | null>(null)
  const openAsk = () => setAsk('open')
  const closeAsk = useRef(() => {
    setAsk((v) => (v === 'open' ? 'closing' : v))
    window.setTimeout(() => setAsk(null), 200)
  }).current
  return (
    <MarketingLayout>
      <ProductTabs active="list" />
      <div className="lst">
        <section className="lst-hero">
          <div className="mkt-container lst-hero-grid">
            <div className="lst-copy">
              <p className="lst-eyebrow">
                <Ico name="home" />
                List, for sellers
              </p>
              <h1 className="lst-h1">Your property. <span>Its next chapter.</span></h1>
              <p className="lst-lead">
                Put your home in front of buyers who see its potential. <span className="lst-d-only">Watch interest grow, compare</span>
                <span className="lst-p-only">Compare</span> offers side by side and keep every document in one place.
              </p>
              <div className="lst-ctas">
                <Link className="mkt-btn mkt-btn-primary" to="/signup?role=sell">
                  Talk about selling <Ico name="arrowUpRight" size={20} />
                </Link>
                <button type="button" className="mkt-btn lst-btn-tertiary" onClick={scrollToHow}>
                  <span className="lst-ico-m"><Ico name="play" size={20} /></span>
                  See how it works
                  <span className="lst-ico-d"><Ico name="arrow" size={20} /></span>
                </button>
              </div>
              <p className="lst-trust">
                <span className="lst-verified">
                  <Ico name="shield" />
                  Verified seller
                </span>
                <span>FSBO friendly.<span className="lst-d-only"> Bring an agent or don’t.</span></span>
              </p>
            </div>
            <ListMock onAction={openAsk} />
          </div>
        </section>

        <section className="lst-journey" id="how-list">
          <div className="mkt-container">
            <div className="lst-heading">
              <h2 className="lst-h2">From listing to sold, step by step</h2>
              <p className="lst-lead">You always know where your sale stands, and what comes next.</p>
            </div>
            <ol className="lst-phases">
              {STEPS.map((step) => (
                <li key={step.n} className={`lst-phase is-${step.state}`}>
                  <div className="lst-phase-top">
                    <span className="lst-phase-num">{step.state === 'done' ? <Ico name="check" size={14} /> : step.n}</span>
                    <small>{step.meta}</small>
                  </div>
                  <strong>{step.title}</strong>
                  <span className="lst-phase-bar" aria-hidden="true"><i /></span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lst-offers">
          <div className="mkt-container lst-offers-grid">
            <div className="lst-offers-copy">
              <div className="lst-heading">
                <h2 className="lst-h2">Every offer, side by side.</h2>
                <p className="lst-lead">No more scrolling through texts to compare numbers.</p>
              </div>
              <ul className="lst-points">
                {['Financing checked before you see an offer', 'Price, terms and dates lined up', 'Accept, counter or decline in one place'].map((point) => (
                  <li key={point}>
                    <span aria-hidden="true"><Ico name="check" size={14} /></span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link className="mkt-btn mkt-btn-primary" to="/signup?role=sell">
                Start selling <Ico name="arrowUpRight" size={20} />
              </Link>
            </div>
            <div className="lst-offer-panel">
              {OFFERS.map((offer) => (
                <OfferCard key={offer.status} {...offer} onAction={openAsk} />
              ))}
            </div>
          </div>
        </section>

        <section className="lst-tools">
          <div className="mkt-container lst-tools-grid">
            <article className="lst-tile">
              <h3>Document vault</h3>
              <p><span className="lst-d-only">Your paperwork, safe and ready. </span>Disclosures, title and inspection reports in one place.</p>
              <ul className="lst-visual lst-files">
                {FILES.map(([name, meta]) => {
                  const uploading = meta.includes('Uploading')
                  return (
                    <li key={name} className="lst-file">
                      <span className="lst-file-icon"><Ico name="document" size={20} /></span>
                      <div className="lst-file-text">
                        <strong>{name}</strong>
                        <span>{meta}</span>
                        {uploading && <span className="lst-progress" aria-hidden="true"><i /></span>}
                      </div>
                      <span className={uploading ? 'lst-file-end is-close' : 'lst-file-end'}>
                        <Ico name={uploading ? 'close' : 'check'} size={20} />
                      </span>
                    </li>
                  )
                })}
              </ul>
            </article>
            <article className="lst-tile">
              <h3>Showing scheduler</h3>
              <p><span className="lst-d-only">Book visits without the stress. </span>Buyers pick a time you have opened.</p>
              <div className="lst-visual lst-sched">
                <div className="lst-cal">
                  <div className="lst-cal-month">
                    <span aria-hidden="true"><Ico name="chevronLeft" /></span>
                    <strong>October 2026</strong>
                    <span aria-hidden="true"><Ico name="chevronRight" /></span>
                  </div>
                  <div className="lst-cal-grid" aria-hidden="true">
                    {WEEKDAYS.map((d) => <b key={d}>{d}</b>)}
                    {DAYS.map(([day, state], i) => (
                      <span key={i} className={state ? `is-${state}` : undefined}>{day}</span>
                    ))}
                  </div>
                </div>
                <div className="lst-slots">
                  <p>Saturday, Oct 10</p>
                  <div>
                    {TIMES.map(([time, state]) => (
                      <span key={time} className={state ? `lst-slot is-${state}` : 'lst-slot'}>{time}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="lst-cta">
          <div className="mkt-container">
            <div className="lst-band">
              <div>
                <h2 className="lst-h2">Ready when you are.</h2>
                <p className="lst-lead">Start a listing for free. Publish when it looks right to you.</p>
              </div>
              <Link className="mkt-btn lst-btn-inverse" to="/signup?role=sell">
                Start selling <Ico name="arrowUpRight" size={20} />
              </Link>
            </div>
          </div>
        </section>
        {ask && <AccountModal closing={ask === 'closing'} onClose={closeAsk} />}
      </div>

      <PlatformStart here="list" />
      <style>{css}</style>
    </MarketingLayout>
  )
}

function ListMock({ onAction }: { onAction: () => void }) {
  return (
    <div className="lst-stage">
      <div className="lst-stage-inner">
        <div className="lst-window">
          <div className="lst-chrome">
            <span className="lst-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="lst-url">
              <Ico name="lock" size={12} />
              <span>throuly.com/list/1642-se-ladd-ave</span>
            </span>
            <span className="lst-chrome-spacer" />
          </div>
          <div className="lst-dash">
            <div className="lst-listing">
              <Shot src={HOUSE} alt="" className="lst-thumb" />
              <div>
                <strong>412 7th Ave</strong>
                <p>$612,000. Listed 12 days ago</p>
              </div>
              <Tag tone="success">Live</Tag>
            </div>
            <div className="lst-kpis">
              {KPIS.map(([label, value, note]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                  <em>{note}</em>
                </div>
              ))}
            </div>
            <div className="lst-panels">
              <div className="lst-panel lst-chart">
                <p>Views this week</p>
                <div className="lst-bars" aria-hidden="true">
                  {BARS.map(([day, h], i) => (
                    <div key={i}>
                      <i style={{ '--h': h } as CSSProperties} className={i === BARS.length - 1 ? 'is-top' : undefined} />
                      <span>{day}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lst-panel">
                <p>New inquiries</p>
                <ul className="lst-inq">
                  {INQUIRIES.map((q) => (
                    <li key={q.who}>
                      <span className="lst-avatar"><Ico name="lock" /></span>
                      <div>
                        <strong>{q.who}</strong>
                        <span>{q.when}</span>
                      </div>
                      <Tag tone={q.tone}>{q.status}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="lst-callout">
          <div>
            <span className="lst-callout-icon"><Ico name="check" size={18} /></span>
            <span>
              <strong>Financing verified</strong>
              <small>Checked before you see it</small>
            </span>
          </div>
        </div>
        <OfferCard status="Accepted" tone="success" price="$618,000" action="Start inspection" onAction={onAction} className="lst-offer-float" />
      </div>
    </div>
  )
}

const css = `
.lst { color: #000929; background: #fff; }
.lst * { box-sizing: border-box; }
:where(.lst) p, :where(.lst) h1, :where(.lst) h2, :where(.lst) h3, :where(.lst) ul, :where(.lst) ol, :where(.lst) dl, :where(.lst) dd { margin: 0; }
.lst svg { display: block; flex: none; }

/* Type: Display/XL, Heading/H1 and Body/LG from the List frame */
.lst .lst-h1 { color: #000929; font-size: 64px; line-height: 72px; letter-spacing: -2.5px; font-weight: 600; }
.lst-h1 span { display: block; }
.lst .lst-h2 { color: #000929; font-size: 48px; line-height: 56px; letter-spacing: -1.5px; font-weight: 600; }
.lst .lst-lead { color: #5f647c; font-size: 18px; line-height: 28px; letter-spacing: -0.1px; }
.lst-heading { display: flex; flex-direction: column; gap: 16px; max-width: 760px; }

/* Buttons: primary comes from .mkt-btn-primary; icons are 20px in Figma */
.mkt-root .lst .mkt-btn svg { width: 20px; height: 20px; min-width: 20px; min-height: 20px; max-width: 20px; max-height: 20px; flex: 0 0 20px; }
.mkt-root .lst button.mkt-btn.lst-btn-tertiary { background: transparent; border-color: transparent; color: #000929; -webkit-text-fill-color: #000929; }
.mkt-root .lst button.mkt-btn.lst-btn-tertiary:hover,
.mkt-root .lst button.mkt-btn.lst-btn-tertiary:focus-visible { background: #f6f7fa; border-color: #f6f7fa; }
.mkt-root .lst a.mkt-btn.lst-btn-inverse,
.mkt-root .lst a.mkt-btn.lst-btn-inverse:visited { background: #fff; border-color: #fff; color: #000929; -webkit-text-fill-color: #000929; }
.mkt-root .lst a.mkt-btn.lst-btn-inverse:hover,
.mkt-root .lst a.mkt-btn.lst-btn-inverse:focus-visible { background: #edeef2; border-color: #edeef2; }
.lst button.lst-sbtn {
  display: flex; align-items: center; justify-content: center; width: 100%; height: 32px; margin: 0; padding: 0 12px;
  border: 0; border-radius: 8px; background: #000929; color: #fff; -webkit-text-fill-color: #fff;
  font: inherit; font-size: 14px; line-height: 20px; font-weight: 500; cursor: pointer;
  transition: background 150ms ease-out, box-shadow 150ms ease-out;
}
.lst button.lst-sbtn:hover,
.lst button.lst-sbtn:focus-visible { background: #1b2650; box-shadow: 0 1px 3px rgba(0, 9, 41, 0.08), 0 1px 2px -1px rgba(0, 9, 41, 0.06); }
.lst button:focus-visible, .lst a:focus-visible { outline: 2px solid #2e90fa; outline-offset: 2px; }

/* Tags */
.lst-tag { display: inline-flex; align-items: center; gap: 4px; flex: none; height: 24px; padding: 0 8px; border-radius: 999px; font-size: 12px; line-height: 16px; font-weight: 500; white-space: nowrap; }
.lst-tag i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.lst-tag.is-success { background: #e5f6ea; color: #1d8a4c; }
.lst-tag.is-muted { background: #edeef2; color: #5f647c; }
.lst-tag.is-muted i { background: #9ea2b3; }
.lst-tag.is-info { background: #eff8ff; color: #1570ef; }
.lst-tag.is-warning { background: #fffaeb; color: #a35f00; }

/* Hero */
.lst-hero { padding: 40px 0 64px; }
.lst-hero-grid { display: grid; gap: 48px; align-items: center; }
.lst-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 32px; max-width: 640px; }
.lst-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; background: #e5f6ea; color: #1d8a4c; font-size: 14px; line-height: 20px; font-weight: 600; }
.lst-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.lst-ico-m { display: none; }
.lst-ico-d { display: flex; }
.lst-trust { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; color: #5f647c; font-size: 14px; line-height: 20px; font-weight: 500; }
.lst-verified { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 12px; border: 1px solid #abefc6; border-radius: 999px; background: #e5f6ea; color: #1d8a4c; font-size: 12px; line-height: 16px; }

/* Dashboard stage */
.lst-stage { position: relative; min-width: 0; padding: 16px; border-radius: 24px; background: #e5f6ea; }
.lst-stage-inner { position: relative; display: flex; flex-direction: column; gap: 12px; }
.lst-window { position: relative; z-index: 1; overflow: hidden; border: 1px solid #e5e6ea; border-radius: 16px; background: #f7f7fc; box-shadow: 0 24px 48px -24px rgba(0, 9, 41, 0.5); }
.lst-chrome { display: flex; align-items: center; gap: 12px; height: 44px; padding: 0 16px; border-bottom: 1px solid #e5e6ea; background: #f6f7fa; }
.lst-dots { display: flex; gap: 6px; flex: none; }
.lst-dots i { width: 10px; height: 10px; border-radius: 50%; background: #c5c8d5; }
.lst-url { display: inline-flex; align-items: center; gap: 6px; min-width: 0; margin: 0 auto; padding: 4px 16px; border: 1px solid #e5e6ea; border-radius: 999px; background: #fff; color: #5f647c; font-size: 12px; line-height: 16px; font-weight: 500; }
.lst-url span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lst-chrome-spacer { display: none; }
.lst-dash { display: flex; flex-direction: column; gap: 16px; padding: 16px; }
.lst-listing { display: flex; align-items: center; gap: 12px; min-width: 0; }
.lst-listing > div { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.lst-listing strong { font-size: 18px; line-height: 26px; letter-spacing: -0.2px; font-weight: 600; }
.lst-listing p { color: #5f647c; font-size: 14px; line-height: 20px; }
.lst .lst-thumb, .lst-listing .mkt-shot { width: 52px; height: 52px; flex: none; border-radius: 8px; object-fit: cover; }
.lst-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.lst-kpis > div, .lst-panel { border: 1px solid #e5e6ea; border-radius: 12px; background: #fff; }
.lst-kpis > div { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 12px 16px; }
.lst-kpis span { color: #5f647c; font-size: 12px; line-height: 16px; font-weight: 500; }
.lst-kpis strong { font-size: 24px; line-height: 32px; letter-spacing: -0.5px; font-weight: 600; }
.lst-kpis em { color: #1d8a4c; font-size: 12px; line-height: 16px; font-weight: 500; font-style: normal; }
.lst-panels { display: flex; flex-direction: column; gap: 12px; }
.lst-panel { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 16px; }
.lst-panel > p { font-size: 14px; line-height: 20px; font-weight: 600; }
.lst-bars { display: flex; align-items: flex-end; gap: 8px; height: 148px; }
.lst-bars > div { flex: 1 1 0; display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; }
.lst-bars i { display: block; width: 100%; height: calc(var(--h) * 1px); border-radius: 4px; background: #abefc6; }
.lst-bars i.is-top { background: #1d8a4c; }
.lst-bars span { color: #6e7698; font-size: 12px; line-height: 16px; }
.lst-inq { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 12px; }
.lst-inq li { display: flex; align-items: center; gap: 12px; min-width: 0; }
.lst-inq li > div { flex: 1 1 auto; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.lst-inq strong { font-size: 14px; line-height: 20px; font-weight: 600; white-space: nowrap; }
.lst-inq li > div span { color: #6e7698; font-size: 12px; line-height: 16px; }
.lst-avatar { display: flex; align-items: center; justify-content: center; flex: none; width: 32px; height: 32px; border-radius: 50%; background: #000929; color: #fff; }

/* Floating callout bobs between its Down and Up variants: 8px, 1.6s ease-in-out */
.lst-callout { position: relative; z-index: 2; align-self: flex-end; order: -1; margin-bottom: -16px; }
.lst-callout > div {
  display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid #e5e6ea; border-radius: 12px; background: #fff;
  box-shadow: 0 4px 8px -2px rgba(0, 9, 41, 0.04), 0 12px 24px -4px rgba(0, 9, 41, 0.1);
  animation: lst-bob 1.6s ease-in-out infinite alternate;
}
.lst-callout-icon { display: flex; align-items: center; justify-content: center; flex: none; width: 36px; height: 36px; border-radius: 8px; background: #e5f6ea; color: #1d8a4c; }
.lst-callout strong { display: block; font-size: 14px; line-height: 20px; font-weight: 600; white-space: nowrap; }
.lst-callout small { display: block; color: #5f647c; font-size: 12px; line-height: 16px; white-space: nowrap; }
@keyframes lst-bob { from { transform: translateY(0); } to { transform: translateY(-8px); } }

/* Offer cards */
.lst-offer { display: flex; flex-direction: column; gap: 16px; min-width: 0; padding: 24px; border: 1px solid #e5e6ea; border-radius: 24px; background: #fff; box-shadow: 0 1px 2px rgba(16, 20, 64, 0.04), 0 12px 32px -16px rgba(16, 20, 64, 0.07); }
.lst-offer-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.lst-offer-top > div { min-width: 0; }
.lst-offer-home { font-size: 16px; line-height: 24px; font-weight: 500; }
.lst-offer-sent { color: #5f647c; font-size: 12px; line-height: 16px; }
.lst-offer-price { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; white-space: nowrap; }
.lst-terms { display: flex; flex-direction: column; gap: 8px; font-size: 14px; line-height: 20px; }
.lst-terms div { display: flex; justify-content: space-between; gap: 12px; }
.lst-terms dt { color: #5f647c; }
.lst-terms dd { font-weight: 500; text-align: right; }
.lst-offer-float { position: relative; z-index: 2; align-self: flex-end; width: min(340px, calc(100% - 16px)); margin: -48px 8px 0 0; box-shadow: 0 24px 48px -24px rgba(0, 9, 41, 0.5); }

/* Journey */
.lst-journey { padding: 64px 0; background: #f7f7fc; scroll-margin-top: 72px; }
.lst-phases { list-style: none; padding: 0; margin-top: 40px; display: grid; gap: 12px; }
.lst-phase { display: flex; flex-direction: column; gap: 8px; min-width: 0; min-height: 104px; padding: 16px; border: 1px solid #e5e6ea; border-radius: 16px; background: #fff; }
.lst-phase-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: auto; }
.lst-phase-num { display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border: 1px solid #c5c8d5; border-radius: 50%; background: #fff; color: #000929; font-size: 12px; line-height: 16px; font-weight: 500; }
.lst-phase small { color: #5f647c; font-size: 12px; line-height: 16px; }
.lst-phase strong { font-size: 14px; line-height: 20px; font-weight: 500; }
.lst-phase-bar { display: block; height: 4px; border-radius: 999px; background: #edeef2; overflow: hidden; }
.lst-phase-bar i { display: block; width: 0; height: 100%; border-radius: 999px; }
.lst-phase.is-done { background: #efedfb; border-color: #5b4bc4; }
.lst-phase.is-done .lst-phase-num { border-color: #5b4bc4; background: #5b4bc4; color: #fff; }
.lst-phase.is-done .lst-phase-bar i { width: 100%; background: #5b4bc4; }
.lst-phase.is-now { background: #000929; border-color: #000929; color: #fff; box-shadow: 0 24px 48px -24px rgba(0, 9, 41, 0.5); }
.lst-phase.is-now .lst-phase-num { border-color: #fff; }
.lst-phase.is-now small { color: #c5c8d5; }
.lst-phase.is-now .lst-phase-bar { background: #0a1536; }
.lst-phase.is-now .lst-phase-bar i { width: 40px; background: #fff; }

/* Offers */
.lst-offers { padding: 64px 0; }
.lst-offers-grid { display: grid; gap: 40px; align-items: center; }
.lst-offers-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 32px; }
.lst-points { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 16px; }
.lst-points li { display: flex; align-items: center; gap: 12px; font-size: 18px; line-height: 28px; letter-spacing: -0.1px; font-weight: 500; }
.lst-points li > span { display: flex; align-items: center; justify-content: center; flex: none; width: 24px; height: 24px; border-radius: 50%; background: #1d8a4c; color: #fff; }
.lst-offer-panel { display: grid; gap: 16px; min-width: 0; padding: 16px; border-radius: 24px; background: #f7f7fc; }

/* Tools */
.lst-tools { padding: 0 0 64px; }
.lst-tools-grid { display: grid; gap: 24px; }
.lst-tile { display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 24px; border: 1px solid #e5e6ea; border-radius: 24px; background: #fff; }
.lst-tile h3 { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; font-weight: 600; }
.lst-tile > p { color: #5f647c; font-size: 16px; line-height: 24px; }
.lst-visual { padding: 16px; border-radius: 16px; background: #e5f6ea; }
.lst-files { list-style: none; display: flex; flex-direction: column; gap: 12px; }
.lst-file { display: flex; align-items: center; gap: 12px; min-width: 0; padding: 12px; border: 1px solid #e5e6ea; border-radius: 12px; background: #fff; }
.lst-file-icon { display: flex; align-items: center; justify-content: center; flex: none; width: 40px; height: 40px; border-radius: 8px; background: #f7f7fc; color: #5f647c; }
.lst-file-text { flex: 1 1 auto; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.lst-file-text strong { font-size: 14px; line-height: 20px; font-weight: 500; overflow-wrap: anywhere; }
.lst-file-text span { color: #5f647c; font-size: 12px; line-height: 16px; }
.lst-file-text .lst-progress { display: block; height: 4px; border-radius: 999px; background: #edeef2; overflow: hidden; }
.lst-progress i { display: block; width: 64%; height: 100%; border-radius: 999px; background: #5b4bc4; }
.lst-file-end { flex: none; color: #1d8a4c; }
.lst-file-end.is-close { color: #5f647c; }
.lst-sched { display: flex; flex-direction: column; gap: 16px; align-self: stretch; }
.lst-cal { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 16px; border: 1px solid #e5e6ea; border-radius: 24px; background: #fff; box-shadow: 0 1px 2px rgba(16, 20, 64, 0.04), 0 12px 32px -16px rgba(16, 20, 64, 0.07); }
.lst-cal-month { display: flex; align-items: center; justify-content: space-between; }
.lst-cal-month strong { font-size: 16px; line-height: 24px; font-weight: 600; }
.lst-cal-month span { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border: 1px solid #e5e6ea; border-radius: 50%; }
.lst-cal-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); row-gap: 12px; justify-items: center; }
.lst-cal-grid b { display: flex; align-items: center; justify-content: center; height: 24px; color: #6e7698; font-size: 12px; line-height: 16px; font-weight: 500; }
.lst-cal-grid span { display: flex; align-items: center; justify-content: center; width: 100%; max-width: 40px; aspect-ratio: 1; border: 1px solid transparent; border-radius: 50%; font-size: 14px; line-height: 20px; }
.lst-cal-grid .is-outside { color: #6e7698; }
.lst-cal-grid .is-disabled { color: #9ea2b3; }
.lst-cal-grid .is-today { border-color: #5b4bc4; color: #3f3399; font-weight: 600; }
.lst-cal-grid .is-selected { background: #000929; color: #fff; font-weight: 600; }
.lst-slots { display: flex; flex-direction: column; gap: 8px; }
.lst-slots p { font-size: 14px; line-height: 20px; font-weight: 600; white-space: nowrap; }
.lst-slots > div { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.lst-slot { display: flex; align-items: center; justify-content: center; height: 40px; border: 1px solid #c5c8d5; border-radius: 8px; background: #fff; font-size: 14px; line-height: 20px; font-weight: 500; white-space: nowrap; }
.lst-slot.is-selected { border-color: #000929; background: #000929; color: #fff; }
.lst-slot.is-unavailable { border-color: #f6f7fa; background: #f6f7fa; color: #9ea2b3; }

/* CTA band */
.lst-band { display: flex; flex-direction: column; align-items: flex-start; gap: 32px; padding: 40px 24px; border-radius: 24px; background: #1d8a4c; }
.lst-band > div { display: flex; flex-direction: column; gap: 12px; }
.lst .lst-band .lst-h2, .lst .lst-band .lst-lead { color: #fff; }

/* Phone: List / Mobile 375 */
@media (max-width: 759px) {
  .lst .mkt-container { padding-inline: 20px; }
  .lst .lst-h1 { font-size: clamp(36px, 11.7vw, 44px); line-height: 1.091; letter-spacing: -2.5px; }
  .lst .lst-h2, .lst .lst-band .lst-h2 { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
  .lst .lst-lead { font-size: 16px; line-height: 24px; letter-spacing: 0; }
  .lst-heading { gap: 12px; }
  .lst-hero { padding: 48px 0 64px; }
  .lst-hero-grid { gap: 32px; }
  .lst-ctas { flex-direction: column; align-self: stretch; }
  .lst-ctas .mkt-btn, .lst-band .mkt-btn { width: 100%; }
  .mkt-root .lst button.mkt-btn.lst-btn-tertiary { background: #fff; border-color: #c5c8d5; }
  .mkt-root .lst button.mkt-btn.lst-btn-tertiary:hover,
  .mkt-root .lst button.mkt-btn.lst-btn-tertiary:focus-visible { background: #f6f7fa; border-color: #000929; }
  .lst-ico-m { display: flex; }
  .lst-ico-d { display: none; }
  .lst-trust { gap: 8px; }
  .lst-stage { padding: 12px; }
  .lst-window { box-shadow: 0 4px 8px -2px rgba(0, 9, 41, 0.04), 0 12px 24px -4px rgba(0, 9, 41, 0.1); }
  .lst-chrome { padding: 0 12px; }
  .lst-url { margin: 0 0 0 auto; padding: 4px 10px; }
  .lst-dash { gap: 12px; padding: 12px; }
  .lst-listing .lst-thumb, .lst-listing .mkt-shot { width: 44px; height: 44px; }
  .lst-listing strong { font-size: 16px; line-height: 24px; letter-spacing: 0; }
  .lst-listing p { font-size: 12px; line-height: 16px; }
  .lst-kpis { gap: 8px; }
  .lst-kpis > div { gap: 2px; padding: 12px; }
  .lst-kpis strong { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  .lst-panel { gap: 8px; padding: 12px; }
  .lst-bars { height: 110px; }
  .lst-bars i { height: calc(var(--h) * 0.75px); }
  .lst-inq li { gap: 8px; }
  .lst-callout { margin: 0; }
  .lst-offer-float { align-self: stretch; width: auto; margin: 0; box-shadow: 0 4px 8px -2px rgba(0, 9, 41, 0.04), 0 12px 24px -4px rgba(0, 9, 41, 0.1); }
  .lst-phases { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 32px; }
  .lst-phase { min-height: 120px; }
  .lst-offers-grid { gap: 32px; align-items: stretch; }
  .lst-offers-copy { display: contents; }
  .lst-offers-copy > .mkt-btn { order: 2; width: 100%; }
  .lst-points { gap: 12px; }
  .lst-points li { font-size: 16px; line-height: 24px; letter-spacing: 0; }
  .lst-offer-panel { order: 1; gap: 32px; padding: 0; background: none; }
  .lst-tools { padding: 64px 0; background: #f7f7fc; }
  .lst-tools-grid { gap: 16px; }
  .lst-files { gap: 8px; padding: 12px; }
  .lst-sched { gap: 12px; }
  .lst-cta { padding-bottom: 64px; }
  .lst-band, .lst-band > div { gap: 16px; }
}
@media (min-width: 760px) {
  .lst-hero { padding: 64px 0 120px; }
  .lst-stage { padding: 40px 24px 150px 48px; }
  .lst-stage-inner { display: block; }
  .lst-callout { position: absolute; top: -32px; right: 0; margin: 0; }
  .lst-callout > div { margin-top: 8px; }
  .lst-offer-float { position: absolute; top: calc(100% - 60px); right: 0; width: 340px; margin: 0; }
  .lst-chrome-spacer { display: block; width: 52px; flex: none; }
  .lst-dash { padding: 20px; }
  .lst-kpis { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .lst-panels { flex-direction: row; align-items: stretch; }
  .lst-chart { flex: 0 0 250px; }
  .lst-panels > .lst-panel:last-child { flex: 1 1 auto; }
  .lst-bars { flex: none; height: 138px; }
  .lst .lst-h1 { font-size: 56px; line-height: 64px; letter-spacing: -2px; }
  .lst .lst-h2 { font-size: 40px; line-height: 48px; letter-spacing: -1.2px; }
  .lst-journey, .lst-offers { padding: 96px 0; }
  .lst-tools { padding-bottom: 96px; }
  .lst-phases { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 48px; }
  .lst-phase { min-height: 120px; }
  .lst-offer-panel { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; padding: 32px; }
  .lst-tile { padding: 32px; }
  .lst-visual { padding: 24px; }
  .lst-sched { flex-direction: row; align-items: flex-start; align-self: flex-start; width: min(100%, 486px); }
  .lst-cal { flex: 0 1 322px; padding: 20px; }
  .lst-slots { flex: 0 0 100px; min-width: 0; }
  .lst-slots > div { grid-template-columns: 1fr; }
  .lst-band { padding: 48px; }
}
@media (min-width: 1000px) {
  .lst-phases { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .lst-band { flex-direction: row; align-items: center; justify-content: space-between; gap: 40px; padding: 64px; }
  .lst-band > div { flex: 1 1 auto; min-width: 0; }
  .lst-band .mkt-btn { flex: none; }
}
@media (min-width: 1100px) {
  .lst-tools-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; }
  .lst-files { flex: 1 1 auto; gap: 64px; }
  .lst-tile:first-child { min-height: 552px; }
}
@media (min-width: 1200px) {
  .lst-hero { padding: 120px 0; }
  .lst-hero-grid { grid-template-columns: minmax(400px, 460fr) minmax(0, 772fr); gap: 48px; }
  .lst-copy { gap: 40px; }
  .lst .lst-h1 { font-size: 64px; line-height: 72px; letter-spacing: -2.5px; }
  .lst .lst-h2 { font-size: 48px; line-height: 56px; letter-spacing: -1.5px; }
  .lst-journey, .lst-offers { padding: 120px 0; }
  .lst-tools { padding-bottom: 120px; }
  .lst-offers-grid { grid-template-columns: minmax(0, 420px) minmax(0, 1fr); gap: 64px; }
}
/* Account needed modal */
.lst-modal { position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center; padding: 20px; animation: lst-fade 200ms ease-out both; }
.lst-modal.is-closing { animation: lst-fade-out 200ms ease-out both; }
.lst-scrim { position: absolute; inset: 0; background: rgba(0, 9, 41, 0.5); }
.lst-dialog { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 100%; max-width: 440px; padding: 24px; border-radius: 24px; background: #fff; box-shadow: 0 24px 48px -12px rgba(0, 9, 41, 0.18); }
.lst-dialog-icon { display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 12px; background: #efedfb; color: #5b4bc4; }
.lst-dialog-text { display: flex; flex-direction: column; gap: 8px; }
.lst-dialog-text h2 { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; font-weight: 600; }
.lst-dialog-text p { color: #5f647c; font-size: 16px; line-height: 24px; }
.lst-dialog-actions { display: flex; flex-direction: column; gap: 12px; align-self: stretch; }
.lst-dialog .lst-dialog-actions .mkt-btn { width: 100%; height: 48px; padding-block: 0; border-width: 1px; }
.lst-dialog .lst-dialog-actions .mkt-btn-primary { border-width: 0; }
@keyframes lst-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes lst-fade-out { from { opacity: 1; } to { opacity: 0; } }
@media (min-width: 760px) {
  .lst-dialog-actions { flex-direction: row-reverse; justify-content: flex-start; }
  .lst-dialog .lst-dialog-actions .mkt-btn { flex: none; width: auto; }
}
/* Phone frame: the dashboard stops at the chart, and the tool tiles keep
   two files and the time slots */
@media (max-width: 759px) {
  .lst-d-only { display: none; }
  .lst-chrome, .lst-callout, .lst-panel:not(:first-child), .lst-cal, .lst-file:nth-child(n + 3) { display: none; }
}
@media (min-width: 760px) { .lst-p-only { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .lst-modal, .lst-modal.is-closing { animation-duration: 1ms; }
  .lst-callout > div { animation: none; }
  .lst button.lst-sbtn { transition: none; }
}
`
