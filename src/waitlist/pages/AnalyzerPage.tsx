import { useState, type FormEvent } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { useNavigate } from 'react-router-dom'
import { MarketingLayout } from '../MarketingLayout'
import { AnalyzerTabs } from '../MarketingTabs'
import { AnalyzerPlaceField } from './AnalyzerPlaceField'
import { placeFromCoordinates } from './reverseGeocode'

const CITIES = ['Austin', 'Denver', 'Atlanta', 'Phoenix', 'Miami', 'New York']
const PRICES = [
  ['median', 'Price: market median'],
  ['under', 'Price: under $400,000'],
  ['mid', 'Price: $400,000–$700,000'],
  ['over', 'Price: over $700,000'],
]

const FEATURES = [
  {
    id: 'overview',
    title: 'Market read',
    body: 'Prices, speed and supply in plain words.',
    icon: 'chart' as const,
  },
  {
    id: 'costs',
    title: 'Ownership costs',
    body: 'Tax, insurance and closing costs up front.',
    icon: 'dollar' as const,
  },
  {
    id: 'overview',
    title: 'Market trends',
    body: 'Prices, days on market and competition for the area.',
    icon: 'trend' as const,
  },
]

export default function AnalyzerPage() {
  const navigate = useNavigate()
  const [place, setPlace] = useState('')
  const [intent, setIntent] = useState<'buy' | 'invest'>('buy')
  const [price, setPrice] = useState('median')
  const [locating, setLocating] = useState(false)
  const [locationNote, setLocationNote] = useState<string | null>(null)

  function marketHref(nextPlace: string, hash = '') {
    const next = nextPlace.trim() || 'New York'
    const params = new URLSearchParams({ place: next, intent, price })
    return `/analyzer/market?${params.toString()}${hash ? `#${hash}` : ''}`
  }

  function analyze(event: FormEvent) {
    event.preventDefault()
    const next = place.trim()
    if (!next) return
    navigate(marketHref(next))
  }

  function useMyLocation() {
    setLocationNote(null)
    if (!navigator.geolocation) {
      setLocationNote('Location is not available. Type a city, ZIP, or address.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        placeFromCoordinates(position.coords.latitude, position.coords.longitude)
          .then((found) => {
            const next = found.trim()
            if (!next) {
              setLocationNote('Location is not available. Type a city, ZIP, or address.')
              return
            }
            navigate(marketHref(next))
          })
          .catch(() => {
            setLocationNote('Location is not available. Type a city, ZIP, or address.')
          })
          .finally(() => setLocating(false))
      },
      () => {
        setLocating(false)
        setLocationNote('Location is not available. Type a city, ZIP, or address.')
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    )
  }

  return (
    <MarketingLayout>
      <AnalyzerTabs active="market" />
      <div className="az-page">
        <section className="az-hero">
          <div className="mkt-container">
            <div className="az-heading">
              <h1>Know the market before you move</h1>
              <p>Enter a place. Get a plain-English read on prices, costs and returns.</p>
            </div>
            <div className="az-search">
              <form className="analyzer-bar" onSubmit={analyze}>
                <label className="place-field">
                  <span className="sr">City, ZIP or address</span>
                  <PinIcon />
                  <AnalyzerPlaceField
                    value={place}
                    onChange={setPlace}
                    onSubmit={(next) => {
                      const trimmed = next.trim()
                      if (!trimmed) return
                      navigate(marketHref(trimmed))
                    }}
                  />
                </label>
                <div className="intent" role="group" aria-label="Buy or invest">
                  <button type="button" className={intent === 'buy' ? 'is-on' : ''} aria-pressed={intent === 'buy'} onClick={() => setIntent('buy')}>Buy</button>
                  <button type="button" className={intent === 'invest' ? 'is-on' : ''} aria-pressed={intent === 'invest'} onClick={() => setIntent('invest')}>Invest</button>
                </div>
                <label className="price-seg">
                  <span className="sr" id="price-band-label">Price</span>
                  <span className="price-face" aria-hidden="true">{PRICES.find(([value]) => value === price)?.[1]}</span>
                  <select id="price-band" aria-labelledby="price-band-label" value={price} onChange={(event) => setPrice(event.target.value)}>
                    {PRICES.map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                  <ChevronIcon />
                </label>
                <button className="mkt-btn mkt-btn-primary az-go" type="submit">Analyze <ArrowIcon /></button>
              </form>
              <div className="locate-row">
                <button className="locate" type="button" onClick={useMyLocation} disabled={locating}>
                  <LocateIcon /> {locating ? 'Finding your city…' : 'Use my location'}
                </button>
              </div>
              {locationNote ? <p className="locate-note" role="status">{locationNote}</p> : null}
            </div>
            <div className="chips">
              <span>Popular</span>
              {CITIES.map((city) => {
                const selected = place.trim().toLowerCase() === city.toLowerCase() || (place.trim() === '' && city === 'New York')
                return (
                  <Link key={city} to={marketHref(city)} className={selected ? 'is-on' : ''}>
                    {city}
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
        <section className="analyzer-features">
          <div className="mkt-container">
            <h2 className="what">What you get</h2>
            <p className="what-lead">A plain-English report for any US area.</p>
            <div className="card-3">
              {FEATURES.map((feature) => (
                <Link key={feature.title} className="feature" to={marketHref(place, feature.id)}>
                  <span className="feature-icon" aria-hidden="true"><FeatureIcon name={feature.icon} /></span>
                  <span className="feature-text">
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.az-page { background: #fff; color: #000929; font-family: var(--mkt-sans); }
.az-page .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* Hero, Figma 6:6287 */
.az-hero { background: #f7f7fc; text-align: center; padding: 120px 0; }
.az-hero .mkt-container { display: flex; flex-direction: column; align-items: center; gap: 48px; }
.az-heading { display: flex; flex-direction: column; gap: 16px; max-width: 1120px; }
.az-heading h1 { margin: 0; text-wrap: balance; font-size: 64px; line-height: 72px; font-weight: 600; letter-spacing: -2.5px; color: #000929; }
.az-heading p { margin: 0; font-size: 18px; line-height: 28px; letter-spacing: -0.1px; color: #5f647c; }
.az-search { width: 100%; max-width: 1000px; }
.analyzer-bar {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 12px 24px -4px rgba(0, 9, 41, 0.1), 0 4px 8px -2px rgba(0, 9, 41, 0.04);
  text-align: left;
  min-width: 0;
}
.place-field { flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: 8px; padding: 0 12px; color: #6e7698; }
.place-field > svg { flex: none; }
.az-page .analyzer-place-field input.analyzer-place-input { padding: 10px 0; font-size: 18px; line-height: 28px; letter-spacing: -0.1px; color: #000929; }
.az-page .analyzer-place-field input.analyzer-place-input::placeholder { color: #6e7698; }
.intent { display: flex; gap: 4px; flex: none; padding: 4px; border-radius: 999px; background: #f6f7fa; }
.intent button {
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
.intent button:hover { color: #000929; }
.intent button.is-on { background: #000929; color: #fff; }
.price-seg {
  flex: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 48px;
  padding: 0 16px;
  box-sizing: border-box;
  border: 1px solid #e5e6ea;
  border-radius: 8px;
  background: #fff;
  color: #000929;
  transition: border-color 150ms ease-out, background 150ms ease-out;
}
.price-seg:hover { border-color: #c5c8d5; }
.price-seg:focus-within { border-color: #000929; }
.price-face { font-size: 16px; line-height: 24px; font-weight: 500; white-space: nowrap; }
.price-seg select { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; border: 0; opacity: 0; cursor: pointer; font: inherit; }
.price-seg svg { flex: none; pointer-events: none; color: #5f647c; }
.az-page .analyzer-bar .mkt-btn.az-go { flex: none; min-height: 48px; height: 48px; padding: 0 20px; }
.az-go svg { flex: none; }
.locate-row { display: flex; justify-content: center; margin-top: 16px; }
.locate {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #5f647c;
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 150ms ease-out, color 150ms ease-out;
}
.locate:hover { background: rgba(255, 255, 255, 0.6); color: #000929; }
.locate:disabled { opacity: 0.65; cursor: progress; }
.locate-note { margin: 8px 0 0; color: #a35f00; font-size: 14px; line-height: 20px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; align-items: center; }
.chips > span { font-size: 16px; line-height: 24px; font-weight: 500; color: #5f647c; }
.chips a {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 16px;
  border-radius: 999px;
  color: #5f647c;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  text-decoration: none;
  transition: background 150ms ease-out, color 150ms ease-out;
}
.chips a:hover { color: #000929; }
.chips a.is-on { background: #000929; color: #fff; }

/* What you get, Figma 6:6310 and Feature tile 6:1803 */
.analyzer-features { padding: 120px 0; }
.what { display: none; margin: 0 0 4px; font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -0.5px; color: #000929; }
.what-lead { display: none; margin: 0 0 24px; font-size: 16px; line-height: 24px; color: #5f647c; }
.card-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
.feature {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px;
  border: 1px solid #e5e6ea;
  border-radius: 24px;
  background: #fff;
  color: inherit;
  text-align: left;
  text-decoration: none;
  transition: border-color 200ms ease-out, box-shadow 200ms ease-out;
}
.feature-icon { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 8px; background: #000929; color: #fff; transition: background 200ms ease-out, color 200ms ease-out; }
.feature-text { display: flex; flex-direction: column; gap: 8px; }
.feature h3 { margin: 0; font-size: 20px; line-height: 28px; font-weight: 600; letter-spacing: -0.3px; color: #000929; }
.feature p { margin: 0; font-size: 16px; line-height: 24px; color: #5f647c; }
.feature:focus-visible { outline: 2px solid #000929; outline-offset: 2px; }
@media (hover: hover) and (pointer: fine) {
  .feature:hover { border-color: #000929; box-shadow: 0 4px 8px -2px rgba(0, 9, 41, 0.08), 0 2px 4px -2px rgba(0, 9, 41, 0.04); }
  .feature:hover .feature-icon { background: #1b2650; color: #fff; }
}

/* Tablet: between the 375 frame and desktop. The bar wraps so the place field gets its own row. */
@media (max-width: 1199px) {
  .az-hero { padding: 96px 0; }
  .az-hero .mkt-container { gap: 40px; }
  .az-heading h1 { font-size: 56px; line-height: 64px; letter-spacing: -2.5px; }
  .analyzer-features { padding: 96px 0; }
  .card-3 { gap: 24px; }
}
@media (max-width: 999px) {
  .az-hero { padding: 80px 0; }
  .az-heading h1 { font-size: 52px; line-height: 60px; letter-spacing: -2.5px; }
  .analyzer-bar { flex-wrap: wrap; }
  .place-field { flex-basis: 100%; box-sizing: border-box; height: 48px; border: 1px solid #c5c8d5; border-radius: 8px; transition: border-color 150ms ease-out; }
  .place-field:focus-within { border-color: #000929; }
  .az-page .analyzer-place-field input.analyzer-place-input { font-size: 16px; line-height: 24px; }
  .price-seg { flex: 1 1 auto; }
  .analyzer-features { padding: 80px 0; }
  .card-3 { gap: 16px; }
  .feature { padding: 24px; }
}

/* Phone, Figma Analyzer / Mobile 375 (58:15679) */
@media (max-width: 759px) {
  .az-page .mkt-container { padding-inline: 20px; }
  .az-hero { padding: 64px 0; text-align: left; }
  .az-hero .mkt-container { align-items: stretch; gap: 32px; }
  .az-heading { gap: 32px; }
  .az-heading h1 { font-size: 44px; line-height: 48px; letter-spacing: -2.5px; }
  .az-heading p { font-size: 16px; line-height: 24px; letter-spacing: 0; }
  .analyzer-bar { flex-direction: column; align-items: stretch; gap: 12px; padding: 16px; }
  .place-field { flex: 0 0 auto; }
  .intent { width: 100%; box-sizing: border-box; }
  .intent button { flex: 1 1 0; }
  .price-seg { flex: 0 0 auto; width: 100%; min-width: 0; }
  .price-face { flex: 1 1 auto; overflow: hidden; text-overflow: ellipsis; }
  .az-page .analyzer-bar .mkt-btn.az-go { width: 100%; }
  .locate-row { justify-content: flex-start; margin-top: 12px; }
  .locate { min-height: 44px; padding: 0 8px; margin-left: -8px; }
  .chips { justify-content: flex-start; row-gap: 8px; }
  .chips > span { width: 100%; margin-bottom: 24px; font-size: 14px; line-height: 20px; font-weight: 600; }
  .analyzer-features { padding: 64px 0; }
  .what, .what-lead { display: block; }
  .what { margin: 0 0 12px; font-size: 32px; line-height: 40px; letter-spacing: -0.8px; }
  .what-lead { margin: 0 0 16px; }
  .card-3 { grid-template-columns: 1fr; gap: 16px; }
  .feature { padding: 24px; }
}

@media (min-width: 760px) and (max-width: 800px) {
  .mkt-footer-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) max-content max-content;
  }
}
.mkt-header.is-compact .mkt-header-bar { overflow-x: clip; }

@media (prefers-reduced-motion: reduce) {
  .az-page *,.az-page *::before, .az-page *::after { transition: none !important; }
}
`

function LocateIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M4.2 10h11.6M11 5.2l4.8 4.8-4.8 4.8" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function FeatureIcon({ name }: { name: 'chart' | 'dollar' | 'trend' }) {
  if (name === 'dollar') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M12 4v16M16.5 8.2c-.6-1.3-2.1-2.2-4.5-2.2-2.8 0-4.5 1.4-4.5 3.2 0 4.2 9 2 9 6.2 0 1.9-1.8 3.4-4.5 3.4-2.5 0-4.2-1-4.8-2.5" />
      </svg>
    )
  }
  if (name === 'trend') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M4 16l5-5 3.5 3.5L20 7" />
        <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M14 7h6v6" />
      </svg>
    )
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M5 19V11h3v8H5zm5.5 0V5h3v14h-3zM16 19v-6h3v6h-3z" />
    </svg>
  )
}
