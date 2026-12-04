import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { ProductTabs } from '../MarketingTabs'
import { PlatformStart } from './PlatformStart'
import { Shot } from './shots'

const HOUSE_1 = '/marketing/scout-house-1.jpg'
const HOUSE_2 = '/marketing/scout-house-2.jpg'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Figma EASE_IN_AND_OUT is cubic-bezier(0.42, 0, 0.58, 1). Solve x for t with
// Newton steps, then read y.
function easeInOut(x: number) {
  const bez = (t: number, a: number, b: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  let t = x
  for (let i = 0; i < 6; i++) {
    const dx = bez(t, 0.42, 0.58) - x
    const d = 3 * 0.42 * (1 - t) ** 2 + 6 * (0.58 - 0.42) * t * (1 - t) + 3 * (1 - 0.58) * t * t
    if (Math.abs(dx) < 1e-4 || d === 0) break
    t -= dx / d
  }
  return bez(t, 0, 1)
}

// "See how it works" scroll-animates to the features in 600ms ease-in-out,
// as in the Figma prototype. The sticky header is subtracted so the heading
// lands below it.
function scrollToFeatures() {
  const el = document.getElementById('scout-features')
  if (!el) return
  const header = document.querySelector('.mkt-header')
  const offset = header ? header.getBoundingClientRect().height : 0
  const from = window.scrollY
  const to = from + el.getBoundingClientRect().top - offset
  if (prefersReducedMotion()) {
    window.scrollTo(0, to)
    return
  }
  const start = performance.now()
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / 600)
    window.scrollTo(0, from + (to - from) * easeInOut(p))
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// Design-system icons: 24px grid, 1.8px stroke, round caps and joins. Paths
// are the Figma vectors at their offsets inside the 24px frame.
const ICONS: Record<string, [number, number, string][]> = {
  compass: [[3, 3, 'M18 9A9 9 0 1 1 0 9a9 9 0 0 1 18 0z'], [8.5, 8.5, 'M7 0 5 5 0 7l2-5 5-2z']],
  arrowUpRight: [[7, 7, 'M0 10 10 0M10 0H1M10 0v9']],
  arrow: [[5, 6, 'M0 6h14M14 6 8 0M14 6l-6 6']],
  lock: [[6, 5, 'M3 6V3a3 3 0 0 1 6 0v3M0 6h12v9H0z']],
  bell: [[4, 5, 'M6 16h4M2 11V6a6 6 0 0 1 12 0v5l2 2H0l2-2z']],
  search: [[4, 4, 'M14 7A7 7 0 1 1 0 7a7 7 0 0 1 14 0z'], [16, 16, 'M4 4 0 0']],
  sidebar: [[4, 5, 'M5 0v14M0 0h16v14H0z']],
  upDown: [[8, 6, 'M0 4 4 0l4 4M0 8l4 4 4-4']],
  dashboard: [[4, 4, 'M0 9h6V0H0zM10 16h6V7h-6zM0 16h6v-3H0zM10 3h6V0h-6z']],
  roadMap: [[5, 4, 'M0 17V0h11L9 4l2 4H0']],
  home: [[3, 4, 'M0 7 9 0l9 7v9a1 1 0 0 1-1 1h-5v-6H6v6H1a1 1 0 0 1-1-1V7z']],
  document: [[5, 3, 'M9 0H1a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V5M9 0l5 5M9 0v5h5M4 10h6M4 14h4']],
  key: [[4, 11, 'M8 4a4 4 0 1 1-8 0 4 4 0 0 1 8 0z'], [11, 3, 'M0 9 9 0M5 4l3 3']],
  user: [[8, 4, 'M8 4a4 4 0 1 1-8 0 4 4 0 0 1 8 0z'], [4, 13, 'M0 8a8 8 0 0 1 16 0']],
  gauge: [[3, 4.88, 'M1 13.12A9 9 0 1 1 17 13.12M9 8.12l4-5']],
  heart: [[5, 6.05, 'M7 13.95S0 9.55 0 3.95A3.9 3.9 0 0 1 7 1.35a3.9 3.9 0 0 1 7 2.6c0 5.6-7 10-7 10z']],
  users: [[5.5, 4.5, 'M7 3.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z'], [2.5, 4.5, 'M0 15.5a6.5 6.5 0 0 1 13 0M13.5 0a3.5 3.5 0 0 1 0 7M15 9.5a6.5 6.5 0 0 1 4 6']],
  clock: [[3, 3, 'M18 9A9 9 0 1 1 0 9a9 9 0 0 1 18 0z'], [12, 7, 'M0 0v5l3 2']],
  help: [[3, 3, 'M18 9A9 9 0 1 1 0 9a9 9 0 0 1 18 0z'], [9.5, 7.01, 'M0 2.49a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M2.5 9.99v.01']],
  menu: [[4, 7, 'M0 0h16M0 5h16M0 10h16']],
  more: [[12, 6, 'M0 0v.01M0 6v.01M0 12v.01']],
  chevronDown: [[6, 9, 'M0 0l6 6 6-6']],
  bed: [[3, 6, 'M0 9h18M3 4V1a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3M0 14V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8']],
  bath: [[4, 4, 'M2 8V2a2 2 0 0 1 4 0M3 15l-1 2M13 15l1 2M0 8h16v3a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V8z']],
  area: [[4, 4, 'M0 5h3M0 10h3M5 16v-3M10 16v-3M0 0h16v16H0z']],
  plus: [[5, 5, 'M7 0v14M0 7h14']],
  minus: [[5, 12, 'M0 0h14']],
  star: [[4, 4, 'M8 0l2.5 5.2L16 6l-4 3.9 1 5.6-5-2.7-5 2.7 1-5.6L0 6l5.5-.8L8 0z']],
  dollar: [[7.5, 3, 'M4.5 0v18M9 4.5C9 2.8 7 1.5 4.5 1.5S0 2.8 0 4.5 2 7.5 4.5 8 9 9.3 9 11.5 7 14.5 4.5 14.5 0 13.2 0 11.5']],
  mapPin: [[5, 3, 'M7 18S0 11.8 0 7a7 7 0 0 1 14 0c0 4.8-7 11-7 11z'], [9.5, 7.5, 'M5 2.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z']],
  trendUp: [[3, 7, 'M0 10l6-6 4 4 8-8M18 0h-6M18 0v6']],
  calculator: [[6, 3, 'M3 4h6M3 8h.01M6 8h.01M9 8h.01M3 11h.01M6 11h.01M9 11h.01M3 14h.01M6 14h.01M9 14h.01M0 0h12v18H0z']],
  chat: [[4, 5, 'M0 0h16v11H5l-5 4V0z']],
  calendar: [[4, 3, 'M0 7h16M4 0v4M12 0v4M0 3h16v14H0z']],
  barChart: [[2, 4, 'M2 16V6M8 16V0M14 16V9M20 16H0']],
}

function Icon({ name, size = 20 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg
      className="sc-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name].map(([x, y, d], i) => (
        <path key={i} transform={`translate(${x} ${y})`} d={d} />
      ))}
    </svg>
  )
}

export default function ScoutPage() {
  return (
    <MarketingLayout>
      <ProductTabs active="scout" />
      <div className="sc">
        <section className="sc-hero">
          <div className="mkt-container sc-hero-copy">
            <p className="sc-eyebrow">
              <Icon name="compass" size={16} />
              Scout, for buyers and investors
            </p>
            <h1 className="sc-h1">
              <span className="sc-h1-desk">Know the numbers. Find a home.</span>
              <span className="sc-h1-phone">Find a home. Know the numbers.</span>
            </h1>
            <p className="sc-sub">
              Browse live listings, see the true monthly cost of every home, and talk to sellers without giving out your information.
            </p>
            <div className="sc-ctas">
              <Link className="mkt-btn mkt-btn-inverse" to="/signup?role=buy">
                Start searching <Icon name="arrowUpRight" />
              </Link>
              <button type="button" className="mkt-btn mkt-btn-inverse" onClick={scrollToFeatures}>
                See how it works <Icon name="arrow" />
              </button>
            </div>
          </div>
        </section>

        <section className="sc-stage">
          <div className="sc-band" aria-hidden="true" />
          <div className="mkt-container sc-stage-inner">
            <ScoutMock />
          </div>
        </section>

        <section className="sc-section sc-numbers" id="how-scout">
          <div className="mkt-container sc-split">
            <article className="sc-num-card">
              <p className="sc-pin">
                <Icon name="mapPin" size={16} />
                New York, NY
              </p>
              <div className="sc-address">
                <h3>43-12 47th St</h3>
                <p>3 beds, 2 baths, 1,640 sqft</p>
              </div>
              <dl className="sc-stats">
                <div>
                  <dt>Property price</dt>
                  <dd>$545,000</dd>
                </div>
                <div>
                  <dt>Monthly cost</dt>
                  <dd>$3,880</dd>
                </div>
                <div>
                  <dt>Cash to close</dt>
                  <dd>$70,850</dd>
                </div>
                <div>
                  <dt>Loan type</dt>
                  <dd>Conventional</dd>
                </div>
              </dl>
              <div className="sc-rentbuy">
                <p>Rent vs buy</p>
                <strong>Buying wins after year 6</strong>
                <span>A clearer comparison. A more confident choice.</span>
              </div>
              <p className="sc-fine">Illustrative estimates, not financial advice.</p>
            </article>
            <div className="sc-copy">
              <div className="sc-heading">
                <h2 className="sc-h2">Know the numbers. Before you commit.</h2>
                <p className="sc-sub">
                  Go beyond the asking price. Every home shows what it really costs to own.
                </p>
              </div>
              <ul className="sc-points">
                <li>
                  <span className="sc-tile"><Icon name="calculator" /></span>
                  <div>
                    <strong>The full monthly cost</strong>
                    <span>Tax, insurance and HOA, not just the mortgage.</span>
                  </div>
                </li>
                <li>
                  <span className="sc-tile"><Icon name="trendUp" /></span>
                  <div>
                    <strong>Cash to close</strong>
                    <span>What you need on day one, for every home.</span>
                  </div>
                </li>
                <li>
                  <span className="sc-tile"><Icon name="home" /></span>
                  <div>
                    <strong>Rent or buy</strong>
                    <span>See which path wins, and when.</span>
                  </div>
                </li>
              </ul>
              <Link className="mkt-btn mkt-btn-primary sc-cta" to="/analyzer">
                Try the Analyzer <Icon name="arrowUpRight" />
              </Link>
            </div>
          </div>
        </section>

        <section className="sc-section sc-features" id="scout-features">
          <div className="mkt-container">
            <div className="sc-heading sc-features-head">
              <h2 className="sc-h2">Everything you get with Scout</h2>
              <p className="sc-sub">The tools you need to go from browsing to keys, in one place.</p>
            </div>
            <div className="sc-row1">
              <article className="sc-feature">
                <h3>Map and list search</h3>
                <p><span className="sc-desk-only">A new view of what’s out there. </span>Draw your area, filter by what matters.</p>
                <img className="sc-visual sc-pic" src="/marketing/scout-map.webp" alt="" width={798} height={322} />
              </article>
              <article className="sc-feature">
                <h3>Saved searches and alerts</h3>
                <p>Your next home. Never missed.</p>
                <ul className="sc-visual sc-alerts">
                  <li className="is-unread">
                    <span className="sc-round"><Icon name="calendar" size={18} /></span>
                    <div>
                      <strong>Showing confirmed for Sat, Oct 10 at 11:00 AM</strong>
                      <span>412 7th Ave · 2 hours ago</span>
                    </div>
                    <i aria-hidden="true" />
                  </li>
                  <li>
                    <span className="sc-round"><Icon name="calendar" size={18} /></span>
                    <div>
                      <strong>Showing confirmed for Sat, Oct 10 at 11:00 AM</strong>
                      <span>412 7th Ave · 2 hours ago</span>
                    </div>
                  </li>
                  <li>
                    <span className="sc-round"><Icon name="calendar" size={18} /></span>
                    <div>
                      <strong>Showing confirmed for Sat, Oct 10 at 11:00 AM</strong>
                      <span>412 7th Ave · 2 hours ago</span>
                    </div>
                  </li>
                </ul>
              </article>
            </div>
            <div className="sc-row2">
              <article className="sc-feature sc-tool">
                <h3>Affordability check</h3>
                <p>See what you can afford before you tour.</p>
                <img className="sc-visual sc-pic" src="/marketing/scout-afford.webp" alt="" width={361} height={262} />
              </article>
              <article className="sc-feature sc-tool">
                <h3>In-app messaging</h3>
                <p>From a question to a connection.</p>
                <div className="sc-visual sc-center">
                  <div className="sc-thread">
                    <div className="sc-msg">
                      <p>Saturday at 11 works. The side gate will be open.</p>
                      <span>Seller of 412 7th Ave · 9:44 AM</span>
                    </div>
                    <div className="sc-msg is-you">
                      <p>Could we see it Saturday morning instead?</p>
                      <span>You · 9:41 AM</span>
                    </div>
                  </div>
                </div>
              </article>
              <article className="sc-feature sc-tool">
                <h3>Privacy controls</h3>
                <p>Your search stays yours. Sellers see an alias.</p>
                <img className="sc-visual sc-pic" src="/marketing/scout-privacy.webp" alt="" width={361} height={262} />
              </article>
            </div>
            <article className="sc-market">
              <div className="sc-market-copy">
                <span className="sc-market-icon"><Icon name="barChart" size={22} /></span>
                <h3>Market dashboard</h3>
                <p>See prices, how fast homes sell and how many are for sale in every area you search.</p>
              </div>
              <ul>
                <li>
                  <span>Median price</span>
                  <div>
                    <strong>$545,000</strong>
                    <em className="is-accent">Typical</em>
                  </div>
                  <small>Sunnyside, last 90 days</small>
                </li>
                <li>
                  <span>Days on market</span>
                  <div>
                    <strong>21 days</strong>
                    <em className="is-warn">Fast</em>
                  </div>
                  <small>Faster than the city</small>
                </li>
                <li>
                  <span>Price trend</span>
                  <div>
                    <strong>+2.1%</strong>
                    <em className="is-good">Steady</em>
                  </div>
                  <small>Over the last 12 months</small>
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section className="sc-quote">
          <blockquote className="mkt-container">
            <span className="sc-quote-mark" aria-hidden="true">“</span>
            <p>I browsed for three weeks before anyone had my information. When I finally reached out, it was on my terms.</p>
            <footer>
              <img className="sc-quote-photo" src="/marketing/scout-hero.jpg" alt="" width={48} height={48} />
              <div>
                <strong>Dana Ruiz</strong>
                <small>Buyer, New York NY</small>
              </div>
            </footer>
          </blockquote>
        </section>
      </div>

      <PlatformStart here="scout" />
      <section className="sc-ready">
        <div className="mkt-container">
          <div className="sc-ready-inner">
            <div>
              <h2>Ready when you are.</h2>
              <p>Search for free. Share your information only when you are ready.</p>
            </div>
            <Link className="mkt-btn sc-ready-btn" to="/signup?role=buy">
              Start searching <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </section>
      <style>{css}</style>
    </MarketingLayout>
  )
}

const NAV: { icon: keyof typeof ICONS; label: string; count?: string; on?: boolean; group?: string; gap?: boolean }[] = [
  { icon: 'dashboard', label: 'Dashboard', group: 'Menu' },
  { icon: 'roadMap', label: 'Road map', count: '6/14' },
  { icon: 'home', label: 'House match', count: '5', on: true },
  { icon: 'document', label: 'Showings and offers' },
  { icon: 'key', label: 'Closing' },
  { icon: 'user', label: 'Agent' },
  { icon: 'gauge', label: 'Financial health' },
  { icon: 'heart', label: 'What you want', group: 'Your search' },
  { icon: 'users', label: 'How you buy' },
  { icon: 'clock', label: 'Timeline' },
  { icon: 'help', label: 'Help at any stage', gap: true },
  { icon: 'menu', label: 'All screens' },
]

function ScoutMock() {
  return (
    <div className="sc-mock" aria-hidden="true">
      {/* Desktop and tablet: the Figma House match screen, exported at 2x. */}
      <img className="sc-shot" src="/marketing/scout-window.webp" alt="" width={1280} height={740} />
      <div className="sc-window">
        <div className="sc-chrome">
          <div className="sc-dots"><i /><i /><i /></div>
          <div className="sc-url">
            <Icon name="lock" size={12} />
            <span>throuly.com/scout/house-match</span>
          </div>
          <div className="sc-dots-spacer" />
        </div>
        <div className="sc-app">
          <aside className="sc-nav">
            <div className="sc-brand">
              <strong>throuly</strong>
              <Icon name="sidebar" size={18} />
            </div>
            <div className="sc-place">
              <span className="sc-badge">PO</span>
              <div>
                <b>New York, NY</b>
                <span>Buy with throuly</span>
              </div>
              <Icon name="upDown" size={16} />
            </div>
            {NAV.map((n) => (
              <div key={n.label} className="sc-nav-group">
                {n.group ? <p className="sc-nav-label">{n.group}</p> : null}
                {n.gap ? <div className="sc-nav-gap" /> : null}
                <span className={`sc-nav-item${n.on ? ' is-on' : ''}`}>
                  <Icon name={n.icon} />
                  <em>{n.label}</em>
                  {n.count ? <b>{n.count}</b> : null}
                </span>
              </div>
            ))}
            <div className="sc-account">
              <span className="sc-avatar">JE</span>
              <div>
                <b>Jordan Ellis</b>
                <span>Buyer 7Q4K to sellers</span>
              </div>
              <Icon name="more" size={16} />
            </div>
          </aside>
          <div className="sc-main">
            <div className="sc-topbar">
              <div className="sc-crumbs">
                <span>Houses</span>
                <i>/</i>
                <b>House match</b>
              </div>
              <div className="sc-tools">
                <span className="sc-search">
                  <Icon name="search" size={16} />
                  <em>Search houses and screens</em>
                  <kbd>Ctrl K</kbd>
                </span>
                <span className="sc-bell"><Icon name="bell" size={16} /></span>
                <span className="sc-me">
                  <Icon name="lock" size={16} />
                  Buyer 7Q4K
                </span>
              </div>
            </div>
            <div className="sc-inner">
              <div className="sc-mtop">
                <b>House match</b>
                <span>14 homes</span>
              </div>
              <div className="sc-mfilters">
                <span className="is-on">Up to $600K</span>
                <span className="is-on">3+ beds</span>
                <span>Saved</span>
              </div>
              <div className="sc-filters">
                <span className="sc-pill">New York <Icon name="chevronDown" size={16} /></span>
                <span className="sc-pill is-on">Up to $600K <Icon name="chevronDown" size={16} /></span>
                <span className="sc-pill is-on">3+ beds <Icon name="chevronDown" size={16} /></span>
                <span className="sc-pill">Any baths <Icon name="chevronDown" size={16} /></span>
                <span className="sc-pill">Saved · 1 <Icon name="heart" size={16} /></span>
                <span className="sc-filters-end">
                  <span className="sc-count">14 homes</span>
                  <span className="sc-pill">Best match <Icon name="chevronDown" size={16} /></span>
                </span>
              </div>
              <div className="sc-results">
                <Listing
                  photo={HOUSE_1}
                  price="$545,000"
                  month="$3,880/mo"
                  address="43-12 47th St"
                  area="Sunnyside, Queens"
                />
                <Listing
                  photo={HOUSE_2}
                  price="$612,000"
                  month="$4,310/mo"
                  address="412 7th Ave"
                  area="Park Slope, Brooklyn"
                />
                <div className="sc-map">
                  <i className="sc-park" />
                  <i className="sc-river" />
                  <span className="sc-mpin" style={{ left: '42%', top: '21.8%' }}>$545K</span>
                  <span className="sc-mpin is-dark" style={{ left: '50%', top: '41.7%' }}>$612K</span>
                  <span className="sc-mpin" style={{ left: '62%', top: '16.3%' }}>$489K</span>
                  <span className="sc-mpin is-match" style={{ left: '30%', top: '65.3%' }}>$530K</span>
                  <span className="sc-mpin" style={{ left: '70%', top: '78%' }}>$575K</span>
                  <span className="sc-mpin is-cluster" style={{ left: '18%', top: '85.3%' }}>12</span>
                  <span className="sc-area">Park Slope</span>
                  <span className="sc-zoom">
                    <Icon name="plus" size={18} />
                    <Icon name="minus" size={18} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="sc-callout sc-callout-a">
        <span className="sc-callout-icon"><Icon name="star" size={18} /></span>
        <div>
          <strong>Perfect match</strong>
          <p>Fits your budget and your list</p>
        </div>
      </div>
      <div className="sc-callout sc-callout-b">
        <span className="sc-callout-icon"><Icon name="lock" size={18} /></span>
        <div>
          <strong>Your information stays yours</strong>
          <p>Sellers reach you inside throuly</p>
        </div>
      </div>
      <div className="sc-callout sc-callout-c">
        <span className="sc-callout-icon is-good"><Icon name="dollar" size={18} /></span>
        <div>
          <strong>$3,880 a month, all in</strong>
          <p>Tax, insurance and HOA included</p>
        </div>
      </div>
    </div>
  )
}

function Listing({
  photo,
  price,
  month,
  address,
  area,
}: {
  photo: string
  price: string
  month: string
  address: string
  area: string
}) {
  return (
    <article className="sc-listing">
      <div className="sc-photo">
        <Shot src={photo} alt="" />
        <span className="sc-fit"><i />Perfect match</span>
        <span className="sc-save"><Icon name="heart" size={18} /></span>
        <span className="sc-on">On throuly</span>
      </div>
      <div className="sc-listing-body">
        <div className="sc-summary">
          <div className="sc-price">
            <b>{price}</b>
            <em>{month}</em>
          </div>
          <div className="sc-addr">{address}</div>
          <div className="sc-area-name">{area}</div>
        </div>
        <div className="sc-facts">
          <span><Icon name="bed" size={16} />3 beds</span>
          <span><Icon name="bath" size={16} />2 baths</span>
          <span><Icon name="area" size={16} />1,640 sqft</span>
        </div>
        <div className="sc-loan">
          <div><span>Loan type</span><b>Conventional</b></div>
          <div><span>Cash needed</span><b>$70,850</b></div>
        </div>
        <div className="sc-actions">
          <button type="button" className="sc-btn-sm is-ghost" tabIndex={-1}>View home</button>
        </div>
      </div>
    </article>
  )
}

const css = `
.sc { --ink: #000929; --muted: #5f647c; --faint: #6e7698; --line: #e5e6ea; --strong: #c5c8d5; --lav: #efedfb; --purple: #5b4bc4; --accent: #3f3399; --deep: #2a2470; --good: #1d8a4c; --subtle: #f7f7fc; --grey: #f6f7fa; color: var(--ink); }
.sc *, .sc *::before, .sc *::after { box-sizing: border-box; }
.sc p, .sc h1, .sc h2, .sc h3, .sc dl, .sc dd, .sc ul, .sc blockquote { margin: 0; }
.sc ul { list-style: none; padding: 0; }
.sc-icon { display: block; flex: none; }

/* Type, from the Figma text styles */
.sc-h1-phone { display: none; }
.sc-h1 { font-size: 40px; line-height: 48px; letter-spacing: -1.5px; font-weight: 600; color: var(--ink); }
.sc-h2 { font-size: 32px; line-height: 40px; letter-spacing: -1px; font-weight: 600; color: var(--ink); }
.sc-sub { font-size: 16px; line-height: 24px; letter-spacing: -0.1px; color: var(--muted); }
.sc-heading { display: grid; gap: 16px; }

/* Hero */
.sc-hero { background: linear-gradient(rgba(0, 9, 41, 0.78), rgba(0, 9, 41, 0.78)), url('/marketing/scout-hero.jpg') center / cover no-repeat, var(--ink); padding: 64px 0; text-align: center; }
.sc-hero .sc-h1, .sc-hero .sc-sub { color: #fff; }
.mkt-root .sc-hero .mkt-btn-inverse, .mkt-root .sc-hero .mkt-btn-inverse:hover { background: #fff; color: var(--ink); -webkit-text-fill-color: var(--ink); border: 0; }
.mkt-root .sc-hero .mkt-btn-inverse:hover { background: #edeef2; }
.sc-hero-copy { display: flex; flex-direction: column; align-items: center; gap: 28px; }
.sc-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; background: #fff; border: 1px solid var(--line); border-radius: 999px; color: var(--accent); font-size: 14px; line-height: 20px; font-weight: 600; }
.sc-eyebrow .sc-icon { color: var(--purple); }
.sc-hero .sc-eyebrow { background: rgba(255, 255, 255, 0.12); border-color: transparent; color: #fff; font-size: 16px; }
.sc-hero .sc-eyebrow .sc-icon { color: #fff; }
.sc-shot { display: none; }
@media (min-width: 760px) {
  .sc-shot { position: relative; z-index: 1; display: block; width: 100%; height: auto; border: 1px solid #e5e6ea; border-radius: 24px; box-shadow: 0 24px 48px -24px rgba(0, 9, 41, 0.5); }
  .sc-mock > .sc-window { display: none; }
}
.sc-hero .sc-h1 { max-width: 1040px; }
.sc-hero .sc-sub { max-width: 1040px; margin-top: -4px; }
.sc-ctas { display: flex; flex-direction: column; gap: 12px; width: 100%; }
.sc-ctas .mkt-btn { width: 100%; white-space: normal; }
.sc .mkt-btn .sc-icon { width: 20px; height: 20px; }
.mkt-root .sc a.mkt-btn-primary, .mkt-root .sc a.mkt-btn-primary:hover, .mkt-root .sc a.mkt-btn-primary:focus { color: #fff; }

/* Dashboard stage: a lavender band behind the top of the window */
.sc-stage { position: relative; background: #fff; padding-bottom: 40px; }
.sc-band { position: absolute; left: 0; right: 0; top: 0; height: 50%; background: var(--lav); }
.sc-stage-inner { position: relative; }
.sc-mock { position: relative; max-width: 1280px; margin: 0 auto; }
.sc-window { position: relative; z-index: 1; overflow: hidden; background: #fff; border: 1px solid var(--line); border-radius: 24px; box-shadow: 0 24px 48px -24px rgba(0, 9, 41, 0.5); }
.sc-chrome { display: flex; align-items: center; height: 44px; padding: 0 16px; background: var(--grey); border-bottom: 1px solid var(--line); }
.sc-dots { display: flex; gap: 6px; width: 60px; flex: none; }
.sc-dots i { width: 10px; height: 10px; border-radius: 50%; background: var(--strong); }
.sc-dots-spacer { width: 60px; flex: none; }
.sc-url { display: flex; align-items: center; gap: 6px; min-width: 0; margin: 0 auto; padding: 4px 16px; background: #fff; border: 1px solid var(--line); border-radius: 999px; color: var(--faint); font-size: 12px; line-height: 16px; font-weight: 500; }
.sc-url span { color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sc-app { display: flex; height: 560px; overflow: hidden; background: var(--subtle); }

.sc-nav { display: none; flex: none; flex-direction: column; gap: 2px; width: 272px; padding: 16px 12px; background: var(--ink); border-radius: 24px; color: var(--strong); box-shadow: 0 24px 48px -24px rgba(0, 9, 41, 0.5); }
.sc-nav > *, .sc-nav-label { flex: none; }
.sc-brand { display: flex; align-items: center; justify-content: space-between; padding: 0 8px 12px; }
.sc-brand strong { font-family: var(--mkt-serif); font-size: 24px; line-height: 32px; letter-spacing: -0.5px; font-weight: 600; color: #fff; }
.sc-place, .sc-account { display: flex; align-items: center; gap: 12px; padding: 12px; background: #0a1536; border-radius: 16px; }
.sc-place { border: 1px solid #1b2650; }
.sc-place > div, .sc-account > div { flex: 1; min-width: 0; display: grid; }
.sc-place b, .sc-account b { color: #fff; font-size: 14px; line-height: 20px; font-weight: 500; }
.sc-place span:not(.sc-badge), .sc-account span:not(.sc-avatar) { font-size: 12px; line-height: 16px; }
.sc-badge, .sc-avatar { display: grid; place-items: center; flex: none; width: 32px; height: 32px; background: #fff; color: var(--ink); border-radius: 8px; font-size: 12px; line-height: 16px; font-weight: 500; }
.sc-avatar { border-radius: 999px; }
.sc-account { margin-top: 2px; }
.sc-nav-group { display: contents; }
.sc-nav-label { padding: 16px 12px 6px; font-size: 12px; line-height: 16px; }
.sc-nav-gap { height: 24px; flex: none; }
.sc-nav-item { display: flex; align-items: center; gap: 12px; height: 44px; flex: none; padding: 0 12px; border-radius: 12px; font-size: 14px; line-height: 20px; font-weight: 500; }
.sc-nav-item em { flex: 1; font-style: normal; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sc-nav-item b { font-size: 12px; line-height: 16px; font-weight: 500; }
.sc-nav-item.is-on { background: #fff; color: var(--ink); box-shadow: 0 2px 8px rgba(0, 9, 41, 0.07); }
.sc-nav-item.is-on em { font-weight: 600; }
.sc-nav-item.is-on b { color: var(--accent); }

.sc-main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.sc-topbar { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 64px; flex: none; padding: 0 16px; background: #fff; border-bottom: 1px solid var(--line); }
.sc-crumbs { display: flex; gap: 8px; font-size: 14px; line-height: 20px; color: var(--muted); white-space: nowrap; }
.sc-crumbs i { font-style: normal; color: var(--faint); }
.sc-crumbs b { color: var(--ink); font-weight: 500; }
.sc-crumbs span, .sc-crumbs i { display: none; }
.sc-tools { display: flex; align-items: center; gap: 16px; min-width: 0; }
.sc-search { display: none; align-items: center; gap: 8px; width: 304px; min-width: 0; height: 36px; padding: 0 12px; background: var(--subtle); border: 1px solid var(--line); border-radius: 12px; color: var(--faint); }
.sc-search em { flex: 1; min-width: 0; font-style: normal; font-size: 14px; line-height: 20px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sc-search kbd { padding: 1px 4px; background: #fff; border: 1px solid var(--line); border-radius: 4px; color: var(--muted); font: inherit; font-size: 12px; line-height: 16px; }
.sc-bell { display: grid; place-items: center; width: 36px; height: 36px; flex: none; background: #fff; border: 1px solid var(--line); border-radius: 12px; }
.sc-me { display: flex; align-items: center; gap: 8px; font-size: 14px; line-height: 20px; font-weight: 500; white-space: nowrap; }
.sc-inner { display: flex; flex-direction: column; gap: 16px; min-height: 0; padding: 16px; }
.sc-filters { display: flex; align-items: center; gap: 8px; flex: none; padding: 12px; overflow: hidden; background: #fff; border: 1px solid var(--line); border-radius: 24px; box-shadow: 0 1px 2px rgba(16, 20, 64, 0.04), 0 12px 32px -16px rgba(16, 20, 64, 0.07); }
.sc-pill { display: inline-flex; align-items: center; gap: 8px; flex: none; height: 40px; padding: 0 16px; background: #fff; border: 1.5px solid var(--line); border-radius: 999px; font-size: 14px; line-height: 20px; font-weight: 500; white-space: nowrap; }
.sc-pill.is-on { background: var(--lav); border-color: var(--purple); color: var(--deep); }
.sc-pill.is-on .sc-icon { color: var(--purple); }
.sc-filters-end { display: none; align-items: center; gap: 8px; margin-left: auto; flex: none; }
.sc-count { color: var(--muted); font-size: 14px; line-height: 20px; white-space: nowrap; }
.sc-results { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; min-height: 0; }
.sc-results > .sc-listing:nth-child(2), .sc-map { display: none; }

.sc-listing { padding: 8px; background: #fff; border: 1px solid var(--line); border-radius: 24px; box-shadow: 0 1px 2px rgba(16, 20, 64, 0.04), 0 12px 32px -16px rgba(16, 20, 64, 0.07); min-width: 0; }
.sc-photo { position: relative; height: 208px; overflow: hidden; border-radius: 16px; background: #e7eef6; }
.sc-photo img, .sc-photo .mkt-shot { width: 100%; height: 100%; object-fit: cover; }
.sc-fit, .sc-on { position: absolute; display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 8px; border-radius: 999px; font-size: 12px; line-height: 16px; font-weight: 500; }
.sc-fit { left: 12px; top: 12px; background: #fff; color: var(--good); box-shadow: 0 2px 8px rgba(0, 9, 41, 0.07); }
.sc-fit i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.sc-on { left: 12px; bottom: 12px; background: var(--ink); color: #fff; }
.sc-save { position: absolute; right: 12px; top: 12px; display: grid; place-items: center; width: 36px; height: 36px; background: #fff; border-radius: 999px; box-shadow: 0 2px 8px rgba(0, 9, 41, 0.07); }
.sc-listing-body { display: flex; flex-direction: column; gap: 16px; padding: 16px 12px 8px; }
.sc-summary { display: grid; gap: 4px; }
.sc-price { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.sc-price b { font-size: 24px; line-height: 32px; letter-spacing: -0.5px; font-weight: 600; }
.sc-price em { padding: 4px 8px; background: var(--lav); border-radius: 999px; color: var(--accent); font-style: normal; font-size: 14px; line-height: 20px; font-weight: 600; }
.sc-addr { font-size: 16px; line-height: 24px; font-weight: 500; }
.sc-area-name { color: var(--muted); font-size: 14px; line-height: 20px; }
.sc-facts { display: flex; flex-wrap: wrap; gap: 8px 16px; padding-top: 16px; border-top: 1px solid var(--line); }
.sc-facts span { display: flex; align-items: center; gap: 4px; color: var(--muted); font-size: 14px; line-height: 20px; white-space: nowrap; }
.sc-facts .sc-icon { color: var(--purple); }
.sc-loan { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.sc-loan div { display: grid; padding: 12px; background: var(--subtle); border-radius: 12px; min-width: 0; }
.sc-loan span { color: var(--muted); font-size: 12px; line-height: 16px; }
.sc-loan b { font-size: 14px; line-height: 20px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sc-actions { display: grid; gap: 8px; }
/* Figma small buttons: hover smart-animates in 150ms ease-out */
.sc-btn-sm { height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid transparent; font: inherit; font-size: 14px; line-height: 20px; font-weight: 500; cursor: pointer; transition: background 150ms ease-out, border-color 150ms ease-out, box-shadow 150ms ease-out; }
.sc-btn-sm.is-ghost { background: #fff; border-color: var(--strong); color: var(--ink); }
@media (hover: hover) and (pointer: fine) {
  .sc-btn-sm.is-ghost:hover { background: var(--grey); border-color: var(--ink); }
}

.sc-map { position: relative; overflow: hidden; border-radius: 16px; background-color: var(--grey);
  background-image: repeating-linear-gradient(180deg, transparent 0 50px, #fff 50px 58px, transparent 58px 90px), linear-gradient(90deg, transparent 31.5%, #fff 31.5% 34.3%, transparent 34.3% 48.6%, #fff 48.6% 51.4%, transparent 51.4% 65.7%, #fff 65.7% 68.5%, transparent 68.5% 82.9%, #fff 82.9% 85.7%, transparent 85.7%); }
.sc-park { position: absolute; left: 40.5%; top: 300px; width: 49%; height: 110px; background: #e5f6ea; border-radius: 12px; }
.sc-river { position: absolute; left: 14%; top: -60px; width: 60px; height: 700px; background: #eff8ff; transform: rotate(12deg); transform-origin: 0 0; }
.sc-area { position: absolute; left: 45%; top: 49%; color: var(--faint); font-size: 12px; line-height: 16px; font-weight: 500; white-space: nowrap; }
.sc-zoom { position: absolute; right: 16px; top: 16px; display: grid; background: #fff; border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 1px 3px rgba(0, 9, 41, 0.08), 0 1px 2px -1px rgba(0, 9, 41, 0.06); }
.sc-zoom .sc-icon { margin: 9px; }
.sc-mpin { position: absolute; display: inline-grid; place-items: center; padding: 4px 8px; background: #fff; border: 1px solid var(--line); border-radius: 999px; color: var(--ink); font-style: normal; font-size: 12px; line-height: 16px; font-weight: 600; white-space: nowrap; box-shadow: 0 1px 3px rgba(0, 9, 41, 0.08), 0 1px 2px -1px rgba(0, 9, 41, 0.06); }
.sc-mpin.is-dark { background: var(--ink); border-color: var(--ink); color: #fff; }
.sc-mpin.is-match { background: var(--purple); border-color: var(--purple); color: #fff; }
.sc-mpin.is-cluster { width: 40px; height: 40px; padding: 0; background: var(--ink); border: 4px solid #fff; color: #fff; }

/* Floating callouts bob between the Up and Down variants: 8px, 1.6s
   smart animate, ease-in-out, back and forth forever. */
.sc-callout { position: relative; z-index: 2; display: flex; align-items: center; gap: 12px; width: max-content; max-width: 100%; padding: 12px; background: #fff; border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 12px 24px -4px rgba(0, 9, 41, 0.1), 0 4px 8px -2px rgba(0, 9, 41, 0.04); animation: sc-bob 1.6s cubic-bezier(0.42, 0, 0.58, 1) infinite alternate; }
.sc-callout strong { display: block; font-size: 14px; line-height: 20px; font-weight: 600; }
.sc-callout p { margin-top: 2px; color: var(--muted); font-size: 12px; line-height: 16px; }
.sc-callout-icon { display: grid; place-items: center; flex: none; width: 36px; height: 36px; background: var(--lav); border-radius: 8px; color: var(--purple); }
.sc-callout-icon .sc-icon { stroke-width: 1.35; }
.sc-callout-icon.is-good { background: #e5f6ea; color: var(--good); }
.sc-callout-b { animation-delay: -1.6s; }
@keyframes sc-bob { from { transform: translateY(0); } to { transform: translateY(8px); } }
/* Phones: the callouts stack under the window, overlapping its edge */
.sc-callout-a { margin-top: -32px; margin-left: 8px; }
.sc-callout-b { margin: 8px 8px 0 auto; }
.sc-callout-c { margin: 8px 0 0 8px; }

/* Numbers */
.sc-section { padding: 64px 0; }
.sc-numbers { background: #fff; }
.sc-split { display: grid; gap: 40px; align-items: center; }
.sc-split > * { min-width: 0; }
.sc-copy { order: -1; display: flex; flex-direction: column; align-items: flex-start; gap: 32px; }
.sc-num-card { display: flex; flex-direction: column; gap: 24px; padding: 24px; background: #fff; border: 1px solid var(--line); border-radius: 24px; box-shadow: 0 24px 48px -24px rgba(0, 9, 41, 0.5); }
.sc-pin { display: flex; align-items: center; gap: 4px; color: var(--muted); font-size: 14px; line-height: 20px; font-weight: 500; }
.sc-pin .sc-icon { color: var(--faint); }
.sc-address { display: grid; gap: 4px; }
.sc-address h3 { font-size: 24px; line-height: 32px; letter-spacing: -0.5px; font-weight: 600; }
.sc-address p { color: var(--muted); font-size: 14px; line-height: 20px; }
.sc-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.sc-stats div { display: grid; gap: 4px; min-width: 0; }
.sc-stats dt { color: var(--muted); font-size: 14px; line-height: 20px; }
.sc-stats dd { display: flex; align-items: center; gap: 8px; font-size: 24px; line-height: 32px; letter-spacing: -0.5px; font-weight: 600; }
.sc-rentbuy { display: grid; gap: 4px; padding: 20px; background: #f6f7fa; border-radius: 12px; }
.sc-rentbuy p { color: #000929; font-size: 12px; line-height: 16px; font-weight: 600; }
.sc-rentbuy strong { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; font-weight: 600; }
.sc-rentbuy span { color: var(--muted); font-size: 14px; line-height: 20px; }
.sc-fine { color: var(--faint); font-size: 12px; line-height: 16px; }
.sc-points { display: grid; gap: 24px; }
.sc-points li { display: flex; gap: 16px; }
.sc-points div { display: grid; gap: 4px; }
.sc-points strong { font-size: 18px; line-height: 26px; letter-spacing: -0.2px; font-weight: 600; }
.sc-points span:not(.sc-tile) { color: var(--muted); font-size: 16px; line-height: 24px; }
.sc-tile { display: grid; place-items: center; flex: none; width: 44px; height: 44px; background: var(--lav); border-radius: 8px; color: var(--purple); }
.sc .sc-cta { width: 100%; }

/* Features */
.sc-features { background: var(--subtle); }
.sc-features-head { max-width: 760px; margin-bottom: 32px; }
.sc-row1, .sc-row2 { display: grid; gap: 16px; margin-bottom: 16px; }
.sc-feature { display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 24px; background: #fff; border: 1px solid var(--line); border-radius: 24px; }
.sc-feature h3 { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; font-weight: 600; }
.sc-feature > p { color: var(--muted); font-size: 16px; line-height: 24px; }
.sc-visual { flex: 1; position: relative; min-height: 246px; margin-top: 8px; padding: 24px; background: var(--lav); border-radius: 16px; }
.sc-center { display: flex; align-items: center; justify-content: center; }
.sc-minimap { min-height: 260px; overflow: hidden; padding: 0;
  background-image: repeating-linear-gradient(180deg, transparent 0 30px, #fff 30px 38px, transparent 38px 70px), repeating-linear-gradient(90deg, transparent 0 60px, #fff 60px 68px, transparent 68px 130px); }
.sc-minimap .sc-mpin:nth-child(1) { left: 11.5%; top: 13%; }
.sc-minimap .sc-mpin:nth-child(2) { left: 66.5%; top: 19.6%; }
.sc-minimap .sc-mpin:nth-child(3) { left: 42.2%; top: 36%; }
.sc-minimap .sc-mpin:nth-child(4) { left: 28.1%; top: 62%; }
.sc-minimap .sc-mpin:nth-child(5) { left: 78%; top: 58.8%; }
.sc-minimap .sc-mpin:nth-child(6) { left: 57.5%; top: 72%; }
.sc-alerts { display: flex; flex-direction: column; gap: 12px; }
.sc-alerts li { position: relative; display: flex; gap: 12px; padding: 12px 28px 12px 12px; border-radius: 12px; }
.sc-alerts li.is-unread { background: var(--grey); }
.sc-alerts li > i { position: absolute; right: 12px; top: 12px; width: 8px; height: 8px; border-radius: 50%; background: var(--purple); }
.sc-alerts div { display: grid; gap: 4px; min-width: 0; }
.sc-alerts strong { font-size: 14px; line-height: 20px; font-weight: 500; }
.sc-alerts span:not(.sc-round) { color: var(--muted); font-size: 12px; line-height: 16px; }
.sc-round { display: grid; place-items: center; flex: none; width: 36px; height: 36px; background: var(--lav); border-radius: 999px; color: var(--purple); }
.sc-meter { display: grid; gap: 8px; width: 100%; }
.sc-meter-top { display: flex; align-items: flex-end; justify-content: space-between; }
.sc-meter-top span { font-size: 14px; line-height: 20px; font-weight: 500; }
.sc-meter-top strong { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; font-weight: 600; }
.sc-track { position: relative; height: 8px; background: #edeef2; border-radius: 999px; }
.sc-track i { position: absolute; left: 0; top: 0; bottom: 0; width: 64%; background: var(--purple); border-radius: inherit; }
.sc-meter p { color: var(--muted); font-size: 12px; line-height: 16px; }
.sc-thread { display: grid; gap: 12px; width: 100%; }
.sc-msg { display: grid; gap: 4px; justify-items: start; }
.sc-msg p { padding: 12px 16px; background: #fff; border: 1px solid var(--line); border-radius: 16px 16px 16px 4px; font-size: 14px; line-height: 20px; }
.sc-msg span { color: var(--faint); font-size: 12px; line-height: 16px; }
.sc-msg.is-you { justify-items: end; }
.sc-msg.is-you p { background: var(--ink); border-color: var(--ink); color: #fff; border-radius: 16px 16px 4px 16px; }
.sc-alias { display: grid; gap: 12px; width: 100%; max-width: 320px; padding: 24px; background: var(--purple); border-radius: 24px; color: #fff; box-shadow: 0 1px 2px rgba(16, 20, 64, 0.04), 0 12px 32px -16px rgba(16, 20, 64, 0.07); }
.sc-alias-head { display: flex; align-items: center; justify-content: space-between; }
.sc-alias-head p { font-size: 12px; line-height: 16px; letter-spacing: 1.2px; font-weight: 500; text-transform: uppercase; }
.sc-alias strong { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; }
.sc-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.sc-chips span { padding: 4px 8px; background: var(--deep); border-radius: 999px; font-size: 12px; line-height: 16px; font-weight: 500; }
.sc-alias small { font-size: 12px; line-height: 16px; }
.sc-market { display: grid; gap: 32px; padding: 24px; background: var(--ink); border-radius: 24px; color: #fff; }
.sc-market-copy { display: flex; flex-direction: column; gap: 12px; }
.sc-market-icon { display: grid; place-items: center; width: 44px; height: 44px; background: var(--purple); border-radius: 8px; }
.sc-market h3 { font-size: 24px; line-height: 32px; letter-spacing: -0.5px; font-weight: 600; }
.sc-market-copy p { color: var(--strong); font-size: 16px; line-height: 24px; }
.sc-market ul { display: grid; gap: 16px; }
.sc-market li { display: grid; gap: 8px; min-width: 0; padding: 24px; background: #fff; border: 1px solid var(--line); border-radius: 16px; color: var(--ink); }
.sc-market li > span { color: var(--muted); font-size: 14px; line-height: 20px; font-weight: 500; }
.sc-market li > div { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 12px; }
.sc-market strong { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; white-space: nowrap; }
.sc-market em { display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 8px; border-radius: 999px; font-style: normal; font-size: 12px; line-height: 16px; font-weight: 500; }
.sc-market em::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.sc-market em.is-accent { background: var(--lav); color: var(--accent); }
.sc-market em.is-accent::before { background: var(--purple); }
.sc-market em.is-warn { background: #fffaeb; color: #a35f00; }
.sc-market em.is-good { background: #e5f6ea; color: var(--good); }
.sc-market small { color: var(--faint); font-size: 14px; line-height: 20px; }

/* Quote */
.sc-quote { background: var(--purple); color: #fff; padding: 72px 0; text-align: center; }
.sc-quote blockquote { display: flex; flex-direction: column; align-items: center; gap: 24px; }
.sc-quote-mark { height: 48px; font-size: 64px; line-height: 72px; letter-spacing: -2.5px; font-weight: 600; }
.sc-quote p { max-width: 980px; font-size: 26px; line-height: 34px; letter-spacing: -0.6px; font-weight: 600; }
.sc-quote footer { display: flex; align-items: center; gap: 12px; text-align: left; }
.sc-quote footer > span { display: grid; place-items: center; width: 48px; height: 48px; background: var(--lav); border-radius: 999px; color: var(--accent); font-size: 16px; line-height: 24px; font-weight: 600; }
.sc-quote footer div { display: grid; gap: 2px; }
.sc-quote strong { font-size: 16px; line-height: 24px; font-weight: 600; }
.sc-quote small { font-size: 14px; line-height: 20px; }

/* Figma's figures plus the investor returns we already showed */
.sc-mtop, .sc-mfilters, .sc-tool-icon { display: none; }

/* Phones: "Scout / Mobile 375". Left-aligned hero with the app card inside
   it, sections at 64px with 20px gutters. */
@media (max-width: 759px) {
  .sc-h1-desk { display: none; }
  .sc-h1-phone { display: inline; }
  /* Phone frame: only the first row of feature tiles carries a picture */
  .sc-market ul, .sc-alerts li:nth-child(n + 2) { display: none; }
  .sc .mkt-container { padding-inline: 20px; }
  .sc-h1 { font-size: clamp(36px, 11.7vw, 44px); line-height: 1.09; letter-spacing: -2.5px; }
  .sc-h2 { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
  .sc-sub { font-size: 16px; line-height: 24px; letter-spacing: 0; }
  .sc-heading { gap: 12px; }
  .sc-hero { padding: 48px 0; text-align: left; }
  .sc-hero-copy { align-items: flex-start; gap: 32px; }
  .sc-hero .sc-sub { margin-top: 0; }
  .sc-stage { background: var(--lav); padding-bottom: 64px; }
  .sc-band { display: none; }
  .sc-mock { display: flex; flex-direction: column; padding-top: 60px; }
  .sc-window { padding: 16px; border-radius: 24px; }
  .sc-chrome, .sc-topbar, .sc-filters { display: none; }
  .sc-app { display: block; height: auto; overflow: visible; background: #fff; }
  .sc-inner { gap: 12px; padding: 0; }
  .sc-mtop { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .sc-mtop b { font-size: 18px; line-height: 26px; font-weight: 600; }
  .sc-mtop span { padding: 4px 8px; background: #edeef2; border-radius: 999px; color: var(--muted); font-size: 12px; line-height: 16px; font-weight: 500; }
  .sc-mfilters { display: flex; gap: 8px; overflow: hidden; }
  .sc-mfilters span { flex: none; padding: 8px 16px; border-radius: 999px; color: var(--muted); font-size: 14px; line-height: 20px; font-weight: 500; white-space: nowrap; }
  .sc-mfilters .is-on { background: var(--ink); color: #fff; }
  .sc-callout { width: 280px; min-height: 72px; box-sizing: border-box; padding: 15px 16px; }
  .sc-callout-a { position: absolute; top: 0; left: 56px; margin: 0; }
  .sc-callout-c { order: 1; margin: 8px 0 0 40px; }
  .sc-callout-b { display: none; }
  .sc-rentbuy span, .sc-desk-only { display: none; }
  .sc-alerts li { padding-block: 20px; }
  .sc-section { padding: 64px 0; }
  .sc-split { display: flex; flex-direction: column; align-items: stretch; gap: 32px; }
  .sc-copy { display: contents; }
  .sc-copy .sc-heading { order: 1; }
  .sc-num-card { order: 2; gap: 20px; padding: 24px; box-shadow: 0 12px 24px -4px rgba(0, 9, 41, 0.1), 0 4px 8px -2px rgba(0, 9, 41, 0.04); }
  .sc-points { order: 3; gap: 20px; }
  .sc .sc-cta { order: 4; }
  .sc-address h3 { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  .sc-stats { gap: 16px; }
  .sc-facts { column-gap: 12px; }
  .sc-stats dt { font-size: 12px; line-height: 16px; }
  .sc-stats dd { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  .sc-stats dd .sc-icon { width: 16px; height: 16px; }
  .sc-rentbuy { padding: 16px; }
  .sc-rentbuy strong { font-size: 18px; line-height: 26px; letter-spacing: -0.2px; }
  .sc-points li { gap: 12px; }
  .sc-tile { width: 40px; height: 40px; }
  .sc-points span:not(.sc-tile) { font-size: 14px; line-height: 20px; }
  .sc-features .mkt-container { display: flex; flex-direction: column; gap: 16px; }
  .sc-features-head { margin-bottom: 0; }
  .sc-row1, .sc-row2 { display: contents; }
  .sc-row2 > :last-child { order: 2; }
  .sc-market { order: 1; }
  .sc-visual { flex: none; min-height: 0; }
  .sc-minimap { height: 180px; min-height: 0;
    background-image: repeating-linear-gradient(180deg, transparent 0 36px, #fff 36px 42px, transparent 42px 56px), repeating-linear-gradient(90deg, transparent 0 40px, #fff 40px 46px, transparent 46px 75px); }
  .sc-minimap .sc-mpin:nth-child(1) { left: 5.6%; top: 11%; }
  .sc-minimap .sc-mpin:nth-child(2) { left: 73.7%; top: 13.3%; }
  .sc-minimap .sc-mpin:nth-child(3) { left: 42.1%; top: 43.3%; }
  .sc-minimap .sc-mpin:nth-child(4) { left: 70.2%; top: 72.2%; }
  .sc-minimap .sc-mpin:nth-child(5) { left: 10%; top: 72%; }
  .sc-minimap .sc-mpin:nth-child(6) { left: 30%; top: 66%; width: 32px; height: 32px; border-width: 3px; }
  .sc-alerts { gap: 8px; padding: 12px; }
  .sc-row2 > :last-child .sc-visual { padding: 12px; }
  /* Feature tiles: icon tile, then title and body; the visuals follow. */
  .sc-tool { gap: 8px; }
  .sc-tool-icon, .sc-market-icon { display: grid; place-items: center; width: 48px; height: 48px; margin-bottom: 16px; background: var(--lav); border-radius: 8px; color: var(--purple); }
  .sc-market { gap: 16px; padding: 24px; background: #fff; border: 1px solid var(--line); color: var(--ink); }
  .sc-market-copy { gap: 8px; }
  .sc-market-copy p { color: var(--muted); }
  .sc-market h3 { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  .sc-market ul { gap: 8px; }
  .sc-market li { padding: 16px; background: var(--subtle); }
  .sc-market strong { font-size: 24px; line-height: 32px; letter-spacing: -0.5px; }
  /* Figma Feature tile hover: purple border, soft shadow, filled icon tile, 200ms ease-out */
  .sc-tool, .sc-market { transition: border-color 200ms ease-out, box-shadow 200ms ease-out; }
  .sc-tool-icon, .sc-market-icon { transition: background 200ms ease-out, color 200ms ease-out; }
  .sc-quote { padding: 64px 0; text-align: left; }
  .sc-quote blockquote { align-items: flex-start; gap: 20px; }
  .sc-quote-mark { height: 48px; font-size: 44px; line-height: 48px; }
  .sc-quote p { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  .sc-quote footer > span { width: 40px; height: 40px; }
}
@media (max-width: 759px) and (hover: hover) and (pointer: fine) {
  .sc-tool:hover, .sc-market:hover { border-color: var(--purple); box-shadow: 0 4px 8px -2px rgba(0, 9, 41, 0.08), 0 2px 4px -2px rgba(0, 9, 41, 0.04); }
  .sc-tool:hover .sc-tool-icon, .sc-market:hover .sc-market-icon { background: var(--purple); color: #fff; }
}

/* Tablet: icon rail instead of the sidebar, callouts float on the window */
@media (min-width: 760px) {
  .sc-h1 { font-size: 52px; line-height: 60px; letter-spacing: -2px; }
  .sc-h2 { font-size: 40px; line-height: 48px; letter-spacing: -1.2px; }
  .sc-sub { font-size: 18px; line-height: 28px; }
  .sc-hero { padding: 64px 0; }
  .sc-hero-copy { gap: 32px; }
  .sc-hero .sc-sub { margin-top: -12px; }
  .sc-ctas { flex-direction: row; justify-content: center; width: auto; }
  .sc-ctas .mkt-btn { width: auto; }
  .sc-band { height: 45%; }
  .sc-mock { padding: 0 24px; }
  .sc-app { height: 640px; }
  .sc-nav { display: flex; width: 72px; align-items: center; }
  .sc-brand strong, .sc-brand .sc-icon, .sc-place > div, .sc-place > .sc-icon, .sc-account > div, .sc-account > .sc-icon, .sc-nav-label, .sc-nav-item em, .sc-nav-item b { display: none; }
  .sc-brand { padding: 0 0 12px; }
  .sc-brand::before { content: 't'; font-family: var(--mkt-serif); font-size: 24px; line-height: 32px; font-weight: 600; color: #fff; }
  .sc-place, .sc-account { padding: 8px; }
  .sc-nav-label { display: block; height: 16px; padding: 0; visibility: hidden; }
  .sc-nav-item { width: 44px; justify-content: center; padding: 0; }
  .sc-topbar { padding: 0 24px; }
  .sc-crumbs span, .sc-crumbs i { display: inline; }
  .sc-search { display: flex; flex: 1 1 auto; width: auto; max-width: 304px; }
  .sc-tools { flex: 1; justify-content: flex-end; }
  .sc-inner { padding: 20px 24px; }
  .sc-results { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sc-results > .sc-listing:nth-child(2) { display: block; }
  .sc-callout { position: absolute; margin: 0; }
  .sc-callout-a { left: 0; bottom: -24px; }
  .sc-callout-b { right: 0; top: 56px; }
  .sc-callout-c { right: 0; bottom: -24px; }
  .sc-section { padding: 96px 0; }
  .sc-split { gap: 56px; }
  .sc-num-card { padding: 32px; }
  .sc .sc-cta { width: auto; }
  .sc-features-head { margin-bottom: 48px; }
  .sc-row1, .sc-row2 { gap: 24px; margin-bottom: 24px; }
  .sc-row2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sc-row2 > :last-child { grid-column: 1 / -1; }
  .sc-feature { padding: 32px; }
  .sc-minimap { min-height: 306px; }
  .sc-market { padding: 40px; }
  .sc-market ul { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .sc-market li { padding: 20px; }
  .sc-market strong { font-size: 26px; line-height: 34px; }
  .sc-quote { padding: 96px 0; }
  .sc-quote blockquote { gap: 32px; }
  .sc-quote p { font-size: 32px; line-height: 40px; letter-spacing: -1px; }
}
@media (min-width: 1000px) {
  .sc-results { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 0.9fr); }
  .sc-map { display: block; }
  .sc-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; }
  .sc-copy { order: 0; gap: 40px; }
  .sc-row1 { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); }
  .sc-market li { padding: 24px; }
  .sc-market strong { font-size: 32px; line-height: 40px; }
}
/* Desktop: the 1440 frame. The window is 1280 wide with a 694px app, and
   the callouts hang off its edges at the design's offsets. */
@media (min-width: 1200px) {
  .sc-h1 { font-size: 64px; line-height: 72px; letter-spacing: -2.5px; }
  .sc-h2 { font-size: 48px; line-height: 56px; letter-spacing: -1.5px; }
  .sc-hero { padding: 64px 0; }
  .sc-hero-copy { gap: 28px; }
  .sc-hero .sc-sub { margin-top: -12px; }
  .sc-band { height: 380px; }
  .sc-mock { padding: 0; }
  .sc-app { height: 694px; }
  .sc-nav { width: 232px; align-items: stretch; }
  .sc-brand strong, .sc-brand .sc-icon, .sc-place > .sc-icon, .sc-account > .sc-icon, .sc-nav-item b { display: block; }
  .sc-place > div, .sc-account > div { display: grid; }
  .sc-nav-item em { display: block; }
  .sc-brand::before { content: none; }
  .sc-brand { padding: 0 8px 12px; }
  .sc-place, .sc-account { padding: 12px; }
  .sc-nav-label { height: auto; padding: 16px 12px 6px; visibility: visible; }
  .sc-nav-item { width: auto; justify-content: flex-start; padding: 0 12px; }
  .sc-topbar { padding: 0 32px; }
  .sc-callout-a { left: -72px; top: 520px; bottom: auto; }
  .sc-callout-b { right: -39px; top: 96px; }
  .sc-callout-c { right: -54px; top: 560px; bottom: auto; }
  .sc-section { padding: 120px 0; }
  .sc-split { grid-template-columns: minmax(0, 560px) minmax(0, 1fr); gap: 64px; }
  .sc-row1, .sc-row2 { gap: 32px; margin-bottom: 48px; }
  .sc-row1 { grid-template-columns: minmax(0, 848fr) minmax(0, 400fr); }
  .sc-row1 .sc-visual { min-height: 306px; }
  .sc-visual { margin-top: 0; }
  .sc-alias { gap: 8px; padding: 16px 20px; }
  .sc-row2 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .sc-row2 > :last-child { grid-column: auto; }
  .sc-row2 > :last-child .sc-visual { padding: 24px 8px; }
  .sc-market { grid-template-columns: minmax(0, 340px) minmax(0, 1fr); align-items: center; gap: 40px; }
  .sc-market li > div { flex-wrap: nowrap; }
  .sc-quote { padding: 120px 0; }
  .sc-quote-mark { height: 72px; }
  .sc-quote p { font-size: 40px; line-height: 48px; letter-spacing: -1.2px; }
}
@media (min-width: 1360px) {
  .sc-nav { width: 272px; }
}
/* The filter row only fits the count and sort at the full frame width */
@media (min-width: 1440px) {
  .sc-filters-end { display: flex; }
}
@media (prefers-reduced-motion: reduce) {
  .sc-callout { animation: none; }
  .sc-btn-sm, .sc-tool, .sc-market, .sc-tool-icon, .sc-market-icon { transition: none; }
}

/* Figma colour pass (Throuly file, Nov 2026) */
.sc-numbers { background: #000929; color: #fff; }
.sc-numbers .sc-copy h2, .sc-numbers .sc-points strong { color: #fff; }
.sc-numbers .sc-copy p, .sc-numbers .sc-points span:not(.sc-tile) { color: #c5c8d5; }
.sc-numbers .sc-tile { background: #fff; color: #000929; }
.sc-numbers .sc-num-card { border-color: #fff; color: #000929; }
.mkt-root .sc-numbers a.mkt-btn.sc-cta { background: #fff; border-color: #fff; color: #000929; -webkit-text-fill-color: #000929; }
.mkt-root .sc-numbers a.mkt-btn.sc-cta:hover { background: #edeef2; }
/* Figma Dec 2026: numbers band */
.sc-numbers .sc-copy p, .sc-numbers .sc-points span:not(.sc-tile) { color: #bfc7db; }
.sc-numbers .sc-tile { background: rgba(255, 255, 255, 0.1); color: #fff; }
.sc-num-card { gap: 20px; }
.sc-stats { gap: 20px; }
.sc-rentbuy { padding: 16px; background: #f7f7fc; }
.sc-rentbuy p { color: #2e3a66; }
.sc-fine { color: #6e7698; }
.sc-points { gap: 20px; }
@media (min-width: 760px) { .sc-num-card { padding: 24px; } }
.sc-features { background: #f7f7fc; }
.sc-quote { background: #000929; }
.sc-quote-photo { width: 48px; height: 48px; flex: none; border-radius: 999px; object-fit: cover; object-position: 62% 30%; }
.sc-ready { background: #000929; color: #fff; padding: 44px 0; }
.sc-ready-inner { display: flex; flex-direction: column; align-items: flex-start; gap: 28px; }
.sc-ready h2 { margin: 0; color: #fff; font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; }
.sc-ready p { margin: 12px 0 0; color: #fff; font-size: 16px; line-height: 24px; }
.mkt-root .sc-ready .sc-ready-btn { flex: none; height: 48px; padding: 0 16px; background: #fff; border: 0; color: #000929; -webkit-text-fill-color: #000929; font-size: 16px; }
.mkt-root .sc-ready .sc-ready-btn:hover { background: #edeef2; }
.sc-ready-btn .sc-icon { width: 20px; height: 20px; }
@media (min-width: 760px) {
  .sc-ready-inner { flex-direction: row; align-items: center; justify-content: space-between; padding: 0 64px; }
  .sc-ready h2 { font-size: 48px; line-height: 56px; letter-spacing: -1.5px; }
  .sc-ready p { font-size: 18px; line-height: 28px; }
}
.sc-visual { background: #f7f7fc; }
.sc-visual.sc-pic { display: block; width: 100%; height: auto; min-height: 0; flex: none; padding: 0; background: none; border-radius: 16px; }
@media (min-width: 760px) {
  .sc-market-icon { background: rgba(255, 255, 255, 0.1); color: #fff; }
  .sc-market-copy h3 { font-size: 24px; line-height: 32px; }
  .sc-market-copy p { color: #bfc7db; }
}
@media (min-width: 1200px) {
  .sc-section.sc-numbers { padding: 64px 0; }
  .sc-section.sc-features { padding: 64px 0; }
  .sc-quote { padding: 64px 0; }
  .sc-quote blockquote { gap: 24px; }
  .sc-quote p { font-size: 40px; line-height: 48px; letter-spacing: -1.2px; }
  .sc-features-head { margin-bottom: 32px; }
  .sc-row1, .sc-row2 { gap: 24px; margin-bottom: 32px; }
  .sc-row1 { grid-template-columns: minmax(0, 848fr) minmax(0, 408fr); }
  .sc-feature { padding: 24px; }
  .sc-row1 .sc-visual:not(.sc-pic) { min-height: 322px; }
  .sc-market { padding: 28px 40px; gap: 28px; }
  .sc-numbers .sc-split { gap: 40px; }
  .sc-numbers .sc-copy { gap: 28px; }
}
`
