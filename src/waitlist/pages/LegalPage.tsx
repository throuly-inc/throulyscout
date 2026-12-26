import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { MarketingLayout } from '../MarketingLayout'
import { pageScrollTo, pageScrollY } from '../pageScroll'

// Figma "Legal / Desktop 1440" (1860:52786).

const NOTICE_URL = 'https://dos.ny.gov/fair-housing-notice'

const SECTIONS = [
  {
    id: 'terms',
    title: 'Terms of use',
    note: 'Last updated Dec 1, 2026',
    items: [
      'throuly is a platform where buyers and sellers work on one deal.',
      'You must be 18 or older and give true information.',
      'Fees are shown before you pay. Plans are month to month and you can cancel any time.',
      'Luna is an AI assistant. Its answers can be wrong and are not legal, tax or financial advice.',
      'Disputes start with our support team. Unresolved disputes go to arbitration in New York County, unless the law says otherwise.',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy',
    note: 'Last updated Dec 1, 2026',
    items: [
      'You decide what you share. Buyers appear to sellers under an alias until they choose otherwise.',
      'We do not sell your personal information.',
      'We keep deal records for 3 years, as New York requires for brokers. After that you can ask us to delete them.',
      'You can download or delete your data any time in Settings.',
    ],
  },
  {
    id: 'fair-housing',
    title: 'Fair housing notice',
    note: 'New York State Housing and Anti-Discrimination Disclosure',
    items: [
      'Federal, New York State and New York City laws ban discrimination in the sale or rental of housing.',
      'It is illegal to discriminate because of race, color, religion, sex, sexual orientation, gender identity or expression, national origin, disability, age, marital status, familial status, military status, lawful source of income and other protected classes.',
      'throuly does not let anyone filter homes, buyers or sellers by a protected class.',
      'To report discrimination, contact the New York State Division of Human Rights, the NYC Commission on Human Rights, or HUD.',
    ],
    link: { href: NOTICE_URL, label: 'Download the official NYS Fair Housing Notice (PDF)' },
  },
  {
    id: 'procedures',
    title: 'NY operating procedures',
    note: 'Standard operating procedures for buyers, required by NY Real Property Law § 442-H',
    items: [
      'Before you tour a home, we may ask for photo ID.',
      'Before you book a showing we may ask for a pre-approval letter or proof of funds. Sellers can set this rule for their home.',
      'These steps are the same for every buyer.',
    ],
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    note: 'Our commitment',
    items: [
      'throuly aims to meet WCAG 2.2 AA across the website and apps.',
      'Every screen works with a keyboard and screen readers.',
      'Having trouble? Email access@throuly.com and we reply within 2 business days.',
    ],
  },
  {
    id: 'licenses',
    title: 'Licenses',
    note: 'Who is licensed to do what',
    items: ['throuly is not a lender. Loan options come from licensed lenders, each shown with their NMLS number.'],
  },
] as { id: string; title: string; note: string; items: string[]; link?: { href: string; label: string } }[]

export default function LegalPage() {
  const { hash } = useLocation()
  const [active, setActive] = useState(SECTIONS[0].id)

  useEffect(() => {
    const id = hash.slice(1)
    if (!SECTIONS.some((s) => s.id === id)) return
    setActive(id)
    // ScrollToTop runs for up to 100ms after a page change; go to the section after it.
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id)
      const header = document.querySelector<HTMLElement>('.mkt-header')
      if (el) pageScrollTo(el.getBoundingClientRect().top + pageScrollY() - (header?.getBoundingClientRect().height ?? 0) - 24)
    }, 150)
    return () => window.clearTimeout(timer)
  }, [hash])

  return (
    <MarketingLayout>
      <SEO title="Legal | throuly" description="Terms of use, privacy, fair housing notice, NY operating procedures, accessibility and licenses." path="/legal" />
      <div className="lg mkt-container">
        <p className="lg-kicker">Legal</p>
        <h1>The fine print, in plain English</h1>
        <div className="lg-row">
          <nav aria-label="Legal sections">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>{s.title}</a>
            ))}
          </nav>
          <div className="lg-sections">
            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.title}</h2>
                <p className="lg-note">{s.note}</p>
                <ul>
                  {s.items.map((item) => <li key={item}>{item}</li>)}
                  {s.link ? <li><a href={s.link.href} target="_blank" rel="noreferrer">{s.link.label} →</a></li> : null}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
      <style>{css}</style>
    </MarketingLayout>
  )
}

const css = `
.lg { padding-top: 48px; padding-bottom: 64px; color: #000929; }
:where(.lg) p, :where(.lg) h1, :where(.lg) h2 { margin: 0; }
.lg-kicker, .lg-note { color: #5e637d; font-size: 14px; line-height: 20px; font-weight: 500; }
.lg h1 { margin-top: 12px; font-size: 32px; line-height: 40px; letter-spacing: -1px; font-weight: 600; }
.lg-row { display: grid; gap: 32px; margin-top: 28px; }
.lg nav { display: flex; flex-wrap: wrap; gap: 4px; align-self: start; }
.lg nav a { padding: 10px 14px; border-radius: 10px; font-size: 15px; line-height: 20px; font-weight: 500; text-decoration: none; }
.lg nav a:hover, .lg nav a[aria-current] { background: #f7f7fc; }
.lg nav a[aria-current] { font-weight: 600; }
.lg-sections { display: grid; gap: 32px; min-width: 0; }
.lg section { padding-bottom: 28px; border-bottom: 1px solid #e0e2ea; }
.lg section:last-child { border-bottom: 0; }
.lg h2 { font-size: 28px; line-height: 34px; letter-spacing: -0.6px; font-weight: 600; }
.lg-note { margin-top: 14px !important; }
.lg ul { display: grid; gap: 14px; margin: 14px 0 0; padding: 0; list-style: none; }
.lg li { position: relative; padding-left: 18px; font-size: 15px; line-height: 22px; }
.lg li::before { content: '•'; position: absolute; left: 0; color: #5e637d; }
.lg li a { font-weight: 500; text-decoration: underline; text-underline-offset: 3px; }
/* Phones and tablets: the section links are a numbered list in a card */
@media (max-width: 999px) {
  .lg { padding-top: 40px; padding-bottom: 56px; }
  .lg h1 { font-size: 30px; line-height: 34px; }
  .lg-row { margin-top: 20px; }
  .lg nav { display: grid; gap: 0; overflow: hidden; border: 1px solid #e5e6ea; border-radius: 16px; counter-reset: legal; }
  .lg nav a { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 0; counter-increment: legal; font-size: 16px; line-height: 24px; }
  .lg nav a + a { border-top: 1px solid #e0e2ea; }
  .lg nav a::before { content: counter(legal, decimal-leading-zero); flex: none; width: 20px; color: #333b54; font-size: 12px; font-weight: 500; }
  .lg nav a::after { content: '→' / ''; margin-left: auto; color: #5b4bc4; font-weight: 400; }
  .lg section { padding-bottom: 24px; }
  .lg h2 { font-size: 24px; line-height: 30px; }
  .lg-note { margin-top: 12px !important; }
  .lg ul { gap: 12px; margin-top: 12px; }
  .lg li { padding-left: 15px; color: #333b54; font-size: 18px; line-height: 27px; }
  .lg li::before { color: inherit; }
  .lg li a { color: #000929; }
}
@media (min-width: 1000px) {
  .lg { padding-top: 64px; }
  .lg h1 { font-size: 48px; line-height: 58px; letter-spacing: -1.5px; }
  .lg-row { grid-template-columns: 260px minmax(0, 1fr); gap: 44px; }
  .lg nav { flex-direction: column; }
}
`
