import { useMemo, useState } from 'react'
import { SiteLink as Link } from '../SiteLink'
import { useSearchParams } from 'react-router-dom'
import { MarketingLayout } from '../MarketingLayout'
import { ResourceTabs } from '../MarketingTabs'
import { PlatformStart } from './PlatformStart'
import { Shot } from './shots'

type Tab = 'blog' | 'glossary' | 'faq'
type Topic = 'All' | 'Buying' | 'Selling' | 'Investing' | 'For agents' | 'Market news'

const TOPICS: Topic[] = ['All', 'Buying', 'Selling', 'Investing', 'For agents', 'Market news']
const HOUSE = '/marketing/house-exterior.jpg'
const DENVER = '/marketing/guide-denver.jpg'
const BED = '/marketing/bedroom.jpg'
const ATLANTA = '/marketing/guide-atlanta.jpg'

const POSTS = [
  {
    slug: 'how-to-read-a-cap-rate-in-five-minutes',
    title: 'How to read a cap rate in five minutes',
    excerpt: 'One number tells you how hard a rental works. Here is how to find it, and when to ignore it.',
    topic: 'Investing' as Topic,
    author: 'Maya Ortiz',
    initials: 'MO',
    date: 'Sep 24, 2026',
    minutes: '8 min read',
    image: HOUSE,
    alt: 'Two-story house with a front lawn and a dark garage door',
    featured: true,
  },
  {
    slug: 'price-your-home-right-a-denver-walkthrough',
    title: 'Price your home right: a Denver walkthrough',
    excerpt: 'Three comps, one honest number, no guesswork.',
    topic: 'Buying' as Topic,
    author: '',
    initials: '',
    date: '',
    minutes: '7 min read',
    image: DENVER,
    alt: 'Stone and siding house with a dark garage door',
    featured: false,
  },
  {
    slug: 'what-to-check-before-you-make-an-offer-in-austin',
    title: 'What to check before you make an offer in Austin',
    excerpt: 'Flood maps, HOA fees and tax bills, in that order.',
    topic: 'Buying' as Topic,
    author: '',
    initials: '',
    date: '',
    minutes: '6 min read',
    image: BED,
    alt: 'Bright bedroom with a round chandelier',
    featured: false,
  },
  {
    slug: 'atlanta-rentals-where-yields-still-hold',
    title: 'Atlanta rentals: where yields still hold',
    excerpt: 'Five zip codes that beat the city average.',
    topic: 'Buying' as Topic,
    author: '',
    initials: '',
    date: '',
    minutes: '9 min read',
    image: ATLANTA,
    alt: 'White modern house with a dark garage door',
    featured: false,
  },
]

const TERMS = [
  ['Cap rate', 'Investing', 'Yearly net rent divided by price. A quick way to compare rentals.'],
  ['Pre-approval', 'Buying', 'A lender checks your finances and states how much you can borrow.'],
  ['Escrow', 'Buying', 'A neutral third party holds funds and documents until the sale closes.'],
  ['Earnest money', 'Buying', 'A deposit that shows the seller you are serious. It counts toward your down payment.'],
  ['Equity', 'Selling', 'What your home is worth minus what you still owe on it.'],
  ['Contingency', 'Agents', 'A condition that lets a buyer walk away, such as a failed inspection.'],
  ['Closing costs', 'Buying', 'Fees paid at the end of a sale. Usually 2% to 5% of the price.'],
  ['HOA', 'Buying', 'A homeowners association sets rules and collects monthly dues.'],
  ['Appraisal', 'Buying', 'A licensed pro’s estimate of a home’s value, ordered by the lender.'],
  ['Title', 'Selling', 'Legal proof of who owns a property. A title search checks it is clean.'],
  ['Yield', 'Investing', 'Yearly rent as a share of the price you paid. Higher means more income.'],
  ['Appreciation', 'Investing', 'The rise in a property’s value over time.'],
]

const FAQ_GROUPS = ['General', 'Buyers', 'Sellers', 'Agents', 'Pricing', 'Privacy']
const FAQS = [
  {
    group: 'General',
    q: 'What is throuly?',
    a: 'throuly is a real estate platform with three products: Scout for buyers and investors, List for sellers, and Compass for agents.',
  },
  { group: 'General', q: 'Where does throuly work?', a: '' },
  { group: 'General', q: 'Do I need an account to browse?', a: '' },
  { group: 'General', q: 'Where do the listings come from?', a: '' },
  { group: 'General', q: 'Is there a mobile app?', a: '' },
  { group: 'General', q: 'How do I reach a person?', a: '' },
]

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

function readTab(prop: Tab | undefined, query: string | null): Tab {
  if (prop === 'blog' || prop === 'glossary' || prop === 'faq') return prop
  if (query === 'blog' || query === 'glossary' || query === 'faq') return query
  return 'blog'
}

function articleHref(slug: string) {
  return `/resources/${slug}`
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.2-3.2" strokeLinecap="round" />
    </svg>
  )
}

function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M3.5 8h9M8.5 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" strokeLinejoin="round" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6 16.5 4 19.5V7.2A1.7 1.7 0 0 1 5.7 5.5h12.6A1.7 1.7 0 0 1 20 7.2v7.1a1.7 1.7 0 0 1-1.7 1.7H8.2L6 16.5z" strokeLinejoin="round" />
    </svg>
  )
}

function ThumbUp() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M8 11v8M8 11l3.2-6.2a1.6 1.6 0 0 1 2.9 1.1V11H18a1.8 1.8 0 0 1 1.8 2.1l-1 5.2A1.8 1.8 0 0 1 17 20H8" strokeLinejoin="round" />
      <path d="M8 11H5.5A1.5 1.5 0 0 0 4 12.5V18.5A1.5 1.5 0 0 0 5.5 20H8" strokeLinejoin="round" />
    </svg>
  )
}

function ThumbDown() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M16 13V5M16 13l-3.2 6.2a1.6 1.6 0 0 1-2.9-1.1V13H6a1.8 1.8 0 0 1-1.8-2.1l1-5.2A1.8 1.8 0 0 1 7 4h9" strokeLinejoin="round" />
      <path d="M16 13h2.5A1.5 1.5 0 0 0 20 11.5V5.5A1.5 1.5 0 0 0 18.5 4H16" strokeLinejoin="round" />
    </svg>
  )
}

// The phone frame lists this many terms before "See all terms"
const PHONE_TERMS = 6

export default function ResourcesPage({ tab }: { tab?: Tab }) {
  const [params] = useSearchParams()
  const active = readTab(tab, params.get('tab'))
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState<Topic>('All')
  // Figma opens the glossary with A lit but the whole list showing; the filter starts on a click
  const [letter, setLetter] = useState<string | null>('A')
  const [picked, setPicked] = useState(false)
  const [allTerms, setAllTerms] = useState(false)
  const [group, setGroup] = useState('General')
  const [open, setOpen] = useState(0)
  const [helpful, setHelpful] = useState<string | null>(null)
  const needle = query.trim().toLowerCase()

  const posts = useMemo(
    () =>
      POSTS.filter((post) => {
        const topicOk = topic === 'All' || post.topic === topic
        const text = `${post.title} ${post.excerpt} ${post.author}`.toLowerCase()
        return topicOk && (!needle || text.includes(needle))
      }),
    [needle, topic],
  )
  const featured = posts.find((post) => post.featured)
  const grid = posts.filter((post) => !post.featured)

  // A search looks through every letter, so a match is never hidden behind the A filter
  const byLetter = needle || !picked ? null : letter
  const terms = [...TERMS]
    .sort(([a], [b]) => a.localeCompare(b))
    .filter(([name, tag, body]) => {
      const letterOk = !byLetter || name.toLowerCase().startsWith(byLetter.toLowerCase())
      const text = `${name} ${tag} ${body}`.toLowerCase()
      return letterOk && (!needle || text.includes(needle))
    })
  const capped = !byLetter && !allTerms && !needle && terms.length > PHONE_TERMS
  const showSeeAll = Boolean(byLetter) || capped

  function seeAllTerms() {
    setLetter(null)
    setPicked(false)
    setAllTerms(true)
  }

  const questions = FAQS.filter((item) => {
    const groupOk = item.group === group
    const text = `${item.q} ${item.a}`.toLowerCase()
    return groupOk && (!needle || text.includes(needle))
  })

  const showBlog = active === 'blog'
  const showGlossary = active === 'blog' || active === 'glossary'
  const showFaq = active === 'blog' || active === 'faq'

  return (
    <MarketingLayout>
      <ResourceTabs active={active} />
      <div className="res-shell res-page">
        <section className="res-hero">
          <div className="mkt-container">
            <div className="res-heading">
              <h1>Learn the market before you move.</h1>
              <p>Guides, plain-English terms and answers, all in one place.</p>
            </div>
            <label className="res-search">
              <span className="sr">Search posts, terms and questions</span>
              <SearchIcon />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search posts, terms and questions"
              />
            </label>
          </div>
        </section>

        {showBlog ? (
          <section className="res-blog">
            <div className="mkt-container">
              <h2 className="res-blog-title">From the blog</h2>
              {featured ? (
                <Link className="feature-post" to={articleHref(featured.slug)}>
                  <div className="feature-media">
                    <Shot src={featured.image} alt={featured.alt} />
                  </div>
                  <div className="feature-copy">
                    <p className="pill"><i aria-hidden="true" />{featured.topic}</p>
                    <h3>{featured.title}</h3>
                    <p className="dek">{featured.excerpt}</p>
                    <p className="by">
                      <span className="by-avatar">{featured.initials}</span>
                      <strong>{featured.author}</strong>
                      <span>{featured.date}</span>
                      <span>{featured.minutes}</span>
                    </p>
                    <span className="mkt-btn mkt-btn-primary feature-btn">Read post <ArrowIcon /></span>
                  </div>
                </Link>
              ) : null}
              <div className="res-posts">
                <div className="topic-row" role="tablist" aria-label="Topics">
                  {TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={topic === item}
                      className={topic === item ? 'is-on' : ''}
                      onClick={() => setTopic(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                {grid.length === 0 && !featured ? <p className="res-empty">No posts match that search.</p> : null}
                <div className="post-grid">
                  {grid.map((post) => (
                    <Link key={post.title} className="post-card" to={articleHref(post.slug)}>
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
            </div>
          </section>
        ) : null}

        {showGlossary ? (
          <section className="res-glossary">
            <div className="mkt-container">
              <h2 className="res-title">Real estate terms, explained simply</h2>
              <div className="letters" aria-label="Jump to a letter">
                {LETTERS.map((item) => {
                  const has = TERMS.some(([name]) => name.startsWith(item))
                  return (
                    <button
                      key={item}
                      type="button"
                      disabled={!has}
                      aria-pressed={letter === item}
                      className={`${has ? 'has' : ''} ${letter === item ? 'is-on' : ''}`}
                      onClick={() => {
                        const off = letter === item && picked
                        setLetter(off ? null : item)
                        setPicked(!off)
                      }}
                    >
                      {item}
                    </button>
                  )
                })}
              </div>
              {terms.length === 0 ? <p className="res-empty">No terms match that search.</p> : null}
              <div className={capped ? 'term-list is-capped' : 'term-list'}>
                {terms.map(([name, tag, body]) => (
                  <article key={name}>
                    <div className="term-top">
                      <h3>{name}</h3>
                      <span className={`term-cat cat-${tag.toLowerCase()}`}>
                        <i aria-hidden="true" />
                        {tag}
                      </span>
                    </div>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
              {showSeeAll ? (
                <button
                  type="button"
                  className={byLetter ? 'mkt-btn mkt-btn-secondary see-all' : 'mkt-btn mkt-btn-secondary see-all phone-only'}
                  onClick={seeAllTerms}
                >
                  See all terms <ArrowIcon size={20} />
                </button>
              ) : null}
            </div>
          </section>
        ) : null}

        {showFaq ? (
          <section className="res-faq">
            <div className="mkt-container">
              <h2 className="res-title">Common questions</h2>
              <div className="topic-row" role="tablist" aria-label="Question groups">
                {FAQ_GROUPS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={group === item}
                    className={group === item ? 'is-on' : ''}
                    onClick={() => { setGroup(item); setOpen(0) }}
                  >
                    {item}
                  </button>
                ))}
              </div>
              {questions.length === 0 ? (
                <p className="res-empty">{needle ? 'No questions match that search.' : 'No questions in this group.'}</p>
              ) : null}
              <div className="faq-list">
                {questions.map((item, index) => (
                  <article key={item.q} className={open === index ? 'res-q is-open' : 'res-q'}>
                    <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
                      <span>{item.q}</span>
                      <span className="ctl" aria-hidden="true" />
                    </button>
                    <div className="res-a" aria-hidden={open !== index}>
                      <div>
                        <p>{item.a || 'Talk to a real person. We usually reply within one business day.'}</p>
                        {item.a ? (
                          <p className="helpful">
                            Was this helpful?
                            <button type="button" aria-label="Yes" tabIndex={open === index ? 0 : -1} onClick={() => setHelpful('Thanks for the feedback.')}><ThumbUp /></button>
                            <button type="button" aria-label="No" tabIndex={open === index ? 0 : -1} onClick={() => setHelpful('Thanks for the feedback.')}><ThumbDown /></button>
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </article>
                ))}
                {helpful ? <p className="helpful-note" role="status">{helpful}</p> : null}
              </div>
            </div>
          </section>
        ) : null}

        {showFaq ? (
          <section className="res-help">
            <div className="mkt-container">
              <aside className="help-band">
                <h2>Still need help?</h2>
                <p>Talk to a real person. We usually reply within one business day.</p>
                <div className="help-actions">
                  <a className="mkt-btn mkt-btn-primary" href="mailto:info@throuly.com"><MailIcon /> Email support</a>
                  <a className="mkt-btn mkt-btn-secondary" href="mailto:info@throuly.com"><ChatIcon /> Message us</a>
                </div>
              </aside>
            </div>
          </section>
        ) : null}

        <PlatformStart quiet />
      </div>
      <style>{`
        /* Base styles copy the 375 phone frame; wider breakpoints follow */
        .res-page { background: #fff; overflow-x: clip; color: #000929; }
        .res-page .mkt-container { padding-inline: 20px; }
        .res-page .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
        .res-page .res-empty { margin: 0; color: #5f647c; font-size: 16px; line-height: 24px; }

        /* Hero */
        .res-page .res-hero { background: #fff; padding: 48px 0; }
        .res-page .res-heading { display: flex; flex-direction: column; gap: 24px; max-width: 1100px; }
        .res-page .res-heading h1 {
          margin: 0;
          color: #000929;
          /* 44px at 375 still sets "Learn the market" on one line; smaller phones scale down */
          font-size: min(44px, 11.4vw);
          font-weight: 600;
          line-height: 1.09;
          letter-spacing: -0.025em;
        }
        .res-page .res-heading p { margin: 0; color: #5f647c; font-size: 16px; line-height: 24px; }
        .res-page .res-search {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 24px;
          max-width: 720px;
          height: 48px;
          padding: 0 12px;
          box-sizing: border-box;
          background: #fff;
          border: 1px solid #c5c8d5;
          border-radius: 8px;
          transition: border-color 150ms ease-out, box-shadow 150ms ease-out;
        }
        .res-page .res-search:focus-within {
          border-color: #2e90fa;
          box-shadow: 0 0 0 .5px #2e90fa, 0 0 0 2px #fff, 0 0 0 4px #2e90fa;
        }
        .res-page .res-search svg { flex: none; width: 20px; height: 20px; color: #6e7698; }
        .res-page .res-search input {
          flex: 1;
          min-width: 0;
          height: 100%;
          border: 0;
          outline: 0;
          padding: 0;
          background: transparent;
          color: #000929;
          font: inherit;
          font-size: 16px;
          font-weight: 400;
          line-height: 24px;
        }
        .res-page .res-search input::placeholder { color: #6e7698; opacity: 1; }

        /* Blog */
        .res-page .res-blog { background: #fff; padding: 0 0 64px; }
        .res-page .res-blog-title {
          margin: 0 0 16px;
          color: #000929;
          font-size: 20px;
          font-weight: 600;
          line-height: 28px;
          letter-spacing: -0.003em;
        }
        .res-page .feature-post {
          display: grid;
          grid-template-columns: 1fr;
          color: inherit;
          text-decoration: none;
          background: #fff;
          border: 1px solid #e5e6ea;
          border-radius: 24px;
          overflow: hidden;
          transition: box-shadow 200ms ease-out;
        }
        .res-page .feature-post:hover { box-shadow: 0 12px 24px -4px rgba(0, 9, 41, .1), 0 4px 8px -2px rgba(0, 9, 41, .04); }
        .res-page .feature-media { position: relative; aspect-ratio: 333 / 200; background: #edeef2; }
        .res-page .feature-media img, .res-page .feature-media .mkt-shot {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          max-width: none !important;
          object-fit: cover;
          border-radius: 0;
        }
        .res-page .feature-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          gap: 12px;
          padding: 20px;
          min-width: 0;
        }
        .res-page .feature-copy h3 {
          margin: 0;
          color: #000929;
          font-size: 24px;
          font-weight: 600;
          line-height: 32px;
          letter-spacing: -0.005em;
          transition: color 200ms ease-out;
        }
        .res-page .feature-post:hover h3 { color: #2a2470; }
        .res-page .feature-copy .dek { margin: 0; color: #5f647c; font-size: 16px; line-height: 24px; }
        .res-page .pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          height: 24px;
          margin: 0;
          padding: 0 8px;
          box-sizing: border-box;
          border-radius: 999px;
          background: #efedfb;
          color: #3f3399;
          font-size: 12px;
          font-weight: 500;
          line-height: 16px;
        }
        .res-page .pill i { width: 6px; height: 6px; border-radius: 50%; background: #5b4bc4; }
        .res-page .by { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; margin: 0; color: #5f647c; font-size: 14px; line-height: 20px; }
        .res-page .by strong { color: #000929; font-weight: 600; }
        .res-page .by .by-avatar {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #efedfb;
          display: grid;
          place-items: center;
          font-size: 10px;
          font-weight: 600;
          line-height: 16px;
          color: #3f3399;
          flex: none;
        }
        .res-page .feature-copy .feature-btn {
          align-self: stretch;
          min-height: 40px;
          padding: 10px 16px;
          font-size: 14px;
          line-height: 20px;
          color: #fff;
          -webkit-text-fill-color: #fff;
        }
        /* The whole featured card is the link, so hovering it shows the button hover too */
        .res-page .feature-post:hover .feature-btn {
          background: #1b2650;
          border-color: #1b2650;
          box-shadow: 0 1px 3px rgba(0, 9, 41, .08), 0 1px 2px -1px rgba(0, 9, 41, .06);
        }
        .res-page .res-posts { margin-top: 80px; }
        .res-page .topic-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 20px; }
        .res-page .topic-row button {
          flex: none;
          height: 36px;
          padding: 0 16px;
          border: 0;
          border-radius: 999px;
          background: transparent;
          color: #5f647c;
          font: inherit;
          font-size: 14px;
          font-weight: 500;
          line-height: 20px;
          white-space: nowrap;
          cursor: pointer;
          transition: background 150ms ease-out, color 150ms ease-out;
        }
        .res-page .topic-row button:hover { color: #000929; background: #f6f7fa; }
        .res-page .topic-row button.is-on { background: #000929; color: #fff; }
        .res-page .post-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
        .res-page .post-card {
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
        .res-page .post-card:hover { box-shadow: 0 12px 24px -4px rgba(0, 9, 41, .1), 0 4px 8px -2px rgba(0, 9, 41, .04); }
        .res-page .post-card img, .res-page .post-card .mkt-shot {
          width: 100%;
          aspect-ratio: 335 / 256;
          height: auto;
          object-fit: cover;
          border-radius: 16px;
          background: #edeef2;
        }
        .res-page .post-card .meta { display: flex; align-items: center; gap: 12px; margin: 0; color: #6e7698; font-size: 14px; line-height: 20px; }
        .res-page .post-card .tag {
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
        .res-page .post-card h3 {
          margin: 0 0 -8px;
          color: #000929;
          font-size: 20px;
          font-weight: 600;
          line-height: 28px;
          letter-spacing: -0.003em;
          transition: color 200ms ease-out;
        }
        .res-page .post-card:hover h3 { color: #2a2470; }
        .res-page .post-card .dek { margin: 0; color: #5f647c; font-size: 16px; line-height: 24px; }
        .res-page .post-card .read {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: #3f3399;
          font-size: 14px;
          font-weight: 500;
          line-height: 20px;
        }
        .res-page .post-card .read svg { color: #5b4bc4; }

        /* Glossary */
        .res-page .res-glossary { background: #f7f7fc; padding: 64px 0; }
        .res-page .res-title {
          margin: 0;
          max-width: 760px;
          color: #000929;
          font-size: 32px;
          font-weight: 600;
          line-height: 40px;
          letter-spacing: -0.008em;
        }
        .res-page .letters { display: flex; flex-wrap: wrap; gap: 6px; margin: 24px 0; }
        .res-page .letters button {
          flex: none;
          width: 36px;
          height: 36px;
          padding: 0;
          box-sizing: border-box;
          border: 1px solid transparent;
          border-radius: 8px;
          background: transparent;
          color: #9ea2b3;
          font: inherit;
          font-size: 14px;
          font-weight: 600;
          line-height: 20px;
          cursor: default;
          transition: background 150ms ease-out, border-color 150ms ease-out, color 150ms ease-out;
        }
        .res-page .letters button.has { background: #fff; border-color: #e5e6ea; color: #000929; cursor: pointer; }
        .res-page .letters button.has:hover { border-color: #000929; background: #f6f7fa; }
        .res-page .letters button.has.is-on { background: #000929; border-color: #000929; color: #fff; }
        .res-page .letters button:disabled { opacity: 1; }
        .res-page .term-list article {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 16px 0;
          border-bottom: 1px solid #e5e6ea;
          min-width: 0;
          break-inside: avoid;
        }
        .res-page .term-list.is-capped article:nth-child(n + ${PHONE_TERMS + 1}) { display: none; }
        .res-page .term-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
        .res-page .term-list h3 { margin: 0; color: #000929; font-size: 18px; font-weight: 600; line-height: 26px; letter-spacing: -0.002em; }
        .res-page .term-list p { margin: 0; color: #5f647c; font-size: 14px; line-height: 20px; }
        .res-page .term-cat {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          flex: none;
          height: 24px;
          margin-top: 1px;
          padding: 0 8px;
          box-sizing: border-box;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 500;
          line-height: 16px;
          white-space: nowrap;
        }
        .res-page .term-cat i { width: 6px; height: 6px; border-radius: 50%; flex: none; }
        .res-page .cat-investing { background: #efedfb; color: #3f3399; }
        .res-page .cat-investing i { background: #5b4bc4; }
        .res-page .cat-buying { background: #eff8ff; color: #1570ef; }
        .res-page .cat-buying i { background: #1570ef; }
        .res-page .cat-selling { background: #e5f6ea; color: #1d8a4c; }
        .res-page .cat-selling i { background: #1d8a4c; }
        .res-page .cat-agents { background: #edeef2; color: #5f647c; }
        .res-page .cat-agents i { background: #6e7698; }
        .res-page .see-all { display: flex; width: 100%; margin-top: 24px; }
        .res-page .see-all svg { flex: none; }

        /* FAQ */
        .res-page .res-faq { background: #fff; padding: 64px 0; }
        .res-page .res-faq .topic-row { margin: 20px 0; }
        .res-page .faq-list { display: flex; flex-direction: column; gap: 12px; }
        .res-page .res-q { border-bottom: 1px solid #e5e6ea; padding: 20px 0; }
        .res-page .res-q > button {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 0;
          border: 0;
          background: transparent;
          color: #000929;
          font: inherit;
          font-size: 18px;
          font-weight: 500;
          line-height: 28px;
          letter-spacing: -0.001em;
          text-align: left;
          cursor: pointer;
        }
        .res-page .ctl {
          position: relative;
          flex: none;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #f7f7fc;
          transition: background 250ms ease-out;
        }
        .res-page .ctl::before, .res-page .ctl::after {
          content: '';
          position: absolute;
          left: 50%;
          top: 50%;
          width: 9.6px;
          height: 1.2px;
          border-radius: 1px;
          background: #000929;
          transform: translate(-50%, -50%);
          transition: background 250ms ease-out, transform 250ms ease-out;
        }
        .res-page .ctl::after { transform: translate(-50%, -50%) rotate(90deg); }
        .res-page .res-q > button:hover .ctl { background: #edeef2; }
        .res-page .res-q.is-open .ctl { background: #000929; }
        .res-page .res-q.is-open .ctl::before { background: #fff; }
        .res-page .res-q.is-open .ctl::after { background: #fff; transform: translate(-50%, -50%) rotate(0deg); }
        /* Figma smart-animates Closed to Open in 250ms ease-out */
        .res-page .res-a {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transition: grid-template-rows 250ms ease-out, opacity 250ms ease-out;
        }
        .res-page .res-a > div { overflow: hidden; min-height: 0; }
        .res-page .res-q.is-open .res-a { grid-template-rows: 1fr; opacity: 1; }
        .res-page .res-a p { margin: 12px 0 0; color: #5f647c; font-size: 16px; line-height: 24px; }
        .res-page .helpful { display: flex; gap: 12px; align-items: center; font-size: 14px !important; font-weight: 500; line-height: 20px !important; }
        .res-page .helpful button {
          width: 32px;
          height: 32px;
          padding: 0;
          border: 1px solid #e5e6ea;
          border-radius: 12px;
          background: #fff;
          display: grid;
          place-items: center;
          color: #000929;
          cursor: pointer;
          transition: background 150ms ease-out, border-color 150ms ease-out;
        }
        .res-page .helpful button svg { width: 16px; height: 16px; }
        .res-page .helpful button:hover { background: #f6f7fa; border-color: #000929; }
        .res-page .helpful-note { margin: 0; color: #5f647c; font-size: 14px; line-height: 20px; }

        /* Help band */
        .res-page .res-help { background: #fff; padding: 0 0 64px; }
        .res-page .help-band {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          background: #efedfb;
          border-radius: 24px;
          padding: 40px 24px;
          text-align: center;
        }
        .res-page .help-band h2 { margin: 0; color: #000929; font-size: 32px; font-weight: 600; line-height: 40px; letter-spacing: -0.008em; }
        .res-page .help-band p { margin: 0; color: #5f647c; font-size: 16px; line-height: 24px; }
        .res-page .help-actions { display: flex; flex-direction: column; align-self: stretch; gap: 16px; }
        .res-page .help-actions .mkt-btn svg { width: 20px; height: 20px; flex: none; }
        .res-page a.mkt-btn.mkt-btn-primary,
        .res-page a.mkt-btn.mkt-btn-primary:hover,
        .res-page a.mkt-btn.mkt-btn-primary:visited {
          color: #fff;
          -webkit-text-fill-color: #fff;
        }

        /* Platform cards, restyled to the "Pick where you start" frame */
        .res-page .platform-start { background: #fff; padding: 64px 0; }
        .res-page .platform-start .mkt-h2 { margin: 0; font-size: 32px; font-weight: 600; line-height: 40px; letter-spacing: -0.008em; }
        .res-page .platform-grid { grid-template-columns: 1fr; gap: 32px; margin-top: 32px; }
        .res-page .platform-card {
          gap: 0;
          min-height: 0;
          padding: 24px;
          border: 1px solid #e5e6ea;
          border-radius: 24px;
          transition: box-shadow 200ms ease-out;
        }
        .res-page .platform-card-top { margin-bottom: 32px; }
        .res-page .is-quiet .platform-icon { width: 48px; height: 48px; border-radius: 8px; }
        .res-page .is-quiet .platform-icon svg { width: 24px; height: 24px; }
        .res-page .is-quiet .platform-icon.icon-scout { background: #efedfb; color: #5b4bc4; }
        .res-page .is-quiet .platform-icon.icon-list { background: #e5f6ea; color: #1d8a4c; }
        .res-page .is-quiet .platform-icon.icon-compass {
          background-color: #eff8ff;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%231570ef' stroke-width='1.6' stroke-linejoin='round' stroke-linecap='round'><path d='M7 3.5h6.8L19 8.4V20a1.2 1.2 0 0 1-1.2 1.2H7A1.2 1.2 0 0 1 5.8 20V4.7A1.2 1.2 0 0 1 7 3.5z'/><path d='M13.5 3.8V8.6H18.4'/><path d='M8.4 12.4h7.2M8.4 16h4.8'/></svg>");
          background-repeat: no-repeat;
          background-position: center;
          background-size: 24px 24px;
        }
        .res-page .icon-compass svg { display: none; }
        .res-page .platform-kicker { margin: 0 0 8px; color: #5f647c; font-size: 14px; font-weight: 500; line-height: 20px; }
        .res-page .platform-card h3 { margin: 0 0 8px; color: #000929; font-size: 32px; font-weight: 600; line-height: 40px; letter-spacing: -0.008em; }
        .res-page .platform-card h3 + p { margin: 0 0 32px; color: #5f647c; font-size: 18px; line-height: 28px; letter-spacing: -0.001em; }
        .res-page .platform-pill {
          gap: 8px;
          height: 40px;
          padding: 0 16px;
          box-sizing: border-box;
          border: 1px solid #c5c8d5;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          line-height: 20px;
          transition: background 150ms ease-out, border-color 150ms ease-out;
        }
        .res-page .platform-pill:hover { background: #f6f7fa; border-color: #000929; }

        /* Tablet: phone rhythm with more room, two-up grids */
        @media (min-width: 760px) {
          .res-page .mkt-container { padding-inline: 32px; }
          .res-page .res-hero { padding: 80px 0 64px; }
          .res-page .res-heading { gap: 16px; }
          .res-page .res-heading h1 { font-size: 52px; line-height: 60px; }
          .res-page .res-heading p { font-size: 18px; line-height: 28px; letter-spacing: -0.001em; }
          .res-page .res-search { margin-top: 32px; }
          .res-page .res-blog { padding-bottom: 88px; }
          .res-page .res-blog-title { margin-bottom: 24px; font-size: 24px; line-height: 32px; letter-spacing: -0.005em; }
          .res-page .feature-media { aspect-ratio: 16 / 9; }
          .res-page .feature-copy { gap: 16px; padding: 32px; }
          .res-page .feature-copy h3 { font-size: 32px; line-height: 40px; letter-spacing: -0.008em; }
          .res-page .feature-copy .dek { font-size: 18px; line-height: 28px; letter-spacing: -0.001em; }
          .res-page .by { gap: 4px 12px; }
          .res-page .by .by-avatar { width: 32px; height: 32px; font-size: 12px; }
          .res-page .feature-copy .feature-btn { align-self: flex-start; margin-top: 4px; }
          .res-page .res-posts { margin-top: 88px; }
          .res-page .topic-row { margin-bottom: 32px; }
          .res-page .post-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 24px; }
          .res-page .post-card img, .res-page .post-card .mkt-shot { aspect-ratio: 410 / 256; }
          .res-page .res-glossary, .res-page .res-faq { padding: 88px 0; }
          .res-page .res-title { font-size: 40px; line-height: 48px; letter-spacing: -0.012em; }
          .res-page .letters { gap: 8px; margin: 32px 0; }
          .res-page .letters button { width: 40px; height: 40px; font-size: 16px; line-height: 24px; }
          .res-page .term-list { column-count: 2; column-gap: 32px; }
          .res-page .term-list.is-capped article:nth-child(n) { display: flex; }
          .res-page .term-list article { gap: 4px; padding: 20px 0; }
          .res-page .term-list p { font-size: 16px; line-height: 24px; }
          .res-page .see-all { width: auto; margin-top: 32px; }
          .res-page .see-all.phone-only { display: none; }
          .res-page .res-faq .topic-row { margin: 32px 0; }
          .res-page .faq-list { gap: 16px; }
          .res-page .res-help { padding-bottom: 88px; }
          .res-page .help-band { padding: 56px 48px; }
          .res-page .help-band h2 { font-size: 36px; line-height: 44px; letter-spacing: -0.012em; }
          .res-page .help-band p { font-size: 18px; line-height: 28px; letter-spacing: -0.001em; }
          .res-page .help-actions { flex-direction: row; align-self: center; }
          .res-page .platform-start { padding: 88px 0; }
          .res-page .platform-start .mkt-h2 { font-size: 40px; line-height: 48px; letter-spacing: -0.012em; }
          .res-page .platform-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 48px; }
          .res-page .platform-card { padding: 20px; }
          .res-page .platform-card h3 { font-size: 28px; line-height: 36px; }
          .res-page .platform-card h3 + p { font-size: 16px; line-height: 24px; }
        }

        /* Small desktop: Figma's side-by-side featured card */
        @media (min-width: 1000px) {
          .res-page .feature-post { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .res-page .feature-media { aspect-ratio: auto; min-height: 400px; }
          .res-page .feature-copy { gap: 20px; padding: 40px; }
          .res-page .post-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .res-page .term-list { column-gap: 48px; }
          /* All 26 letters on one row, shrinking a little until the 1440 frame's 40px squares fit */
          .res-page .letters { flex-wrap: nowrap; gap: 4px; margin: 40px 0; }
          .res-page .letters button { flex: 1 1 0; min-width: 0; max-width: 40px; width: auto; height: auto; aspect-ratio: 1; }
          .res-page .res-faq .topic-row { margin: 40px 0; }
          .res-page .platform-grid { gap: 24px; margin-top: 64px; }
          .res-page .platform-card { padding: 24px; }
          .res-page .platform-card h3 { font-size: 32px; line-height: 40px; }
          .res-page .platform-card h3 + p { font-size: 18px; line-height: 28px; }
        }

        /* Desktop 1440 frame */
        @media (min-width: 1200px) {
          .res-page .mkt-container { padding-inline: 80px; }
          .res-page .res-hero { padding: 120px 0 96px; }
          .res-page .res-heading { gap: 20px; }
          .res-page .res-heading h1 { font-size: 64px; line-height: 72px; }
          .res-page .res-search { margin-top: 40px; height: 40px; }
          .res-page .res-search svg { width: 16px; height: 16px; color: #000929; }
          .res-page .res-search input { font-size: 14px; font-weight: 500; line-height: 20px; }
          .res-page .res-blog { padding-bottom: 120px; }
          .res-page .res-blog-title { margin-bottom: 32px; }
          .res-page .feature-media { min-height: 440px; }
          .res-page .feature-copy { padding: 48px; }
          .res-page .feature-copy h3 { font-size: 40px; line-height: 48px; letter-spacing: -0.012em; }
          .res-page .res-posts { margin-top: 120px; }
          .res-page .post-grid { gap: 24px; }
          .res-page .res-glossary, .res-page .res-faq { padding: 120px 0; }
          .res-page .res-title { font-size: 48px; line-height: 56px; letter-spacing: -0.015em; }
          .res-page .letters { gap: 8px; }
          .res-page .letters button { flex: none; width: 40px; height: 40px; }
          .res-page .res-help { padding-bottom: 120px; }
          .res-page .help-band { padding: 64px; }
          .res-page .help-band h2 { font-size: 40px; line-height: 48px; }
          .res-page .platform-start { padding: 120px 0; }
          .res-page .platform-start .mkt-h2 { font-size: 48px; line-height: 56px; letter-spacing: -0.015em; }
        }

        @media (max-width: 759px) {
          .res-page .platform-card h3 + p { margin-bottom: 16px; }
          .res-page .faq-list .res-q:nth-child(4), .res-page .faq-list .res-q:nth-child(5) { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .res-page *, .res-page *::before, .res-page *::after { transition: none !important; }
        }
      `}</style>
    </MarketingLayout>
  )
}
