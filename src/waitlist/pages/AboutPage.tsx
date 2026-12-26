import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { PlatformStart } from './PlatformStart'

// Figma "About us / Desktop 1440" (1860:51953), Dec 2026.

const OLD_WAY = ['Your information is the price of looking.', 'Costs show up at closing.', 'Sign an agreement before the first tour.', 'Five apps, a dozen email threads.']
const NEW_WAY = ['Browse and ask freely, with full security. Sellers see an alias.', 'Monthly cost and cash to close on every home.', 'Tour on demand. Nothing to sign first.', 'One timeline everyone follows.']

const NUMBERS = [
  ['0', 'consumer data profiles sold to third-party marketers'],
  ['100%', 'flexible, modular representation for any transaction'],
  ['24/7', 'automated deal updates, with you in control of every step'],
  ['HQ', 'founded and governed in New York, NY'],
]

const ROADMAP = [
  { when: 'Now', title: 'New York City', body: 'Buyers and sellers on one deal, with real NY costs.', now: true },
  { when: 'Now', title: 'Down payment programs', body: 'NYC and NY programs you may qualify for, in your budget.' },
  { when: 'Later', title: 'More cities', body: 'State by state, with the rules of each market built in.' },
]

const VALUES = [
  { title: 'We default to absolute privacy.', body: 'We do not auction your contact information. A zero-spam environment is our baseline structural guarantee, not a premium feature.' },
  { title: 'We unbundle the standard.', body: 'We believe buying and selling a home should be simple and private. Buyers and sellers get one platform to search, list, make offers and close, with their information kept private by default.' },
  { title: 'We automate the heavy lifting.', body: 'We use everyday AI tools to take the admin work off your plate, turning complex real estate logistics into simple steps for buyers and sellers. You always make the call.' },
  { title: 'We protect consumer equity.', body: 'Every algorithm, tool, and feature we build is designed to maximize your direct savings and preserve your financial leverage in a high-rate market.' },
]

export default function AboutPage() {
  return (
    <MarketingLayout>
      <div className="ab">
        <section className="ab-hero">
          <div className="mkt-container">
            <div className="ab-hero-text">
              <p className="ab-eyebrow">About throuly</p>
              <h1>We are rebuilding real estate to give you total control.</h1>
              <p className="ab-hero-lead">We built an asset-light, privacy-first platform that replaces legacy lead portals and scattered tools with helpful automation, full transparency, and one shared workspace for everyone involved.</p>
            </div>
          </div>
        </section>

        <section className="ab-story">
          <div className="mkt-container">
            <div className="ab-row">
              <p className="ab-label">The problem</p>
              <p className="ab-manifesto ab-wide">For over a decade, legacy real estate platforms have operated under a flawed model: auctioning contact data to the highest bidder to generate endless spam, while buyers and sellers navigate fragmented, disconnected systems that create friction and erode equity.</p>
              <div className="ab-manifesto ab-narrow">
                <p>Legacy real estate platforms sell your contact data to the highest bidder.</p>
                <p>You get endless spam, then move between disconnected systems that create friction and erode your equity.</p>
              </div>
            </div>
            <div className="ab-vm">
              <article className="is-dark">
                <p>Our vision</p>
                <h2>To make buying and selling a home in New York simpler, fairer and open to everyone.</h2>
              </article>
              <article>
                <p>Our mission</p>
                <h2>To remove the fragments and give back control so your real estate dreams can be realized.</h2>
              </article>
            </div>
            <div className="ab-row">
              <p className="ab-label">How it started</p>
              <div className="ab-started">
                <p>throuly started in New York. Buying or selling a home meant juggling listing sites, listing emails, lenders, attorneys and a pile of paperwork, with your information passed around along the way.</p>
                <p>So we put the whole sale in one place. Buyers and sellers work on it together in throuly, and we never sell your information.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="ab-changed">
          <div className="mkt-container">
            <h2 className="ab-h2">What we changed</h2>
            <div className="ab-ways">
              <article>
                <h3>The old way</h3>
                <ul>{OLD_WAY.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
              <article className="is-dark">
                <h3>The throuly way</h3>
                <ul>{NEW_WAY.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            </div>
            <dl className="ab-numbers">
              {NUMBERS.map(([n, label]) => (
                <div key={n}><dt>{n}</dt><dd>{label}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="ab-going">
          <div className="mkt-container">
            <h2 className="ab-h2">Where we are going</h2>
            <div className="ab-road">
              {ROADMAP.map((r) => (
                <article key={r.title} className={r.now ? 'is-dark' : undefined}>
                  <p>{r.when}</p>
                  <h3>{r.title}</h3>
                  <span>{r.body}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ab-values">
          <div className="mkt-container">
            <h2 className="ab-h2">Our core values</h2>
            <div className="ab-value-grid">
              {VALUES.map((v) => (
                <article key={v.title}>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ab-join">
          <div className="mkt-container">
            <div className="ab-join-card">
              <div className="ab-join-text">
                <h2>Ready to take control of your transaction?</h2>
                <p>Free to start. No personal information needed to look around.</p>
                <div className="ab-join-actions">
                  <Link className="mkt-btn mkt-btn-primary ab-btn" to="/signup">Explore the platform</Link>
                </div>
              </div>
              <img src="/marketing/list-hero.jpg" alt="" width={560} height={336} />
            </div>
          </div>
        </section>
      </div>
      <PlatformStart />
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.ab { color: #000929; background: #fff; }
.ab * { box-sizing: border-box; }
:where(.ab) p, :where(.ab) h1, :where(.ab) h2, :where(.ab) h3, :where(.ab) ul, :where(.ab) dl, :where(.ab) dd { margin: 0; padding: 0; }
.ab .ab-h2 { color: #000929; font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; }
.mkt-root .ab .ab-btn { height: 48px; padding: 0 16px; font-size: 16px; }

.ab-hero { display: flex; align-items: flex-end; min-height: 560px; padding: 64px 0; background: linear-gradient(rgba(0, 9, 41, 0.6), rgba(0, 9, 41, 0.6)), url('/marketing/about-hero.jpg') center / cover no-repeat, #000929; }
.ab-hero-text { display: flex; flex-direction: column; gap: 16px; max-width: 760px; }
.ab-eyebrow { color: #c5c8d5; font-size: 16px; line-height: 24px; font-weight: 500; }
.ab-hero h1 { color: #fff; font-size: 40px; line-height: 48px; letter-spacing: -1.5px; font-weight: 600; }
.ab-hero-lead { color: #c5c8d5; font-size: 16px; line-height: 24px; }

.ab-story { padding: 64px 0; }
.ab-row { display: grid; gap: 12px; }
.ab-label { color: #5f647c; font-size: 16px; line-height: 24px; font-weight: 500; }
.ab-manifesto { color: #000929; font-size: 24px; line-height: 34px; letter-spacing: -0.5px; font-weight: 600; }
.ab-vm { display: grid; gap: 20px; margin: 40px 0; }
.ab-vm article { display: flex; flex-direction: column; gap: 16px; padding: 28px; background: #f7f7fc; border-radius: 24px; }
.ab-vm p { color: #5f647c; font-size: 16px; line-height: 24px; font-weight: 500; }
.ab-vm h2 { color: #000929; font-size: 20px; line-height: 28px; font-weight: 600; }
.ab-vm .is-dark { background: #000929; }
.ab-vm .is-dark p { color: #bfc7db; }
.ab-vm .is-dark h2 { color: #fff; }
.ab-started { display: grid; gap: 20px; }
.ab-started p { color: #000929; font-size: 18px; line-height: 28px; }

.ab-changed { background: #f7f7fc; padding: 64px 0; }
.ab-ways { display: grid; gap: 20px; margin-top: 32px; }
.ab-ways article { padding: 28px; background: #fff; border-radius: 24px; }
.ab-ways h3 { color: #5f647c; font-size: 20px; line-height: 28px; font-weight: 600; }
.ab-ways ul { list-style: none; }
.ab-ways li { padding: 16px 0; border-bottom: 1px solid #e5e6ea; color: #000929; font-size: 16px; line-height: 24px; font-weight: 500; }
.ab-ways li:last-child { border-bottom: 0; padding-bottom: 0; }
.ab-ways .is-dark { background: #000929; }
.ab-ways .is-dark h3 { color: #bfc7db; }
.ab-ways .is-dark li { color: #fff; border-color: rgba(229, 230, 234, 0.5); }
.ab-numbers { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 20px; margin-top: 64px; }
.ab-numbers div { display: grid; gap: 8px; align-content: start; }
.ab-numbers dt { color: #000929; font-size: 40px; line-height: 48px; letter-spacing: -1.5px; font-weight: 600; }
.ab-numbers dd { color: #5f647c; font-size: 16px; line-height: 24px; }

.ab-going, .ab-values { padding: 64px 0; }
.ab-road, .ab-value-grid { display: grid; gap: 20px; margin-top: 32px; }
.ab-road article { display: flex; flex-direction: column; gap: 12px; padding: 24px; background: #f7f7fc; border-radius: 24px; }
.ab-road p { color: #5f647c; font-size: 16px; line-height: 24px; font-weight: 500; }
.ab-road h3 { color: #000929; font-size: 24px; line-height: 32px; font-weight: 600; }
.ab-road span { color: #5f647c; font-size: 16px; line-height: 24px; }
.ab-road .is-dark { background: #000929; }
.ab-road .is-dark p, .ab-road .is-dark span { color: #bfc7db; }
.ab-road .is-dark h3 { color: #fff; }
.ab-values { padding-top: 0; }
.ab-value-grid article { display: flex; flex-direction: column; gap: 12px; padding: 24px; background: #f7f7fc; border-radius: 24px; }
.ab-value-grid h3 { color: #000929; font-size: 24px; line-height: 32px; letter-spacing: -0.5px; font-weight: 600; }
.ab-value-grid p { color: #5f647c; font-size: 16px; line-height: 24px; }

.ab-join { padding: 0 0 64px; }
.ab-join-card { display: grid; overflow: hidden; border: 1px solid #e5e6ea; border-radius: 24px; }
.ab-join-text { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; padding: 28px; }
.ab-join h2 { color: #000929; font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; }
.ab-join p { color: #5f647c; font-size: 16px; line-height: 24px; }
.ab-join-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.ab-join-card img { display: block; width: 100%; height: 240px; object-fit: cover; }

/* Exact Figma "About / Desktop 1440" from 1200px up (the page scales below 1440) */
@media (min-width: 1200px) {
  .mkt-root .ab-hero { min-height: 732px; padding: 0 0 76px; box-sizing: border-box; }
  .mkt-root .ab-story { padding: 64px 0; }
  .mkt-root .ab-started { gap: 34px; }
  .mkt-root .ab-vm { margin: 64px 0; }
  .mkt-root .ab-vm article { min-height: 160px; box-sizing: border-box; }
  .mkt-root .ab-changed { padding: 64px 0; }
  .mkt-root .ab-ways { margin-top: 32px; }
  .mkt-root .ab-ways article { min-height: 330px; box-sizing: border-box; }
  .mkt-root .ab-numbers { margin-top: 128px; gap: 20px; }
  .mkt-root .ab-numbers dd { font-size: 18px; line-height: 28px; }
  .mkt-root .ab-going { padding: 64px 0; }
  .mkt-root .ab-road { margin-top: 32px; }
  .mkt-root .ab-road article { min-height: 192px; box-sizing: border-box; }
  .mkt-root .ab-values { padding: 64px 0; }
  .mkt-root .ab-value-grid { margin-top: 32px; }
  .mkt-root .ab-value-grid article:nth-child(-n+2) { min-height: 256px; box-sizing: border-box; }
  .mkt-root .ab-value-grid article:nth-child(n+3) { min-height: 200px; box-sizing: border-box; }
  .mkt-root .ab-join { padding: 64px 0; }
  .mkt-root .ab-join-card { grid-template-columns: 718px 560px; min-height: 338px; }
  .mkt-root .ab-join-text { padding: 44px; justify-content: center; }
  .mkt-root .ab-join-card img { height: 336px; }
}

@media (min-width: 760px) {
  .ab .ab-h2 { font-size: 48px; line-height: 56px; letter-spacing: -1.5px; }
  .ab-hero { min-height: 760px; }
  .ab-hero h1 { font-size: 56px; line-height: 64px; letter-spacing: -2px; }
  .ab-eyebrow, .ab-hero-lead, .ab-label, .ab-ways li, .ab-road span, .ab-value-grid p, .ab-numbers dd, .ab-join p { font-size: 18px; line-height: 28px; }
  .ab-row { grid-template-columns: 240px minmax(0, 1fr); gap: 40px; }
  .ab-manifesto { font-size: 32px; line-height: 44px; letter-spacing: -0.8px; }
  .ab-started p { font-size: 22px; line-height: 34px; }
  .ab-vm { grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 64px 0; }
  .ab-vm h2 { font-size: 24px; line-height: 32px; }
  .ab-ways { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ab-ways li { padding: 16px 0; }
  .ab-numbers { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .ab-numbers dt { font-size: 56px; line-height: 64px; letter-spacing: -2px; }
  .ab-road { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .ab-road h3, .ab-value-grid h3 { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
  .ab-value-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ab-join-card { grid-template-columns: minmax(0, 718fr) minmax(0, 560fr); }
  .ab-join-text { padding: 44px; }
  .ab-join h2 { font-size: 48px; line-height: 56px; letter-spacing: -1.5px; }
  .ab-join-card img { height: 336px; }
}
@media (min-width: 760px) { .ab .ab-narrow { display: none; } }
@media (max-width: 759px) {
  .ab .ab-wide { display: none; }
  .ab-hero { min-height: 384px; padding: 40px 0 48px; }
  .ab-hero h1 { font-size: 30px; line-height: 34px; letter-spacing: -1px; }
  .ab-eyebrow, .ab-hero-lead, .ab-label { font-size: 18px; line-height: 27px; }
  .ab-story { padding: 32px 0; }
  .ab-narrow { display: grid; gap: 12px; line-height: 30px; }
  .ab-narrow p + p { color: #5f647c; font-size: 18px; line-height: 27px; letter-spacing: 0; font-weight: 400; }
  .ab-vm { gap: 16px; margin: 32px 0; }
  .ab-vm article, .ab-ways article { padding: 20px; border-radius: 16px; }
  .ab-vm h2 { line-height: 25px; }
  .ab-changed { padding: 40px 0 32px; }
  .ab-changed .ab-h2 { font-size: 30px; line-height: 34px; }
  .ab-ways { gap: 16px; margin-top: 24px; }
  .ab-ways li { font-size: 18px; line-height: 27px; }
  .ab-numbers { gap: 12px; margin-top: 36px; }
  .ab-numbers div { padding: 16px; border-radius: 16px; background: #fff; }
  .ab-numbers dt { font-size: 30px; line-height: 34px; letter-spacing: -1px; }
  .ab-numbers dd { font-size: 14px; line-height: 20px; }
  .ab-going, .ab-values { padding: 56px 0 0; }
  .ab-values { padding: 48px 0; }
  .ab-going .ab-h2, .ab-values .ab-h2, .ab-join h2 { font-size: 30px; line-height: 34px; }
  .ab-road, .ab-value-grid { gap: 16px; margin-top: 24px; }
  .ab-road article, .ab-value-grid article { padding: 20px; border-radius: 16px; }
  .ab-value-grid h3 { line-height: 30px; }
  .ab-road p, .ab-road span, .ab-value-grid p, .ab-join p { font-size: 18px; line-height: 27px; }
  .ab-join { padding-bottom: 56px; }
  .ab-join-text { padding: 20px; }
  .ab-join-card img { height: 216px; }
}
`
