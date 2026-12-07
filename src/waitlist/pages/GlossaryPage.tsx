import { useMemo, useState } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { MarketingLayout } from '../MarketingLayout'
import { ResourceTabs } from '../MarketingTabs'
import { PlatformStart } from './PlatformStart'
import { GLOSSARY_NOTE, STAGES } from './glossaryData'
import { pageScrollY, pageScrollTo } from '../pageScroll'

// Figma "Glossary / Desktop 1440" (1108:6): 132 terms, grouped by the stage you meet them.

const TOTAL = STAGES.reduce((n, s) => n + s.terms.length, 0)

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

export default function GlossaryPage() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(STAGES[0].id)
  const q = query.trim().toLowerCase()
  const stages = useMemo(
    () =>
      STAGES.map((s) => ({ ...s, shown: q ? s.terms.filter(([name, body]) => `${name} ${body}`.toLowerCase().includes(q)) : s.terms })).filter(
        (s) => s.shown.length > 0,
      ),
    [q],
  )

  const jump = (id: string) => {
    setActive(id)
    const el = document.getElementById(id)
    if (!el) return
    const header = document.querySelector<HTMLElement>('.mkt-header')
    pageScrollTo(el.getBoundingClientRect().top + pageScrollY() - (header?.offsetHeight ?? 0), true)
  }

  return (
    <MarketingLayout>
      <ResourceTabs active="glossary" />
      <div className="gl">
        <section className="gl-hero">
          <div className="mkt-container">
            <h1>Real estate terms, stage by stage.</h1>
            <p className="gl-sub">{TOTAL} terms in plain English, in the order you meet them. From credit prep to your first tax bill, for buyers and sellers.</p>
            <label className="gl-search">
              <SearchIcon />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${TOTAL} terms`} aria-label={`Search ${TOTAL} terms`} />
            </label>
            <nav className="gl-stages" aria-label="Stages">
              {STAGES.map((s) => (
                <button key={s.id} type="button" className={active === s.id ? 'is-on' : undefined} onClick={() => jump(s.id)}>
                  <small>{s.short}</small>
                  {s.title}
                  <em>{s.terms.length}</em>
                </button>
              ))}
            </nav>
            <aside className="gl-note">
              <strong>{GLOSSARY_NOTE.title}</strong>
              <p>{GLOSSARY_NOTE.body}</p>
            </aside>
          </div>
        </section>

        {stages.length === 0 ? (
          <section className="gl-stage">
            <div className="mkt-container">
              <p className="gl-empty">No terms match “{query}”.</p>
            </div>
          </section>
        ) : null}

        {stages.map((s, i) => (
          <section key={s.id} id={s.id} className={i % 2 === 0 ? 'gl-stage is-grey' : 'gl-stage'}>
            <div className="mkt-container">
              <div className="gl-head">
                <div>
                  <p className="gl-label">{s.label}</p>
                  <h2>{s.title}</h2>
                  <p className="gl-sub">{s.intro}</p>
                </div>
                <span className="gl-count">{s.shown.length} terms</span>
              </div>
              <dl className="gl-terms">
                {s.shown.map(([name, body]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}

        <section className="gl-cta">
          <div className="mkt-container">
            <div className="gl-cta-card">
              <div>
                <h2>Take control with real numbers.</h2>
                <p>Test your options in private. Put your numbers into the Home Readiness Calculator and the What-if simulator to see your exact cash to close and monthly payment, on your timeline. No spam, no lead selling.</p>
              </div>
              <div className="gl-cta-actions">
                <Link className="mkt-btn gl-btn-white" to="/analyzer/readiness">Open the calculator</Link>
                <Link className="mkt-btn gl-btn-outline" to="/analyzer/rent-vs-buy">Try the What-if simulator</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="gl-help">
          <div className="mkt-container">
            <aside className="gl-help-box">
              <h2>Still need help?</h2>
              <p>Talk to a real person. We usually reply within one business day.</p>
              <div className="gl-help-actions">
                <a className="mkt-btn mkt-btn-primary" href="mailto:info@throuly.com"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="M4 7l8 6 8-6" strokeLinejoin="round" /></svg> Email support</a>
                <a className="mkt-btn mkt-btn-secondary" href="mailto:info@throuly.com?subject=Question%20about%20a%20term"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 16.5 4 19.5V7.2A1.7 1.7 0 0 1 5.7 5.5h12.6A1.7 1.7 0 0 1 20 7.2v7.1a1.7 1.7 0 0 1-1.7 1.7H8.2L6 16.5z" strokeLinejoin="round" /></svg> Message us</a>
              </div>
            </aside>
          </div>
        </section>
      </div>
      <PlatformStart />
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.gl { color: #000929; background: #fff; }
.gl * { box-sizing: border-box; }
:where(.gl) p, :where(.gl) h1, :where(.gl) h2, :where(.gl) dl, :where(.gl) dd { margin: 0; padding: 0; }
.gl .gl-sub { color: #5f647c; font-size: 16px; line-height: 24px; }
.mkt-root .gl .mkt-btn { height: 48px; padding: 0 16px; font-size: 16px; }

.gl-hero { padding: 48px 0; }
.gl-hero h1 { color: #000929; font-size: 40px; line-height: 48px; letter-spacing: -1.5px; font-weight: 600; }
.gl-hero .gl-sub { margin-top: 16px; }
.gl-search { display: flex; align-items: center; gap: 8px; max-width: 720px; height: 40px; margin-top: 28px; padding: 0 12px; background: #fff; border: 1px solid #c5c8d5; border-radius: 8px; color: #000929; }
.gl-search input { flex: 1; min-width: 0; height: 100%; border: 0; outline: 0; background: transparent; color: #000929; font: 500 14px/20px inherit; font-family: inherit; }
.gl-search input::placeholder { color: #6e7698; }
.gl-search:focus-within { border-color: #000929; }
.gl-stages { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
.gl-stages button { display: inline-flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px; background: #fff; border: 1px solid #e5e8ed; border-radius: 999px; color: #000929; font: 500 14px/20px inherit; font-family: inherit; cursor: pointer; transition: background-color 150ms ease-out, border-color 150ms ease-out; }
.gl-stages button:hover { border-color: #000929; }
.gl-stages small, .gl-stages em { color: #616678; font-size: 12px; line-height: 17px; font-style: normal; font-variant-numeric: tabular-nums; }
.gl-stages button.is-on { background: #000929; border-color: #000929; color: #fff; }
.gl-stages button.is-on small, .gl-stages button.is-on em { color: #b2bad1; }
.gl-note { position: relative; margin-top: 28px; padding: 16px 24px 16px 44px; background: #f3f4fa; border: 1px solid #dbdeeb; border-radius: 14px; }
.gl-note::before { content: ''; position: absolute; left: 24px; top: 17px; bottom: 17px; width: 3px; background: #000929; border-radius: 2px; }
.gl-note strong { display: block; color: #000929; font-size: 15px; line-height: 21px; font-weight: 600; }
.gl-note p { margin-top: 4px; color: #616678; font-size: 14px; line-height: 22px; }

.gl-stage { padding: 64px 0; scroll-margin-top: 72px; }
.gl-stage.is-grey { background: #f7f7fc; }
.gl-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 28px; }
.gl-head > div { display: grid; gap: 12px; max-width: 1100px; }
.gl-label { color: #5f647c; font-size: 14px; line-height: 20px; font-weight: 500; }
.gl-head h2 { color: #000929; font-size: 28px; line-height: 36px; letter-spacing: -0.8px; font-weight: 600; }
.gl-count { flex: none; padding: 8px 14px; background: #f7f7fc; border: 1px solid #e5e8ed; border-radius: 999px; color: #000929; font-size: 14px; line-height: 20px; font-weight: 500; }
.gl-stage.is-grey .gl-count { background: #fff; }
.gl-terms { display: grid; gap: 0 32px; margin-top: 28px; }
.gl-terms > div { display: grid; gap: 6px; align-content: start; padding: 16px 0; border-bottom: 1px solid #e5e8ed; }
.gl-terms dt { color: #000929; font-size: 16px; line-height: 24px; font-weight: 600; }
.gl-terms dd { color: #5f647c; font-size: 14px; line-height: 22px; }
.gl-empty { color: #5f647c; font-size: 16px; line-height: 24px; }

.gl-cta { padding: 64px 0 0; }
.gl-cta-card { display: flex; flex-direction: column; gap: 24px; padding: 28px; background: #000929; border-radius: 24px; color: #fff; }
.gl-cta h2 { color: #fff; font-size: 28px; line-height: 36px; letter-spacing: -0.8px; font-weight: 600; }
.gl-cta p { margin-top: 12px; color: #c5c8d5; font-size: 16px; line-height: 24px; }
.gl-cta-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.mkt-root .gl .gl-btn-white { background: #fff; border: 1px solid #fff; color: #000929; -webkit-text-fill-color: #000929; }
.mkt-root .gl .gl-btn-white:hover { background: #edeef2; }
.mkt-root .gl .gl-btn-outline { background: transparent; border: 1px solid #c5c8d5; color: #fff; -webkit-text-fill-color: #fff; }
.mkt-root .gl .gl-btn-outline:hover { background: rgba(255, 255, 255, 0.08); border-color: #fff; }

.gl-help { padding: 32px 0 64px; }
.gl-help-box { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 40px 24px; background: #f7f7fc; border-radius: 24px; text-align: center; }
.gl-help h2 { color: #000929; font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; }
.gl-help p { color: #5f647c; font-size: 16px; line-height: 24px; }
.gl-help-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 12px; }

@media (min-width: 760px) {
  .gl-hero { padding: 64px 0; }
  .gl-hero h1 { font-size: 64px; line-height: 72px; letter-spacing: -2.5px; }
  .gl .gl-sub, .gl-cta p, .gl-help p { font-size: 18px; line-height: 28px; }
  .gl-head h2, .gl-cta h2 { font-size: 32px; line-height: 40px; }
  .gl-terms { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gl-cta-card { padding: 44px; }
  .gl-help h2 { font-size: 40px; line-height: 48px; }
}
@media (min-width: 1000px) {
  .gl-cta-card { flex-direction: row; align-items: center; justify-content: space-between; gap: 40px; }
  .gl-cta-actions { flex: none; }
}
@media (max-width: 759px) {
  .gl-cta-actions, .gl-help-actions { flex-direction: column; align-self: stretch; }
  .mkt-root .gl .gl-cta-actions .mkt-btn, .mkt-root .gl .gl-help-actions .mkt-btn { width: 100%; }
}
/* Exact Figma "Glossary / Desktop 1440" CTA and help from 1200px up */
@media (min-width: 1200px) {
  .mkt-root .gl-cta { padding: 64px 0; }
  .mkt-root .gl-cta-card { min-height: 208px; box-sizing: border-box; padding: 40px 56px; gap: 28px; }
  .mkt-root .gl-cta h2 { font-size: 36px; line-height: 44px; letter-spacing: -1px; }
  .mkt-root .gl-cta p { max-width: 747px; color: #c7cce0; font-size: 16px; line-height: 24px; }
  .mkt-root .gl .gl-cta-actions .mkt-btn { height: auto; min-height: 45px; padding: 12px 16px; border-radius: 10px; font-size: 15px; line-height: 21px; }
  .mkt-root .gl-help { padding: 0 0 64px; }
  .mkt-root .gl-help-box { padding: 44px 64px; gap: 16px; }
  .mkt-root .gl-help-actions { margin-top: 0; gap: 16px; }
  .mkt-root .gl .gl-help-actions .mkt-btn { gap: 8px; }
}
`
