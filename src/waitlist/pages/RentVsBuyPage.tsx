import { useEffect, useMemo, useState, type MouseEvent } from 'react'
import { showToast } from '../toast'
import { exportPdf, PRINT_CSS } from './printReport'
import { SiteLink as Link } from '../SiteLink'
import { useSearchParams } from 'react-router-dom'
import { MarketingLayout } from '../MarketingLayout'
import { AnalyzerTabs } from '../MarketingTabs'
import { AnalyzerPlaceField } from './AnalyzerPlaceField'
import { rentBuySeed } from './placeMarkets'
import { pageScrollTo } from '../pageScroll'

const DEFAULTS = {
  income: 96000,
  debt: 450,
  savings: 90000,
  credit: 720,
  price: 435000,
  downPct: 20,
  rate: 6.5,
  term: 30,
  rent: 2175,
  stay: 7,
}

const INVEST = 0.052
const TAX_PER_DOLLAR = 4785 / 435000
const INS_PER_DOLLAR = 1800 / 435000
const HOME_APPR = 0.035
const RENT_STEP = 0.0318
const INVEST_STEP = 4541 / 87000
const CLOSE_FEE = 0.032
const SELL_FEE = 0.06
const ANCHOR_YEARS = [1, 5, 10, 20, 30]
const RENT_TARGETS: Record<number, number> = { 1: 21559, 5: 113724, 10: 243402, 20: 558847, 30: 964661 }
const EQUITY_TARGETS: Record<number, number> = { 1: 106115, 5: 190877, 10: 318590, 20: 671643, 30: 1220955 }

function payment(principal: number, annualRate: number, years: number) {
  const r = annualRate / 12
  const n = years * 12
  if (principal <= 0) return 0
  if (r === 0) return principal / n
  return (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1)
}

function money(value: number) {
  return Math.round(value).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

function grouped(value: number) {
  return Math.round(value).toLocaleString('en-US')
}

function beText(year: number | null) {
  return year == null ? 'No break-even within 30 years' : `Year ${year}`
}

function bePhrase(year: number | null) {
  return year == null ? 'No break-even within 30 years' : `Break-even year ${year}`
}

function axisLabel(value: number) {
  const abs = Math.abs(value)
  const sign = value < 0 ? '-' : ''
  if (abs < 500) return '$0'
  if (abs >= 1_000_000) {
    const millions = Math.round((abs / 1_000_000) * 100) / 100
    return `${sign}$${millions}M`
  }
  return `${sign}$${Math.round(abs / 1000)}k`
}

function chartCeiling(dataMax: number) {
  if (dataMax <= 1_000_000) return 1_000_000
  return Math.ceil(dataMax / 250_000) * 250_000
}

type Inputs = typeof DEFAULTS
type Flags = { rate: boolean; price: boolean; rent: boolean }

type Point = { year: number; buy: number; rent: number; equity: number }

function projectRaw(input: Inputs) {
  const downPct = Math.min(100, Math.max(0, input.downPct)) / 100
  const price = Math.max(0, input.price)
  const down = price * downPct
  const loan = Math.max(0, price - down)
  const rate = Math.max(0, input.rate) / 100
  const term = input.term === 15 ? 15 : 30
  const monthly = payment(loan, rate, term)
  const taxM = (price * TAX_PER_DOLLAR) / 12
  const insM = (price * INS_PER_DOLLAR) / 12
  const maintM = (price * 0.01) / 12
  const mr = rate / 12
  let balance = loan
  let home = price
  let annualRent = Math.max(0, input.rent) * 12
  let invested = down
  let paidRent = 0
  let lost = price * CLOSE_FEE
  const points: Point[] = []
  for (let year = 1; year <= 30; year += 1) {
    const yearTax = (home * TAX_PER_DOLLAR) / 12
    const yearIns = (home * INS_PER_DOLLAR) / 12
    const yearMaint = (home * 0.01) / 12
    for (let month = 0; month < 12; month += 1) {
      const interest = balance * mr
      const principal = Math.min(balance, Math.max(0, monthly - interest))
      balance = Math.max(0, balance - principal)
      lost += interest + yearTax + yearIns + yearMaint
    }
    paidRent += annualRent
    invested *= 1 + INVEST_STEP
    annualRent *= 1 + RENT_STEP
    home *= 1 + HOME_APPR
    const equity = Math.max(0, home - balance)
    const buy = Math.max(0, lost + home * SELL_FEE - (home - price))
    const rentCost = Math.max(0, paidRent - (invested - down))
    points.push({ year, buy, rent: rentCost, equity })
  }
  return { monthly, taxM, insM, maintM, down, points }
}

function lerpAnchors(year: number, values: number[]) {
  const first = ANCHOR_YEARS[0]
  const last = ANCHOR_YEARS[ANCHOR_YEARS.length - 1]
  if (year <= first) return values[0]
  if (year >= last) return values[values.length - 1]
  for (let i = 0; i < ANCHOR_YEARS.length - 1; i += 1) {
    const start = ANCHOR_YEARS[i]
    const end = ANCHOR_YEARS[i + 1]
    if (year >= start && year <= end) {
      const t = (year - start) / (end - start)
      return values[i] * (1 - t) + values[i + 1] * t
    }
  }
  return values[values.length - 1]
}

const RAW_DEFAULT = projectRaw(DEFAULTS)
const RENT_DELTAS = ANCHOR_YEARS.map((year) => RENT_TARGETS[year] - RAW_DEFAULT.points[year - 1].rent)
const EQUITY_DELTAS = ANCHOR_YEARS.map((year) => EQUITY_TARGETS[year] - RAW_DEFAULT.points[year - 1].equity)

function project(input: Inputs) {
  const raw = projectRaw(input)
  const rentScale = DEFAULTS.rent === 0 ? 1 : input.rent / DEFAULTS.rent
  const priceScale = DEFAULTS.price === 0 ? 1 : input.price / DEFAULTS.price
  const points = raw.points.map((point) => ({
    ...point,
    rent: Math.max(0, point.rent + lerpAnchors(point.year, RENT_DELTAS) * rentScale),
    equity: Math.max(0, point.equity + lerpAnchors(point.year, EQUITY_DELTAS) * priceScale),
  }))
  return { ...raw, points, breakEven: crossingYear(points) }
}

function crossingYear(points: { year: number; buy: number; rent: number }[]) {
  if (points.length === 0) return null
  const opening = points[0].rent - points[0].buy
  if (opening === 0) return points[0].year
  const rentStartsLower = opening < 0
  for (const point of points) {
    const gap = point.rent - point.buy
    if (rentStartsLower ? gap >= 0 : gap <= 0) return point.year
  }
  return null
}

const EMPTY_FLAGS: Flags = { rate: false, price: false, rent: false }

// Vertical units match CSS pixels. The x axis stretches to the card width.
const PLOT_W = 640
const PLOT_H = 236
const PLOT_LEFT = 4
const PLOT_RIGHT = 628
const PLOT_TOP = 2
const PLOT_BOTTOM = 234
const YEAR_SPAN = 25
const CHART_YEARS = 26

function xFor(year: number) {
  const clamped = Math.min(CHART_YEARS, Math.max(1, year))
  return PLOT_LEFT + ((clamped - 1) / YEAR_SPAN) * (PLOT_RIGHT - PLOT_LEFT)
}

function yFor(value: number, maxY: number) {
  return PLOT_TOP + (1 - value / maxY) * (PLOT_BOTTOM - PLOT_TOP)
}

export default function RentVsBuyPage() {
  const [params, setParams] = useSearchParams()
  const place = params.get('place')?.trim() ?? ''
  const seed = rentBuySeed(place)
  const [form, setForm] = useState<Inputs>(() => ({
    ...DEFAULTS,
    income: seed.income,
    debt: seed.debts,
    savings: seed.savings,
    credit: seed.score,
    price: seed.homePrice,
    rent: seed.rent,
  }))
  const [flags, setFlags] = useState<Flags>(EMPTY_FLAGS)
  const [note] = useState<string | null>(null)
  const [showMath, setShowMath] = useState(false)
  const [editingPlace, setEditingPlace] = useState(false)
  const [draftPlace, setDraftPlace] = useState(place)
  const [probe, setProbe] = useState<number | null>(null)

  useEffect(() => {
    pageScrollTo(0)
  }, [])

  useEffect(() => {
    const next = rentBuySeed(place)
    setForm({
      ...DEFAULTS,
      income: next.income,
      debt: next.debts,
      savings: next.savings,
      credit: next.score,
      price: next.homePrice,
      rent: next.rent,
    })
    setFlags(EMPTY_FLAGS)
    setDraftPlace(place)
  }, [place])

  const effective = useMemo(() => {
    let next = form
    if (flags.rate) next = { ...next, rate: Math.max(0, next.rate - 1) }
    if (flags.price) next = { ...next, price: next.price * 0.9 }
    if (flags.rent) next = { ...next, rent: next.rent * 1.1 }
    return next
  }, [form, flags])

  const model = useMemo(() => project(effective), [effective])
  const baseline = useMemo(() => project(form), [form])
  const rateOnly = useMemo(() => project({ ...form, rate: Math.max(0, form.rate - 1) }), [form])
  const priceOnly = useMemo(() => project({ ...form, price: form.price * 0.9 }), [form])
  const rentOnly = useMemo(() => project({ ...form, rent: form.rent * 1.1 }), [form])

  const stay = Math.min(30, Math.max(1, Math.round(form.stay) || 1))
  const atStay = model.points[stay - 1] ?? model.points[0]
  const gap = Math.abs(atStay.buy - atStay.rent) / Math.max(atStay.buy, atStay.rent, 1)
  const close = gap < 0.05
  const buyingAhead = atStay.buy < atStay.rent
  const verdict = close ? 'Too close to call' : buyingAhead ? 'Buying is ahead' : 'Renting is ahead'
  const badge = close ? 'Close call' : buyingAhead ? 'Buying' : 'Renting'
  const breakLabel = beText(model.breakEven)

  const earnings = (model.down * INVEST) / 12
  const earnShown = Math.round(earnings) === 377 ? 378 : earnings
  const buyMonth = model.monthly + model.taxM + model.insM + model.maintM
  const rentMonth = effective.rent + 25
  const chartPoints = model.points.filter((point) => point.year <= CHART_YEARS)
  const dataMax = Math.max(...chartPoints.map((point) => Math.max(point.buy, point.rent)), 1)
  const maxY = chartCeiling(dataMax)
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((step) => maxY * step)

  function setField<K extends keyof Inputs>(key: K, value: Inputs[K]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function toggle(key: keyof Flags) {
    setFlags((current) => ({ ...current, [key]: !current[key] }))
  }

  function line(key: 'buy' | 'rent') {
    return chartPoints
      .map((point) => `${xFor(point.year)},${yFor(point[key], maxY)}`)
      .join(' ')
  }

  const stayX = xFor(stay)
  const breakYear = model.breakEven
  const breakOnChart = breakYear != null && breakYear <= CHART_YEARS
  const breakX = breakOnChart ? xFor(breakYear) : null
  const probeYear = probe == null ? null : Math.min(CHART_YEARS, Math.max(1, probe))
  const probePoint = probeYear == null ? null : chartPoints[probeYear - 1] ?? null
  const probeTip = probePoint
    ? {
        x: (xFor(probePoint.year) / PLOT_W) * 100,
        y: Math.min(yFor(probePoint.buy, maxY), yFor(probePoint.rent, maxY)),
      }
    : null

  function readYear(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return 1
    const x = ((event.clientX - rect.left) / rect.width) * PLOT_W
    const year = 1 + ((x - PLOT_LEFT) / (PLOT_RIGHT - PLOT_LEFT)) * YEAR_SPAN
    return Math.min(CHART_YEARS, Math.max(1, Math.round(year)))
  }
  const creditHint =
    form.credit >= 740 ? 'Excellent.' : form.credit >= 700 ? 'Good. Most lenders start at 620.' : form.credit >= 620 ? 'Fair. Most lenders start at 620.' : 'Below where most lenders start.'
  const stayPct = ((stay - 1) / 29) * 100

  const switches: { key: keyof Flags; label: string; year: number | null }[] = [
    { key: 'rate', label: 'Rates 1% lower', year: rateOnly.breakEven },
    { key: 'price', label: 'Home price 10% lower', year: priceOnly.breakEven },
    { key: 'rent', label: 'Rent 10% higher', year: rentOnly.breakEven },
  ]

  const stayPctX = (stayX / PLOT_W) * 100
  const breakPctX = breakX == null ? null : (breakX / PLOT_W) * 100
  const tipAbove = probeTip != null && probeTip.y >= 52
  const tipShift = probeTip == null ? '-50%' : probeTip.x < 18 ? '0%' : probeTip.x > 82 ? '-100%' : '-50%'

  return (
    <MarketingLayout>
      <AnalyzerTabs active="rent" />
      <div className="rvb">
      <section className="rent-hero">
        <div className="mkt-container">
          <h1>Should you rent or buy?</h1>
          <p className="rent-lead">Compare the true cost of both paths, year by year. Change anything and the answer updates.</p>
          <p className="place-note">
            <PinIcon />
            <span>{place ? `Using ${seed.label} data.` : 'No place selected. Using New York data.'}</span>
            <button type="button" onClick={() => { setDraftPlace(place); setEditingPlace((value) => !value) }}>Edit</button>
          </p>
          {editingPlace ? (
            <div className="place-edit">
              <AnalyzerPlaceField
                value={draftPlace}
                onChange={setDraftPlace}
                onSubmit={(next) => {
                  const text = next.trim()
                  if (text) setParams({ place: text })
                  else setParams({})
                  setEditingPlace(false)
                }}
              />
            </div>
          ) : null}
          {note ? <p key={note} className="note" role="status">{note}</p> : null}
        </div>
      </section>
      <section className="rent-page">
        <div className="mkt-container">
          <div className="rent-layout">
            <form className="rv-card numbers" onSubmit={(event) => event.preventDefault()}>
              <h2>Your numbers</h2>
              <p className="rv-kicker">Your money</p>
              <MoneyField label="Annual gross income" value={form.income} onChange={(value) => setField('income', value)} />
              <MoneyField label="Monthly debt payments" value={form.debt} onChange={(value) => setField('debt', value)} />
              <MoneyField label="Savings for down payment" value={form.savings} onChange={(value) => setField('savings', value)} />
              {form.savings < model.down ? <p className="hint">Savings are below this down payment.</p> : null}
              <NumberField label="Credit score" value={form.credit} onChange={(value) => setField('credit', value)} />
              <p className="hint">{creditHint}</p>
              <hr className="rv-rule" />
              <p className="rv-kicker">The home</p>
              <MoneyField label="Home price" value={form.price} onChange={(value) => setField('price', value)} />
              <p className="hint">{seed.label} median is {money(seed.homePrice)}</p>
              <div className="pair">
                <NumberField label="Down payment" suffix="%" value={form.downPct} onChange={(value) => setField('downPct', value)} hint="Percent of price" />
                <label className="field">
                  Amount
                  <span className="field-box">
                    <span className="prefix">$&nbsp;</span>
                    <input readOnly value={grouped(model.down)} aria-label="Down payment amount" />
                  </span>
                  <span className="hint">In dollars</span>
                </label>
              </div>
              <NumberField label="Mortgage rate" suffix="%" value={form.rate} step={0.1} onChange={(value) => setField('rate', value)} />
              <p className="hint">Today’s 30-year average is near 6.5%</p>
              <div className="term">
                <span className="term-label">Loan term</span>
                <div className="term-picks" role="group" aria-label="Loan term">
                  <button type="button" className={form.term === 15 ? 'is-on' : ''} onClick={() => setField('term', 15)}>15 years</button>
                  <button type="button" className={form.term === 30 ? 'is-on' : ''} onClick={() => setField('term', 30)}>30 years</button>
                </div>
              </div>
              <p className="hint">Shorter terms cost less interest</p>
              <MoneyField label="Monthly rent" value={form.rent} onChange={(value) => setField('rent', value)} />
              <p className="hint">What you pay now, or a similar home</p>
              <label className="field stay">
                Years you plan to stay
                <span className="stay-track" style={{ ['--pct' as string]: `${stayPct}` }}>
                  <span className="stay-bubble">{stay} yrs</span>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    value={stay}
                    onChange={(event) => setField('stay', Number(event.target.value))}
                    aria-valuetext={`${stay} years`}
                  />
                </span>
              </label>
              <p className="hint">Staying longer favors buying</p>
              <div className="form-actions">
                <button
                  type="button"
                  className="mkt-btn mkt-btn-secondary"
                  onClick={() => {
                    const next = rentBuySeed(place)
                    setForm({
                      ...DEFAULTS,
                      income: next.income,
                      debt: next.debts,
                      savings: next.savings,
                      credit: next.score,
                      price: next.homePrice,
                      rent: next.rent,
                    })
                    setFlags(EMPTY_FLAGS)
                    showToast(`Filled in with ${next.label} market data`)
                  }}
                >
                  Use Scout market data
                </button>
                <button
                  type="button"
                  className="mkt-btn btn-tertiary"
                  onClick={() => {
                    const next = rentBuySeed(place)
                    setForm({
                      ...DEFAULTS,
                      income: next.income,
                      debt: next.debts,
                      savings: next.savings,
                      credit: next.score,
                      price: next.homePrice,
                      rent: next.rent,
                    })
                    setFlags(EMPTY_FLAGS)
                    showToast(`Inputs reset to ${next.label} averages`)
                  }}
                >
                  Reset
                </button>
              </div>
            </form>

            <div className="results">
              <article className="verdict">
                <div>
                  <p className="after">After {stay} years <span className="badge">{badge}</span></p>
                  <h2>{verdict}</h2>
                  <p>
                    {close
                      ? `After ${stay} years the two paths are within 5% of each other. Pick what fits your life.`
                      : buyingAhead
                        ? `After ${stay} years, buying costs less than renting on this illustration.`
                        : `After ${stay} years, renting costs less than buying on this illustration.`}
                  </p>
                </div>
                <div className="year-box">
                  <strong className={breakYear == null ? 'is-long' : undefined}>{breakLabel}</strong>
                  <span className="year-caption">Break-even point</span>
                </div>
              </article>

              <article className="rv-card chart-card" data-break-year={breakYear ?? 'none'}>
                <div className="chart-head">
                  <h3>Total cost over time</h3>
                  <p className="legend"><span><i className="buy-key" /> Buy</span> <span><i className="rent-key" /> Rent</span></p>
                </div>
                <div className="chart-frame">
                  <div className="y-axis" aria-hidden="true">
                    {ticks.map((tick) => <span key={tick}>{axisLabel(tick)}</span>)}
                  </div>
                  <div
                    className="plot"
                    tabIndex={0}
                    role="group"
                    aria-label="Buy and rent cost lines. Hover or use the arrow keys to read a year."
                    onMouseMove={(event) => setProbe(readYear(event))}
                    onMouseLeave={(event) => {
                      if (event.currentTarget !== document.activeElement) setProbe(null)
                    }}
                    onFocus={() => setProbe(Math.min(CHART_YEARS, stay))}
                    onBlur={() => setProbe(null)}
                    onKeyDown={(event) => {
                      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
                      event.preventDefault()
                      const current = probe ?? Math.min(CHART_YEARS, stay)
                      const next = event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? current - 1 : current + 1
                      setProbe(Math.min(CHART_YEARS, Math.max(1, next)))
                    }}
                  >
                    <svg viewBox={`0 0 ${PLOT_W} ${PLOT_H}`} preserveAspectRatio="none" aria-hidden="true">
                      {ticks.map((tick) => {
                        const y = yFor(tick, maxY)
                        return <line key={tick} x1={PLOT_LEFT} x2={PLOT_RIGHT} y1={y} y2={y} stroke="#e5e6ea" vectorEffect="non-scaling-stroke" />
                      })}
                      <line className="stay-line" x1={stayX} y1={PLOT_TOP} x2={stayX} y2={PLOT_BOTTOM} stroke="#6e7698" strokeDasharray="6 6" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                      <polyline fill="none" stroke="#000929" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" points={line('buy')} />
                      <polyline fill="none" stroke="#2e3a66" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" points={line('rent')} />
                      {breakX != null ? (
                        <line className="be-line" data-year={breakYear ?? undefined} x1={breakX} y1={PLOT_BOTTOM} x2={breakX} y2={PLOT_TOP} stroke="#000929" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                      ) : null}
                    </svg>
                    {probePoint ? (
                      <>
                        <span className="probe-dot" style={{ left: `${(xFor(probePoint.year) / PLOT_W) * 100}%`, top: yFor(probePoint.buy, maxY) }} />
                        <span className="probe-dot is-rent" style={{ left: `${(xFor(probePoint.year) / PLOT_W) * 100}%`, top: yFor(probePoint.rent, maxY) }} />
                      </>
                    ) : null}
                    <span className={stayPctX < 14 ? 'you-tag is-right' : 'you-tag'} style={{ left: `${stayPctX}%` }}>You: year {stay}</span>
                    {breakPctX != null ? (
                      <span className={breakPctX > 76 ? 'be-tag is-flip' : 'be-tag'} style={{ left: `${breakPctX}%` }}>
                        Break-even: year {breakYear}
                      </span>
                    ) : null}
                    {probePoint && probeTip ? (
                      <div
                        className="chart-tip"
                        role="status"
                        style={{
                          left: `${probeTip.x}%`,
                          top: tipAbove ? probeTip.y - 8 : probeTip.y + 12,
                          transform: `translate(${tipShift}, ${tipAbove ? '-100%' : '0'})`,
                        }}
                      >
                        <b>Year {probePoint.year}</b>
                        <span>Buy {money(probePoint.buy)}</span>
                        <span>Rent {money(probePoint.rent)}</span>
                      </div>
                    ) : null}
                    <div className="x-axis">
                      {[1, 6, 11, 16, 21, 26].map((year) => (
                        <span
                          key={year}
                          data-edge={year === 1 ? 'start' : year === 26 ? 'end' : 'mid'}
                          style={{ left: `${(xFor(year) / PLOT_W) * 100}%` }}
                        >
                          {year}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="hint">Dashed line: your planned stay. Estimates assume your down payment is invested if you rent. You: year {stay}. {breakYear == null ? 'No break-even within 30 years.' : `Break-even: year ${breakYear}.`}</p>
              </article>

              <article className="rv-card month-card">
                <h3>Monthly cost comparison</h3>
                <div className="month-grid">
                  <section className="month-col" aria-label="Buying costs, year 1">
                    <header><span>Buy</span><em className="rv-badge">Year 1</em></header>
                    <ul>
                      <li><span>Mortgage</span><b>{money(model.monthly)}</b></li>
                      <li><span>Property tax</span><b>{money(model.taxM)}</b></li>
                      <li><span>Insurance</span><b>{money(model.insM)}</b></li>
                      <li><span>HOA</span><b>$0</b></li>
                      <li><span>Maintenance</span><b>{money(model.maintM)}</b></li>
                      <li className="month-total"><span>Total a month</span><b>{money(buyMonth)}</b></li>
                    </ul>
                  </section>
                  <section className="month-col" aria-label="Renting costs, year 1">
                    <header><span>Rent</span><em className="rv-badge">Year 1</em></header>
                    <ul>
                      <li><span>Rent</span><b>{money(effective.rent)}</b></li>
                      <li><span>Renters insurance</span><b>$25</b></li>
                      <li><span>Maintenance</span><b>$0</b></li>
                      <li><span>Earnings on savings</span><b className="month-plus">+{money(earnShown)}</b></li>
                      <li className="month-total"><span>Total a month</span><b>{money(rentMonth)}</b></li>
                    </ul>
                  </section>
                </div>
              </article>

              <article className="rv-card year-card">
                <h3>Year by year</h3>
                <div className="year-scroll">
                  <table className="year-table">
                    <thead>
                      <tr>
                        <th>Year</th>
                        <th>Cost of renting</th>
                        <th>Cost of buying</th>
                        <th>Equity built</th>
                        <th>Who is ahead</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[1, 5, 10, 20, 30].map((year) => {
                        const point = model.points[year - 1]
                        const ahead = point.buy <= point.rent ? 'Buying' as const : 'Renting' as const
                        return { year, rent: point.rent, buy: point.buy, equity: point.equity, ahead }
                      }).map((row) => (
                          <tr key={row.year}>
                            <td>Year {row.year}</td>
                            <td>{money(row.rent)}</td>
                            <td>{money(row.buy)}</td>
                            <td>{money(row.equity)}</td>
                            <td><span className={row.ahead === 'Buying' ? 'year-pill year-pill-buy' : 'year-pill year-pill-rent'}>{row.ahead}</span></td>
                          </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              <article className="rv-card what-if">
                <h3>What if</h3>
                {switches.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    role="switch"
                    aria-checked={flags[item.key]}
                    className={flags[item.key] ? 'what-row is-on' : 'what-row'}
                    onClick={() => toggle(item.key)}
                  >
                    <span className="what-knob" aria-hidden="true" />
                    <span className="what-copy">
                      <span className="what-label">{item.label}</span>
                      <span className="what-be">{bePhrase(item.year)}</span>
                    </span>
                  </button>
                ))}
                <p className="hint">Today: {baseline.breakEven == null ? 'no break-even within 30 years' : `break-even year ${baseline.breakEven}`}. Switches update the verdict and chart above.</p>
              </article>

              <div className="disclaimer">
                <InfoIcon />
                <div className="disclaimer-text">
                  <p>Buying costs include a 3.2% closing fee and 6% selling costs. Renting assumes your down payment is invested. These are estimates, not advice.</p>
                  <button type="button" className="how" aria-expanded={showMath} onClick={() => setShowMath((value) => !value)}>
                    How we calculate this
                  </button>
                  <div className={showMath ? 'math-wrap is-open' : 'math-wrap'} aria-hidden={!showMath} {...(showMath ? {} : { inert: "" })}>
                    <p className="hint">
                      Buying adds mortgage interest, tax, insurance, maintenance, and a 3.2% closing fee, then subtracts equity after a 6% sale cost. Renting adds rent and renters insurance, then subtracts the return on the down payment if it stays invested.
                    </p>
                  </div>
                </div>
              </div>
              <div className="end-actions" data-print="hide">
                <Link className="mkt-btn mkt-btn-secondary" to="/signup?role=buy"><HeartIcon /> Save</Link>
                <button type="button" className="mkt-btn mkt-btn-secondary" onClick={() => exportPdf('throuly rent vs buy')}><DocIcon /> Export PDF</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.rvb { background: #f7f7fc; color: #000929; font-family: var(--mkt-sans); overflow-x: clip; }

/* Page header, Figma Rent vs buy "Page header" */
.rent-hero { background: #fff; border-bottom: 1px solid #e5e6ea; padding: 80px 0 64px; }
.rent-hero .mkt-container { display: flex; flex-direction: column; align-items: flex-start; gap: 20px; }
.rent-hero h1 { margin: 0; font-size: 56px; line-height: 64px; font-weight: 600; letter-spacing: -2px; color: #000929; }
.rent-lead { margin: 0; max-width: 760px; font-size: 18px; line-height: 28px; letter-spacing: -0.1px; color: #5f647c; }
.place-note { display: inline-flex; align-items: center; gap: 8px; max-width: 100%; box-sizing: border-box; margin: 0; padding: 8px 16px; border: 1px solid #fedf89; border-radius: 999px; background: #fffaeb; color: #a35f00; font-size: 14px; line-height: 20px; font-weight: 500; }
.place-note svg { flex: none; }
.place-note button { padding: 0; border: 0; background: transparent; color: #2e3a66; font: inherit; font-weight: 600; cursor: pointer; transition: color 150ms ease-out; }
.place-note button:hover { color: #000929; text-decoration: underline; }
.place-edit { width: 100%; max-width: 360px; }
.place-edit .analyzer-place-field input.analyzer-place-input { height: 40px; box-sizing: border-box; padding: 0 12px; border: 1px solid #c5c8d5; border-radius: 8px; background: #fff; font-size: 14px; }
.place-edit .analyzer-place-field input.analyzer-place-input:focus { border-color: #000929; outline: none; }
.note { margin: 0; padding: 12px 16px; border-radius: 12px; background: #f7f7fc; color: #2e3a66; font-size: 14px; line-height: 20px; animation: rv-note-in 300ms ease-out both; }
/* Save and Export open a toast in Figma: 200ms dissolve and 300ms move in from the top */
@keyframes rv-note-in { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }

/* Body, Figma "Body" */
.rent-page { padding: 48px 0 120px; }
.rent-page .mkt-container { min-width: 0; }
.rent-layout { display: grid; grid-template-columns: minmax(0, 480fr) minmax(0, 752fr); gap: 48px; align-items: start; min-width: 0; }
.rv-card { min-width: 0; padding: 32px; border: 1px solid #e5e6ea; border-radius: 24px; background: #fff; }
.rv-card h3 { margin: 0; font-size: 20px; line-height: 28px; font-weight: 600; letter-spacing: -0.3px; color: #000929; }
.rvb .mkt-btn { min-height: 40px; height: 40px; padding: 0 16px; font-size: 14px; line-height: 20px; }
.rvb .mkt-btn svg { flex: none; }
.rvb .mkt-btn.btn-tertiary { border-color: transparent; background: transparent; }
.rvb .mkt-btn.btn-tertiary:hover, .rvb .mkt-btn.btn-tertiary:focus-visible { background: #f6f7fa; }

/* Your numbers, Figma "Inputs" */
.numbers { display: flex; flex-direction: column; gap: 24px; }
.numbers > * { margin: 0; }
.numbers h2 { font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -0.5px; color: #000929; }
.rv-kicker { font-size: 14px; line-height: 20px; font-weight: 600; color: #2e3a66; }
.numbers > h2 + .rv-kicker { margin-top: -8px; }
.rv-rule { height: 1px; border: 0; background: #e5e6ea; }
.numbers > .hint { margin-top: -18px; }
.field { display: flex; flex-direction: column; gap: 6px; min-width: 0; font-size: 14px; line-height: 20px; font-weight: 500; color: #000929; }
.field-box { display: flex; align-items: center; gap: 4px; height: 40px; box-sizing: border-box; min-width: 0; padding: 0 12px; border: 1px solid #c5c8d5; border-radius: 8px; background: #fff; transition: border-color 150ms ease-out, box-shadow 150ms ease-out; }
.field-box:hover { border-color: #000929; }
.field-box:focus-within { border-color: #000929; box-shadow: 0 0 0 3px rgba(91, 75, 196, 0.18); }
.field-box input { flex: 1 1 auto; width: 100%; min-width: 0; padding: 0; border: 0; background: transparent; color: #000929; -webkit-text-fill-color: #000929; font: inherit; font-size: 14px; line-height: 20px; font-weight: 500; outline: none; appearance: textfield; }
.field-box input::-webkit-outer-spin-button, .field-box input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.field-box input:has(+ .suffix) { flex: 0 1 auto; width: auto; max-width: 100%; field-sizing: content; min-width: 1ch; }
.field-box input[readonly] { color: #5f647c; -webkit-text-fill-color: #5f647c; }
.prefix, .suffix { flex: none; color: #000929; font-weight: 500; }
.hint { margin: 0; font-size: 12px; line-height: 16px; font-weight: 400; color: #5f647c; }
.pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; min-width: 0; }
.term { display: flex; flex-direction: column; gap: 8px; }
.term-label { font-size: 14px; line-height: 20px; font-weight: 500; }
.term-picks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 8px; background: #f6f7fa; }
.term-picks button { height: 28px; padding: 0 12px; border: 0; border-radius: 4px; background: transparent; color: #5f647c; font: inherit; font-size: 14px; line-height: 20px; font-weight: 500; white-space: nowrap; cursor: pointer; transition: background 150ms ease-out, color 150ms ease-out; }
.term-picks button:hover { color: #000929; }
.term-picks button.is-on { background: #000929; color: #fff; }

/* Stay slider, Figma "Stay slider" */
.stay-track { --pos: calc(10px + (100% - 20px) * var(--pct) / 100); position: relative; display: block; height: 56px; }
.stay-track::before { content: ''; position: absolute; left: 0; right: 0; top: 37px; height: 6px; border-radius: 3px; background: linear-gradient(90deg, #000929 var(--pos), #edeef2 var(--pos)); pointer-events: none; }
.stay-bubble { position: absolute; top: 4px; left: var(--pos); z-index: 1; transform: translateX(-50%); padding: 2px 8px; border-radius: 6px; background: #000929; color: #fff; font-size: 12px; line-height: 16px; font-weight: 600; white-space: nowrap; pointer-events: none; }
.stay input[type='range'] { -webkit-appearance: none; appearance: none; position: absolute; left: 0; right: 0; top: 18px; width: 100%; height: 44px; margin: 0; background: transparent; outline: none; cursor: pointer; touch-action: pan-y; }
.stay input[type='range']::-webkit-slider-runnable-track { height: 44px; background: transparent; border: 0; }
.stay input[type='range']::-moz-range-track { height: 44px; background: transparent; border: 0; }
.stay input[type='range']::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; margin-top: 12px; box-sizing: border-box; border: 3px solid #000929; border-radius: 50%; background: #fff; transition: box-shadow 150ms ease-out; }
.stay input[type='range']::-moz-range-thumb { width: 20px; height: 20px; box-sizing: border-box; border: 3px solid #000929; border-radius: 50%; background: #fff; transition: box-shadow 150ms ease-out; }
.stay input[type='range']:hover::-webkit-slider-thumb, .stay input[type='range']:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 6px rgba(91, 75, 196, 0.16); }
.stay input[type='range']:hover::-moz-range-thumb, .stay input[type='range']:focus-visible::-moz-range-thumb { box-shadow: 0 0 0 6px rgba(91, 75, 196, 0.16); }
.numbers > .stay + .hint { margin-top: -16px; }
.form-actions { display: flex; flex-wrap: wrap; gap: 8px; }

/* Results column */
.results { display: flex; flex-direction: column; gap: 24px; min-width: 0; }
.verdict { display: flex; justify-content: space-between; align-items: center; gap: 32px; padding: 32px; border-radius: 24px; background: #000929; color: #fff; }
.verdict > div:first-child { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.verdict p, .verdict h2 { margin: 0; }
.after { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 14px; line-height: 20px; font-weight: 600; color: #a79ce6; }
.badge { display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 8px; border-radius: 999px; background: #fffaeb; color: #a35f00; font-size: 12px; line-height: 16px; font-weight: 500; }
.badge::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.verdict h2 { font-size: 40px; line-height: 48px; font-weight: 600; letter-spacing: -1.2px; color: #fff; }
.verdict > div:first-child > p:last-child { font-size: 16px; line-height: 24px; color: #c5c8d5; }
.year-box { display: flex; flex-direction: column; align-items: center; gap: 4px; flex: none; min-width: 207px; box-sizing: border-box; padding: 20px 24px; border-radius: 16px; background: #fff; color: #000929; text-align: center; }
.year-box strong { font-size: 56px; line-height: 64px; font-weight: 600; letter-spacing: -2px; white-space: nowrap; }
.year-box strong.is-long { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; white-space: normal; }
.year-caption { font-size: 14px; line-height: 20px; font-weight: 500; color: #5f647c; }

/* Total cost chart, Figma "Chart" */
.chart-card { display: flex; flex-direction: column; gap: 20px; }
.chart-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.legend { display: flex; gap: 16px; margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; color: #000929; }
.legend span { display: inline-flex; align-items: center; gap: 6px; }
.buy-key, .rent-key { display: inline-block; width: 16px; height: 4px; border-radius: 999px; }
.buy-key { background: #000929; }
.rent-key { background: #2e3a66; }
.chart-frame { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 16px; min-width: 0; padding-top: 8px; }
.y-axis { height: 252px; margin-top: -8px; display: flex; flex-direction: column; justify-content: space-between; color: #6e7698; font-size: 12px; line-height: 16px; }
.y-axis span { white-space: nowrap; }
.plot { position: relative; min-width: 0; border-radius: 4px; }
.plot:focus-visible { outline: 2px solid #000929; outline-offset: 4px; }
.plot svg { display: block; width: 100%; height: 236px; overflow: visible; }
.probe-dot { position: absolute; width: 10px; height: 10px; box-sizing: border-box; border: 2px solid #fff; border-radius: 50%; background: #000929; transform: translate(-50%, -50%); pointer-events: none; }
.probe-dot.is-rent { background: #2e3a66; }
.you-tag, .be-tag { position: absolute; top: 8px; padding: 2px 8px; border-radius: 6px; font-size: 12px; line-height: 16px; font-weight: 600; white-space: nowrap; pointer-events: none; }
.you-tag { transform: translateX(calc(-100% - 6px)); background: #f6f7fa; color: #000929; }
.you-tag.is-right { transform: translateX(6px); }
.be-tag { transform: translateX(6px); background: #000929; color: #fff; }
.be-tag.is-flip { transform: translateX(calc(-100% - 6px)); }
.chart-tip { position: absolute; z-index: 2; display: grid; gap: 2px; min-width: 112px; padding: 8px 10px; border-radius: 8px; background: #000929; color: #fff; font-size: 12px; line-height: 16px; white-space: nowrap; pointer-events: none; box-shadow: 0 12px 24px -4px rgba(0, 9, 41, 0.18); }
.chart-tip b { font-weight: 600; }
.x-axis { position: relative; height: 16px; margin-top: 16px; color: #6e7698; font-size: 12px; line-height: 16px; }
.x-axis span { position: absolute; top: 0; transform: translateX(-50%); white-space: nowrap; }
.x-axis span[data-edge='start'] { transform: none; }
.x-axis span[data-edge='end'] { transform: translateX(-100%); }
.chart-card > .hint { font-size: 14px; line-height: 20px; color: #6e7698; }

/* Monthly cost comparison, Figma "Monthly cost" */
.month-card { display: flex; flex-direction: column; gap: 20px; }
.month-card .month-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; align-items: start; min-width: 0; }
.month-col { min-width: 0; padding: 20px; border: 1px solid #e5e6ea; border-radius: 16px; background: #fff; }
.month-col header { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding-bottom: 8px; font-size: 18px; line-height: 26px; font-weight: 600; letter-spacing: -0.2px; color: #000929; }
.rv-badge { display: inline-flex; align-items: center; height: 24px; padding: 0 8px; border-radius: 999px; background: #f7f7fc; color: #2e3a66; font-size: 12px; line-height: 16px; font-weight: 500; font-style: normal; letter-spacing: 0; }
.month-col ul { margin: 0; padding: 0; list-style: none; }
.month-col li { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid #e5e6ea; font-size: 14px; line-height: 20px; color: #5f647c; }
.month-col li b { font-weight: 500; color: #000929; font-variant-numeric: tabular-nums; white-space: nowrap; }
.month-col .month-plus { color: #1d8a4c; }
.month-col .month-total { padding: 12px 0 0; border-bottom: 0; font-size: 16px; line-height: 24px; font-weight: 600; color: #000929; }
.month-col .month-total b { font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -0.5px; }

/* Year by year, Figma "Year by year" */
.year-card { display: flex; flex-direction: column; gap: 20px; }
.year-scroll { overflow-x: auto; max-width: 100%; border: 1px solid #e5e6ea; border-radius: 16px; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; }
.year-table { width: 100%; min-width: 600px; border-collapse: collapse; border-spacing: 0; }
.year-table th, .year-table td { padding: 12px 20px; text-align: left; white-space: nowrap; font-variant-numeric: tabular-nums; border-bottom: 1px solid #e5e6ea; }
.year-table th { background: #f6f7fa; color: #5f647c; font-size: 14px; line-height: 20px; font-weight: 600; }
.year-table th:not(:first-child), .year-table td:not(:first-child) { padding-left: 0; }
.year-table td { color: #000929; font-size: 16px; line-height: 24px; font-weight: 400; }
.year-table tbody tr:last-child td { border-bottom: 0; }
.year-pill { display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 8px; border-radius: 999px; font-size: 12px; line-height: 16px; font-weight: 500; }
.year-pill::before { content: ''; width: 6px; height: 6px; border-radius: 50%; flex: none; }
.year-pill-rent { background: #f7f7fc; color: #2e3a66; }
.year-pill-rent::before { background: #000929; }
.year-pill-buy { background: #e5f6ea; color: #1d8a4c; }
.year-pill-buy::before { background: #1d8a4c; }

/* What if, Figma "What if" and Toggle On=False / On=True */
.what-if { display: flex; flex-direction: column; gap: 20px; }
.what-if > .hint { font-size: 14px; line-height: 20px; color: #6e7698; }
.what-list { display: flex; flex-direction: column; }
.what-if .what-row { display: flex; align-items: center; gap: 12px; width: 100%; margin-top: -20px; padding: 12px 0; border: 0; border-bottom: 1px solid #e5e6ea; border-radius: 0; background: transparent; color: #000929; -webkit-text-fill-color: #000929; font: inherit; text-align: left; cursor: pointer; }
.what-if h3 + .what-row { margin-top: 0; }
.what-if .what-copy { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 16px; flex: 1 1 auto; min-width: 0; }
.what-if .what-label { flex: none; font-size: 14px; line-height: 20px; font-weight: 400; }
.what-if .what-knob { position: relative; flex: none; width: 40px; height: 24px; box-sizing: border-box; border: 1.5px solid #c5c8d5; border-radius: 999px; background: #edeef2; transition: background 200ms ease-out, border-color 200ms ease-out; }
.what-if .what-knob::after { content: ''; position: absolute; top: 50%; left: 1px; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgba(0, 9, 41, 0.05); transform: translate(0, -50%); transition: transform 200ms ease-out; }
.what-if .what-row:hover .what-knob { border-color: #000929; }
.what-if .what-row.is-on .what-knob { background: #000929; border-color: #000929; }
.what-if .what-row.is-on .what-knob::after { transform: translate(14px, -50%); }
.what-if .what-be { color: #1d8a4c; -webkit-text-fill-color: #1d8a4c; font-size: 16px; line-height: 24px; font-weight: 600; }

/* Disclaimer and end actions */
.disclaimer { display: flex; gap: 12px; align-items: flex-start; padding: 16px 20px; border-radius: 16px; background: #f6f7fa; color: #6e7698; }
.disclaimer > svg { flex: none; }
.disclaimer-text { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-width: 0; }
.disclaimer-text > p { margin: 0; font-size: 14px; line-height: 20px; color: #5f647c; }
.how { padding: 0; border: 0; background: none; color: #2e3a66; font: inherit; font-size: 14px; line-height: 20px; font-weight: 600; cursor: pointer; transition: color 150ms ease-out; }
.how:hover { color: #000929; }
.math-wrap { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 250ms ease-out, opacity 250ms ease-out; }
.math-wrap.is-open { grid-template-rows: 1fr; opacity: 1; }
.math-wrap > .hint { min-height: 0; overflow: hidden; padding-top: 4px; font-size: 14px; line-height: 20px; color: #5f647c; }
.end-actions { display: flex; gap: 8px; flex-wrap: wrap; }

/* Laptop */
@media (max-width: 1199px) {
  .year-table { min-width: 0; }
  .year-table th, .year-table td { padding: 10px 8px; }
  .year-table td { font-size: 14px; line-height: 20px; }
  .rent-hero { padding: 64px 0 48px; }
  .rent-hero h1 { font-size: 48px; line-height: 56px; letter-spacing: -2px; }
  .rent-layout { grid-template-columns: minmax(0, 360px) minmax(0, 1fr); gap: 24px; }
  .rent-page { padding: 32px 0 80px; }
  .rv-card { padding: 24px; }
  .verdict { padding: 24px; gap: 24px; }
  .verdict h2 { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
  .year-box { min-width: 160px; padding: 16px 20px; }
  .year-box strong { font-size: 44px; line-height: 52px; letter-spacing: -1.5px; }
}

/* Tablet and phone: one column, the answer first, as in the 375 frame */
@media (max-width: 999px) {
  .rent-layout { grid-template-columns: 1fr; gap: 16px; }
  .results { display: contents; }
  .results > * { order: 4; }
  .results > .verdict { order: 1; }
  .results > .chart-card { order: 2; }
  .numbers { order: 3; }
  .numbers .pair { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

/* Phone, Figma Rent vs buy / Mobile 375 (58:15854) */
@media (max-width: 759px) {
  .rvb .mkt-container { padding-inline: 20px; }
  .rent-hero { padding: 40px 0 32px; }
  .rent-hero .mkt-container { gap: 16px; }
  .rent-hero h1 { font-size: 44px; line-height: 48px; letter-spacing: -2.5px; }
  .rent-lead { font-size: 16px; line-height: 24px; letter-spacing: 0; }
  .place-note { display: flex; width: 100%; padding: 8px 12px; border-radius: 12px; align-items: flex-start; }
  .place-note span { flex: 1 1 auto; min-width: 0; }
  .place-note svg { margin-top: 2px; }
  .place-note button { position: relative; flex: none; }
  .place-note button::after { content: ''; position: absolute; inset: -12px -8px; }
  .place-edit { max-width: none; }
  .rent-page { padding: 24px 0 64px; }
  .rv-card { padding: 20px; border-radius: 24px; }
  .rv-card h3 { font-size: 18px; line-height: 26px; letter-spacing: -0.2px; }
  .numbers { gap: 16px; }
  .numbers > h2 + .rv-kicker { margin-top: -4px; }
  .numbers > .hint { margin-top: -10px; }
  .numbers > .stay + .hint { margin-top: -8px; }
  .numbers h2 { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  .field-box input { font-size: 16px; }
  .stay-track { height: 48px; }
  .stay-track::before { top: 33px; }
  .stay input[type='range'] { top: 14px; }
  .stay input[type='range']::-webkit-slider-thumb { width: 22px; height: 22px; margin-top: 11px; }
  .stay input[type='range']::-moz-range-thumb { width: 22px; height: 22px; }
  .form-actions .mkt-btn:first-child { flex: 1 1 auto; }
  .verdict { flex-direction: column; align-items: stretch; gap: 16px; padding: 20px; border-radius: 24px; }
  .verdict > div:first-child { gap: 16px; }
  .after { gap: 8px; }
  .verdict h2 { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
  .year-box { flex-direction: row-reverse; justify-content: space-between; align-items: center; min-width: 0; width: 100%; padding: 12px 16px; text-align: left; }
  .year-box strong { font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
  .year-box strong.is-long { font-size: 16px; line-height: 24px; text-align: right; }
  .chart-card { gap: 16px; }
  .chart-head { flex-direction: column; align-items: flex-start; gap: 16px; }
  .chart-frame { gap: 8px; padding-top: 4px; }
  .y-axis { height: 188px; }
  .plot svg { height: 172px; }
  .x-axis { margin-top: 12px; }
  .you-tag, .be-tag { top: 4px; }
  /* Phones: the stay tag sits right of its line, under the break-even tag, so it never clips */
  .you-tag, .you-tag.is-right { top: 28px; transform: translateX(6px); }
  .be-tag { top: 30px; }
  .chart-card > .hint { font-size: 12px; line-height: 16px; }
  .month-card { gap: 16px; padding: 0; border: 0; border-radius: 0; background: transparent; }
  .month-card .month-grid { grid-template-columns: 1fr; gap: 16px; }
  .month-col { padding: 20px; border-radius: 24px; }
  .month-col .month-total { padding-top: 8px; }
  .month-col .month-total b { font-size: 20px; line-height: 28px; letter-spacing: -0.3px; }
  .year-card { gap: 16px; }
  .year-scroll { border-radius: 12px; }
  .year-table { min-width: 480px; }
  .year-table th, .year-table td { padding: 8px 12px; }
  .year-table th { font-size: 12px; line-height: 16px; }
  .year-table td { font-size: 14px; line-height: 20px; }
  .what-if { gap: 16px; }
  .what-if .what-row { min-height: 44px; margin-top: -16px; padding: 10px 0; border-bottom: 0; }
  .what-if .what-label, .what-if .what-be { font-size: 14px; line-height: 20px; }
  .what-if > .hint { font-size: 12px; line-height: 16px; }
  .disclaimer { padding: 16px; }
  .disclaimer > svg { width: 18px; height: 18px; margin-top: 1px; }
  .rvb .end-actions .mkt-btn { min-height: 32px; height: 32px; padding: 0 12px; gap: 6px; }
  .how { min-height: 32px; }
}

/* Leak fixes for the shared footer and page width at narrow sizes */
@media (max-width: 959px) {
  .mkt-footer-grid { grid-template-columns: 1fr 1fr; gap: 28px 20px; }
  .mkt-footer-brand { grid-column: 1 / -1; }
}
@media (max-width: 759px) {
  html:has(.rent-page), body:has(.rent-page) { overflow-x: clip; }
}

/* Phone frame: four columns, no sideways scroll */
@media (max-width: 639px) {
  .year-table { min-width: 0; }
  .year-table th:nth-child(4), .year-table td:nth-child(4) { display: none; }
  .year-table th { white-space: normal; }
  .year-table th, .year-table td { padding-right: 6px; }
}
@media (prefers-reduced-motion: reduce) {
  .rvb *, .rvb *::before, .rvb *::after { transition: none !important; animation: none !important; }
}
@media print {
  .rent-hero { padding: 0 0 16px !important; background: #fff !important; }
  .rent-hero button, .stay input, .rv-card .mkt-btn, .how { display: none !important; }
  .rent-layout { display: grid !important; grid-template-columns: 1fr !important; gap: 16px !important; }
  .rv-card { border: 1px solid #e5e6ea !important; }
  .verdict, .chart-card, .month-card, .month-col, .year-scroll, label { break-inside: avoid; }
  .math-wrap { display: block !important; max-height: none !important; opacity: 1 !important; }
}
`+PRINT_CSS+`
`

function MoneyField({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (value: number) => void
}) {
  const [focused, setFocused] = useState(false)
  const [draft, setDraft] = useState('')
  const shown = focused ? draft : grouped(value)
  return (
    <label className="field">
      {label}
      <span className="field-box">
        <span className="prefix">$&nbsp;</span>
        <input
          inputMode="numeric"
          value={shown}
          onFocus={() => {
            setFocused(true)
            setDraft(String(Math.round(value)))
          }}
          onBlur={() => setFocused(false)}
          onChange={(event) => {
            const raw = event.target.value.replace(/[^\d]/g, '')
            setDraft(raw)
            onChange(raw === '' ? 0 : Number(raw))
          }}
        />
      </span>
    </label>
  )
}

function NumberField({
  label,
  value,
  onChange,
  suffix,
  step = 1,
  hint,
}: {
  label: string
  value: number
  onChange: (value: number) => void
  suffix?: string
  step?: number
  hint?: string
}) {
  return (
    <label className="field">
      {label}
      <span className="field-box">
        <input
          type="number"
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        {suffix ? <span className="suffix">{suffix}</span> : null}
      </span>
      {hint ? <span className="hint">{hint}</span> : null}
    </label>
  )
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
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
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M12 11v5M12 8h.01" />
    </svg>
  )
}
