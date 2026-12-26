// The blog's published posts, in the order "Keep reading" moves through them. The first one is featured.
// Article text lives in postBodies.ts so pages that only list posts stay small.

export type Post = {
  id: 'costs' | 'repairs' | 'projects' | 'scout' | 'list'
  slug: string
  title: string
  excerpt: string
  topic: 'Buying' | 'Selling'
  minutes: string
  image: string
  cta: { title: string; body: string; label: string; to: string }
}

export const POST_AUTHOR = 'throuly editorial team'

export const POSTS: Post[] = [
  {
    id: 'costs',
    slug: 'what-buying-a-house-actually-costs',
    title: 'What Buying a House Actually Costs (Beyond the Down Payment)',
    excerpt: 'The cash you need, from accepted offer through your first year.',
    topic: 'Buying',
    minutes: '5 min read',
    image: '/marketing/blog-costs.webp',
    cta: { title: 'Know your real numbers first', body: 'See your cash-to-close and monthly payment, line by line.', label: 'Check your numbers', to: '/analyzer/readiness' },
  },
  {
    id: 'repairs',
    slug: 'home-repairs-that-boost-your-appraisal',
    title: 'Which Home Repairs Actually Boost Your Appraisal (And Which Just Drain Your Wallet)',
    excerpt: 'Ten fixes that move the number, and what’s better left alone.',
    topic: 'Selling',
    minutes: '3 min read',
    image: '/marketing/blog-repairs.webp',
    cta: { title: 'Getting ready to sell?', body: 'See what your home is worth and prep your listing on throuly List.', label: 'Start selling', to: '/signup?role=sell' },
  },
  {
    id: 'projects',
    slug: 'expensive-projects-that-dont-help-your-appraisal',
    title: '5 Expensive Projects Buyers Love That Don’t Help Your Appraisal',
    excerpt: 'Worth it for you, maybe. Worth it on appraisal day, rarely.',
    topic: 'Selling',
    minutes: '3 min read',
    image: '/marketing/blog-projects.webp',
    cta: { title: 'Thinking about selling?', body: 'Get a home value estimate before you spend a dollar.', label: 'Start selling', to: '/signup?role=sell' },
  },
  {
    id: 'scout',
    slug: 'what-is-throuly-scout',
    title: 'What Is throuly Scout (and How It Works)',
    excerpt: 'From your first search to closing day, in one private space.',
    topic: 'Buying',
    minutes: '4 min read',
    image: '/marketing/blog-scout.webp',
    cta: { title: 'Start Your Home Search on throuly Scout', body: 'Private from your first search to closing day.', label: 'Get started', to: '/signup?role=buy' },
  },
  {
    id: 'list',
    slug: 'what-is-throuly-list',
    title: 'What Is throuly List (and How It Works)',
    excerpt: 'Price, list and sell your home from one private workspace.',
    topic: 'Selling',
    minutes: '5 min read',
    image: '/marketing/blog-list.webp',
    cta: { title: 'Start Your Home Sale on throuly List', body: 'List for free and move only when you’re ready.', label: 'Start selling', to: '/signup?role=sell' },
  },
]

export const postHref = (post: Post) => `/resources/${post.slug}`
