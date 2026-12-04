import { useEffect } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { useLocation } from 'react-router-dom'
import { MarketingLayout } from '../MarketingLayout'
import { ResourceTabs } from '../MarketingTabs'
import { Shot } from './shots'

const PHONE = 'how-to-make-an-offer-without-giving-out-your-phone-number'

type Guide = {
  slug: string
  title: string
  excerpt: string
  topic: string
  minutes: string
  image: string
  alt: string
  section: string
  author: string
  initials: string
  updated: string
  heading: string
  paragraphs: string[]
}

const GUIDES: Guide[] = [
  {
    slug: 'how-to-read-a-cap-rate-in-five-minutes',
    title: 'How to read a cap rate in five minutes',
    excerpt: 'One number tells you how hard a rental works. Here is how to find it, and when to ignore it.',
    topic: 'Investing',
    minutes: '8 min read',
    image: '/marketing/house-exterior.jpg',
    alt: 'Two-story house with a front lawn and a dark garage door',
    section: 'Investing',
    author: 'Maya Ortiz',
    initials: 'MO',
    updated: 'Sep 24, 2026, 8 min read',
    heading: 'One number, then a reason to ignore it',
    paragraphs: [
      'A cap rate is yearly net rent divided by price. That single number tells you how hard a rental works, and it is a quick way to compare two homes before you fall for either kitchen.',
      'Find it by taking the rent you keep after operating costs and dividing by what you would pay. Higher means the rent covers more of the price. It does not tell you the roof is new, or that you can borrow at the rate printed on the flyer.',
      'Ignore a cap rate that leaves out repairs, insurance, or a realistic vacancy. The number only earns a decision when those costs are already in it. Otherwise it is a listing trick, and this is when to ignore it.',
    ],
  },
  {
    slug: 'price-your-home-right-a-denver-walkthrough',
    title: 'Price your home right: a Denver walkthrough',
    excerpt: 'Three comps, one honest number, no guesswork.',
    topic: 'Buying',
    minutes: '7 min read',
    image: '/marketing/guide-denver.jpg',
    alt: 'Stone and siding house with a dark garage door',
    section: 'Buying',
    author: 'throuly editorial team',
    initials: 'th',
    updated: 'Updated October 2026, 7 min read',
    heading: 'Three comps, then one number',
    paragraphs: [
      'Pricing a Denver home is three comps and one honest number. No guesswork, and no average pulled from the whole city.',
      'Pick three recent sales a buyer would actually compare: similar beds, baths, and condition, close enough to tour on the same afternoon. Drop the one that sold for a renovation this house does not have. What is left is the range.',
      'List at the comp that matches, not at the hopeful one. A new roof or a busier street is a real adjustment. A round number you like is still guesswork.',
    ],
  },
  {
    slug: 'what-to-check-before-you-make-an-offer-in-austin',
    title: 'What to check before you make an offer in Austin',
    excerpt: 'Flood maps, HOA fees and tax bills, in that order.',
    topic: 'Buying',
    minutes: '6 min read',
    image: '/marketing/bedroom.jpg',
    alt: 'Bright bedroom with a round chandelier',
    section: 'Buying',
    author: 'throuly editorial team',
    initials: 'th',
    updated: 'Updated October 2026, 6 min read',
    heading: 'Flood maps, HOA fees, then the tax bill',
    paragraphs: [
      'Before you write an offer in Austin, check three things in this order: flood maps, HOA fees, and tax bills.',
      'The flood map comes first. A dry tour does not tell you the zone, and the zone changes insurance after you are under contract. Then the HOA: dues, special assessments, and whether you can rent the place. Then the tax bill, because a sale often resets what last year’s bill showed.',
      'Put those three on paper before you argue about price. Flood maps, HOA fees and tax bills, in that order, are the whole checklist.',
    ],
  },
  {
    slug: 'atlanta-rentals-where-yields-still-hold',
    title: 'Atlanta rentals: where yields still hold',
    excerpt: 'Five zip codes that beat the city average.',
    topic: 'Buying',
    minutes: '9 min read',
    image: '/marketing/guide-atlanta.jpg',
    alt: 'White modern house with a dark garage door',
    section: 'Buying',
    author: 'throuly editorial team',
    initials: 'th',
    updated: 'Updated October 2026, 9 min read',
    heading: 'Five zip codes ahead of the city',
    paragraphs: [
      'Atlanta rentals are not one yield. Five zip codes still beat the city average, because the rent held while the sale price did not run as far.',
      'Yield is yearly rent as a share of the price you paid. A higher share means more income from the same dollar. The citywide figure hides the zip codes where that share still holds.',
      'Start with those five if you are buying for income. Then read vacancy, taxes, and a realistic repair year before you trust the number on the flyer.',
    ],
  },
]

const STEPS = [
  ['Get verified first', 'Upload a pre-approval letter or proof of cash. We read the terms and show the seller a verified badge, never the file.'],
  ['Pick the home and price', 'Open the home in Scout, check the cost per month and set your price against recent sales nearby.'],
  ['Set your terms', 'Choose the closing date, earnest money and any contingencies. Each one comes with a plain-English note.'],
  ['Send it under your alias', 'The seller gets the offer with your badges. Replies arrive in your throuly inbox, never on your phone.'],
]

function keepReading(current: string) {
  if (current === PHONE) return GUIDES.filter((guide) => guide.slug !== 'how-to-read-a-cap-rate-in-five-minutes')
  return GUIDES.filter((guide) => guide.slug !== current).slice(0, 3)
}

function ArrowIcon({ size = 16, stroke = 1.2 }: { size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={stroke} aria-hidden="true">
      <path d="M3.5 8h9M8.5 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Crumbs({ section }: { section: string }) {
  return (
    <p className="crumbs">
      <Link to="/resources">Resources</Link>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        <path d="M6.5 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{section}</span>
    </p>
  )
}

function Byline({ initials, author, updated }: { initials: string; author: string; updated: string }) {
  return (
    <p className="byline">
      <span className="avatar">{initials}</span>
      <span>
        <strong>{author}</strong>
        <small>{updated}</small>
      </span>
    </p>
  )
}

function KeepReading({ current }: { current: string }) {
  const posts = keepReading(current)
  return (
    <section className="keep">
      <div className="mkt-container">
        <h2>Keep reading</h2>
        <div className="post-grid">
          {posts.map((post) => (
            <Link key={post.slug} className="post-card" to={`/resources/${post.slug}`}>
              <Shot src={post.image} alt={post.alt} />
              <p className="meta">
                <span className="tag">{post.topic}</span>
                <span>{post.minutes}</span>
              </p>
              <h3>{post.title}</h3>
              <p className="dek">{post.excerpt}</p>
              <span className="read">Read post <ArrowIcon /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function PhoneArticle() {
  return (
    <>
      <div className="article-col">
        <Crumbs section="Privacy guides" />
        <h1 className="article-title">How to make an offer without giving out your phone number</h1>
        <p className="article-dek">
          Sellers need to know you’re serious. They don’t need your number. Here is how an alias offer works on throuly, step by step.
        </p>
        <Byline initials="th" author="throuly editorial team" updated="Updated October 2026, 6 min read" />
        <Shot className="hero-shot" src="/marketing/house-exterior.jpg" alt="White two-story house with a dark garage door and a front lawn" />
        <p>
          Most buyers hand over their name, phone and email the moment they ask about a home. From then on, calls and texts come from agents, lenders and anyone who bought the listing data. throuly works the other way round: you stay private until you choose to share.
        </p>
        <h2>What a seller sees</h2>
        <p>
          When you send an offer, the seller sees your alias, such as Buyer 7Q4K, your price and terms, and badges that prove you can close: financing verified and, if you add it, proof of cash. They never see your name, number, email or bank balance.
        </p>
        <div className="seller-frame">
          <div className="alias">
            <div className="alias-head">
              <p>How sellers see you</p>
              <span className="alias-mark" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
                  <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" strokeLinecap="round" />
                </svg>
              </span>
            </div>
            <strong>Buyer 7Q4K</strong>
            <div className="alias-chips">
              <span>Financing verified</span>
              <span>3+ bed house</span>
              <span>New York City</span>
            </div>
            <small>Hidden from sellers: your name, phone, email and balances.</small>
          </div>
          <p className="seller-caption">This is the whole profile a seller sees.</p>
        </div>
        <h2>Make the offer in four steps</h2>
        <ol>
          {STEPS.map(([title, body], index) => (
            <li key={title}>
              <span>{index + 1}</span>
              <div>
                <strong>{title}</strong>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <blockquote className="pull">Serious buyers prove it with verified money, not a phone number.</blockquote>
        <h3>When to share your details</h3>
        <p>
          You share your name when you sign the purchase agreement, because the contract needs it. Until then, every message, counteroffer and showing request stays inside throuly.
        </p>
        <h3>If the seller asks for more</h3>
        <p>
          Some sellers want a call before they accept. You can start a masked call from the offer thread. They hear your voice. They don’t get your number.
        </p>
        <aside className="offer-cta">
          <div>
            <h2>Ready to make a private offer?</h2>
            <p>Search New York City homes under your alias. Free to start.</p>
          </div>
          <Link className="offer-btn" to="/signup?role=buy">Start searching <ArrowIcon size={20} stroke={1.5} /></Link>
        </aside>
      </div>
      <KeepReading current={PHONE} />
    </>
  )
}

function GuideArticle({ guide }: { guide: Guide }) {
  return (
    <>
      <div className="article-col">
        <Crumbs section={guide.section} />
        <h1 className="article-title">{guide.title}</h1>
        <p className="article-dek">{guide.excerpt}</p>
        <Byline initials={guide.initials} author={guide.author} updated={guide.updated} />
        <Shot className="hero-shot" src={guide.image} alt={guide.alt} />
        <h2>{guide.heading}</h2>
        {guide.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <KeepReading current={guide.slug} />
    </>
  )
}

export default function ArticlePage() {
  const slug = useLocation().pathname.replace(/\/$/, '').split('/').pop() ?? ''
  const guide = GUIDES.find((item) => item.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  return (
    <MarketingLayout>
      <ResourceTabs active="blog" />
      <article className="article art-page">
        {slug === PHONE || !guide ? <PhoneArticle /> : <GuideArticle guide={guide} />}
      </article>
      <style>{`
        /* Base styles copy the 375 phone frame; wider breakpoints follow */
        .art-page { background: #fff; overflow-x: clip; color: #000929; }
        .art-page .article-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
          width: calc(100% - 40px);
          max-width: 720px;
          margin-inline: auto;
          padding: 32px 0;
          box-sizing: border-box;
        }
        .art-page .crumbs { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 14px; line-height: 20px; color: #5f647c; }
        .art-page .crumbs a { color: #3f3399; font-weight: 500; text-decoration: none; transition: color 150ms ease-out; }
        .art-page .crumbs a:hover { color: #2a2470; text-decoration: underline; text-underline-offset: 3px; }
        .art-page .crumbs svg { flex: none; color: #6e7698; }
        .art-page .article-title {
          margin: 0;
          color: #000929;
          font-size: 40px;
          font-weight: 600;
          line-height: 48px;
          letter-spacing: -0.012em;
        }
        .art-page .article-dek { margin: 0; color: #5f647c; font-size: 18px; line-height: 28px; letter-spacing: -0.001em; }
        .art-page .byline { display: flex; gap: 12px; align-items: center; margin: 0; }
        .art-page .avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #efedfb;
          color: #2a2470;
          display: grid;
          place-items: center;
          font-size: 12px;
          font-weight: 600;
          line-height: 16px;
          flex: none;
        }
        .art-page .byline strong { display: block; color: #000929; font-size: 14px; font-weight: 500; line-height: 20px; }
        .art-page .byline small { display: block; color: #6e7698; font-size: 12px; line-height: 16px; }
        .art-page .hero-shot {
          display: block;
          width: 100%;
          max-width: 100%;
          aspect-ratio: 335 / 220;
          height: auto;
          object-fit: cover;
          border-radius: 16px;
          background: #edeef2;
        }
        .art-page .article-col > p { margin: 0; color: #000929; font-size: 16px; line-height: 24px; }
        .art-page .article-col > h2, .art-page .article-col > h3 {
          margin: 0;
          color: #000929;
          font-size: 24px;
          font-weight: 600;
          line-height: 32px;
          letter-spacing: -0.005em;
        }
        .art-page .seller-frame {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 24px;
          border-radius: 16px;
          background: #f6f7fa;
        }
        /* The phone frame shows the 320 card at 287 wide, every measure scaled by the same .897 */
        .art-page .alias {
          display: flex;
          flex-direction: column;
          gap: 10.76px;
          width: 100%;
          max-width: 287px;
          box-sizing: border-box;
          padding: 21.5px;
          border-radius: 21.5px;
          background: #5b4bc4;
          color: #fff;
          box-shadow: 0 1px 2px rgba(16, 20, 64, .04), 0 12px 32px -16px rgba(16, 20, 64, .07);
        }
        .art-page .alias-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .art-page .alias-head p {
          margin: 0;
          color: #fff;
          font-size: 10.76px;
          font-weight: 500;
          line-height: 14.35px;
          letter-spacing: .1em;
          text-transform: uppercase;
        }
        .art-page .alias-mark { display: grid; color: #fff; }
        .art-page .alias-mark svg { width: 14.35px; height: 14.35px; }
        .art-page .alias strong { display: block; font-size: 28.7px; font-weight: 600; line-height: 35.9px; letter-spacing: -0.008em; }
        .art-page .alias-chips { display: flex; flex-wrap: wrap; gap: 7.18px; }
        /* Like Figma, the chip row runs into the card padding once the card is full size; narrower phones wrap */
        @media (min-width: 370px) {
          .art-page .alias-chips { flex-wrap: nowrap; margin-right: -16px; }
        }
        .art-page .alias-chips span {
          padding: 3.6px 7.18px;
          border-radius: 999px;
          background: #2a2470;
          color: #fff;
          font-size: 10.76px;
          font-weight: 500;
          line-height: 14.35px;
          white-space: nowrap;
        }
        .art-page .alias small { display: block; color: #fff; font-size: 10.76px; line-height: 14.4px; }
        .art-page .seller-caption { margin: 0; text-align: center; color: #5f647c; font-size: 12px; line-height: 16px; }
        .art-page .article-col ol { list-style: none; display: flex; flex-direction: column; gap: 16px; margin: 0; padding: 0; }
        .art-page .article-col li { display: flex; align-items: flex-start; gap: 16px; }
        .art-page .article-col li > span {
          flex: none;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #efedfb;
          color: #2a2470;
          display: grid;
          place-items: center;
          font-size: 14px;
          font-weight: 600;
          line-height: 20px;
        }
        .art-page .article-col li > div { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
        .art-page .article-col li strong { color: #000929; font-size: 16px; font-weight: 600; line-height: 24px; }
        .art-page .article-col li p { margin: 0; color: #5f647c; font-size: 16px; line-height: 24px; }
        .art-page .pull {
          margin: 0;
          padding: 8px 24px;
          border: 0;
          border-left: 3px solid #5b4bc4;
          color: #000929;
          font-size: 20px;
          font-weight: 600;
          line-height: 28px;
          letter-spacing: -0.003em;
        }
        .art-page .offer-cta {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 16px;
          padding: 24px;
          border-radius: 16px;
          background: #000929;
          color: #fff;
        }
        .art-page .offer-cta > div { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
        .art-page .offer-cta h2 { margin: 0; color: #fff; font-size: 20px; font-weight: 600; line-height: 28px; letter-spacing: -0.003em; }
        .art-page .offer-cta p { margin: 0; color: #c5c8d5; font-size: 14px; line-height: 20px; }
        .art-page .offer-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex: none;
          height: 48px;
          padding: 0 20px;
          box-sizing: border-box;
          border-radius: 8px;
          background: #fff;
          color: #000929;
          -webkit-text-fill-color: #000929;
          font-size: 16px;
          font-weight: 500;
          line-height: 24px;
          text-decoration: none;
          white-space: nowrap;
          transition: background 150ms ease-out;
        }
        .art-page .offer-btn:hover, .art-page .offer-btn:focus-visible { background: #edeef2; }

        /* Keep reading */
        .art-page .keep { background: #f6f7fa; padding: 40px 0; }
        .art-page .keep .mkt-container { padding-inline: 20px; }
        .art-page .keep h2 { margin: 0 0 24px; color: #000929; font-size: 32px; font-weight: 600; line-height: 40px; letter-spacing: -0.008em; }
        .art-page .post-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
        .art-page .post-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 16px;
          min-width: 0;
          color: inherit;
          text-decoration: none;
          border-radius: 16px;
          transition: box-shadow 200ms ease-out;
        }
        .art-page .post-card:hover { box-shadow: 0 12px 24px -4px rgba(0, 9, 41, .1), 0 4px 8px -2px rgba(0, 9, 41, .04); }
        .art-page .post-card img, .art-page .post-card .mkt-shot {
          width: 100%;
          aspect-ratio: 335 / 256;
          height: auto;
          object-fit: cover;
          border-radius: 16px;
          background: #edeef2;
        }
        .art-page .post-card .meta { display: flex; align-items: center; gap: 12px; margin: 0; color: #6e7698; font-size: 14px; line-height: 20px; }
        .art-page .post-card .tag {
          display: inline-flex;
          align-items: center;
          height: 24px;
          padding: 0 8px;
          box-sizing: border-box;
          border-radius: 999px;
          background: #edeef2;
          color: #5f647c;
          font-size: 12px;
          font-weight: 500;
          line-height: 16px;
        }
        .art-page .post-card h3 {
          margin: 0 0 -8px;
          color: #000929;
          font-size: 20px;
          font-weight: 600;
          line-height: 28px;
          letter-spacing: -0.003em;
          transition: color 200ms ease-out;
        }
        .art-page .post-card:hover h3 { color: #2a2470; }
        .art-page .post-card .dek { margin: 0; color: #5f647c; font-size: 16px; line-height: 24px; }
        .art-page .post-card .read { display: inline-flex; align-items: center; gap: 4px; color: #3f3399; font-size: 14px; font-weight: 500; line-height: 20px; }
        .art-page .post-card .read svg { color: #5b4bc4; }

        /* Tablet: desktop reading column, phone-sized headings stepped up */
        @media (min-width: 760px) {
          .art-page .article-col { gap: 32px; width: calc(100% - 64px); padding: 56px 0; }
          .art-page .article-title { font-size: 44px; line-height: 52px; letter-spacing: -0.014em; }
          .art-page .article-col > p { font-size: 18px; line-height: 28px; letter-spacing: -0.001em; }
          .art-page .article-col > h2, .art-page .article-col > h3 { font-size: 28px; line-height: 36px; letter-spacing: -0.007em; }
          .art-page .hero-shot { aspect-ratio: 16 / 9; }
          .art-page .alias { gap: 12px; max-width: 320px; padding: 24px; border-radius: 24px; }
          .art-page .alias-head p { font-size: 12px; line-height: 16px; }
          .art-page .alias-mark svg { width: 16px; height: 16px; }
          .art-page .alias strong { font-size: 32px; line-height: 40px; }
          .art-page .alias-chips { gap: 8px; }
          .art-page .alias-chips span { padding: 4px 8px; font-size: 12px; line-height: 16px; }
          .art-page .alias small { font-size: 12px; line-height: 16px; }
          .art-page .pull { font-size: 24px; line-height: 32px; letter-spacing: -0.005em; }
          .art-page .offer-cta { flex-direction: row; align-items: center; justify-content: space-between; }
          .art-page .keep { padding: 64px 0; }
          .art-page .keep .mkt-container { padding-inline: 32px; }
          .art-page .post-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 24px; }
          .art-page .post-card img, .art-page .post-card .mkt-shot { aspect-ratio: 384 / 256; }
        }

        @media (min-width: 1000px) {
          .art-page .post-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
        }

        /* Desktop 1440 frame */
        @media (min-width: 1200px) {
          .art-page .article-col { padding: 64px 0; }
          .art-page .article-title { font-size: 48px; line-height: 56px; letter-spacing: -0.015em; }
          .art-page .article-col > h2, .art-page .article-col > h3 { font-size: 32px; line-height: 40px; letter-spacing: -0.008em; }
          .art-page .keep .mkt-container { max-width: 1440px; padding-inline: 120px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .art-page *, .art-page *::before, .art-page *::after { transition: none !important; }
        }
`}</style>
    </MarketingLayout>
  )
}
