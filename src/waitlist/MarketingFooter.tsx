import type { ReactNode } from 'react'
import { SiteLink } from './SiteLink'

type FooterLink = { label: string; href: string | null }

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Case studies', href: null },
      { label: 'Reviews', href: null },
      { label: 'Updates', href: null },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact us', href: null },
      { label: 'Careers', href: null },
      { label: 'Culture', href: null },
      { label: 'Blog', href: '/resources' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Getting started', href: null },
      { label: 'Help center', href: null },
      { label: 'Server status', href: null },
      { label: 'Report a bug', href: null },
      { label: 'Chat support', href: null },
    ],
  },
]

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.5 4.5 8 8.5l5.5-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <path
        d="M4.2 2.8h2L7.4 5.6 6.1 6.7a8.5 8.5 0 0 0 3.2 3.2l1.1-1.3 2.8 1.2v2A1.2 1.2 0 0 1 12 13 9.2 9.2 0 0 1 3 4a1.2 1.2 0 0 1 1.2-1.2Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <path
        d="M8 8.4a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M8 13.5s4.2-3.2 4.2-6.3A4.2 4.2 0 0 0 3.8 7.2c0 3.1 4.2 6.3 4.2 6.3Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function FooterDest({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith('/')) {
    return <SiteLink to={href}>{children}</SiteLink>
  }
  return <a href={href}>{children}</a>
}

export function MarketingFooter() {
  return (
    <footer className="mkt-footer">
      <div className="mkt-container">
        <div className="mkt-footer-grid">
          <div className="mkt-footer-brand">
            <SiteLink to="/" className="mkt-wordmark">
              <img src="/marketing/throuly-wordmark.png" alt="throuly" />
            </SiteLink>
            <p className="mkt-footer-tagline">Buy, sell and close in New York City, all in one place.</p>
          </div>

          {COLUMNS.map((column) => (
            <div className="mkt-footer-col" key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <FooterDest href={item.href}>{item.label}</FooterDest>
                    ) : (
                      <span className="mkt-footer-item">{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="mkt-footer-col">
            <h2>Contact us</h2>
            <ul>
              <li>
                <a className="mkt-contact-line" href="mailto:info@throuly.com">
                  <MailIcon />
                  info@throuly.com
                </a>
              </li>
              <li>
                <a className="mkt-contact-line" href="tel:+13072047105">
                  <PhoneIcon />
                  1-307-204-7105
                </a>
              </li>
              <li>
                <span className="mkt-footer-item mkt-contact-line">
                  <PinIcon />
                  Available in New York City
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mkt-footer-legal">
          <p>© 2026 throuly Realty LLC · Licensed real estate broker in New York</p>
          <div className="mkt-footer-legal-links">
            <span>Terms of use</span>
            <span>Privacy</span>
            <span>Fair housing notice</span>
            <span>NY operating procedures</span>
            <span>Accessibility</span>
            <span>Equal Housing Opportunity</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
