import { useState, type CSSProperties } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { PlatformStart } from './PlatformStart'
import './CashBackPage.css'

// Values come from the Figma frame "Equity / Desktop 1440" (1195:32179).
// One price drives every number on the page so they always agree:
// commission 2.5%, throuly flat fee $2,500, optional consultation $750,
// compared with a rebate service that keeps 1% of the price.
const COMMISSION = 0.025
const FLAT_FEE = 2500
const CONSULT = 750
const REBATE_FEE = 0.01
const MIN = 350000
const MAX = 1500000

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`

function Calculator({ price, setPrice }: { price: number; setPrice: (n: number) => void }) {
  const back = Math.max(0, price * COMMISSION - FLAT_FEE - CONSULT)
  return (
    <div className="cb-calc">
      <p className="cb-calc-label">Your equity at closing</p>
      <label className="cb-slider">
        <span><b>Home price</b><strong>{money(price)}</strong></span>
        <input
          type="range"
          min={MIN}
          max={MAX}
          step={5000}
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          style={{ '--fill': `${((price - MIN) / (MAX - MIN)) * 100}%` } as CSSProperties}
        />
      </label>
      <div className="cb-math">
        <p><span>Buyer agent commission, 2.5%</span><b>{money(price * COMMISSION)}</b></p>
        <p><span>throuly flat fee</span><b>−{money(FLAT_FEE)}</b></p>
        <p><span>Agent consultation, if used</span><b>−{money(CONSULT)}</b></p>
      </div>
      <div className="cb-total"><span>Equity to you at closing</span><strong>{money(back)}</strong></div>
      <p className="cb-fine">Sample numbers. Final fees to be confirmed.</p>
    </div>
  )
}

export default function CashBackPage() {
  const [price, setPrice] = useState(525000)
  const back = Math.max(0, price * COMMISSION - FLAT_FEE - CONSULT)
  const ours = FLAT_FEE + CONSULT
  const theirs = price * REBATE_FEE
  const priceK = `$${Math.round(price / 1000)}K`

  return (
    <MarketingLayout>
      <div className="cashback-page">
        <section className="cb-hero">
          <div className="cb-container cb-hero-grid">
            <div>
              <p className="cb-kicker">Equity</p>
              <h1>Turn your agent’s commission into equity.</h1>
              <p className="cb-lead">The seller usually pays your agent’s commission. With throuly, most of it comes back to you at closing as equity. Use it for closing costs or keep it in your home.</p>
              <div className="cb-actions">
                <Link className="mkt-btn cb-btn cb-btn-ghost" to="/signup?role=buy">Start free</Link>
                <a className="mkt-btn cb-btn cb-btn-light" href="#tours">Book a tour</a>
              </div>
              <dl className="cb-facts">
                <div><dt>{money(back)}</dt><dd>Back on a {priceK} home</dd></div>
                <div><dt>1 flat fee</dt><dd>Not 1% of the price</dd></div>
                <div><dt>No contract</dt><dd>Tour on demand</dd></div>
              </dl>
            </div>
            <div className="cb-hero-visual">
              <img src="/marketing/list-hero.jpg" alt="" />
              <Calculator price={price} setPrice={setPrice} />
            </div>
          </div>
        </section>

        <section className="cb-section is-canvas">
          <div className="cb-container">
            <h2 className="cb-h2">Two ways to use it</h2>
            <p className="cb-sub">You choose before closing. We set it up with your lender.</p>
            <div className="cb-ways">
              <article className="cb-way is-dark">
                <img src="/marketing/numbers-home.jpg" alt="" loading="lazy" />
                <div>
                  <h3>Cover your closing costs</h3>
                  <p>Put it toward taxes, title and lender fees. Bring less cash on closing day.</p>
                  <span className="cb-way-stat"><b>{money(back)}</b><small>less cash to close</small></span>
                </div>
              </article>
              <article className="cb-way">
                <img src="/marketing/bedroom.jpg" alt="" loading="lazy" />
                <div>
                  <h3>Keep it as equity</h3>
                  <p>Lower the price or add it to your down payment. Own more of your home from day one.</p>
                  <span className="cb-way-stat is-green"><b>+{money(back)}</b><small>equity on day one</small></span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="cb-fees">
          <div className="cb-container cb-fees-grid">
            <div>
              <h2 className="cb-h2">Keep more than a 1% fee</h2>
              <p className="cb-sub">Many services take 1% of the price. throuly charges one flat fee, plus a consultation only if you want an agent.</p>
              <p className="cb-keep">You keep {money(theirs - ours)} more equity on a {money(price)} home.</p>
              <div className="cb-bars">
                <p><span>throuly</span><b>{money(ours)}</b></p>
                <div className="cb-bar"><i style={{ width: `${Math.min(100, (ours / theirs) * 100)}%` }} /></div>
                <p><span>1% rebate</span><b>{money(theirs)}</b></p>
                <div className="cb-bar is-them"><i style={{ width: '100%' }} /></div>
              </div>
            </div>
            <div className="cb-fee-cards">
              <div className="cb-fee-card">
                <b className="cb-fee-name">throuly</b>
                <p><span>Flat fee</span><em>{money(FLAT_FEE)}</em></p>
                <p><span>Consultation, if used</span><em>{money(CONSULT)}</em></p>
                <p className="cb-fee-total"><span>Total</span><strong>{money(ours)}</strong></p>
              </div>
              <div className="cb-fee-card is-them">
                <b className="cb-fee-name">1% service</b>
                <p><span>1% of the price</span><em>{money(theirs)}</em></p>
                <p><span>Consultation</span><em>Included</em></p>
                <p className="cb-fee-total"><span>Total</span><strong>{money(theirs)}</strong></p>
              </div>
            </div>
          </div>
        </section>

        <section className="cb-section" id="tours">
          <div className="cb-container cb-tours-grid">
            <div>
              <h2 className="cb-h2">Tour on demand. No long contract.</h2>
              <p className="cb-sub">Book a showing when you’re ready. A licensed local agent meets you there. With throuly directly, you sign nothing. If you hire an agent, they may ask you to sign a New York buyer agreement.</p>
              <dl className="cb-list">
                <div><dt>Book in minutes</dt><dd>Pick a home and a time that works for you.</dd></div>
                <div><dt>Licensed agents only</dt><dd>Every agent is checked by throuly.</dd></div>
                <div><dt>Pay only if you use one</dt><dd>The consultation fee applies only when you book an agent.</dd></div>
              </dl>
              <Link className="mkt-btn mkt-btn-primary cb-btn" to="/signup?role=buy">Book a tour</Link>
            </div>
            <div className="cb-tour-card">
              <img src="/marketing/equity-tour.jpg" alt="" loading="lazy" />
              <div className="cb-tour-row">
                <span className="cb-date"><small>Sat</small><b>14</b></span>
                <span className="cb-tour-text"><b>43-12 47th St, Sunnyside</b><small>Agent meets you at 11:00 AM</small></span>
                <span className="cb-booked">✓ Booked</span>
              </div>
            </div>
          </div>
        </section>

        <PlatformStart quiet />
      </div>
    </MarketingLayout>
  )
}
