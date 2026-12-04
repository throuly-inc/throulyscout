import { SiteLink as Link } from '../SiteLink'

/* Shared bands from the Dec 2026 Figma product pages (Scout, List, Compass,
   Professionals): the dark customer quote and the dark "Ready when you are."
   band that sits between "Pick where you start" and the footer. */

function UpRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function QuoteBand({ quote, name, role, photo, light = false }: { quote: string; name: string; role: string; photo: string; light?: boolean }) {
  return (
    <section className={light ? 'mb-quote is-light' : 'mb-quote'}>
      <blockquote className="mkt-container">
        <span className="mb-quote-mark" aria-hidden="true">“</span>
        <p>{quote}</p>
        <footer>
          <img src={photo} alt="" width={48} height={48} />
          <div>
            <strong>{name}</strong>
            <small>{role}</small>
          </div>
        </footer>
      </blockquote>
      <style>{css}</style>
    </section>
  )
}

export function ReadyBand({ title = 'Ready when you are.', line, cta, to }: { title?: string; line: string; cta: string; to: string }) {
  return (
    <section className="mb-ready">
      <div className="mkt-container">
        <div className="mb-ready-inner">
          <div>
            <h2>{title}</h2>
            <p>{line}</p>
          </div>
          <Link className="mkt-btn mb-ready-btn" to={to}>
            {cta} <UpRight />
          </Link>
        </div>
      </div>
      <style>{css}</style>
    </section>
  )
}

const css = `
.mb-quote { background: #000929; color: #fff; padding: 64px 0; text-align: center; }
.mb-quote blockquote { display: flex; flex-direction: column; align-items: center; gap: 24px; margin: 0 auto; }
.mb-quote-mark { height: 48px; font-size: 64px; line-height: 72px; letter-spacing: -2.5px; font-weight: 600; }
.mb-quote p { max-width: 980px; margin: 0; color: #fff; font-size: 40px; line-height: 48px; letter-spacing: -1.2px; font-weight: 600; }
.mb-quote footer { display: flex; align-items: center; gap: 12px; text-align: left; }
.mb-quote img { width: 48px; height: 48px; flex: none; border-radius: 999px; object-fit: cover; }
.mb-quote footer div { display: grid; gap: 2px; }
.mb-quote strong { color: #fff; font-size: 16px; line-height: 24px; font-weight: 600; }
.mb-quote small { color: #fff; font-size: 14px; line-height: 20px; }
.mb-quote.is-light { background: #f7f7fc; color: #000929; }
.mb-quote.is-light p, .mb-quote.is-light strong { color: #000929; }
.mb-quote.is-light small { color: #616678; }

.mb-ready { background: #000929; color: #fff; padding: 44px 0; }
.mb-ready-inner { display: flex; flex-direction: column; align-items: flex-start; gap: 28px; }
.mb-ready h2 { margin: 0; color: #fff; font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; }
.mb-ready p { margin: 12px 0 0; color: #fff; font-size: 16px; line-height: 24px; }
.mkt-root .mb-ready .mb-ready-btn { flex: none; display: inline-flex; align-items: center; gap: 8px; height: 48px; padding: 0 16px; background: #fff; border: 0; border-radius: 8px; color: #000929; -webkit-text-fill-color: #000929; font-size: 16px; line-height: 24px; font-weight: 500; transition: background-color 150ms ease-out; }
.mkt-root .mb-ready .mb-ready-btn:hover { background: #edeef2; }

@media (max-width: 759px) {
  .mb-quote { text-align: left; }
  .mb-quote blockquote { align-items: flex-start; gap: 20px; }
  .mb-quote-mark { font-size: 44px; line-height: 48px; }
  .mb-quote p { font-size: 24px; line-height: 32px; letter-spacing: -0.5px; }
  .mkt-root .mb-ready .mb-ready-btn { width: 100%; justify-content: center; }
}
@media (min-width: 760px) {
  .mb-ready-inner { flex-direction: row; align-items: center; justify-content: space-between; padding: 0 64px; }
  .mb-ready h2 { font-size: 48px; line-height: 56px; letter-spacing: -1.5px; }
  .mb-ready p { font-size: 18px; line-height: 28px; }
}
@media (min-width: 760px) and (max-width: 1199px) {
  .mb-quote p { font-size: 32px; line-height: 40px; letter-spacing: -1px; }
}
`
