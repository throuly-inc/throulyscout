import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { EcosystemDiagram } from '../EcosystemDiagram'
import { PlatformStart } from './PlatformStart'
import './AboutPage.css'

// Values come from the Figma frame "About us / Desktop 1440" (877:21782).

const OLD_WAY = [
  'Your phone number is the price of looking.',
  'Costs show up at closing.',
  'Sign with an agent before the first tour.',
  'Five apps, a dozen email threads.',
]
const NEW_WAY = [
  'Browse and ask freely. Sellers see an alias.',
  'Monthly cost and cash to close on every home.',
  'Tour on demand. Bring in an agent when you want one.',
  'One timeline everyone follows.',
]
const ROADMAP = [
  { when: 'Now', title: 'New York City', body: 'Buyers, sellers and agents on one deal, with real NY costs.', now: true },
  { when: 'Next', title: 'Home pros', body: 'Inspectors and contractors booked inside the deal.' },
  { when: 'Later', title: 'More cities', body: 'State by state, with the rules of each market built in.' },
]
// Figma also has three "Full name / Role" placeholder cards; they appear once real people are added here.
const TEAM = [
  { name: 'Esther Olu', role: 'Founder & CEO' },
  { name: 'Kayode Adenyi', role: 'Head of Development' },
  { name: 'Jaiye Tishe', role: 'Head of Growth' },
]
const initials = (name: string) => name.split(' ').map((w) => w[0]).join('').slice(0, 2)

export default function AboutPage() {
  return (
    <MarketingLayout>
      <div className="about-page">
        <section className="ab-hero">
          <div className="ab-container">
            <p className="ab-kicker">About throuly</p>
            <h1>Home buying should be private, clear and fair.</h1>
            <p className="ab-lead">So we built one place where buyers, sellers, agents and home pros work on the same deal, on their own terms.</p>
          </div>
        </section>

        <section className="ab-section">
          <div className="ab-container ab-manifesto">
            <p className="ab-label">Why we exist</p>
            <p className="ab-statement">
              The biggest deal most people ever make still means handing your number to strangers, guessing the real
              costs, and signing a contract before you’ve even seen a house. We think that’s backwards.
            </p>
          </div>
          <div className="ab-container ab-vm">
            <div className="is-dark"><p className="ab-label">Our vision</p><p>To create a world where real estate is seamlessly connected, accessible to all, and without borders.</p></div>
            <div><p className="ab-label">Our mission</p><p>To remove the fragments and give back control so your real estate dreams can be realized.</p></div>
          </div>
        </section>

        <section className="ab-section is-canvas">
          <div className="ab-container">
            <h2 className="ab-h2">What we changed</h2>
            <div className="ab-compare">
              <div><p className="ab-label">The old way</p><ul>{OLD_WAY.map((t) => <li key={t}>{t}</li>)}</ul></div>
              <div className="is-dark"><p className="ab-label">The throuly way</p><ul>{NEW_WAY.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </div>
          </div>
        </section>

        <section className="ab-eco">
          <div className="ab-container ab-eco-grid">
            <div>
              <p className="ab-kicker">One platform</p>
              <h2 className="ab-h2">Built for everyone on the deal</h2>
              <p className="ab-lead">Four sides, one shared timeline. Nobody sees your information until you share it.</p>
              <dl className="ab-eco-stats">
                <div><dt>4</dt><dd>sides</dd></div>
                <div><dt>1</dt><dd>shared deal</dd></div>
                <div><dt>0</dt><dd>data sold</dd></div>
              </dl>
              <Link className="mkt-btn ab-btn ab-btn-light" to="/#how">See how it works</Link>
            </div>
            <EcosystemDiagram />
          </div>
        </section>

        <section className="ab-numbers">
          <dl className="ab-container">
            <div><dt>4</dt><dd>sides on one deal</dd></div>
            <div><dt>50</dt><dd>states covered</dd></div>
            <div><dt>$0</dt><dd>made selling your data</dd></div>
            <div><dt>NYC</dt><dd>our first city</dd></div>
          </dl>
        </section>

        <section className="ab-section">
          <div className="ab-container">
            <h2 className="ab-h2">Where we are going</h2>
            <ol className="ab-road">
              {ROADMAP.map((step) => (
                <li key={step.title} className={step.now ? 'is-now' : undefined}>
                  <p className="ab-label">{step.when}</p>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ab-section is-canvas">
          <div className="ab-container">
            <div className="ab-team-head">
              <h2 className="ab-h2">The people behind it</h2>
              <p>Real estate, product and engineering, building in New York.</p>
            </div>
            <ul className="ab-team">
              {TEAM.map((person) => (
                <li key={person.name}>
                  <span className="ab-photo" aria-hidden="true">{initials(person.name)}</span>
                  <b>{person.name}</b>
                  <small>{person.role}</small>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ab-section">
          <div className="ab-container">
            <div className="ab-join">
              <div>
                <h2 className="ab-h2">Start on your terms.</h2>
                <p>Free to start. No phone number needed to look around.</p>
                <div className="ab-actions">
                  <Link className="mkt-btn ab-btn ab-btn-light" to="/signup">Start free</Link>
                  <a className="mkt-btn ab-btn ab-btn-light" href="mailto:info@throuly.com">Contact us</a>
                </div>
              </div>
              <img src="/marketing/scout-house-1.jpg" alt="" loading="lazy" />
            </div>
          </div>
        </section>

        <PlatformStart quiet />
      </div>
    </MarketingLayout>
  )
}
