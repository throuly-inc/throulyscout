import { useEffect } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { Navigate, useLocation } from 'react-router-dom'
import { MarketingLayout } from '../MarketingLayout'
import { ResourceTabs } from '../MarketingTabs'
import { SEO } from '@/components/seo/SEO'
import { Shot } from './shots'
import { POST_AUTHOR, POSTS, postHref, type Post } from './posts'
import { POST_BODIES, type Block } from './postBodies'
import { pageScrollTo } from '../pageScroll'

const PHONE = 'how-to-make-an-offer-without-giving-out-your-phone-number'

// Earlier guides. They still open by their links but are no longer listed on the blog.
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

const ED = { author: 'throuly editorial team', initials: 'th' }

const GUIDES: Guide[] = [
  {
    slug: 'how-to-read-an-inspection-report',
    title: 'How to read an inspection report',
    excerpt: 'What to ask the seller to fix, and what to let go.',
    topic: 'Buying',
    minutes: '8 min read',
    image: '/marketing/house-exterior.jpg',
    alt: 'Two-story house with a front lawn and a dark garage door',
    section: 'Buying',
    author: 'Maya Ortiz',
    initials: 'MO',
    updated: 'Sep 24, 2026, 8 min read',
    heading: 'Sort the list before you react to it',
    paragraphs: [
      'Every report is long, because the inspector writes down everything. A long list does not mean a bad house. Read it once, then sort each item into three groups: safety, big systems, and wear.',
      'Safety and big systems are worth asking about: the roof, structure, heating, plumbing, electrical, water getting in, and anything the inspector calls unsafe. Get a price from a contractor before you ask, so you are talking about a number and not a worry.',
      'Let the wear go. Loose handles, old paint, a sticky window and an aging but working appliance are normal in a lived-in home. A short list of serious items gets a better answer than a long list of small ones.',
      'You can ask the seller to fix an item, lower the price, or give a credit at closing. A credit often works best, because you choose who does the work. Put whatever you agree in writing through your attorney.',
    ],
  },
  {
    slug: 'price-your-home-right-a-new-york-walkthrough',
    title: 'Price your home right: a New York walkthrough',
    excerpt: 'Three comps, one honest number, no guesswork.',
    topic: 'Buying',
    minutes: '7 min read',
    image: '/marketing/guide-denver.jpg',
    alt: 'Stone and siding house with a dark garage door',
    section: 'Buying',
    ...ED,
    updated: 'Updated December 2026, 7 min read',
    heading: 'Three comps, then one number',
    paragraphs: [
      'Pricing a New York home is three comps and one honest number. No guesswork, and no average pulled from the whole city. A few blocks can change the price, so stay in the same neighborhood.',
      'Pick three recent sales a buyer would actually compare: the same type of home, with similar beds, baths and condition. Compare a co-op with co-ops and a condo with condos, because the monthly charges and the rules are different. Drop the one that sold for a renovation this home does not have. What is left is the range.',
      'List at the comp that matches, not at the hopeful one. A new roof, a higher floor or a busier street is a real adjustment. A round number you like is still guesswork.',
    ],
  },
  {
    slug: 'what-to-check-before-you-make-an-offer-in-new-york',
    title: 'What to check before you make an offer in New York',
    excerpt: 'Flood maps, HOA fees and tax bills, in that order.',
    topic: 'Buying',
    minutes: '6 min read',
    image: '/marketing/bedroom.jpg',
    alt: 'Bright bedroom with a round chandelier',
    section: 'Buying',
    ...ED,
    updated: 'Updated December 2026, 6 min read',
    heading: 'Flood maps, HOA fees, then the tax bill',
    paragraphs: [
      'Before you write an offer in New York, check three things in this order: flood maps, HOA fees, and tax bills.',
      'The flood map comes first. A dry tour does not tell you the zone, and the zone can change what insurance costs. Look the address up before you offer, even if the water is several blocks away.',
      'Then the monthly fees. In New York they are usually called common charges in a condo and maintenance in a co-op. Ask what they cover, whether an assessment is planned, and what the building’s rules say about renting the home out.',
      'Then the tax bill. Ask if the home has a tax break and when it ends, because the bill can rise when it does. Put all three on paper before you argue about price.',
    ],
  },
  {
    slug: 'earnest-money-how-much-and-where-it-goes',
    title: 'Earnest money: how much, and where it goes',
    excerpt: 'How much to put down, who holds it and when you get it back.',
    topic: 'Buying',
    minutes: '9 min read',
    image: '/marketing/guide-atlanta.jpg',
    alt: 'White modern house with a dark garage door',
    section: 'Buying',
    ...ED,
    updated: 'Updated December 2026, 9 min read',
    heading: 'A deposit that shows you are serious',
    paragraphs: [
      'Earnest money is a deposit that tells the seller you mean it. It is not an extra cost. If you close, it counts toward your down payment.',
      'In New York City it is usually called the contract deposit, and it is often about 10% of the price. You normally pay it when you sign the contract, not when you make the offer. The amount can be negotiated, so agree on it before contracts go out.',
      'The money does not go to the seller. It is usually held in escrow by the seller’s attorney until closing.',
      'Whether you get it back depends on the contract. If a condition in it is not met, such as a mortgage contingency, the deposit normally comes back to you. If you walk away without one, you can lose it. Have your attorney explain those conditions before you sign.',
    ],
  },
  {
    slug: 'never-wire-money-because-of-an-email',
    title: 'Never wire money because of an email',
    excerpt: 'How wire fraud works and how to stay safe.',
    topic: 'Buying',
    minutes: '3 min read',
    image: '/marketing/scout-house-1.jpg',
    alt: 'Two-story house with a garage',
    section: 'Security',
    ...ED,
    updated: 'Updated December 2026, 3 min read',
    heading: 'One phone call stops it',
    paragraphs: [
      'Criminals watch for home sales. Just before closing, they send an email that looks like it is from your attorney, lender or title company, with new wire instructions. The money goes to them, and it is very hard to get back.',
      'Treat any emailed wire instructions, and any last-minute change, as fake until you have checked. Call the person on a number you already had or looked up yourself. Never use the phone number in the email. Read the account details back to them before you send anything.',
      'If you have already sent money, call your bank straight away and ask for a wire recall. Then report it to the FBI at ic3.gov. The first hours matter most.',
    ],
  },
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
  ['Get verified first', 'Upload a pre-approval letter or proof of cash. The seller sees a verified badge, never the file.'],
  ['Pick the home and price', 'Open the home in Scout, check the cost per month and set your price against recent sales nearby.'],
  ['Set your terms', 'Choose the closing date, earnest money and any contingencies. Each one comes with a plain-English note.'],
  ['Send it under your alias', 'The seller gets the offer with your badges. Replies arrive in your throuly inbox, so your information stays private.'],
]

// The next three posts after this one, going back to the start at the end
function keepReading(current?: string) {
  const at = POSTS.findIndex((post) => post.slug === current)
  return [1, 2, 3].map((step) => POSTS[(at + step) % POSTS.length])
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

function KeepReading({ current }: { current?: string }) {
  const posts = keepReading(current)
  return (
    <section className="keep">
      <div className="mkt-container">
        <h2>Keep reading</h2>
        <div className="post-grid">
          {posts.map((post) => (
            <Link key={post.slug} className="post-card" to={postHref(post)}>
              <Shot src={post.image} alt="" />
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
        <h1 className="article-title">How to make an offer without giving out your information</h1>
        <p className="article-dek">
          Sellers need to know you’re serious. They don’t need your personal information. Here is how an alias offer works on throuly, step by step.
        </p>
        <Byline initials="th" author="throuly editorial team" updated="Updated October 2026, 6 min read" />
        <Shot className="hero-shot" src="/marketing/house-exterior.jpg" alt="White two-story house with a dark garage door and a front lawn" />
        <p>
          Most buyers hand over their name and contact information the moment they ask about a home. From then on, calls and texts come from lenders and anyone who bought the listing data. throuly works the other way round: you stay private until you choose to share.
        </p>
        <h2>What a seller sees</h2>
        <p>
          When you send an offer, the seller sees your alias, such as Buyer 7Q4K, your price and terms, and badges that prove you can close: financing verified and, if you add it, proof of cash. They never see your name, number, email or bank balance.
        </p>
        <div className="seller-frame">
          <img className="seller-card" src="/marketing/scout-privacy-v1.webp" alt="A buyer card: Buyer 7Q4K, financing verified, 3+ bed house, New York City. Name hidden until your offer is accepted." width={361} height={262} />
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
        <blockquote className="pull">Serious buyers prove it with verified capital, not personal information.</blockquote>
        <h3>When to share your details</h3>
        <p>
          You share your name when you sign the purchase agreement, because the contract needs it. Until then, every message, counteroffer and showing request stays inside throuly.
        </p>
        <h3>If the seller asks for more</h3>
        <p>
          Some sellers want a call before they accept. You can start a masked call from the offer thread. They hear your voice. They don’t get your information.
        </p>
        <aside className="offer-cta">
          <div>
            <h2>Ready to make a private offer?</h2>
            <p>Search New York City homes under your alias. Free to start.</p>
          </div>
          <Link className="offer-btn" to="/signup?role=buy">Start searching <ArrowIcon size={20} stroke={1.5} /></Link>
        </aside>
      </div>
      <KeepReading />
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
      <KeepReading />
    </>
  )
}

function PostBlock({ block }: { block: Block }) {
  if ('p' in block) return <p>{block.p}</p>
  if ('h2' in block) return <h2>{block.h2}</h2>
  if ('tip' in block) return <p className="tip"><strong>throuly tip:</strong> {block.tip}</p>
  if ('link' in block) return <p><Link className="inline-cta" to={block.to}>{block.link}</Link></p>
  if ('photo' in block) return <Shot className="hero-shot" src={`/marketing/blog-${block.photo}.webp`} alt={block.alt} />
  if ('shot' in block) {
    return (
      <figure className={`visual is-${block.shot}`}>
        <picture>
          <source media="(max-width: 759px)" srcSet={`/marketing/blog-shot-${block.shot}-m.webp`} />
          <img src={`/marketing/blog-shot-${block.shot}.webp`} alt={block.alt} loading="lazy" />
        </picture>
        <figcaption>{block.caption}</figcaption>
      </figure>
    )
  }
  if ('luna' in block) {
    return (
      <div className="visual luna">
        <p className="is-you"><b>You</b>{block.luna[0]}</p>
        <p><b>Luna</b>{block.luna[1]}</p>
      </div>
    )
  }
  const { from, points } = block
  if (from) {
    return (
      <ol start={from}>
        {points.map(([title, body], index) => (
          <li key={title}>
            <span aria-hidden="true">{from + index}</span>
            <div><strong>{title}</strong><p>{body}</p></div>
          </li>
        ))}
      </ol>
    )
  }
  return (
    <ul className="points">
      {points.map(([title, body]) => (
        <li key={title}><div><strong>{title}</strong><p>{body}</p></div></li>
      ))}
    </ul>
  )
}

function PostArticle({ post }: { post: Post }) {
  return (
    <>
      <SEO title={`${post.title} | throuly`} description={post.excerpt} path={postHref(post)} />
      <div className="article-col">
        <Crumbs section={post.topic} />
        <h1 className="article-title">{post.title}</h1>
        <p className="article-dek">{post.excerpt}</p>
        <Byline initials="th" author={POST_AUTHOR} updated={`December 2026, ${post.minutes}`} />
        <Shot className="hero-shot" src={post.image} alt="" />
        {POST_BODIES[post.id].map((block, index) => <PostBlock key={index} block={block} />)}
        <aside className="offer-cta">
          <div>
            <h2>{post.cta.title}</h2>
            <p>{post.cta.body}</p>
          </div>
          <Link className="offer-btn" to={post.cta.to}>{post.cta.label} <ArrowIcon size={20} stroke={1.5} /></Link>
        </aside>
      </div>
      <KeepReading current={post.slug} />
    </>
  )
}

const MOVED: Record<string, string> = {
  'price-your-home-right-a-denver-walkthrough': 'price-your-home-right-a-new-york-walkthrough',
  'what-to-check-before-you-make-an-offer-in-austin': 'what-to-check-before-you-make-an-offer-in-new-york',
}

export default function ArticlePage() {
  const slug = useLocation().pathname.replace(/\/$/, '').split('/').pop() ?? ''
  const post = POSTS.find((item) => item.slug === slug)
  const guide = GUIDES.find((item) => item.slug === slug)

  useEffect(() => {
    pageScrollTo(0)
  }, [slug])

  if (MOVED[slug]) return <Navigate to={`/resources/${MOVED[slug]}`} replace />

  return (
    <MarketingLayout>
      <ResourceTabs active="blog" />
      <article className="article art-page">
        {post ? <PostArticle post={post} /> : slug === PHONE || !guide ? <PhoneArticle /> : <GuideArticle guide={guide} />}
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

        /* Figma blog posts (Dec 2026) */
        .art-page .article-col { gap: 24px; padding: 32px 0 40px; }
        .art-page .crumbs a, .art-page .crumbs a:hover { color: #2e3a66; }
        .art-page .avatar, .art-page .article-col li > span { background: #f7f7fc; color: #0a1536; }
        .art-page .article-title { font-size: 30px; line-height: 36px; }
        .art-page .article-col > p { font-size: 18px; line-height: 28px; }
        .art-page .article-col > .crumbs { color: #5f647c; font-size: 14px; line-height: 20px; }
        .art-page .article-col > .article-dek { color: #5f647c; }
        .art-page .hero-shot { aspect-ratio: 16 / 9; }
        .art-page .article-col ol, .art-page .points { display: flex; flex-direction: column; gap: 20px; margin: 0; padding: 0; list-style: none; }
        .art-page .points li { padding-left: 16px; border-left: 2px solid rgba(0, 9, 41, .18); }
        .art-page .article-col > .tip { padding: 8px 20px; border-left: 3px solid #2e3a66; }
        .art-page .tip strong { font-weight: 600; }
        .art-page .inline-cta { color: #000929; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
        .art-page .visual { display: flex; flex-direction: column; align-items: center; gap: 12px; margin: 0; padding: 20px; box-sizing: border-box; border-radius: 16px; background: #f6f7fa; }
        .art-page .visual img { display: block; width: 100%; height: auto; }
        .art-page .visual figcaption { color: #5f647c; font-size: 12px; line-height: 16px; text-align: center; }
        .art-page .luna p { align-self: flex-start; max-width: 452px; margin: 0; padding: 12px 16px; box-sizing: border-box; border-radius: 14px; background: #fff; color: #000929; font-size: 16px; line-height: 24px; }
        .art-page .luna p.is-you { align-self: flex-end; background: #000929; color: #fff; }
        .art-page .luna b { display: block; font-size: 13px; line-height: 20px; font-weight: 600; }
        .art-page .offer-cta { align-items: flex-start; padding: 20px; }
        .art-page .offer-btn { padding: 0 16px; }
        .art-page .keep .tag { height: auto; padding: 0; background: none; }
        .art-page .post-card .read, .art-page .post-card .read svg, .art-page .post-card:hover h3 { color: #2e3a66; }
        @media (min-width: 760px) {
          .art-page .article-col { padding: 44px 0; }
          .art-page .article-title { font-size: 44px; line-height: 52px; }
          .art-page .offer-cta { align-items: center; }
          .art-page .visual.is-afford img, .art-page .visual.is-messages img { width: 460px; }
        }
        @media (min-width: 1200px) {
          .art-page .article-title { font-size: 48px; line-height: 56px; }
        }
        .art-page .seller-card { display: block; width: min(361px, 100%); height: auto; margin: 0 auto; }
`}</style>
    </MarketingLayout>
  )
}
