import { SiteLink as Link } from '../SiteLink'

const CARDS = [
  {
    id: 'scout' as const,
    kicker: 'For buyers and investors',
    name: 'Scout',
    line: 'Find your place. Know your numbers.',
    cta: 'Start searching',
    to: '/signup?role=buy',
  },
  {
    id: 'list' as const,
    kicker: 'For sellers',
    name: 'List',
    line: 'Your property. The right audience.',
    cta: 'Start selling',
    to: '/signup?role=sell',
  },
  {
    id: 'compass' as const,
    kicker: 'For agents',
    name: 'Compass',
    line: 'More connections. Less busywork.',
    cta: 'Explore Compass',
    to: '/compass',
  },
  {
    id: 'professionals' as const,
    kicker: 'For home pros',
    name: 'Professionals',
    line: 'Get hired on real home sales.',
    cta: 'Explore Professionals',
    to: '/professionals',
  },
]

function PlatformIcon({ id }: { id: 'scout' | 'list' | 'compass' | 'professionals' }) {
  const common = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  if (id === 'scout') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2z" />
      </svg>
    )
  }
  if (id === 'professionals') {
    return (
      <svg {...common}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  }
  if (id === 'list') {
    return (
      <svg {...common}>
        <path d="M4 11 12 4l8 7v8.5a.5.5 0 0 1-.5.5H15v-6H9v6H4.5a.5.5 0 0 1-.5-.5z" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M5 21V4.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 .5.5V21M15 10h3.5a.5.5 0 0 1 .5.5V21M3 21h18M8.5 8h3M8.5 12h3M8.5 16h3" />
    </svg>
  )
}

function UpRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function PlatformStart({ here }: { here?: 'scout' | 'list' | 'compass' | 'professionals'; quiet?: boolean }) {
  return (
    <section className="mkt-section platform-start is-quiet">
      <div className="mkt-container">
        <h2 className="mkt-h2">One platform. Pick where you start.</h2>
        <div className="platform-grid">
          {CARDS.map((card) => {
            const current = card.id === here
            return (
              <article key={card.id} className={current ? 'platform-card is-here' : 'platform-card'}>
                <div className="platform-card-top">
                  <span className={`platform-icon icon-${card.id}`} aria-hidden="true">
                    <PlatformIcon id={card.id} />
                  </span>
                  {current ? <span className="platform-badge">You’re here</span> : null}
                </div>
                <div className="platform-text">
                  <p className="platform-kicker">{card.kicker}</p>
                  <h3>{card.name}</h3>
                  <p>{card.line}</p>
                </div>
                <Link className="platform-pill" to={card.to}>
                  {card.cta} <UpRight />
                </Link>
              </article>
            )
          })}
        </div>
      </div>
      <style>{`
        .platform-start { padding: 120px 0; background: #fff; }
        .platform-start .mkt-h2 { margin: 0; font-size: 48px; line-height: 56px; letter-spacing: -1.5px; font-weight: 600; color: #000929; }
        .platform-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-top: 64px; }
        .platform-card { background: #fff; border: 1px solid #e5e6ea; border-radius: 24px; padding: 32px; display: flex; flex-direction: column; align-items: flex-start; gap: 32px; }
        .platform-card .platform-text { display: flex; flex-direction: column; gap: 8px; width: 100%; }
        .platform-card h3 { margin: 0; font-size: 32px; line-height: 40px; letter-spacing: -0.8px; font-weight: 600; color: #000929; }
        .platform-card p { margin: 0; color: #5f647c; font-size: 18px; line-height: 28px; letter-spacing: -0.1px; }
        .platform-card .platform-kicker { font-size: 14px; line-height: 20px; font-weight: 500; letter-spacing: 0; }
        .platform-card.is-here { background: #000929; border-color: #000929; box-shadow: 0 12px 24px -4px rgba(0, 9, 41, 0.1), 0 4px 8px -2px rgba(0, 9, 41, 0.04); }
        .platform-card.is-here h3 { color: #fff; }
        .platform-card.is-here p, .platform-card.is-here .platform-kicker { color: #c5c8d5; }
        .platform-card-top { display: flex; justify-content: space-between; align-items: center; width: 100%; }
        .platform-icon { width: 48px; height: 48px; border-radius: 8px; display: grid; place-items: center; }
        .platform-icon.icon-scout { background: #5b4bc4; color: #fff; }
        .platform-card:not(.is-here) .platform-icon.icon-scout { background: #efedfb; color: #5b4bc4; }
        .platform-icon.icon-list { background: #e5f6ea; color: #1c9a5b; }
        .platform-icon.icon-compass { background: #eff8ff; color: #1570ef; }
        .platform-icon.icon-professionals { background: #5b4bc4; color: #fff; }
        .platform-card:not(.is-here) .platform-icon.icon-professionals { background: #efedfb; color: #5b4bc4; }
        /* Figma Dec 2026: ink icons on lavender, white on the dark "You're here" card */
        .platform-start { padding: 64px 0; }
        .platform-grid { margin-top: 40px; }
        .platform-card { padding: 24px; gap: 24px; }
        .platform-card:not(.is-here) .platform-icon { background: #efedfb !important; color: #000929 !important; }
        .platform-card.is-here .platform-icon { background: rgba(255, 255, 255, 0.1) !important; color: #fff !important; }
        .platform-card.is-here p, .platform-card.is-here .platform-kicker { color: #bfc7db; }
        .platform-card h3 { font-size: clamp(24px, 2.2vw, 32px); }
        .platform-badge { font-size: 12px; line-height: 16px; font-weight: 600; color: #fff; border: 1px solid #c5c8d5; border-radius: 999px; padding: 4px 12px; }
        .platform-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 40px;
          padding: 0 16px;
          border-radius: 8px;
          border: 1px solid #c5c8d5;
          background: #fff;
          color: #000929;
          -webkit-text-fill-color: #000929;
          font-size: 14px;
          font-weight: 500;
          line-height: 20px;
          text-decoration: none;
          transition: background-color 150ms ease-out, border-color 150ms ease-out;
        }
        .platform-card.is-here .platform-pill { border-color: #fff; }
        .platform-pill:hover { background: #f6f7fa; border-color: #000929; color: #000929; }
        .platform-card.is-here .platform-pill:hover { background: #edeef2; }
        @media (max-width: 1099px) {
          .platform-grid { grid-template-columns: 1fr 1fr; gap: 24px; }
          .platform-start .mkt-h2 { font-size: 40px; line-height: 48px; }
        }
        @media (max-width: 899px) {
          .platform-grid { grid-template-columns: 1fr; gap: 32px; margin-top: 32px; }
          .platform-start { padding: 64px 0; }
          .platform-start .mkt-h2 { font-size: 32px; line-height: 40px; letter-spacing: -1px; }
          .platform-card { padding: 24px; gap: 32px; }
        }
      `}</style>
    </section>
  )
}
