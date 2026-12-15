import { useEffect, useMemo, useState } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { MarketingLayout } from '../MarketingLayout'
import { AnalyzerTabs } from '../MarketingTabs'
import { marketForPlace, marketHeatIndex } from './placeMarkets'
import { exportPdf, PRINT_CSS } from './printReport'

const SECTIONS = [
  ['summary', 'Summary'],
  ['overview', 'Market overview'],
  ['costs', 'Ownership costs'],
  ['returns', 'Investment potential'],
  ['comps', 'Comparable properties'],
  ['programs', 'First-time buyer programs'],
]

const TEMPS = ['Buyer’s', 'Cool', 'Balanced', 'Warm', 'Seller’s']

function mortgagePayment(principal: number, annualRate: number, years = 30) {
  const r = annualRate / 12
  const n = years * 12
  if (principal <= 0) return 0
  if (r === 0) return principal / n
  return (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1)
}

function money(value: number) {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

function chipClass(kind?: string) {
  const key = (kind ?? '').toLowerCase()
  if (key === 'low' || key === 'above average' || key === 'hot' || key === 'tight') return 'chip chip-hot'
  if (key === 'typical' || key === 'slow' || key === 'fast' || key === 'near average' || key === 'flat') return 'chip chip-typical'
  if (key === 'balanced' || key === 'cooling' || key === 'loose' || key === 'below average') return 'chip chip-balanced'
  return 'chip chip-rise'
}

function toneClass(tone: string) {
  if (tone === 'caution') return 'tone tone-caution'
  if (tone === 'good') return 'tone tone-good'
  return 'tone tone-neutral'
}

function toneWord(tone: string) {
  if (tone === 'caution') return 'Caution'
  if (tone === 'good') return 'Favorable'
  return 'Neutral'
}

const TEMP_NOTES = [
  'Buyers have more leverage. There is more supply than demand.',
  'The market is cooling. Buyers have a little more room to negotiate.',
  'Supply and demand are about even. Prices should stay steady.',
  'Demand is ahead of supply. Homes are selling faster than they are listed.',
  'Sellers have the edge. Well-priced homes are still moving quickly.',
]

function labeledChart(values: number[]) {
  const marks = new Map<number, string>([[0, 'Q4 21']])
  if (values.length > 1) marks.set(values.length - 1, 'Q4 26')
  if (values.length >= 6) {
    marks.set(2, 'Q1 23')
    marks.set(3, 'Q2 24')
    marks.set(4, 'Q3 25')
  }
  return values.map((dollars, index) => ({ v: dollars / 1000, label: marks.get(index) ?? '' }))
}

function axisFor(values: number[]) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  if (max <= 460 && min >= 300) {
    return { yMin: 325, yMax: 450, ticks: [450, 425, 400, 375, 350, 325] }
  }
  const pad = Math.max(25, Math.round((max - min) * 0.45) || 25)
  const yMin = Math.max(0, Math.floor((min - pad) / 25) * 25)
  let yMax = Math.ceil((max + pad * 0.35) / 25) * 25
  if (yMax <= yMin) yMax = yMin + 125
  const step = (yMax - yMin) / 5
  return { yMin, yMax, ticks: [0, 1, 2, 3, 4, 5].map((index) => Math.round(yMax - step * index)) }
}

export default function MarketAnalysisPage() {
  const [params] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const place = params.get('place')?.trim() ?? ''
  const snapshot = useMemo(() => marketForPlace(place), [place])
  const isInvest = params.get('intent') === 'invest'
  const intent = isInvest ? 'Investor view' : 'Buyer view'
  const rentTo = place ? `/analyzer/rent-vs-buy?place=${encodeURIComponent(place)}` : '/analyzer/rent-vs-buy'
  const [note] = useState<string | null>(null)
  const [range, setRange] = useState<'1Y' | '3Y' | '5Y'>('5Y')
  const [down, setDown] = useState(0.2)
  const [rate, setRate] = useState(6.5)
  const [program, setProgram] = useState(0)
  const [helpful, setHelpful] = useState<string | null>(null)
  const [active, setActive] = useState(() => {
    const id = location.hash.replace('#', '')
    return SECTIONS.some(([sid]) => sid === id) ? id : 'summary'
  })

  const loan = useMemo(() => {
    const price = snapshot.medianPrice
    const cashDown = price * down
    const principal = price - cashDown
    const monthly = mortgagePayment(principal, rate / 100)
    const closing = price * 0.032
    const cashIn = cashDown + closing
    const noi = snapshot.monthlyRent * 12 - snapshot.taxAnnual - snapshot.insuranceAnnual
    const cashFlow = noi - monthly * 12
    const coc = cashIn === 0 ? 0 : cashFlow / cashIn
    return { cashDown, monthly, cashFlow, coc, closing }
  }, [down, rate, snapshot])

  const typical = useMemo(() => {
    const mortgage = snapshot.mortgageMonthly
    const tax = Math.round(snapshot.taxAnnual / 12)
    const insurance = Math.round(snapshot.insuranceAnnual / 12)
    const parts = mortgage + tax + insurance
    const share = (part: number) => (parts === 0 ? 0 : Math.round((part / parts) * 100))
    const mortgageShare = share(mortgage)
    const taxShare = share(tax)
    const insuranceShare = Math.max(0, 100 - mortgageShare - taxShare)
    const labeled = snapshot.costsLabel.match(/^(\$[\d,]+)/)
    return {
      mortgage,
      tax,
      insurance,
      totalLabel: labeled?.[1] ?? money(parts),
      mortgageShare,
      taxShare,
      insuranceShare,
    }
  }, [snapshot])

  const fullChart = labeledChart(snapshot.chart)
  const axis = axisFor(fullChart.map((point) => point.v))
  const points = range === '1Y' ? fullChart.slice(-2) : range === '3Y' ? fullChart.slice(-4) : fullChart
  const temperature = marketHeatIndex(snapshot.inventoryMonths, snapshot.daysOnMarket, snapshot.trendTone)
  const region = snapshot.label.match(/,\s*([A-Z]{2})$/)?.[1] ?? 'the area'
  const trendChip = snapshot.trendTone === 'falling' ? 'Cooling' : snapshot.trendTone === 'flat' ? 'Flat' : 'Rising'
  const rentChip = snapshot.monthlyRent <= 2300 ? 'Low' : 'Moderate'
  const comp = snapshot.label === 'New York, NY'
    ? { price: 422_000, address: '412 Maple St, New York', beds: '3 bd', baths: '2 ba', sqft: '1,640', distance: '0.4 mi', sold: 'Sep 12, 2026', perSqft: 257 }
    : {
        price: Math.round((snapshot.medianPrice * 0.97) / 1000) * 1000,
        address: snapshot.label,
        beds: '3 bd',
        baths: '2 ba',
        sqft: '1,640',
        distance: '0.6 mi',
        sold: 'Sep 12, 2026',
        perSqft: Math.round((snapshot.medianPrice * 0.97) / 1640),
      }

  useEffect(() => {
    const id = location.hash.replace('#', '')
    if (!SECTIONS.some(([sid]) => sid === id)) return
    setActive(id)
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 40)
    return () => window.clearTimeout(timer)
  }, [location.hash])

  function jump(id: string) {
    setActive(id)
    navigate(`${location.pathname}${location.search}#${id}`, { replace: true })
  }

  if (!place) return <Navigate to="/analyzer" replace />

  return (
    <MarketingLayout>
      <AnalyzerTabs active="market" />
      <div className="market">
        <div className="market-band">
          <div className="mkt-container">
            <header className="market-head">
              <div className="market-title">
                <h1>{snapshot.label}</h1>
                <p className="tags">
                  <span className="pill">Market analysis</span>
                  <span className="pill pill-accent">{intent}</span>
                  <span className="pill pill-dot">Estimate</span>
                  <span className="generated">Generated 9:41 PM</span>
                </p>
                <p className="estimate">Figures are estimates for {snapshot.label}.</p>
              </div>
              <div className="head-actions">
                <Link className="mkt-btn mkt-btn-secondary btn-md" to="/signup?role=buy">
                  <HeartIcon /> Save analysis
                </Link>
                <button type="button" className="mkt-btn mkt-btn-secondary btn-md" onClick={() => exportPdf(`throuly market analysis – ${snapshot.label}`)}>
                  <DocIcon /> Export PDF
                </button>
              </div>
            </header>
            {note ? <p key={note} className="note" role="status">{note}</p> : null}
          </div>
        </div>
        <div className="mkt-container market-body">
          <div className="market-layout">
            <aside>
              <nav aria-label="Analysis sections">
                {SECTIONS.filter(([sid]) => isInvest || sid !== 'returns').map(([id, label]) => (
                  <button key={id} type="button" className={active === id ? 'is-on' : ''} aria-current={active === id ? 'true' : undefined} onClick={() => jump(id)}>
                    {label}
                  </button>
                ))}
              </nav>
              <span className="aside-rule" aria-hidden="true" />
              <Link className="mkt-btn mkt-btn-secondary btn-md side-save" to="/signup?role=buy">
                <HeartIcon /> Save analysis
              </Link>
            </aside>
            <div className="market-main">
              <article className="ma-card" id="summary">
                <p className="ma-kicker">Summary</p>
                <h2>{isInvest ? snapshot.summary : snapshot.summary.replace(/ and returns are [^.]+\./, '.')}</h2>
                <dl>
                  <div><dt>Market</dt><dd>{snapshot.marketLabel}</dd><span className={toneClass(snapshot.marketTone)}>{toneWord(snapshot.marketTone)}</span></div>
                  <div><dt>Costs</dt><dd>{snapshot.costsLabel}</dd><span className={toneClass(snapshot.costsTone)}>{toneWord(snapshot.costsTone)}</span></div>
                  {isInvest && <div><dt>Returns</dt><dd>{snapshot.returnsLabel}</dd><span className={toneClass(snapshot.returnsTone)}>{toneWord(snapshot.returnsTone)}</span></div>}
                </dl>
                <div className="summary-ctas">
                  <Link className="mkt-btn mkt-btn-primary btn-md" to="/scout">See homes in Scout <ArrowIcon /></Link>
                  <Link className="mkt-btn mkt-btn-secondary btn-md" to={rentTo}>Compare rent vs buy</Link>
                </div>
              </article>

              <article className="ma-card" id="overview">
                <h2>Market overview</h2>
                <div className="stat-grid">
                  <div><span>Median home price</span><strong>{money(snapshot.medianPrice)}</strong><small>Typical sale price in the area.</small></div>
                  <div><span>Price trend (YoY)</span><strong>{snapshot.priceTrend} <em className={chipClass(trendChip)}>{trendChip}</em></strong><small>Change over the last 12 months.</small></div>
                  <div><span>Days on market</span><strong>{snapshot.daysOnMarket} days <em className={chipClass(snapshot.daysTone)}>{snapshot.daysTone}</em></strong><small>Time from listing to offer.</small></div>
                  <div><span>Inventory</span><strong>{snapshot.inventoryMonths.toFixed(1)} mo <em className={chipClass(snapshot.inventoryTone)}>{snapshot.inventoryTone}</em></strong><small>Months of supply on the market.</small></div>
                  <div><span>Population</span><strong>{snapshot.population}</strong><small>Residents in the area.</small></div>
                  <div><span>Cost of living</span><strong>{snapshot.costOfLiving} <em className={chipClass(snapshot.costTone)}>{snapshot.costTone}</em></strong><small>US average is 100.</small></div>
                </div>
                <div className="chart-box">
                  <div className="chart-head">
                    <h3>Median price</h3>
                    <div className="year-range" role="group" aria-label="Median price range">
                      {(['1Y', '3Y', '5Y'] as const).map((item) => (
                        <button key={item} type="button" className={range === item ? 'is-on' : ''} aria-pressed={range === item} onClick={() => setRange(item)}>{item}</button>
                      ))}
                    </div>
                  </div>
                  <PriceChart points={points} yMin={axis.yMin} yMax={axis.yMax} ticks={axis.ticks} />
                </div>
                <div className="temp">
                  <h3>Market temperature</h3>
                  <div className="temp-scale" role="img" aria-label={`Market temperature is ${TEMPS[temperature]}`}>
                    <div className="temp-track">
                      {TEMPS.map((name, index) => (
                        <span key={name} className={index === temperature ? 'is-now' : ''}>
                          {index === temperature ? <i>Now</i> : null}
                        </span>
                      ))}
                    </div>
                    <div className="temp-labels">
                      {TEMPS.map((name, index) => (
                        <span key={name} className={index === temperature ? 'is-now' : ''}>{name}</span>
                      ))}
                    </div>
                  </div>
                  <p className="temp-note">{TEMP_NOTES[temperature]}</p>
                </div>
              </article>

              <article className="ma-card" id="costs">
                <h2>Ownership costs</h2>
                <div className="cost-grid">
                  <div className="cost-table">
                    <table>
                      <thead><tr><th>Cost item</th><th>Annual</th><th>Monthly</th></tr></thead>
                      <tbody>
                        <tr><td>Property tax</td><td>{money(snapshot.taxAnnual)}</td><td>{money(typical.tax)}</td></tr>
                        <tr><td>Home insurance</td><td>{money(snapshot.insuranceAnnual)}</td><td>{money(typical.insurance)}</td></tr>
                        <tr className="hoa"><td>HOA</td><td>Varies</td><td>—</td></tr>
                        <tr className="total"><td>Total</td><td>{money(snapshot.taxAnnual + snapshot.insuranceAnnual)}</td><td>{money((snapshot.taxAnnual + snapshot.insuranceAnnual) / 12)}</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="month-goes">
                    <h3>Where a typical month goes</h3>
                    <p className="month-sub">With 20% down at a 6.5% rate</p>
                    <div className="hbar" aria-hidden="true">
                      <span className="hbar-mort" style={{ flex: `${typical.mortgageShare} 1 0` }} />
                      <span className="hbar-tax" style={{ flex: `${typical.taxShare} 1 0` }} />
                      <span className="hbar-ins" style={{ flex: `${typical.insuranceShare} 1 0` }} />
                    </div>
                    <ul>
                      <li><i className="dot mort" /> Mortgage <b>{money(typical.mortgage)} ({typical.mortgageShare}%)</b></li>
                      <li><i className="dot tax" /> Property tax <b>{money(typical.tax)} ({typical.taxShare}%)</b></li>
                      <li><i className="dot ins" /> Insurance <b>{money(typical.insurance)} ({typical.insuranceShare}%)</b></li>
                    </ul>
                    <p className="month-total">Total a month <strong>{typical.totalLabel}</strong></p>
                  </div>
                </div>
                <p className="closing"><InfoIcon /> Closing costs are about 3.2% of the price. On {money(snapshot.medianPrice)} that is roughly {money(loan.closing)}.</p>
              </article>

              {isInvest && (
              <article className="ma-card" id="returns">
                <h2>Investment potential</h2>
                <div className="returns-grid">
                  <div><span>Monthly rent</span><strong>{money(snapshot.monthlyRent)} <em className={chipClass(rentChip)}>{rentChip}</em></strong><small>Typical rent for a similar home.</small></div>
                  <div><span>Gross yield</span><strong>{snapshot.grossYield} <em className="chip chip-rise">Moderate</em></strong><small>Yearly rent divided by price.</small></div>
                  <div><span>Cap rate</span><strong>{snapshot.capRate} <em className="chip chip-rise">Moderate</em></strong><small>Rent minus tax and insurance.</small></div>
                  <div><span>Price-to-rent</span><strong>{snapshot.priceToRent} <em className="chip chip-rise">Moderate</em></strong><small>Lower is better for buyers.</small></div>
                </div>
                <div className="loan-panel">
                  <h3>What if you change the loan?</h3>
                  <div className="loan-row">
                    <div>
                      <span className="loan-label">Down payment</span>
                      <div className="down-picks" role="group" aria-label="Down payment">
                        {[0.1, 0.2, 0.3].map((value) => (
                          <button key={value} type="button" className={down === value ? 'is-on' : ''} aria-pressed={down === value} onClick={() => setDown(value)}>{Math.round(value * 100)}%</button>
                        ))}
                      </div>
                      <p className="loan-sub">{money(loan.cashDown)} up front</p>
                    </div>
                    <label className="rate-col">
                      <span className="loan-label">Interest rate</span>
                      <span className="rate-row">
                        <input
                          className="rate-input"
                          type="number"
                          min={0}
                          step={0.1}
                          value={rate}
                          onChange={(event) => setRate(Number(event.target.value) || 0)}
                        />
                        <span className="rate-unit">%</span>
                      </span>
                      <span className="loan-sub">30-year fixed</span>
                    </label>
                    <div className="coc">
                      <span className="loan-label">Cash-on-cash return</span>
                      <strong className={loan.coc < 0 ? 'neg' : ''}>
                        {loan.coc.toLocaleString('en-US', { style: 'percent', maximumFractionDigits: 1 })}
                      </strong>
                      <p className="loan-sub">{money(loan.cashFlow)} a year after the mortgage</p>
                    </div>
                  </div>
                  <p className={loan.cashFlow < 0 ? 'warn' : 'loan-sub'}>
                    {loan.cashFlow < 0 ? <WarnIcon /> : null}
                    {loan.cashFlow < 0
                      ? 'Rent does not cover the mortgage at this setup. You would add cash each month.'
                      : 'Rent covers the mortgage at this setup.'}
                  </p>
                </div>
                <Link className="mkt-btn mkt-btn-primary btn-md roi" to={rentTo}>Calculate your ROI <ArrowIcon /></Link>
              </article>
              )}

              <article className="ma-card" id="comps">
                <div className="section-head">
                  <h2>Comparable properties</h2>
                  <span className="pill">Free: 1 of 3</span>
                </div>
                <div className="comp-grid">
                  <article className="comp">
                    <strong>{money(comp.price)}</strong>
                    <p className="addr"><PinIcon /> {comp.address}</p>
                    <p className="meta"><span className="pill">{comp.beds}</span><span className="pill">{comp.baths}</span><span className="pill">{comp.sqft} sqft</span></p>
                    <dl>
                      <div><dt>Distance</dt><dd>{comp.distance}</dd></div>
                      <div><dt>Sold</dt><dd>{comp.sold}</dd></div>
                      <div><dt>Per sqft</dt><dd>{money(comp.perSqft)}</dd></div>
                    </dl>
                  </article>
                  <LockCard />
                  <LockCard />
                </div>
                <p className="comps-note">Based on similar properties in the area. Actual comps need MLS data.</p>
              </article>

              <article className="ma-card" id="programs">
                <h2>First-time buyer programs</h2>
                <p className="programs-lead">Programs available in {region}. Details change, so confirm with a lender.</p>
                <div className="program-list">
                  {snapshot.programs.map((item, index) => {
                    const open = program === index
                    return (
                      <div key={item.name} className={open ? 'program is-open' : 'program'}>
                        <button type="button" aria-expanded={open} onClick={() => setProgram(open ? -1 : index)}>
                          <span>{item.name}</span>
                          <span className="mark" aria-hidden="true">{open ? <MinusIcon /> : <PlusIcon />}</span>
                        </button>
                        <div className="program-wrap" aria-hidden={!open} {...(open ? {} : { inert: "" })}>
                          <div className="program-body">
                            <p>{item.body || 'Details change, so confirm the current terms with a lender.'}</p>
                            <p className="helpful">
                              Was this helpful?
                              <button type="button" aria-label="Yes" className={helpful === `${index}-up` ? 'is-on' : ''} onClick={() => setHelpful(`${index}-up`)}><ThumbIcon /></button>
                              <button type="button" aria-label="No" className={helpful === `${index}-down` ? 'is-on' : ''} onClick={() => setHelpful(`${index}-down`)}><ThumbIcon down /></button>
                              {helpful?.startsWith(`${index}-`) ? <span>Thanks</span> : null}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.market { background: #f7f7fc; color: #000929; font-family: var(--mkt-sans); overflow-x: clip; }

/* Report header, Figma 6:6318 */
.market-band { background: #fff; border-bottom: 1px solid #e5e6ea; }
.market-band .mkt-container { padding-top: 80px; padding-bottom: 64px; }
.market-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; }
.market-title { min-width: 0; }
.market-head h1 { margin: 0; font-size: 56px; line-height: 64px; font-weight: 600; letter-spacing: -2px; color: #000929; overflow-wrap: anywhere; }
.tags { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin: 16px 0 0; }
.estimate { margin: 8px 0 0; color: #6e7698; font-size: 14px; line-height: 20px; }
.generated { color: #6e7698; font-size: 14px; line-height: 20px; }
.head-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.note { margin: 16px 0 0; padding: 12px 16px; border-radius: 12px; background: #f7f7fc; color: #2e3a66; font-size: 14px; line-height: 20px; animation: ma-note-in 300ms ease-out both; }
/* Save and Export open a toast in Figma: 200ms dissolve and 300ms move in from the top */
@keyframes ma-note-in { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }

/* Buttons: Figma Button Medium (40px) and Small (32px) */
.market .mkt-btn.btn-md { min-height: 40px; height: 40px; padding: 0 16px; font-size: 14px; line-height: 20px; }
.market .mkt-btn.btn-sm { min-height: 32px; height: 32px; padding: 0 12px; gap: 6px; font-size: 14px; line-height: 20px; }
.market .mkt-btn svg { flex: none; }

/* Badges, Figma Badge 3:461 */
.pill, .tone, .chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 8px;
  box-sizing: border-box;
  border-radius: 999px;
  background: #edeef2;
  color: #5f647c;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  font-style: normal;
  letter-spacing: 0;
  white-space: nowrap;
  flex: none;
}
.pill-accent { background: #f7f7fc; color: #2e3a66; }
.tone::before, .chip::before, .pill-dot::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none; }
.chip-rise, .tone-caution { background: #fffaeb; color: #a35f00; }
.chip-typical, .chip-balanced { background: #f7f7fc; color: #2e3a66; }
.chip-typical::before, .chip-balanced::before { background: #000929; }
.chip-hot { background: #fef3f2; color: #b42318; }
.chip-hot::before { background: #d92d20; }
.tone-good { background: #e5f6ea; color: #1d8a4c; }

/* Body, Figma 6:6329 */
.market-body { padding-top: 48px; padding-bottom: 120px; }
.market-layout { display: grid; grid-template-columns: 280px minmax(0, 1fr); gap: 48px; align-items: start; }
.market aside {
  position: sticky;
  top: 88px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 12px;
  border: 1px solid #e5e6ea;
  border-radius: 16px;
  background: #fff;
}
.market aside nav { display: flex; flex-direction: column; gap: 4px; }
.market aside nav button {
  padding: 10px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #5f647c;
  font: inherit;
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  transition: background 200ms ease-out, color 200ms ease-out;
}
.market aside nav button:hover { color: #000929; background: #f6f7fa; }
.market aside nav button.is-on { background: #f7f7fc; color: #2e3a66; font-weight: 600; }
.aside-rule { display: block; height: 1px; background: #e5e6ea; }
.market .side-save { width: 100%; margin: 8px 0; }
.market-main { display: flex; flex-direction: column; gap: 24px; min-width: 0; }
.ma-card {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
  padding: 32px;
  border: 1px solid #e5e6ea;
  border-radius: 24px;
  background: #fff;
  scroll-margin-top: 88px;
}
.ma-card > * { margin: 0; }
.ma-card h2 { font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -0.5px; color: #000929; }
.ma-card h3 { margin: 0; font-size: 18px; line-height: 26px; font-weight: 600; letter-spacing: -0.2px; color: #000929; }
.ma-card dl, .ma-card dt, .ma-card dd { margin: 0; }

/* Summary, Figma 6:6347 */
.ma-kicker { font-size: 14px; line-height: 20px; font-weight: 600; color: #2e3a66; }
#summary h2 { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
#summary dl div { display: flex; align-items: center; gap: 16px; padding: 16px 0; border-top: 1px solid #e5e6ea; }
#summary dt { flex: none; width: 160px; font-size: 16px; line-height: 24px; font-weight: 500; color: #5f647c; }
#summary dd { flex: 1 1 0; min-width: 0; font-size: 16px; line-height: 24px; font-weight: 600; color: #000929; }
.summary-ctas { display: flex; gap: 12px; flex-wrap: wrap; }

/* Market stat, Figma 6:6369 */
.stat-grid, .returns-grid { display: grid; gap: 24px; min-width: 0; }
.stat-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.returns-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.stat-grid > div, .returns-grid > div { display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 24px; border: 1px solid #e5e6ea; border-radius: 16px; background: #fff; }
.stat-grid span, .returns-grid > div > span { font-size: 14px; line-height: 20px; font-weight: 500; color: #5f647c; }
.stat-grid strong, .returns-grid strong { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; font-size: 32px; line-height: 40px; font-weight: 600; letter-spacing: -0.8px; color: #000929; }
.stat-grid small, .returns-grid small { font-size: 14px; line-height: 20px; color: #6e7698; }
@media (min-width: 1200px) {
  .returns-grid strong { flex-wrap: nowrap; gap: 8px; }
}

/* Price chart, Figma 6:6375 */
.chart-box { display: flex; flex-direction: column; gap: 24px; padding: 24px; border: 1px solid #e5e6ea; border-radius: 16px; min-width: 0; }
.chart-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.year-range, .down-picks { display: inline-flex; gap: 4px; padding: 4px; border-radius: 999px; background: #f6f7fa; }
.down-picks { background: #fff; }
.year-range button, .down-picks button {
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #5f647c;
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: background 150ms ease-out, color 150ms ease-out;
}
.year-range button:hover, .down-picks button:hover { color: #000929; }
.year-range button.is-on, .down-picks button.is-on { background: #000929; color: #fff; }
.chart-frame { display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 16px; min-width: 0; }
.y-axis { height: 232px; display: flex; flex-direction: column; justify-content: space-between; margin-top: -8px; margin-bottom: 8px; color: #6e7698; font-size: 12px; line-height: 16px; }
.y-axis span { white-space: nowrap; }
.plot { position: relative; min-width: 0; }
.plot svg { display: block; width: 100%; height: 216px; overflow: visible; }
.plot-now { position: absolute; width: 12px; height: 12px; box-sizing: border-box; border: 3px solid #fff; border-radius: 50%; background: #000929; transform: translate(-50%, -50%); box-shadow: 0 0 0 1px rgba(91, 75, 196, 0.12); }
.x-labels { position: relative; height: 16px; margin-top: 12px; }
.x-labels span { position: absolute; top: 0; color: #6e7698; font-size: 12px; line-height: 16px; white-space: nowrap; transform: translateX(-50%); }
.x-labels span[data-edge='start'] { transform: none; }
.x-labels span[data-edge='end'] { transform: translateX(-100%); }

/* Market temperature, Figma 6:6402 */
.temp { display: flex; flex-direction: column; gap: 12px; }
.temp h3, .temp p { margin: 0; }
.temp-scale { padding-top: 36px; }
.temp-track, .temp-labels { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px; }
.temp-track span { position: relative; height: 12px; border-radius: 999px; background: #e2def8; transition: background 200ms ease-out; }
.temp-track span.is-now { background: #000929; }
.temp-track i { position: absolute; left: 50%; bottom: calc(100% + 14px); transform: translateX(-50%); padding: 2px 8px; border-radius: 999px; background: #000929; color: #fff; font-size: 12px; line-height: 16px; font-weight: 600; font-style: normal; white-space: nowrap; }
.temp-labels { margin-top: 12px; text-align: center; color: #5f647c; font-size: 14px; line-height: 20px; }
.temp-labels .is-now { color: #000929; font-weight: 600; }
.temp-note { font-size: 16px; line-height: 24px; color: #5f647c; }

/* Ownership costs, Figma 6:6430 */
.cost-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; align-items: start; }
.cost-table { border: 1px solid #e5e6ea; border-radius: 16px; overflow: hidden; background: #fff; }
#costs table { width: 100%; border-collapse: collapse; border-spacing: 0; }
#costs th, #costs td { padding: 16px 20px; text-align: left; font-size: 16px; line-height: 24px; font-weight: 400; color: #000929; background: #fff; border-bottom: 1px solid #e5e6ea; }
#costs th:nth-child(n + 2), #costs td:nth-child(n + 2) { text-align: right; padding-left: 8px; }
#costs th:first-child, #costs td:first-child { padding-right: 8px; }
#costs thead th { background: #f6f7fa; color: #5f647c; font-size: 14px; line-height: 20px; font-weight: 600; }
#costs tr.total td { background: #f7f7fc; font-size: 14px; line-height: 20px; font-weight: 600; border-bottom: 0; }
.month-goes { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.month-goes h3 { margin: 0; }
.month-goes .month-sub { margin: -12px 0 0; font-size: 14px; line-height: 20px; color: #5f647c; }
.hbar { display: flex; gap: 2px; width: 100%; height: 16px; border-radius: 999px; overflow: hidden; }
.hbar span { display: block; height: 100%; min-width: 0; }
.hbar-mort, .dot.mort { background: #000929; }
.hbar-tax, .dot.tax { background: #000929; }
.hbar-ins, .dot.ins { background: #a79ce6; }
.month-goes ul { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; }
.month-goes li { display: flex; align-items: center; gap: 8px; font-size: 14px; line-height: 20px; color: #5f647c; }
.month-goes b { margin-left: auto; font-weight: 500; color: #000929; white-space: nowrap; }
.dot { display: inline-block; flex: none; width: 10px; height: 10px; border-radius: 50%; }
.month-total { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin: 0; padding-top: 12px; border-top: 1px solid #e5e6ea; font-size: 16px; line-height: 24px; font-weight: 600; color: #000929; }
.month-total strong { font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -0.5px; }
.closing { display: flex; gap: 12px; align-items: flex-start; padding: 16px; border-radius: 12px; background: #f6f7fa; font-size: 16px; line-height: 24px; color: #000929; }
.closing svg { flex: none; margin-top: 2px; color: #6e7698; }

/* Investment potential, Figma 6:6472 */
.loan-panel { display: flex; flex-direction: column; gap: 24px; padding: 24px; border-radius: 16px; background: #f7f7fc; }
.loan-panel > * { margin: 0; }
.loan-row { display: flex; flex-wrap: wrap; gap: 24px 32px; align-items: flex-start; }
.loan-label { display: block; margin-bottom: 8px; font-size: 14px; line-height: 20px; font-weight: 500; color: #5f647c; }
.loan-sub { display: block; margin: 8px 0 0; font-size: 14px; line-height: 20px; color: #6e7698; }
.rate-col { display: flex; flex-direction: column; width: 160px; }
.rate-row { display: flex; align-items: center; height: 40px; padding: 0 12px; box-sizing: border-box; border: 1px solid #c5c8d5; border-radius: 8px; background: #fff; transition: border-color 150ms ease-out; }
.rate-row:hover { border-color: #000929; }
.rate-row:focus-within { border-color: #000929; box-shadow: 0 0 0 3px rgba(91, 75, 196, 0.18); }
.rate-input { flex: 1 1 auto; min-width: 0; width: 100%; padding: 0; border: 0; background: transparent; color: #000929; -webkit-text-fill-color: #000929; font: inherit; font-size: 16px; line-height: 24px; font-weight: 500; appearance: textfield; outline: none; }
.rate-input::-webkit-outer-spin-button, .rate-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.rate-unit { flex: none; font-size: 16px; line-height: 24px; color: #5f647c; }
.coc { flex: 1 1 200px; min-width: 0; }
.coc .loan-label { margin-bottom: 4px; }
.coc strong { display: block; font-size: 40px; line-height: 48px; font-weight: 600; letter-spacing: -1.2px; color: #000929; }
.coc strong.neg { color: #b42318; }
.coc .loan-sub { margin-top: 4px; color: #5f647c; }
.warn { display: flex; gap: 8px; align-items: flex-start; font-size: 16px; line-height: 24px; font-weight: 500; color: #b42318; }
.warn svg { flex: none; margin-top: 4px; color: #d92d20; }
.ma-card .roi { align-self: flex-start; }

/* Comparable properties, Figma 6:6503 */
.section-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.section-head h2 { margin: 0; }
.comp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.comp, .comp-lock { min-width: 0; padding: 20px; border-radius: 16px; }
.comp { display: flex; flex-direction: column; gap: 12px; border: 1px solid #e5e6ea; background: #fff; }
.comp > * { margin: 0; }
.comp strong { font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -0.5px; color: #000929; }
.addr { display: flex; align-items: center; gap: 4px; font-size: 14px; line-height: 20px; color: #5f647c; }
.addr svg { flex: none; color: #6e7698; }
.meta { display: flex; flex-wrap: wrap; gap: 8px; }
.comp dl div { display: flex; justify-content: space-between; gap: 8px; padding: 12px 0; border-bottom: 1px solid #e5e6ea; font-size: 14px; line-height: 20px; }
.comp dt { color: #5f647c; }
.comp dd { font-weight: 500; color: #000929; text-align: right; }
.comp-lock { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; min-height: 240px; background: #f7f7fc; text-align: center; }
.comp-lock p { margin: 0; font-size: 16px; line-height: 24px; font-weight: 600; color: #000929; }
.lock { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: #fff; color: #000929; }
.comps-note { font-size: 14px; line-height: 20px; color: #6e7698; }

/* Programs, Figma 6:6531 and FAQ item 6:2092 / 6:2098 */
.programs-lead { font-size: 16px; line-height: 24px; color: #5f647c; }
.program-list { display: flex; flex-direction: column; gap: 12px; }
.program { padding: 20px 0; border-bottom: 1px solid #e5e6ea; }
.program > button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: #000929;
  -webkit-text-fill-color: #000929;
  font: inherit;
  font-size: 18px;
  line-height: 28px;
  font-weight: 500;
  letter-spacing: -0.1px;
  text-align: left;
  cursor: pointer;
}
.mark { display: grid; place-items: center; flex: none; width: 32px; height: 32px; border-radius: 50%; background: #f7f7fc; color: #000929; transition: background 250ms ease-out, color 250ms ease-out; }
.program.is-open .mark { background: #000929; color: #fff; }
.program-wrap { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 250ms ease-out, opacity 250ms ease-out; }
.program.is-open .program-wrap { grid-template-rows: 1fr; opacity: 1; }
.program-body { min-height: 0; overflow: hidden; padding-right: 48px; }
.program-body > p:first-child { margin: 12px 0 0; font-size: 16px; line-height: 24px; color: #5f647c; }
.helpful { display: flex; align-items: center; gap: 12px; margin: 12px 0 0; font-size: 14px; line-height: 20px; font-weight: 500; color: #5f647c; }
.helpful button { display: inline-grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 1px solid #e5e6ea; border-radius: 12px; background: #fff; color: #000929; cursor: pointer; transition: border-color 150ms ease-out, background 150ms ease-out; }
.helpful button:hover { background: #f6f7fa; }
.helpful button.is-on { border-color: #000929; background: #f6f7fa; }

/* Laptop: narrower aside, 2-up return stats, cost columns stack */
@media (max-width: 1199px) {
  .market-band .mkt-container { padding-top: 56px; padding-bottom: 48px; }
  .market-layout { grid-template-columns: 240px minmax(0, 1fr); gap: 24px; }
  .market-head h1 { font-size: 48px; line-height: 56px; letter-spacing: -2px; }
  .returns-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cost-grid { grid-template-columns: 1fr; gap: 24px; }
  .market-body { padding-bottom: 80px; }
}

/* Tablet and phone: the aside becomes the "Jump to" pill band from the 375 frame */
@media (max-width: 999px) {
  .market-body { padding-top: 0; }
  .market-layout { grid-template-columns: 1fr; gap: 24px; }
  .market aside {
    position: static;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-inline: calc(var(--ma-gutter, 32px) * -1);
    padding: 12px var(--ma-gutter, 32px);
    border: 0;
    border-bottom: 1px solid #e5e6ea;
    border-radius: 0;
  }
  .market aside nav { flex-direction: row; flex-wrap: wrap; gap: 8px; }
  .market aside nav button { height: 36px; padding: 0 16px; border-radius: 999px; font-size: 14px; line-height: 20px; font-weight: 500; transition: background 150ms ease-out, color 150ms ease-out; }
  .market aside nav button:hover { background: transparent; color: #000929; }
  .market aside nav button.is-on { background: #000929; color: #fff; font-weight: 500; }
  .aside-rule { display: none; }
  .market .side-save { width: auto; margin: 0; min-height: 36px; height: 36px; border-radius: 999px; }
  .stat-grid { gap: 16px; }
  .stat-grid > div, .returns-grid > div { padding: 20px; }
  .ma-card { padding: 28px; }
}

/* Phone, Figma Market analysis / Mobile 375 (58:15710) */
@media (max-width: 759px) {
  .market { --ma-gutter: 20px; }
  .market .mkt-container { padding-inline: 20px; }
  .market-band .mkt-container { padding-top: 40px; padding-bottom: 32px; }
  .market-head { gap: 16px; }
  .market-head h1 { font-size: 44px; line-height: 48px; letter-spacing: -2.5px; }
  .tags { margin-top: 16px; }
  .generated { width: 100%; font-size: 12px; line-height: 16px; }
  .estimate { font-size: 12px; line-height: 16px; }
  .head-actions { gap: 8px; }
  .market .head-actions .mkt-btn.btn-md, .market .side-save.btn-md { min-height: 32px; height: 32px; padding: 0 12px; gap: 6px; }
  .market-layout { gap: 24px; }
  .market-body { padding-bottom: 64px; }
  .market-main { gap: 16px; }
  .ma-card { gap: 16px; padding: 20px; border-radius: 24px; }
  .ma-card h2 { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  #summary h2 { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  #summary dl div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; padding: 12px 0; }
  #summary dt { grid-column: 1; grid-row: 1; width: auto; font-size: 14px; line-height: 20px; align-self: center; }
  #summary .tone { grid-column: 2; grid-row: 1; }
  #summary dd { grid-column: 1 / -1; grid-row: 2; }
  .summary-ctas { flex-direction: column; gap: 16px; }
  .market .summary-ctas .mkt-btn.btn-md { width: 100%; min-height: 48px; height: 48px; padding: 0 20px; font-size: 16px; line-height: 24px; }
  .stat-grid, .returns-grid { grid-template-columns: 1fr; gap: 16px; }
  .chart-box { padding: 16px; gap: 16px; }
  .chart-frame { grid-template-columns: 36px minmax(0, 1fr); gap: 8px; }
  .y-axis { height: 168px; }
  .plot svg { height: 152px; }
  .x-labels { margin-top: 12px; }
  .x-labels span[data-edge='mid'] { display: none; }
  .chart-head { flex-wrap: nowrap; }
  .year-range button { padding: 0 10px; }
  .temp { gap: 8px; }
  .temp-scale { padding-top: 32px; }
  .temp-track span { height: 10px; }
  .temp-track i { bottom: calc(100% + 8px); }
  .temp-labels { margin-top: 8px; font-size: 12px; line-height: 16px; }
  .temp-note { font-size: 14px; line-height: 20px; }
  .cost-table { border-radius: 12px; overflow-x: auto; }
  #costs th, #costs td { padding: 12px; font-size: 14px; line-height: 20px; }
  #costs thead th, #costs tr.total td { font-size: 12px; line-height: 16px; }
  .cost-grid { gap: 16px; }
  .month-goes { gap: 12px; }
  .month-goes .month-sub { margin-top: -8px; }
  .hbar { height: 14px; }
  .month-total { padding: 8px 0; }
  .month-total strong { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  .closing { gap: 8px; padding: 12px; font-size: 14px; line-height: 20px; }
  .closing svg { width: 18px; height: 18px; margin-top: 1px; }
  .loan-panel { padding: 20px 16px; gap: 16px; }
  .loan-row { flex-direction: column; gap: 16px; }
  .rate-col { width: 100%; }
  .coc { flex: none; }
  .coc strong { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
  .warn { font-size: 14px; line-height: 20px; }
  .warn svg { margin-top: 2px; }
  .market .roi.btn-md { width: 100%; min-height: 48px; height: 48px; font-size: 16px; line-height: 24px; }
  .comp-grid { grid-template-columns: 1fr; gap: 16px; }
  .comp { gap: 8px; padding: 16px; }
  .comp strong { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  .comp-lock { min-height: 160px; padding: 20px 16px; }
  .lock { width: 40px; height: 40px; }
  .lock svg { width: 18px; height: 18px; }
  .comps-note { font-size: 12px; line-height: 16px; }
  .programs-lead { font-size: 14px; line-height: 20px; }
  .program-body { padding-right: 0; }
}

/* Leak fixes for the shared header and footer at narrow widths */
@media (max-width: 1099px) {
  .mkt-header-measure { width: 100%; max-width: 100%; overflow: hidden; }
  .mkt-footer-col,
  .mkt-footer-col ul,
  .mkt-footer-col li,
  .mkt-contact-line { min-width: 0; }
  .mkt-contact-line { overflow-wrap: anywhere; }
}

@media (prefers-reduced-motion: reduce) {
  .market *, .market *::before, .market *::after { transition: none !important; animation: none !important; }
}
/* Figma Dec 2026: dark summary card with white rows, plain side nav */
#summary { background: #000929; border-color: #000929; }
#summary .ma-kicker, #summary h2 { color: #fff; }
#summary dl { display: grid; gap: 8px; }
#summary dl div { padding: 12px 16px; background: #fff; border: 0; border-radius: 12px; }
.mkt-root .market #summary .summary-ctas .mkt-btn { background: #fff; border-color: #fff; color: #000929; -webkit-text-fill-color: #000929; }
.mkt-root .market #summary .summary-ctas .mkt-btn:hover { background: #edeef2; }
.market aside nav button.is-on { background: transparent; color: #000929; font-weight: 600; }
@media print {
  .market aside, .head-actions, .summary-ctas, .range-picks, .comp-lock, .market-band .note { display: none !important; }
  .market-layout { display: block !important; }
  .market-band { background: #fff !important; padding: 0 0 16px !important; }
  .market-body { padding: 0 !important; }
  .ma-card { margin-bottom: 16px; border: 1px solid #e5e6ea !important; }
  #summary, .stat-grid > div, .plot, .temp, #costs table, .comp-card { break-inside: avoid; }
}
`+PRINT_CSS+`
`

function formatTick(value: number) {
  if (value >= 1000) {
    const millions = value / 1000
    const text = millions >= 10 ? String(Math.round(millions)) : millions.toFixed(1).replace(/\.0$/, '')
    return `$${text}M`
  }
  return `$${Math.round(value)}k`
}

function PriceChart({ points, yMin, yMax, ticks }: { points: { v: number; label: string }[]; yMin: number; yMax: number; ticks: number[] }) {
  // Units match CSS pixels vertically. The x axis stretches to the card width.
  const width = 780
  const height = 216
  const padX = 2
  const top = 0
  const bottom = height
  const inner = width - padX * 2
  const coords = points.map((point, index) => {
    const x = points.length === 1 ? width / 2 : padX + (index / (points.length - 1)) * inner
    const y = top + ((yMax - point.v) / (yMax - yMin)) * (bottom - top)
    return { ...point, x, y, index }
  })
  const line = coords.map((point) => `${point.x},${point.y}`).join(' ')
  const last = coords[coords.length - 1]
  return (
    <div className="chart-frame">
      <div className="y-axis" aria-hidden="true">
        {ticks.map((tick, index) => <span key={`${tick}-${index}`}>{formatTick(tick)}</span>)}
      </div>
      <div className="plot">
        <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label="Median price from the fourth quarter of 2021 to the fourth quarter of 2026">
          {ticks.map((tick, index) => {
            const y = top + ((yMax - tick) / (yMax - yMin)) * (bottom - top)
            return <line key={`${tick}-${index}`} x1={0} x2={width} y1={y} y2={y} stroke="#e5e6ea" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          })}
          <polyline fill="none" stroke="#000929" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" points={line} />
        </svg>
        {last ? <span className="plot-now" aria-hidden="true" style={{ left: `${(last.x / width) * 100}%`, top: `${(last.y / height) * 100}%` }} /> : null}
        <div className="x-labels">
          {coords.map((point) => point.label ? (
            <span
              key={`${point.label}-${point.index}`}
              data-edge={point.index === 0 ? 'start' : point.index === points.length - 1 ? 'end' : 'mid'}
              style={{ left: `${(point.x / width) * 100}%` }}
            >
              {point.label}
            </span>
          ) : null)}
        </div>
      </div>
    </div>
  )
}

function LockCard() {
  return (
    <article className="comp-lock">
      <span className="lock" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24">
          <rect x="6" y="11" width="12" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 11V8a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </span>
      <p>Upgrade to see all comps</p>
      <Link className="mkt-btn mkt-btn-secondary btn-sm" to="/pricing">Upgrade</Link>
    </article>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M4.2 10h11.6M11 5.2l4.8 4.8-4.8 4.8" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" d="M12 20s-7.5-4.6-7.5-10.1A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 2.3C19.5 15.4 12 20 12 20z" />
    </svg>
  )
}

function MinusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.2 6h7.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M6 2.2v7.6M2.2 6h7.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function ThumbIcon({ down = false }: { down?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" style={down ? { transform: 'rotate(180deg)' } : undefined}>
      <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" d="M8 10.5V20H5.2A1.2 1.2 0 0 1 4 18.8v-7.1A1.2 1.2 0 0 1 5.2 10.5H8zm0 0 2.7-5.4A2 2 0 0 1 14.4 6.4V10h4.1a1.6 1.6 0 0 1 1.6 1.8l-.9 6.1a1.6 1.6 0 0 1-1.6 1.4H8" />
    </svg>
  )
}

function WarnIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 3.4 1.7 21h20.6L12 3.4zm0 6.1a.85.85 0 0 1 .85.9l-.35 5.1h-1l-.35-5.1a.85.85 0 0 1 .85-.9zM12 19.2a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1z" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function DocIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M14 3v6h6" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M12 11v5M12 8h.01" />
    </svg>
  )
}
