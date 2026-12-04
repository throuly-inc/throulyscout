// Place snapshots for the marketing analyzer and rent-vs-buy pages.
// No public city-stats endpoint exists (area benchmarks are state medians on
// the signed-in buyer flow). Named cities below are illustrative estimates,
// not a live MLS feed. New York matches the figures already on the page.

export type MarketSnapshot = {
  place: string
  label: string
  summary: string
  marketLabel: string
  marketTone: 'neutral' | 'caution' | 'good'
  costsLabel: string
  costsTone: 'neutral' | 'caution' | 'good'
  returnsLabel: string
  returnsTone: 'neutral' | 'caution' | 'good'
  medianPrice: number
  priceTrend: string
  trendTone: 'rising' | 'falling' | 'flat'
  daysOnMarket: number
  daysTone: string
  inventoryMonths: number
  inventoryTone: string
  population: string
  costOfLiving: number
  costTone: string
  chart: number[]
  monthlyRent: number
  grossYield: string
  capRate: string
  priceToRent: string
  taxAnnual: number
  insuranceAnnual: number
  mortgageMonthly: number
  hoa: string
  programs: { name: string; body: string }[]
}

type Tone = MarketSnapshot['marketTone']
type TrendTone = MarketSnapshot['trendTone']

type CityRow = { slug: string; name: string; state: string; authored: boolean }

type Draft = {
  label: string
  summary: string
  medianPrice: number
  monthlyRent: number
  priceTrend: string
  trendTone: TrendTone
  daysOnMarket: number
  inventoryMonths: number
  population: string
  costOfLiving: number
  chart: number[]
  taxAnnual: number
  insuranceAnnual: number
  stateName: string | null
  programs?: { name: string; body: string }[]
  marketLabel?: string
  marketTone?: Tone
  costsLabel?: string
  costsTone?: Tone
  returnsTone?: Tone
  daysTone?: string
  inventoryTone?: string
  costTone?: string
}

const STATE_NAMES: Record<string, string> = {
  AL: 'Alabama',
  AK: 'Alaska',
  AZ: 'Arizona',
  AR: 'Arkansas',
  CA: 'California',
  CO: 'Colorado',
  CT: 'Connecticut',
  DE: 'Delaware',
  DC: 'District of Columbia',
  FL: 'Florida',
  GA: 'Georgia',
  HI: 'Hawaii',
  ID: 'Idaho',
  IL: 'Illinois',
  IN: 'Indiana',
  IA: 'Iowa',
  KS: 'Kansas',
  KY: 'Kentucky',
  LA: 'Louisiana',
  ME: 'Maine',
  MD: 'Maryland',
  MA: 'Massachusetts',
  MI: 'Michigan',
  MN: 'Minnesota',
  MS: 'Mississippi',
  MO: 'Missouri',
  MT: 'Montana',
  NE: 'Nebraska',
  NV: 'Nevada',
  NH: 'New Hampshire',
  NJ: 'New Jersey',
  NM: 'New Mexico',
  NY: 'New York',
  NC: 'North Carolina',
  ND: 'North Dakota',
  OH: 'Ohio',
  OK: 'Oklahoma',
  OR: 'Oregon',
  PA: 'Pennsylvania',
  RI: 'Rhode Island',
  SC: 'South Carolina',
  SD: 'South Dakota',
  TN: 'Tennessee',
  TX: 'Texas',
  UT: 'Utah',
  VT: 'Vermont',
  VA: 'Virginia',
  WA: 'Washington',
  WV: 'West Virginia',
  WI: 'Wisconsin',
  WY: 'Wyoming',
  PR: 'Puerto Rico',
}

/** Approximate state median sale price, used only to anchor hashed places. */
const STATE_ANCHOR: Record<string, number> = {
  AL: 280000, AK: 350000, AZ: 450000, AR: 260000, CA: 785000, CO: 550000,
  CT: 410000, DE: 385000, DC: 630000, FL: 410000, GA: 380000, HI: 780000,
  ID: 460000, IL: 285000, IN: 250000, IA: 230000, KS: 260000, KY: 255000,
  LA: 245000, ME: 390000, MD: 425000, MA: 620000, MI: 260000, MN: 345000,
  MS: 245000, MO: 260000, MT: 465000, NE: 275000, NV: 450000, NH: 480000,
  NJ: 540000, NM: 350000, NY: 520000, NC: 375000, ND: 265000, OH: 240000,
  OK: 240000, OR: 505000, PA: 280000, RI: 465000, SC: 375000, SD: 305000,
  TN: 380000, TX: 340000, UT: 530000, VT: 415000, VA: 415000, WA: 610000,
  WV: 165000, WI: 300000, WY: 340000, PR: 220000,
}

/** Rough effective property-tax percent of price. */
const STATE_TAX: Record<string, number> = {
  AL: 0.4, AK: 1.2, AZ: 0.6, AR: 0.6, CA: 1.0, CO: 0.5, CT: 1.8, DE: 0.6,
  DC: 0.6, FL: 0.9, GA: 0.9, HI: 0.3, ID: 0.6, IL: 2.1, IN: 0.8, IA: 1.5,
  KS: 1.3, KY: 0.8, LA: 0.6, ME: 1.2, MD: 1.0, MA: 1.1, MI: 1.3, MN: 1.1,
  MS: 0.8, MO: 0.9, MT: 0.7, NE: 1.6, NV: 0.5, NH: 1.9, NJ: 2.2, NM: 0.7,
  NY: 1.4, NC: 0.8, ND: 1.0, OH: 1.5, OK: 0.9, OR: 0.9, PA: 1.4, RI: 1.4,
  SC: 0.5, SD: 1.1, TN: 0.6, TX: 1.7, UT: 0.6, VT: 1.7, VA: 0.8, WA: 0.9,
  WV: 0.6, WI: 1.6, WY: 0.6, PR: 0.7,
}

const COL_ANCHOR: Record<string, number> = {
  CA: 138, NY: 146, HI: 158, MA: 130, DC: 136, WA: 122, CO: 118, NJ: 124,
  AK: 126, FL: 106, TX: 96, AZ: 104, GA: 98, IL: 100, MD: 116, OR: 118,
  VA: 110, NC: 98, TN: 94, NV: 108, UT: 110, PA: 102, OH: 94, MI: 94,
}

const HIGH_INSURANCE = new Set(['FL', 'TX', 'LA', 'OK'])

/** Inclusive 3-digit ZIP prefixes. Gaps (military, territories) stay generic. */
const ZIP_RANGES: ReadonlyArray<readonly [number, number, string]> = [
  [5, 5, 'NY'],
  [6, 9, 'PR'],
  [10, 27, 'MA'],
  [28, 29, 'RI'],
  [30, 38, 'NH'],
  [39, 49, 'ME'],
  [50, 54, 'VT'],
  [55, 55, 'MA'],
  [56, 59, 'VT'],
  [60, 69, 'CT'],
  [70, 89, 'NJ'],
  [100, 149, 'NY'],
  [150, 196, 'PA'],
  [197, 199, 'DE'],
  [200, 205, 'DC'],
  [206, 219, 'MD'],
  [220, 246, 'VA'],
  [247, 268, 'WV'],
  [270, 289, 'NC'],
  [290, 299, 'SC'],
  [300, 319, 'GA'],
  [320, 349, 'FL'],
  [350, 369, 'AL'],
  [370, 385, 'TN'],
  [386, 397, 'MS'],
  [398, 399, 'GA'],
  [400, 427, 'KY'],
  [430, 459, 'OH'],
  [460, 479, 'IN'],
  [480, 499, 'MI'],
  [500, 528, 'IA'],
  [530, 549, 'WI'],
  [550, 567, 'MN'],
  [570, 577, 'SD'],
  [580, 588, 'ND'],
  [590, 599, 'MT'],
  [600, 629, 'IL'],
  [630, 658, 'MO'],
  [660, 679, 'KS'],
  [680, 693, 'NE'],
  [700, 714, 'LA'],
  [716, 729, 'AR'],
  [730, 731, 'OK'],
  [733, 733, 'TX'],
  [734, 738, 'OK'],
  [739, 739, 'TX'],
  [740, 749, 'OK'],
  [750, 799, 'TX'],
  [800, 816, 'CO'],
  [820, 831, 'WY'],
  [832, 838, 'ID'],
  [840, 847, 'UT'],
  [850, 865, 'AZ'],
  [870, 884, 'NM'],
  [885, 885, 'TX'],
  [889, 898, 'NV'],
  [900, 961, 'CA'],
  [967, 968, 'HI'],
  [970, 979, 'OR'],
  [980, 994, 'WA'],
  [995, 999, 'AK'],
]

const CITY_LIST: CityRow[] = [
  { slug: 'new york', name: 'New York', state: 'NY', authored: true },
  { slug: 'austin', name: 'Austin', state: 'TX', authored: true },
  { slug: 'denver', name: 'Denver', state: 'CO', authored: true },
  { slug: 'atlanta', name: 'Atlanta', state: 'GA', authored: true },
  { slug: 'phoenix', name: 'Phoenix', state: 'AZ', authored: true },
  { slug: 'miami', name: 'Miami', state: 'FL', authored: true },
  { slug: 'albuquerque', name: 'Albuquerque', state: 'NM', authored: false },
  { slug: 'anchorage', name: 'Anchorage', state: 'AK', authored: false },
  { slug: 'arlington', name: 'Arlington', state: 'TX', authored: false },
  { slug: 'baltimore', name: 'Baltimore', state: 'MD', authored: false },
  { slug: 'boise', name: 'Boise', state: 'ID', authored: false },
  { slug: 'boston', name: 'Boston', state: 'MA', authored: false },
  { slug: 'bronx', name: 'Bronx', state: 'NY', authored: false },
  { slug: 'brooklyn', name: 'Brooklyn', state: 'NY', authored: false },
  { slug: 'buffalo', name: 'Buffalo', state: 'NY', authored: false },
  { slug: 'charlotte', name: 'Charlotte', state: 'NC', authored: false },
  { slug: 'chicago', name: 'Chicago', state: 'IL', authored: false },
  { slug: 'cincinnati', name: 'Cincinnati', state: 'OH', authored: false },
  { slug: 'cleveland', name: 'Cleveland', state: 'OH', authored: false },
  { slug: 'colorado springs', name: 'Colorado Springs', state: 'CO', authored: false },
  { slug: 'columbus', name: 'Columbus', state: 'OH', authored: false },
  { slug: 'dallas', name: 'Dallas', state: 'TX', authored: false },
  { slug: 'detroit', name: 'Detroit', state: 'MI', authored: false },
  { slug: 'el paso', name: 'El Paso', state: 'TX', authored: false },
  { slug: 'fort worth', name: 'Fort Worth', state: 'TX', authored: false },
  { slug: 'fresno', name: 'Fresno', state: 'CA', authored: false },
  { slug: 'honolulu', name: 'Honolulu', state: 'HI', authored: false },
  { slug: 'houston', name: 'Houston', state: 'TX', authored: false },
  { slug: 'indianapolis', name: 'Indianapolis', state: 'IN', authored: false },
  { slug: 'jacksonville', name: 'Jacksonville', state: 'FL', authored: false },
  { slug: 'kansas city', name: 'Kansas City', state: 'MO', authored: false },
  { slug: 'las vegas', name: 'Las Vegas', state: 'NV', authored: false },
  { slug: 'long beach', name: 'Long Beach', state: 'CA', authored: false },
  { slug: 'los angeles', name: 'Los Angeles', state: 'CA', authored: false },
  { slug: 'louisville', name: 'Louisville', state: 'KY', authored: false },
  { slug: 'manhattan', name: 'Manhattan', state: 'NY', authored: false },
  { slug: 'memphis', name: 'Memphis', state: 'TN', authored: false },
  { slug: 'mesa', name: 'Mesa', state: 'AZ', authored: false },
  { slug: 'milwaukee', name: 'Milwaukee', state: 'WI', authored: false },
  { slug: 'minneapolis', name: 'Minneapolis', state: 'MN', authored: false },
  { slug: 'nashville', name: 'Nashville', state: 'TN', authored: false },
  { slug: 'new orleans', name: 'New Orleans', state: 'LA', authored: false },
  { slug: 'newark', name: 'Newark', state: 'NJ', authored: false },
  { slug: 'oakland', name: 'Oakland', state: 'CA', authored: false },
  { slug: 'oklahoma city', name: 'Oklahoma City', state: 'OK', authored: false },
  { slug: 'omaha', name: 'Omaha', state: 'NE', authored: false },
  { slug: 'orlando', name: 'Orlando', state: 'FL', authored: false },
  { slug: 'philadelphia', name: 'Philadelphia', state: 'PA', authored: false },
  { slug: 'pittsburgh', name: 'Pittsburgh', state: 'PA', authored: false },
  { slug: 'portland', name: 'Portland', state: 'OR', authored: false },
  { slug: 'queens', name: 'Queens', state: 'NY', authored: false },
  { slug: 'raleigh', name: 'Raleigh', state: 'NC', authored: false },
  { slug: 'sacramento', name: 'Sacramento', state: 'CA', authored: false },
  { slug: 'salt lake city', name: 'Salt Lake City', state: 'UT', authored: false },
  { slug: 'san antonio', name: 'San Antonio', state: 'TX', authored: false },
  { slug: 'san diego', name: 'San Diego', state: 'CA', authored: false },
  { slug: 'san francisco', name: 'San Francisco', state: 'CA', authored: false },
  { slug: 'san jose', name: 'San Jose', state: 'CA', authored: false },
  { slug: 'seattle', name: 'Seattle', state: 'WA', authored: false },
  { slug: 'severn', name: 'Severn', state: 'MD', authored: false },
  { slug: 'st louis', name: 'St. Louis', state: 'MO', authored: false },
  { slug: 'st paul', name: 'St. Paul', state: 'MN', authored: false },
  { slug: 'staten island', name: 'Staten Island', state: 'NY', authored: false },
  { slug: 'tampa', name: 'Tampa', state: 'FL', authored: false },
  { slug: 'tucson', name: 'Tucson', state: 'AZ', authored: false },
  { slug: 'tulsa', name: 'Tulsa', state: 'OK', authored: false },
  { slug: 'virginia beach', name: 'Virginia Beach', state: 'VA', authored: false },
  { slug: 'washington', name: 'Washington', state: 'DC', authored: false },
  { slug: 'wichita', name: 'Wichita', state: 'KS', authored: false },
]

const CITY_BY_SLUG: Record<string, CityRow> = {}
for (const city of CITY_LIST) CITY_BY_SLUG[city.slug] = city

const ALIASES: Record<string, string> = {
  nyc: 'new york',
  'new york city': 'new york',
  'new york ny': 'new york',
  'new york new york': 'new york',
  'washington dc': 'washington',
  'washington d c': 'washington',
  'saint louis': 'st louis',
  'saint paul': 'st paul',
}

const NY_PROGRAMS: { name: string; body: string }[] = [
  {
    name: 'SONYMA Achieving the Dream',
    body: 'For first-time buyers with moderate income. Eligibility: first-time buyer, income under state limits, completed homebuyer class. Benefit: below-market fixed rate and optional down payment help.',
  },
  {
    name: 'NYC HomeFirst',
    body: 'New York City down payment help for eligible first-time buyers who complete a homebuyer education course.',
  },
  {
    name: 'Mortgage Credit Certificate',
    body: 'A tax credit on part of the mortgage interest for eligible first-time buyers, claimed while you live in the home.',
  },
]

const STATE_NAME_KEYS = Object.entries(STATE_NAMES)
  .map(([code, name]) => ({ code, key: name.toLowerCase() }))
  .sort((a, b) => b.key.length - a.key.length)

function mortgagePayment(price: number): number {
  const principal = price * 0.8
  const r = 0.065 / 12
  const n = 360
  const payment = (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1)
  return Math.round(payment)
}

function fmt1(value: number): string {
  return (Math.round(value * 10) / 10).toFixed(1)
}

function dollars(value: number): string {
  return Math.round(value).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  })
}

function daysToneFor(days: number): string {
  if (days < 30) return 'Fast'
  if (days <= 60) return 'Typical'
  return 'Slow'
}

function inventoryToneFor(months: number): string {
  if (months < 3) return 'Tight'
  if (months <= 5) return 'Balanced'
  return 'Loose'
}

function costToneFor(col: number): string {
  if (col < 98) return 'Below average'
  if (col <= 112) return 'Near average'
  return 'Above average'
}

const HEAT_WORDS = ["Buyer's", 'Cool', 'Balanced', 'Warm', "Seller's"] as const

/**
 * 0 Buyer's … 4 Seller's.
 * Inventory and days set the lean. A rising or falling trend moves one step,
 * except a reading with no lean stays put — New York is 4.2 months, 52 days,
 * and +3.8%, which is that middle, so the rise does not leave Balanced.
 * When supply and speed point opposite ways, inventory keeps its side so a
 * buyer's-market snapshot is not averaged back to Balanced.
 */
export function marketHeatIndex(inventoryMonths: number, daysOnMarket: number, trendTone: TrendTone): number {
  const coolInventory = inventoryMonths >= 6
  const warmInventory = inventoryMonths <= 2.5
  const coolDays = daysOnMarket >= 60
  const warmDays = daysOnMarket <= 25

  let index = 2
  if (coolInventory || coolDays) {
    const strong = (coolInventory && coolDays) || inventoryMonths >= 8 || daysOnMarket >= 90
    index = strong ? 0 : 1
  } else if (warmInventory || warmDays) {
    const strong = (warmInventory && warmDays) || inventoryMonths <= 1.5 || daysOnMarket <= 14
    index = strong ? 4 : 3
  }

  if (coolInventory && warmDays) index = 0
  else if (warmInventory && coolDays) index = 4

  const centered = !coolInventory && !warmInventory && !coolDays && !warmDays
  const side = index < 2 ? -1 : index > 2 ? 1 : 0
  if (!centered) {
    if (trendTone === 'falling') index = Math.max(0, index - 1)
    else if (trendTone === 'rising') index = Math.min(4, index + 1)
  }

  // The trend shades a lean (Buyer's ↔ Cool, Warm ↔ Seller's). It does not
  // pull a market that already leans back to Balanced.
  if (side < 0) index = Math.min(index, 1)
  if (side > 0) index = Math.max(index, 3)
  return index
}

function marketFromFigures(inventoryMonths: number, daysOnMarket: number, trendTone: TrendTone): { marketLabel: string; marketTone: Tone } {
  const index = marketHeatIndex(inventoryMonths, daysOnMarket, trendTone)
  const marketTone: Tone = index < 2 ? 'good' : index > 2 ? 'caution' : 'neutral'
  return { marketLabel: `${HEAT_WORDS[index]} market`, marketTone }
}

function programsFor(stateName: string | null): { name: string; body: string }[] {
  if (!stateName) {
    return [
      {
        name: 'State first-time buyer loan',
        body: 'A generic stand-in for a state housing-finance loan. Income and purchase limits vary, and this is not an official program name.',
      },
      {
        name: 'State housing finance agency',
        body: 'The state housing finance agency is the usual starting point for down payment help and a homebuyer class. Confirm what is open before you rely on it.',
      },
      {
        name: 'Local down payment assistance',
        body: 'Cities and counties sometimes add their own help. A local counselor can say which ones fit this place.',
      },
    ]
  }
  return [
    {
      name: `${stateName} first-time buyer loan`,
      body: `A generic label for a first-time buyer mortgage in ${stateName}. It is not a specific agency product, and income limits still apply.`,
    },
    {
      name: `${stateName} down payment assistance`,
      body: `Many ${stateName} buyers can pair a first mortgage with help on the down payment or closing costs. Eligibility is set by the state agency.`,
    },
    {
      name: `${stateName} housing finance agency`,
      body: `The ${stateName} housing finance agency is where to check homebuyer education and current assistance. This name is generic, not an official product.`,
    },
  ]
}

function finish(draft: Draft): MarketSnapshot {
  const mortgageMonthly = mortgagePayment(draft.medianPrice)
  const gross = (draft.monthlyRent * 12 * 100) / draft.medianPrice
  const cap = ((draft.monthlyRent * 12 - draft.taxAnnual - draft.insuranceAnnual) * 100) / draft.medianPrice
  const ptr = draft.medianPrice / (draft.monthlyRent * 12)
  const grossYield = `${fmt1(gross)}%`
  const capRate = `${fmt1(cap)}%`
  const carrying = mortgageMonthly + Math.round(draft.taxAnnual / 12) + Math.round(draft.insuranceAnnual / 12)
  const ratio = draft.monthlyRent > 0 ? carrying / draft.monthlyRent : 2
  const costsTone: Tone = draft.costsTone ?? (ratio >= 1.45 ? 'caution' : ratio <= 1.1 ? 'good' : 'neutral')
  const returnsTone: Tone = draft.returnsTone ?? (cap >= 5 ? 'good' : cap >= 3.5 ? 'neutral' : 'caution')
  const market = marketFromFigures(draft.inventoryMonths, draft.daysOnMarket, draft.trendTone)
  return {
    place: draft.label,
    label: draft.label,
    summary: draft.summary,
    marketLabel: draft.marketLabel ?? market.marketLabel,
    marketTone: draft.marketTone ?? market.marketTone,
    costsLabel: draft.costsLabel ?? `${dollars(carrying)} a month with 20% down`,
    costsTone,
    returnsLabel: `${capRate} cap rate`,
    returnsTone,
    medianPrice: draft.medianPrice,
    priceTrend: draft.priceTrend,
    trendTone: draft.trendTone,
    daysOnMarket: draft.daysOnMarket,
    daysTone: draft.daysTone ?? daysToneFor(draft.daysOnMarket),
    inventoryMonths: draft.inventoryMonths,
    inventoryTone: draft.inventoryTone ?? inventoryToneFor(draft.inventoryMonths),
    population: draft.population,
    costOfLiving: draft.costOfLiving,
    costTone: draft.costTone ?? costToneFor(draft.costOfLiving),
    chart: draft.chart,
    monthlyRent: draft.monthlyRent,
    grossYield,
    capRate,
    priceToRent: fmt1(ptr),
    taxAnnual: draft.taxAnnual,
    insuranceAnnual: draft.insuranceAnnual,
    mortgageMonthly,
    hoa: 'Varies',
    programs: draft.programs ?? programsFor(draft.stateName),
  }
}

const NEW_YORK: MarketSnapshot = finish({
  label: 'New York, NY',
  summary: 'A balanced market with rising prices. Owning costs are moderate and returns are moderate.',
  medianPrice: 435000,
  monthlyRent: 2175,
  priceTrend: '+3.8%',
  trendTone: 'rising',
  daysOnMarket: 52,
  daysTone: 'Typical',
  inventoryMonths: 4.2,
  inventoryTone: 'Balanced',
  population: '8.26M',
  costOfLiving: 187,
  costTone: 'Above average',
  chart: [350000, 372000, 400000, 422000, 434000, 445000],
  taxAnnual: 4785,
  insuranceAnnual: 1800,
  stateName: 'New York',
  programs: NY_PROGRAMS,
  marketLabel: 'Balanced market',
  marketTone: 'neutral',
  costsLabel: '$2,748 a month with 20% down',
  costsTone: 'caution',
  returnsTone: 'caution',
})

const AUTHORED: Record<string, MarketSnapshot> = {
  'new york': NEW_YORK,
  austin: finish({
    label: 'Austin, TX',
    summary: 'Illustrative estimate, not a live MLS feed. Austin is balanced, prices are up slightly, and Texas property taxes keep the monthly cost high relative to rent.',
    medianPrice: 468000,
    monthlyRent: 1945,
    priceTrend: '+1.4%',
    trendTone: 'rising',
    daysOnMarket: 44,
    inventoryMonths: 3.8,
    population: '979K',
    costOfLiving: 116,
    chart: [421000, 449000, 478000, 462000, 455000, 468000],
    taxAnnual: 7956,
    insuranceAnnual: 2680,
    stateName: 'Texas',
  }),
  denver: finish({
    label: 'Denver, CO',
    summary: 'Illustrative estimate, not a live MLS feed. Denver inventory is tight, the median price sits well above the national midpoint, and rent has not fully caught up.',
    medianPrice: 579000,
    monthlyRent: 2268,
    priceTrend: '+2.2%',
    trendTone: 'rising',
    daysOnMarket: 31,
    inventoryMonths: 2.4,
    population: '716K',
    costOfLiving: 132,
    chart: [498000, 524000, 541000, 558000, 569000, 579000],
    taxAnnual: 2895,
    insuranceAnnual: 2140,
    stateName: 'Colorado',
  }),
  atlanta: finish({
    label: 'Atlanta, GA',
    summary: 'Illustrative estimate, not a live MLS feed. Atlanta prices have been rising from a lower base, with ownership costs closer to a typical rent than in the coastal cities.',
    medianPrice: 385000,
    monthlyRent: 1840,
    priceTrend: '+2.7%',
    trendTone: 'rising',
    daysOnMarket: 37,
    inventoryMonths: 3.3,
    population: '499K',
    costOfLiving: 101,
    chart: [318000, 336000, 351000, 364000, 376000, 385000],
    taxAnnual: 3465,
    insuranceAnnual: 1860,
    stateName: 'Georgia',
  }),
  phoenix: finish({
    label: 'Phoenix, AZ',
    summary: 'Illustrative estimate, not a live MLS feed. Phoenix has cooled: prices are a bit lower than a year ago and homes are taking longer to sell.',
    medianPrice: 442000,
    monthlyRent: 1685,
    priceTrend: '-1.1%',
    trendTone: 'falling',
    daysOnMarket: 66,
    inventoryMonths: 5.8,
    population: '1.65M',
    costOfLiving: 103,
    chart: [356000, 418000, 471000, 459000, 448000, 442000],
    taxAnnual: 2652,
    insuranceAnnual: 1680,
    stateName: 'Arizona',
  }),
  miami: finish({
    label: 'Miami, FL',
    summary: 'Illustrative estimate, not a live MLS feed. Miami prices keep rising, and high insurance means owning costs more each month than the rent on a similar home.',
    medianPrice: 635000,
    monthlyRent: 2740,
    priceTrend: '+4.1%',
    trendTone: 'rising',
    daysOnMarket: 74,
    inventoryMonths: 6.4,
    population: '456K',
    costOfLiving: 126,
    chart: [492000, 538000, 571000, 598000, 616000, 635000],
    taxAnnual: 5715,
    insuranceAnnual: 5400,
    stateName: 'Florida',
  }),
}

function normalize(raw: string): string {
  return raw.toLowerCase().replace(/\./g, '').replace(/,/g, ' ').replace(/\s+/g, ' ').trim()
}

function isNamedNewYork(key: string): boolean {
  const slug = ALIASES[key] ?? key
  return slug === 'new york' || key === 'new york'
}

function findCity(key: string): CityRow | null {
  const aliased = ALIASES[key] ?? key
  const direct = CITY_BY_SLUG[aliased]
  if (direct) return direct
  for (const city of CITY_LIST) {
    const code = city.state.toLowerCase()
    const stateName = STATE_NAMES[city.state].toLowerCase()
    if (key === `${city.slug} ${code}` || key === `${city.slug} ${stateName}`) return city
    if (aliased === `${city.slug} ${code}` || aliased === `${city.slug} ${stateName}`) return city
  }
  return null
}

function stateFromZip(zip5: string): string | null {
  const prefix = Number(zip5.slice(0, 3))
  if (!Number.isFinite(prefix)) return null
  for (const [start, end, code] of ZIP_RANGES) {
    if (prefix >= start && prefix <= end) return code
  }
  return null
}

function stateInText(key: string): string | null {
  for (const state of STATE_NAME_KEYS) {
    if (key === state.key || key.endsWith(` ${state.key}`)) return state.code
  }
  if (/^[a-z]{2}$/.test(key) && STATE_NAMES[key.toUpperCase()]) return key.toUpperCase()
  const trailing = key.match(/ ([a-z]{2})$/)
  if (trailing && STATE_NAMES[trailing[1].toUpperCase()]) return trailing[1].toUpperCase()
  return null
}

function stateForLoose(raw: string, key: string): string | null {
  const trimmed = raw.trim()
  if (/^\d{5}(?:-\d{4})?$/.test(trimmed)) return stateFromZip(trimmed.slice(0, 5))
  const named = stateInText(key)
  if (named) return named
  const zip = trimmed.match(/\b(\d{5})(?:-\d{4})?\b/)
  if (zip) return stateFromZip(zip[1])
  return null
}

function tidyFreeform(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, ' ')
  if (/^\d{5}(?:-\d{4})?$/.test(trimmed)) return trimmed
  const tokens = trimmed.split(' ')
  return tokens
    .map((token, index) => {
      const isLast = index === tokens.length - 1
      const prev = tokens[index - 1] ?? ''
      const stateSlot = isLast || prev.endsWith(',')
      return token.replace(/[A-Za-z][A-Za-z']*/g, (word) => {
        if (stateSlot && word.length === 2 && STATE_NAMES[word.toUpperCase()]) return word.toUpperCase()
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      })
    })
    .join(' ')
}

function fnv(input: string): number {
  let h = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function unit(hash: number, salt: number): number {
  const mixed = Math.imul(hash ^ Math.imul(salt, 0x9e3779b1), 0x85ebca6b) >>> 0
  return mixed / 4294967296
}

function formatPopulation(count: number): string {
  if (count >= 1000000) return `${(count / 1000000).toFixed(2)}M`
  return `${Math.max(1, Math.round(count / 1000))}K`
}

function hashChart(median: number, trendPct: number, hash: number): number[] {
  const points: number[] = []
  for (let i = 0; i < 5; i += 1) {
    const back = (5 - i) / 5
    const drift = 1 - (trendPct / 100) * 2.4 * back
    const wobble = (unit(hash, 20 + i) - 0.5) * 0.05
    points.push(Math.max(80000, Math.round((median * (drift + wobble)) / 1000) * 1000))
  }
  points.push(median)
  return points
}

function hashSnapshot(hashKey: string, label: string, stateCode: string | null): MarketSnapshot {
  const hash = fnv(hashKey)
  const zipPlace = /^\d{5}(?:-\d{4})?$/.test(hashKey)
  const anchor = stateCode ? STATE_ANCHOR[stateCode] ?? 380000 : 380000
  const spread = 0.74 + unit(hash, 1) * 0.52
  let median = Math.round((anchor * spread) / 1000) * 1000
  median = Math.min(980000, Math.max(165000, median))
  if (median === 435000) median += 14000

  const yieldRate = 0.036 + unit(hash, 2) * 0.038
  let rent = Math.max(900, Math.round((median * yieldRate) / 12))
  if (rent === 2175) rent += 80

  const taxPct = (stateCode ? STATE_TAX[stateCode] ?? 1 : 1) / 100
  let tax = Math.max(400, Math.round(median * taxPct))
  if (tax === 4785) tax += 260
  const insRate = stateCode && HIGH_INSURANCE.has(stateCode) ? 0.0072 : 0.0034
  let insurance = Math.max(800, Math.round((median * insRate * (0.85 + unit(hash, 3) * 0.4)) / 10) * 10)
  if (insurance === 1800) insurance += 140

  let days = 18 + Math.floor(unit(hash, 4) * 68)
  if (days === 52) days = 61
  let inventory = Math.round((1.5 + unit(hash, 5) * 5.8) * 10) / 10
  if (inventory === 4.2) inventory = 3.4

  const colBase = stateCode ? COL_ANCHOR[stateCode] ?? 100 : 100
  let col = Math.round(colBase + (unit(hash, 6) - 0.5) * 16)
  col = Math.min(172, Math.max(84, col))
  if (col === 187) col = 151

  let trend = Math.round((-2.8 + unit(hash, 7) * 8.2) * 10) / 10
  if (trend === 3.8) trend = 2.4
  const trendTone: TrendTone = trend > 0.4 ? 'rising' : trend < -0.4 ? 'falling' : 'flat'
  const priceTrend = `${trend > 0 ? '+' : ''}${trend.toFixed(1)}%`

  const popCount = zipPlace
    ? Math.round(8000 + unit(hash, 8) * 72000)
    : Math.round(45000 + unit(hash, 8) * 1900000)
  let population = formatPopulation(popCount)
  if (population === '8.26M') population = '1.18M'

  const stateName = stateCode ? STATE_NAMES[stateCode] ?? null : null
  const market = marketFromFigures(inventory, days, trendTone)
  return finish({
    label,
    summary: `Illustrative estimate for ${label}, not a live MLS feed. ${market.marketLabel} with a ${trendTone} price trend. These figures are a stable stand-in, not listing-service data.`,
    medianPrice: median,
    monthlyRent: rent,
    priceTrend,
    trendTone,
    daysOnMarket: days,
    inventoryMonths: inventory,
    population,
    costOfLiving: col,
    chart: hashChart(median, trend, hash),
    taxAnnual: tax,
    insuranceAnnual: insurance,
    stateName,
    marketLabel: market.marketLabel,
    marketTone: market.marketTone,
  })
}

export function marketForPlace(place: string | null | undefined): MarketSnapshot {
  const trimmed = (place ?? '').trim()
  const key = normalize(trimmed)
  if (!key || isNamedNewYork(key)) return NEW_YORK

  const city = findCity(key)
  if (city?.authored) return AUTHORED[city.slug]

  const label = city ? `${city.name}, ${city.state}` : tidyFreeform(trimmed)
  const stateCode = city?.state ?? stateForLoose(trimmed, key)
  const hashKey = city?.slug ?? key
  return hashSnapshot(hashKey, label, stateCode)
}

export function rentBuySeed(place: string | null | undefined): {
  label: string
  usingFallback: boolean
  income: number
  debts: number
  savings: number
  score: number
  homePrice: number
  rent: number
} {
  const snapshot = marketForPlace(place)
  const key = normalize(place ?? '')
  return {
    label: snapshot.label,
    usingFallback: key.length === 0 || isNamedNewYork(key),
    income: 96000,
    debts: 450,
    savings: 90000,
    score: 720,
    homePrice: snapshot.medianPrice,
    rent: snapshot.monthlyRent,
  }
}
