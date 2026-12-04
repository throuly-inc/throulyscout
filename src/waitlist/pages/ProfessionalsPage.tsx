import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { ProductTabs } from '../MarketingTabs'
import { PlatformStart } from './PlatformStart'
import './ProfessionalsPage.css'

// Values come from the Figma frame "Professionals / Desktop 1440" (864:33757).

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

const NEEDS = [
  { title: 'A license', body: 'New York home inspector license, or NYC home improvement contractor license.' },
  { title: 'Insurance', body: 'General liability. We remind you before it runs out.' },
  { title: 'About 10 minutes', body: 'Your trade, area, prices and photos of past work.' },
]

const QUESTIONS = [
  { q: 'Is it free to join?', a: 'Yes. No lead fees and no monthly fee while we launch in New York City.' },
  { q: 'Do I see the client’s name and number?', a: 'You see the job, the area and the photos. Contact details are shared once the client books you.' },
  { q: 'When do I get paid?', a: 'Inspections: when the job is booked. Repairs: 2 days after the client confirms.' },
  { q: 'Where does throuly work?', a: 'New York City first. More cities soon.' },
]

export default function ProfessionalsPage() {
  return (
    <MarketingLayout>
      <div className="pros-page">
        <ProductTabs active="professionals" />

        <section className="pp-hero">
          <div className="pp-hero-copy">
            <div>
              <p className="pp-kicker">throuly Professionals</p>
              <h1>Get booked for the work every home sale needs.</h1>
              <p className="pp-lead">Inspections before the contract. Repairs after it. Real jobs from real deals in your state.</p>
              <div className="pp-actions">
                <Link className="mkt-btn pp-btn pp-btn-light" to={JOIN_TO}>Join as a pro</Link>
                <a className="mkt-btn pp-btn pp-btn-ghost" href="#how-a-job-comes-in">See how it works</a>
              </div>
            </div>
            <dl className="pp-facts">
              <div><dt>$0</dt><dd>to join, no lead fees</dd></div>
              <div><dt>1–2 days</dt><dd>to check your license</dd></div>
              <div><dt>Held</dt><dd>pay until the client confirms</dd></div>
            </dl>
          </div>
          <img className="pp-hero-photo" src="/marketing/pros-hero.jpg" alt="An open electrical panel with tools on a shelf" />
        </section>

        <section className="pp-section">
          <div className="pp-container">
            <h2 className="pp-h2">Two kinds of pros. One way to get booked.</h2>
            <div className="pp-kinds">
              {KINDS.map((kind, i) => (
                <article key={kind.title} className={i % 2 ? 'pp-kind is-flipped' : 'pp-kind'}>
                  <img src={kind.img} alt="" loading="lazy" />
                  <div className="pp-kind-body">
                    <p className="pp-kind-kicker">{kind.kicker}</p>
                    <h3>{kind.title}</h3>
                    <p className="pp-kind-lead">{kind.lead}</p>
                    <Points items={kind.points} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pp-section is-canvas" id="how-a-job-comes-in">
          <div className="pp-container">
            <h2 className="pp-h2">How a job comes in</h2>
            <ol className="pp-steps">
              {STEPS.map((step, i) => (
                <li key={step.title} className={i === STEPS.length - 1 ? 'is-last' : undefined}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <b>{step.title}</b>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pp-thread">
          <div className="pp-container pp-thread-grid">
            <div>
              <h2 className="pp-h2">Quote, book and get paid in one thread.</h2>
              <p className="pp-thread-lead">No phone tag. The client sees your quote, photos and dates, and approves in the app.</p>
              <Points items={['Clients stay under their alias', 'Reviews only from finished, paid jobs', 'Payouts 2 days after the client confirms']} />
            </div>
            <div className="pp-previews" aria-hidden="true">
              <div className="pp-preview">
                <b>Inspection report</b>
                <small>Ready in 24 hours</small>
                <p><span>Roof</span><em className="is-pro">Repair, $650</em></p>
                <p><span>Boiler</span><em>Good</em></p>
                <p><span>Wiring</span><em className="is-pro">Fix, $480</em></p>
              </div>
              <div className="pp-preview">
                <b>Quote</b>
                <small>Roof leak repair</small>
                <strong>$650</strong>
                <p><span>Starts</span><em>Tue, Nov 10</em></p>
                <p><span>Paid</span><em>After you confirm</em></p>
              </div>
            </div>
          </div>
        </section>

        <section className="pp-section">
          <div className="pp-container pp-join">
            <div className="pp-need">
              <h3>What you need to join</h3>
              {NEEDS.map((n) => (
                <div key={n.title} className="pp-item"><b>{n.title}</b><p>{n.body}</p></div>
              ))}
              <Link className="mkt-btn mkt-btn-primary pp-btn" to={JOIN_TO}>Join as a pro</Link>
            </div>
            <div className="pp-faq">
              <h3>Questions pros ask</h3>
              {QUESTIONS.map((item) => (
                <div key={item.q} className="pp-item"><b>{item.q}</b><p>{item.a}</p></div>
              ))}
            </div>
          </div>
        </section>

        <PlatformStart here="professionals" quiet />
      </div>
    </MarketingLayout>
  )
}
