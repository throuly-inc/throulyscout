import { useState } from 'react'
import { SEO } from '@/components/seo/SEO'
import { MarketingLayout } from '../MarketingLayout'
import { SiteLink } from '../SiteLink'

// Figma "Help / Help center / Desktop 1440" (1860:52977). Each article opens the page that answers it,
// or an email to support where there isn't one yet.

type Article = { label: string; to: string; note?: string }

const ask = (subject: string) => `mailto:info@throuly.com?subject=${encodeURIComponent(subject)}`

const TOPICS: { title: string; body: string; articles: Article[] }[] = [
  {
    title: 'Buying a home',
    body: 'Search, showings and offers in Scout.',
    articles: [
      { label: 'How house match works', to: '/scout' },
      { label: 'Booking a showing', to: '/equity#tours' },
      { label: 'Making an offer', to: '/resources/how-to-make-an-offer-without-giving-out-your-phone-number' },
    ],
  },
  {
    title: 'Selling your home',
    body: 'Listing, offers and closing in List.',
    articles: [
      { label: 'Listing your home', to: '/list' },
      { label: 'Comparing offers', to: '/list' },
    ],
  },
  {
    title: 'Account and security',
    body: 'Sign-in, privacy and your data.',
    articles: [
      { label: 'Two-step sign-in', to: ask('Two-step sign-in') },
      { label: 'Download your data', to: ask('Download my data') },
      { label: 'Deleting your account', to: ask('Delete my account') },
    ],
  },
  {
    title: 'Fees and payments',
    body: 'What things cost and how you pay.',
    articles: [
      { label: 'What throuly costs', to: '/equity' },
      { label: 'Receipts and refunds', to: ask('Receipts and refunds') },
    ],
  },
]

const POPULAR: Article[] = [
  { label: 'Never wire money because of an email', note: 'How wire fraud works and how to stay safe.', to: '/resources/never-wire-money-because-of-an-email' },
  { label: 'Your fair housing rights', note: 'What New York and federal law protect.', to: '/legal#fair-housing' },
]

function ArticleLink({ article, className }: { article: Article; className: string }) {
  const inner = (
    <>
      <span>{article.label}{article.note ? <small>{article.note}</small> : null}</span>
      <i aria-hidden="true">→</i>
    </>
  )
  return article.to.startsWith('mailto:')
    ? <a className={className} href={article.to}>{inner}</a>
    : <SiteLink className={className} to={article.to}>{inner}</SiteLink>
}

export default function HelpPage() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const hit = (...text: (string | undefined)[]) => !q || text.join(' ').toLowerCase().includes(q)
  const topics = TOPICS
    .map((t) => ({ ...t, articles: t.articles.filter((a) => hit(t.title, t.body, a.label)) }))
    .filter((t) => t.articles.length > 0)
  const popular = POPULAR.filter((a) => hit(a.label, a.note))

  return (
    <MarketingLayout>
      <SEO title="Help center | throuly" description="Answers for buyers and sellers in New York City." path="/help" />
      <div className="hc mkt-container">
        <div className="hc-hero">
          <p className="hc-kicker">Help center</p>
          <h1>How can we help?</h1>
          <p className="hc-sub">Answers for buyers and sellers in New York City.</p>
          <label className="hc-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search help articles" aria-label="Search help articles" />
          </label>
        </div>

        {topics.length > 0 ? (
          <section>
            <h2>Browse by topic</h2>
            <div className="hc-grid">
              {topics.map((t) => (
                <article key={t.title}>
                  <header>
                    <h3>{t.title}</h3>
                    <p>{t.body}</p>
                  </header>
                  <div>{t.articles.map((a) => <ArticleLink key={a.label} article={a} className="hc-link" />)}</div>
                </article>
              ))}
            </div>
          </section>
        ) : null}
        {popular.length > 0 ? (
          <section>
            <h2>Popular articles</h2>
            <div className="hc-popular">{popular.map((a) => <ArticleLink key={a.label} article={a} className="hc-link" />)}</div>
          </section>
        ) : null}
        {topics.length + popular.length === 0 ? <p className="hc-sub hc-none" role="status">No articles match “{query}”.</p> : null}

        <aside className="hc-help">
          <div>
            <h2>Still need help?</h2>
            <p>Talk to a real person. We usually reply within one business day.</p>
          </div>
          <div>
            <a className="mkt-btn mkt-btn-secondary" href="mailto:info@throuly.com">Email support</a>
            <a className="mkt-btn mkt-btn-primary" href={ask('Help with throuly')}>Message us</a>
          </div>
        </aside>
      </div>
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.hc { padding-top: 48px; padding-bottom: 64px; color: #000929; }
:where(.hc) p, :where(.hc) h1, :where(.hc) h2, :where(.hc) h3 { margin: 0; }
.hc-kicker { color: #5e637d; font-size: 14px; line-height: 17px; font-weight: 500; }
.hc h1 { margin-top: 14px; font-size: 36px; line-height: 44px; letter-spacing: -1px; font-weight: 600; }
.hc-sub { margin-top: 14px !important; color: #5e637d; font-size: 18px; line-height: 24px; }
.hc-none { margin-top: 40px !important; }
.hc-search { display: flex; align-items: center; gap: 10px; max-width: 640px; height: 52px; margin-top: 20px; padding: 0 16px; border: 1px solid #e0e2ea; border-radius: 12px; color: #5e637d; box-sizing: border-box; }
.hc-search:focus-within { border-color: #000929; }
.hc-search input { flex: 1; min-width: 0; height: 100%; border: 0; outline: 0; background: none; color: #000929; font: inherit; font-size: 16px; }
.hc-search input::placeholder { color: #5e637d; }
.hc section { margin-top: 40px; }
.hc section > h2 { font-size: 28px; line-height: 36px; letter-spacing: -0.6px; font-weight: 600; }
.hc-grid { display: grid; gap: 16px; margin-top: 16px; align-items: start; }
.hc-grid article { padding: 20px 20px 16px; border: 1px solid #e0e2ea; border-radius: 16px; }
.hc h3 { font-size: 19px; line-height: 25px; font-weight: 600; }
.hc-grid p { margin-top: 6px; color: #5e637d; font-size: 14px; line-height: 18px; }
.hc-grid article > div { margin-top: 14px; }
.hc-link { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 11px 0; border-top: 1px solid #e0e2ea; font-size: 15px; line-height: 20px; font-weight: 500; text-decoration: none; }
.hc-link i { color: #5e637d; font-style: normal; transition: transform 200ms ease-out; }
.hc-link:hover i { transform: translateX(4px); }
.hc-popular { margin-top: 12px; }
.hc-popular .hc-link { padding: 16px 0; font-size: 17px; line-height: 22px; }
.hc-popular small { display: block; margin-top: 4px; color: #5e637d; font-size: 14px; line-height: 18px; font-weight: 400; }
.hc-help { display: flex; flex-direction: column; gap: 20px; margin-top: 40px; padding: 20px; border-radius: 16px; background: #f7f7fc; }
.hc-help h2 { font-size: 22px; line-height: 28px; letter-spacing: -0.4px; font-weight: 600; }
.hc-help p { margin-top: 4px; color: #5e637d; font-size: 15px; line-height: 20px; }
.hc-help > div:last-child { display: flex; flex-wrap: wrap; gap: 20px; }
.mkt-root .hc-help .mkt-btn { height: 48px; padding: 0 16px; font-size: 16px; }
/* Phones: dark search card, topics with a tinted heading, lilac help card */
@media (max-width: 759px) {
  .hc { padding-top: 24px; padding-bottom: 40px; }
  .hc-hero { padding: 24px 20px; border-radius: 22px; background: #000929; }
  .hc-kicker { display: inline-block; padding: 4px 10px; border-radius: 8px; background: #e2def8; color: #000929; line-height: 20px; }
  .hc h1 { margin-top: 12px; color: #fff; font-size: 30px; line-height: 34px; }
  .hc-hero .hc-sub { margin-top: 12px !important; color: #c5c8d5; line-height: 27px; }
  .hc-search { height: 48px; margin-top: 12px; padding: 0 14px; background: #fff; }
  .hc section { margin-top: 28px; }
  .hc section > h2 { font-size: 24px; line-height: 30px; }
  .hc-grid article { overflow: hidden; padding: 0; border-color: #e5e6ea; }
  .hc-grid header { padding: 14px 16px; background: #f7f7fc; }
  .hc h3 { font-size: 20px; }
  .hc-grid p { margin-top: 3px; line-height: 20px; }
  .hc-grid article > div { margin-top: 0; }
  .hc-link { padding: 10px 16px; font-size: 16px; line-height: 24px; }
  .hc-link i { color: #5b4bc4; }
  .hc-popular { display: grid; gap: 8px; margin-top: 8px; }
  .hc-popular .hc-link { padding: 14px; border: 1px solid #e5e6ea; border-radius: 14px; background: #f6f7fa; font-size: 18px; line-height: 27px; }
  .hc-popular small { line-height: 20px; }
  .hc-help { gap: 16px; margin-top: 28px; border: 1px solid #e5e6ea; border-radius: 18px; background: #e2def8; }
  .hc-help h2 { font-size: 20px; line-height: 25px; }
  .hc-help p { font-size: 16px; line-height: 24px; }
  .hc-help > div:last-child { gap: 12px; }
}
@media (min-width: 760px) {
  .hc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .hc-help { flex-direction: row; align-items: center; justify-content: space-between; padding: 20px 32px; }
}
@media (min-width: 1000px) {
  .hc { padding-top: 64px; }
  .hc h1 { font-size: 48px; line-height: 58px; letter-spacing: -1.5px; }
  .hc-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
`
