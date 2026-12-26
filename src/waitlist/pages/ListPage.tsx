import type { ReactNode } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { ProductTabs } from '../MarketingTabs'
import { PlatformStart } from './PlatformStart'
import { QuoteBand, ReadyBand } from './MarketingBands'
import { pageScrollY, pageScrollTo } from '../pageScroll'

/* List, for sellers: Figma "List / Desktop 1440" (Dec 2026). The product
   pictures (seller dashboard, offer cards, vault, scheduler) are exported
   from Figma at 2x so they match the design exactly. */

const PHASES = [
  { count: '6 steps', title: 'List your home', state: 'done' },
  { count: '6 steps', title: 'Get inquiries', state: 'done' },
  { count: '2 steps', title: 'Host showings', state: 'now' },
  { count: '1 step', title: 'Compare offers', state: 'next' },
  { count: '1 step', title: 'Close the sale', state: 'next' },
]

const POINTS = ['Financing checked before you see an offer', 'Price, terms and dates lined up', 'Accept, counter or decline in one place']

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
  const target = el.getBoundingClientRect().top + pageScrollY() - (header?.offsetHeight ?? 0)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pageScrollTo(target)
    return
  }
  const start = pageScrollY()
  const t0 = performance.now()
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / 600)
    pageScrollTo(start + (target - start) * easeInOut(p))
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

/* A product picture, with the taller version Figma draws for phones */
function Pic({ src, phone, ...rest }: { src: string; phone: string; className?: string; width: number; height: number }) {
  return (
    <picture>
      <source media="(max-width: 759px)" srcSet={`/marketing/${phone}.webp`} />
      <img src={`/marketing/${src}.webp`} alt="" {...rest} />
    </picture>
  )
}

export default function ListPage() {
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
              <h1 className="lst-h1">Your property. Its next chapter.</h1>
              <p className="lst-lead">
                Put your home in front of buyers who see its potential. Watch interest grow, compare offers side by side and keep every document in one place.
              </p>
              <div className="lst-ctas">
                <Link className="mkt-btn lst-btn-white" to="/signup?role=sell">
                  Talk about selling <Ico name="arrowUpRight" size={20} />
                </Link>
                <button type="button" className="mkt-btn lst-btn-ghost" onClick={scrollToHow}>
                  See how it works <Ico name="arrow" size={20} />
                </button>
              </div>
              <p className="lst-trust">
                <span className="lst-verified">
                  <Ico name="shield" />
                  Verified seller
                </span>
                <span>FSBO friendly. Sell it your way.</span>
              </p>
            </div>
            <div className="lst-stage">
              <Pic src="list-stage" phone="list-app-m" width={810} height={728} />
            </div>
          </div>
        </section>

        <section className="lst-journey" id="how-list">
          <div className="mkt-container">
            <div className="lst-heading">
              <h2 className="lst-h2">From listing to sold, step by step</h2>
              <p className="lst-sub">You always know where your sale stands, and what comes next.</p>
            </div>
            <ol className="lst-phases">
              {PHASES.map((p) => (
                <li key={p.title} className={`lst-phase is-${p.state}`}>
                  <small>{p.count}</small>
                  <strong>{p.title}</strong>
                  <span className="lst-bar" aria-hidden="true"><i /></span>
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
                <p className="lst-sub">No more scrolling through texts to compare numbers.</p>
              </div>
              <ul className="lst-points">
                {POINTS.map((point) => (
                  <li key={point}>
                    <span aria-hidden="true"><Ico name="check" size={14} /></span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link className="mkt-btn lst-btn-white" to="/signup?role=sell">
                Start selling <Ico name="arrowUpRight" size={20} />
              </Link>
            </div>
            <Pic className="lst-offers-pic" src="list-offers" phone="list-offers-m" width={820} height={324} />
          </div>
        </section>

        <section className="lst-tools">
          <div className="mkt-container lst-tools-grid">
            <article className="lst-tile">
              <h3>Document vault</h3>
              <p>Disclosures, title and inspection reports in one place.</p>
              <Pic src="list-vault-v2" phone="list-vault-m" width={586} height={336} />
            </article>
            <article className="lst-tile">
              <h3>Showing scheduler</h3>
              <p>Book visits without the stress. Buyers pick a time you have opened.</p>
              <Pic src="list-scheduler-v2" phone="list-scheduler-m" width={586} height={344} />
            </article>
          </div>
        </section>
      </div>

      <QuoteBand
        quote="We almost jumped on the highest offer before looking past the price tag. Seeing the real payout side by side on throuly completely changed our minds."
        name="Michael Henderson"
        role="Seller, Bayside, NY"
        photo="/marketing/list-quote.jpg"
      />
      <PlatformStart here="list" />
      <ReadyBand line="Start a listing for free. Publish when it looks right to you." cta="Start selling" to="/signup?role=sell" />
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.lst { color: #000929; background: #fff; }
.lst * { box-sizing: border-box; }
:where(.lst) p, :where(.lst) h1, :where(.lst) h2, :where(.lst) h3, :where(.lst) ul, :where(.lst) ol { margin: 0; padding: 0; }
.lst svg { display: block; flex: none; }
.lst img { display: block; max-width: 100%; height: auto; }

.lst .lst-h1 { color: #fff; font-size: 40px; line-height: 48px; letter-spacing: -1.5px; font-weight: 600; }
.lst .lst-h2 { color: #000929; font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; }
.lst .lst-sub { color: #5f647c; font-size: 16px; line-height: 24px; }
.lst-heading { display: flex; flex-direction: column; gap: 12px; max-width: 760px; }

/* Buttons: white on the dark bands, ghost beside it */
.mkt-root .lst .mkt-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 48px; padding: 0 16px; border-radius: 8px; font-size: 16px; line-height: 24px; font-weight: 500; transition: background-color 150ms ease-out, border-color 150ms ease-out; }
.mkt-root .lst .lst-btn-white { background: #fff; border: 1px solid #fff; color: #000929; -webkit-text-fill-color: #000929; }
.mkt-root .lst .lst-btn-white:hover { background: #edeef2; border-color: #edeef2; }
.mkt-root .lst .lst-btn-ghost { background: transparent; border: 1px solid transparent; color: #fff; -webkit-text-fill-color: #fff; cursor: pointer; }
.mkt-root .lst .lst-btn-ghost:hover { background: rgba(255, 255, 255, 0.08); }

/* Hero: photo under an 80% navy wash */
.lst-hero { background: linear-gradient(rgba(0, 9, 41, 0.8), rgba(0, 9, 41, 0.8)), url('/marketing/list-hero.jpg') center / cover no-repeat, #000929; padding: 48px 0; }
.lst-hero-grid { display: grid; gap: 40px; align-items: center; }
.lst-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.lst-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; background: rgba(255, 255, 255, 0.12); border-radius: 999px; color: #fff; font-size: 14px; line-height: 20px; font-weight: 600; }
.lst-hero .lst-lead { color: #fff; font-size: 16px; line-height: 24px; }
.lst-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.lst-trust { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; color: #fff; font-size: 14px; line-height: 20px; font-weight: 500; }
.lst-verified { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; line-height: 16px; }
.lst-stage img { width: 100%; }

/* Journey: five phase tiles */
.lst-journey { background: #f7f7fc; padding: 64px 0; }
.lst-phases { list-style: none; display: grid; gap: 12px; margin-top: 32px; }
.lst-phase { display: flex; flex-direction: column; gap: 8px; padding: 16px; background: #f7f7fc; border-radius: 16px; }
.lst-phase small { color: #5f647c; font-size: 12px; line-height: 16px; }
.lst-phase strong { color: #000929; font-size: 14px; line-height: 20px; font-weight: 500; }
.lst-bar { display: block; height: 4px; background: #edeef2; border-radius: 999px; overflow: hidden; }
.lst-bar i { display: block; height: 100%; width: 0; background: #2e3a66; border-radius: 999px; }
.lst-phase.is-done .lst-bar i { width: 100%; }
.lst-phase.is-now { background: #000929; }
.lst-phase.is-now small { color: #c5c8d5; }
.lst-phase.is-now strong { color: #fff; }
.lst-phase.is-now .lst-bar { background: #0a1536; }
.lst-phase.is-now .lst-bar i { width: 40px; background: #fff; }
.lst-phase.is-next { background: #fff; }

/* Offers: dark band, copy beside the two offer cards */
.lst-offers { background: #000929; padding: 64px 0; }
.lst-offers-grid { display: grid; gap: 40px; align-items: center; }
.lst-offers-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.lst-offers .lst-h2 { color: #fff; }
.lst-offers .lst-sub { color: #bfc7db; }
.lst-points { list-style: none; display: grid; gap: 16px; }
.lst-points li { display: flex; align-items: center; gap: 12px; color: #fff; font-size: 16px; line-height: 24px; font-weight: 500; }
.lst-points li > span { display: grid; place-items: center; width: 24px; height: 24px; flex: none; background: rgba(255, 255, 255, 0.1); border-radius: 999px; color: #fff; }
.lst-offers-pic { width: 100%; }

/* Tools: document vault and showing scheduler */
.lst-tools { padding: 64px 0; }
.lst-tools-grid { display: grid; gap: 24px; }
.lst-tile { display: flex; flex-direction: column; gap: 8px; padding: 24px; background: #fff; border: 1px solid #e5e6ea; border-radius: 24px; }
.lst-tile h3 { color: #000929; font-size: 20px; line-height: 28px; letter-spacing: -0.3px; font-weight: 600; }
.lst-tile p { color: #5f647c; font-size: 16px; line-height: 24px; }
.lst-tile img { margin-top: 8px; border-radius: 16px; }

@media (min-width: 600px) {
  .lst-phases { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .lst-phase { min-height: 120px; justify-content: space-between; }
}
@media (min-width: 760px) {
  .lst .lst-h1 { font-size: 52px; line-height: 60px; letter-spacing: -2px; }
  .lst .lst-h2 { font-size: 40px; line-height: 48px; letter-spacing: -1.2px; }
  .lst .lst-sub, .lst-hero .lst-lead { font-size: 18px; line-height: 28px; }
  .lst-heading { gap: 16px; }
  .lst-hero { padding: 64px 0; }
  .lst-copy { gap: 28px; }
  .lst-eyebrow { font-size: 16px; }
  .lst-points li { font-size: 18px; line-height: 28px; }
  .lst-phases { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .lst-tools-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
}
@media (min-width: 1000px) {
  .lst-phases { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .lst-offers-grid { grid-template-columns: minmax(0, 420fr) minmax(0, 820fr); }
}
@media (min-width: 1100px) {
  .lst-hero-grid { grid-template-columns: minmax(0, 460fr) minmax(0, 788fr); gap: 32px; }
  /* The dashboard picture is 810px wide: the "Financing verified" card hangs 22px past the stage */
  .lst-stage img { width: calc(100% * 810 / 788); max-width: none; }
}
@media (min-width: 1200px) {
  .lst .lst-h1 { font-size: 64px; line-height: 72px; letter-spacing: -2.5px; }
  .lst .lst-h2 { font-size: 48px; line-height: 56px; letter-spacing: -1.5px; }
}
/* Exact Figma "List / Desktop 1440" from 1200px up */
@media (min-width: 1200px) {
  /* the dashboard stage is 662 tall; the accepted-offer card hangs over its bottom edge */
  .lst-stage { position: relative; height: 662px; }
  .lst-stage img { position: absolute; left: 0; top: 0; }
  /* Tools: two 628 x 446 tiles, 24px apart, no section padding (Figma "Tools" row) */
  .lst-tools { padding: 0; }
  .lst-tools .mkt-container.lst-tools-grid { grid-template-columns: 628px 628px; gap: 24px; align-items: start; }
  .lst-tile { height: 446px; padding: 20px; gap: 8px; }
  .lst-tile img { width: 586px; margin-top: 0; }
}
@media (max-width: 759px) {
  .lst-hero { padding-bottom: 0; }
  .lst-offers-pic { border-radius: 16px; }
  .lst-tile { padding: 20px; border-radius: 16px; }
}
`
