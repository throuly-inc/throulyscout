import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { ProductTabs } from '../MarketingTabs'
import { PlatformStart } from './PlatformStart'
import { QuoteBand } from './MarketingBands'

// Figma "Professionals / Desktop 1440" (864:33757), Dec 2026.

const JOIN_TO = '/signup?role=pro'

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="pp-points">
      {items.map((item) => (
        <li key={item}>
          <Check />
          {item}
        </li>
      ))}
    </ul>
  )
}

const KINDS = [
  {
    kicker: 'For inspectors',
    title: 'Home inspectors',
    lead: 'Booked the moment an offer is accepted.',
    points: ['Buyers book you inside their deal', 'Upload the report once, the buyer and agent see it', 'Paid when the job is booked'],
    img: '/marketing/pros-inspector.jpg',
  },
  {
    kicker: 'For contractors',
    title: 'Contractors and repair pros',
    lead: 'Plumbers, electricians, carpenters, roofers and painters.',
    points: ['Requests come straight from inspection findings', 'Quote with photos and dates, approved in the app', 'Payment held by throuly until the client confirms'],
    img: '/marketing/pros-plumber.jpg',
  },
]

const STEPS = [
  { title: 'An offer is accepted', body: 'The buyer books an inspection on throuly.' },
  { title: 'The report flags a fix', body: 'A leak, a loose stair, old wiring.' },
  { title: 'You get the request', body: 'Photos and the area. You send a quote with dates.' },
  { title: 'Done, and paid', body: 'The client confirms. Money goes to your bank.' },
]

const ASKS = [
  { title: 'Inspections', body: 'Home, termite, radon and sewer checks, booked before a buyer signs.' },
  { title: 'Repairs and renovation', body: 'Plumbing, electrical, carpentry, painting and the fixes an inspection flags.' },
  { title: 'Moving and getting ready', body: 'Movers, cleaners, staging and handy work before or after closing.' },
]

const QUESTIONS = [
  { q: 'Is it free to join?', a: 'Yes. No lead fees and no monthly fee while we launch in New York City.' },
  { q: 'Do I see the client’s information?', a: 'You see the job, the area and the photos. Contact details are shared once the client books you.' },
  { q: 'When do I get paid?', a: 'Inspections: when the job is booked. Repairs: 2 days after the client confirms.' },
  { q: 'Where does throuly work?', a: 'New York City first. More cities soon.' },
]

export default function ProfessionalsPage() {
  return (
    <MarketingLayout>
      <ProductTabs active="professionals" />
      <div className="pp">
        <section className="pp-hero">
          <div className="pp-hero-copy">
            <div className="pp-hero-top">
              <p className="pp-kicker">throuly Professionals</p>
              <h1>Get booked for the work every home sale needs.</h1>
              <p className="pp-hero-lead">Inspections before the contract. Repairs after it. Real jobs from real deals in your state.</p>
              <div className="pp-actions">
                <Link className="mkt-btn pp-btn-white" to={JOIN_TO}>Join as a pro</Link>
                <a className="mkt-btn pp-btn-outline" href="#how-a-job-comes-in">See how it works</a>
              </div>
            </div>
            <dl className="pp-facts">
              <div><dt>$0</dt><dd>to join, no lead fees</dd></div>
              <div><dt>1–2 days</dt><dd>to check your license</dd></div>
              <div><dt>Held</dt><dd>pay until the client confirms</dd></div>
            </dl>
          </div>
          <img className="pp-hero-photo" src="/marketing/pros-hero.jpg" alt="An open electrical panel with tools on the shelf" width={640} height={468} />
        </section>

        <section className="pp-kinds">
          <div className="mkt-container">
            <h2 className="pp-h2">Two kinds of pros. One way to get booked.</h2>
            <div className="pp-kind-list">
              {KINDS.map((k, i) => (
                <article key={k.title} className={i % 2 ? 'pp-kind is-flip' : 'pp-kind'}>
                  <img src={k.img} alt="" width={560} height={294} />
                  <div className="pp-kind-body">
                    <p className="pp-kind-kicker">{k.kicker}</p>
                    <h3>{k.title}</h3>
                    <p className="pp-kind-lead">{k.lead}</p>
                    <Points items={k.points} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-steps" id="how-a-job-comes-in">
          <div className="mkt-container">
            <h2 className="pp-h2">How a job comes in</h2>
            <ol className="pp-step-list">
              {STEPS.map((s, i) => (
                <li key={s.title} className={i === STEPS.length - 1 ? 'is-last' : undefined}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <strong>{s.title}</strong>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pp-thread">
          <div className="mkt-container pp-thread-grid">
            <div className="pp-thread-copy">
              <h2 className="pp-h2">Quote, book and get paid in one thread.</h2>
              <p className="pp-sub">No phone tag. The client sees your quote, photos and dates, and approves in the app.</p>
              <Points items={['Clients stay under their alias', 'Reviews only from finished, paid jobs', 'Payouts 2 days after the client confirms']} />
            </div>
            <img src="/marketing/pros-thread.webp" alt="" width={620} height={180} />
          </div>
        </section>

        <section className="pp-join">
          <div className="mkt-container pp-join-grid">
            <div className="pp-asks">
              <h3>What clients may ask you for</h3>
              <dl>
                {ASKS.map((a) => (
                  <div key={a.title}>
                    <dt>{a.title}</dt>
                    <dd>{a.body}</dd>
                  </div>
                ))}
              </dl>
              <Link className="mkt-btn pp-btn-white" to={JOIN_TO}>Join as a pro</Link>
            </div>
            <div className="pp-faq">
              <h3>Questions pros ask</h3>
              <dl>
                {QUESTIONS.map((x) => (
                  <div key={x.q}>
                    <dt>{x.q}</dt>
                    <dd>{x.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </div>

      <QuoteBand
        light
        quote="Requests come in already scheduled, with the address and the access notes. I upload the report and get paid the same week."
        name="Marcus Lee"
        role="Home inspector, Queens, NY"
        photo="/marketing/pros-quote.jpg"
      />
      <PlatformStart here="professionals" />
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.pp { color: #000929; background: #fff; }
.pp * { box-sizing: border-box; }
:where(.pp) p, :where(.pp) h1, :where(.pp) h2, :where(.pp) h3, :where(.pp) ul, :where(.pp) ol, :where(.pp) dl, :where(.pp) dd { margin: 0; padding: 0; }
.pp img { display: block; max-width: 100%; }
.pp .pp-h2 { color: #000929; font-size: 28px; line-height: 36px; letter-spacing: -0.8px; font-weight: 600; }
.pp .pp-sub { color: #5f647c; font-size: 16px; line-height: 24px; }

.mkt-root .pp .mkt-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 48px; padding: 0 16px; border-radius: 8px; font-size: 16px; line-height: 24px; font-weight: 500; text-decoration: none; transition: background-color 150ms ease-out, border-color 150ms ease-out; }
.mkt-root .pp .pp-btn-white { background: #fff; border: 1px solid #fff; color: #000929; -webkit-text-fill-color: #000929; }
.mkt-root .pp .pp-btn-white:hover { background: #edeef2; border-color: #edeef2; }
.mkt-root .pp .pp-btn-outline { background: transparent; border: 1px solid #c5c8d5; color: #fff; -webkit-text-fill-color: #fff; }
.mkt-root .pp .pp-btn-outline:hover { background: rgba(255, 255, 255, 0.08); border-color: #fff; }

.pp-points { list-style: none; display: grid; gap: 10px; }
.pp-points li { display: flex; align-items: flex-start; gap: 12px; color: #000929; font-size: 16px; line-height: 24px; }
.pp-points svg { flex: none; margin-top: 3px; color: #000929; }

/* Hero: copy on an 80% navy wash, the panel photo on the right */
.pp-hero { display: grid; background: linear-gradient(rgba(0, 9, 41, 0.8), rgba(0, 9, 41, 0.8)), url('/marketing/pros-inspector.jpg') center / cover no-repeat, #000929; }
.pp-hero-copy { display: flex; flex-direction: column; justify-content: center; gap: 32px; padding: 48px 20px; }
.pp-hero-top { display: flex; flex-direction: column; align-items: flex-start; gap: 20px; }
.pp-kicker { color: #fff; font-size: 14px; line-height: 20px; font-weight: 600; }
.pp-hero h1 { color: #fff; font-size: 40px; line-height: 48px; letter-spacing: -1.5px; font-weight: 600; }
.pp-hero-lead { color: #fff; font-size: 16px; line-height: 24px; }
.pp-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.pp-facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.pp-facts div { display: grid; gap: 4px; padding: 0 12px; border-left: 1px solid #2e3a66; }
.pp-facts div:first-child { padding-left: 0; border-left: 0; }
.pp-facts dt { color: #fff; font-size: 22px; line-height: 30px; font-weight: 600; white-space: nowrap; }
.pp-facts dd { color: #fff; font-size: 12px; line-height: 16px; }
.pp-hero-photo { width: 100%; height: 280px; object-fit: cover; }

/* Two kinds of pros */
.pp-kinds { padding: 64px 0; }
.pp-kind-list { display: grid; gap: 24px; margin-top: 24px; }
.pp-kind { display: grid; overflow: hidden; background: #f7f7fc; border-radius: 24px; }
.pp-kind img { width: 100%; height: 220px; object-fit: cover; }
.pp-kind-body { display: flex; flex-direction: column; gap: 14px; padding: 24px; }
.pp-kind-kicker { color: #000929; font-size: 14px; line-height: 20px; font-weight: 600; }
.pp-kind h3 { color: #000929; font-size: 24px; line-height: 32px; letter-spacing: -0.5px; font-weight: 600; }
.pp-kind-lead { color: #5f647c; font-size: 16px; line-height: 24px; }
.pp-kind .pp-points { padding-top: 8px; }
.pp-kind .pp-points li { font-size: 14px; line-height: 24px; }

/* How a job comes in */
.pp-steps { background: #000929; padding: 64px 0; }
.pp-steps .pp-h2 { color: #fff; }
.pp-step-list { list-style: none; display: grid; gap: 16px; margin-top: 24px; }
.pp-step-list li { display: flex; flex-direction: column; gap: 10px; padding: 20px; background: #fff; border-radius: 20px; }
.pp-step-list span { color: #000929; font-size: 24px; line-height: 32px; font-weight: 600; }
.pp-step-list strong { color: #000929; font-size: 18px; line-height: 26px; font-weight: 600; }
.pp-step-list p { color: #5f647c; font-size: 14px; line-height: 20px; }
.pp-step-list li.is-last { background: #000929; border: 1px solid #e5e6ea; }
.pp-step-list li.is-last span, .pp-step-list li.is-last strong { color: #fff; }
.pp-step-list li.is-last p { color: #bfc7db; }

/* Quote, book and get paid */
.pp-thread { background: #f7f7fc; padding: 64px 0; }
.pp-thread-grid { display: grid; gap: 40px; align-items: center; }
.pp-thread-copy { display: flex; flex-direction: column; gap: 16px; }
.pp-thread-copy .pp-points { padding-top: 6px; }
.pp-thread img { width: 100%; height: auto; }

/* What clients ask for, and questions */
.pp-join { background: #000929; padding: 64px 0; }
.pp-join-grid { display: grid; gap: 40px; align-items: start; }
.pp-asks { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; padding: 28px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 24px; }
.pp-asks .pp-btn-white { margin-top: 8px; }
.pp-faq { display: flex; flex-direction: column; gap: 16px; }
.pp-join h3 { color: #fff; font-size: 24px; line-height: 32px; font-weight: 600; }
.pp-join dl { display: grid; gap: 16px; width: 100%; }
.pp-join dl > div { display: grid; gap: 4px; padding-top: 16px; border-top: 1px solid rgba(255, 255, 255, 0.16); }
.pp-join dt { color: #fff; font-size: 16px; line-height: 24px; font-weight: 600; }
.pp-join dd { color: #c7cce0; font-size: 16px; line-height: 24px; }

@media (min-width: 760px) {
  .pp .pp-h2 { font-size: 40px; line-height: 48px; letter-spacing: -1.2px; }
  .pp .pp-sub, .pp-hero-lead { font-size: 18px; line-height: 28px; }
  .pp-hero h1 { font-size: 48px; line-height: 56px; letter-spacing: -2px; }
  .pp-hero-copy { padding: 44px 40px; }
  .pp-facts dt { font-size: 32px; line-height: 40px; }
  .pp-facts dd { font-size: 14px; line-height: 20px; }
  .pp-facts div { padding: 0 20px; }
  .pp-kind { grid-template-columns: minmax(0, 560fr) minmax(0, 720fr); }
  .pp-kind.is-flip { grid-template-columns: minmax(0, 720fr) minmax(0, 560fr); }
  .pp-kind.is-flip img { order: 2; }
  .pp-kind img { height: 294px; }
  .pp-kind-body { padding: 32px; }
  .pp-kind h3 { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
  .pp-kind-lead { font-size: 18px; line-height: 28px; }
  .pp-kind .pp-points li { font-size: 16px; }
  .pp-step-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1000px) {
  .pp-hero { grid-template-columns: minmax(0, 800fr) minmax(0, 640fr); }
  .pp-hero-copy { padding: 44px 48px 44px max(40px, calc((100vw - 1280px) / 2)); }
  .pp-hero-photo { height: 100%; min-height: 468px; }
  .pp-step-list { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .pp-thread-grid { grid-template-columns: minmax(0, 620fr) minmax(0, 620fr); }
  .pp-join-grid { grid-template-columns: minmax(0, 649fr) minmax(0, 591fr); }
}
@media (min-width: 1200px) {
  .pp-hero h1 { font-size: 56px; line-height: 64px; }
}
/* Hero at desktop, Figma: 800px copy column (48px side padding, 44px top/bottom) + 640px photo, 468 tall */
@media (min-width: 1200px) {
  .pp-hero { grid-template-columns: 800px minmax(0, 1fr); }
  .pp-hero-copy { justify-content: flex-start; gap: 0; height: 468px; padding: 44px 48px; }
  .pp-hero-top { gap: 20px; }
  .pp-hero h1 { font-size: 56px; line-height: 64px; letter-spacing: -1.5px; }
  .pp-hero-lead { max-width: none; font-size: 18px; line-height: 28px; white-space: nowrap; }
  .pp-hero-top > * { max-width: none; }
  .pp-facts { padding-top: 32px; }
  .pp-facts dt { font-size: 32px; line-height: 40px; }
  .pp-facts dd { font-size: 14px; line-height: 20px; }
  .pp-hero-photo { height: 468px; min-height: 0; }
}
@media (max-width: 759px) {
  .pp-actions { flex-direction: column; align-self: stretch; }
  .mkt-root .pp .pp-actions .mkt-btn { width: 100%; }
}
`
