import type { Post } from './posts'

// Article text, copied from the Figma blog frames. `from` numbers a list, starting at that number.
export type Block =
  | { p: string }
  | { h2: string }
  | { tip: string }
  | { link: string; to: string }
  | { photo: string; alt: string }
  | { shot: string; alt: string; caption: string }
  | { luna: [question: string, answer: string] }
  | { points: [title: string, body: string][]; from?: number }

export const POST_BODIES: Record<Post['id'], Block[]> = {
  costs: [
    { p: 'Saving up a down payment feels like climbing a mountain. So it’s a pretty rough feeling when you finally hit your goal, start looking at real numbers, and realize the down payment is only part of the cash you need to get the keys.' },
    { p: 'Most mortgage calculators online make buying look cleaner than it is, they show you a nice, tidy principal-and-interest payment and quietly leave out the bills that actually blindside first-time buyers. Nobody wants to drain their checking account on closing day only to get hit with a surprise $3,000 expense three weeks later. Here is what buying a house actually costs in real life, from the day your offer gets accepted through your first year living there.' },
    { h2: '1. The Out-of-Pocket Cash You Pay Before Closing Day' },
    { p: 'Before you ever sit down to sign final papers, you’ll write a few checks out of pocket, and some of them aren’t refundable depending on the situation:' },
    { points: [
      ['Earnest money deposit (typically 1%–2% of the price)', 'This isn’t an extra fee, it gets credited toward your down payment and closing costs at the finish line, but you usually have to wire it within a few days of getting your offer accepted, so the cash has to be liquid early.'],
      ['Home inspection ($300–$1,500+, often more with add-ons)', 'A standard inspection is just the baseline. If the house is older or has trees near the sewer line, adding a sewer scope, radon test, termite check, or land survey can easily push this toward $800–$1,200.'],
      ['Appraisal fee ($400–$1,000)', 'Your lender orders this to confirm the house is worth what you agreed to pay.'],
    ] },
    { h2: '2. Closing Costs and Prepaids (The Big Check at the Table)' },
    { p: 'When people say "closing costs," they usually mean the 2% to 5% of your loan amount due on closing day, on a $400,000 mortgage, that’s roughly $8,000 to $20,000 on top of your down payment.' },
    { p: 'What catches most first-time buyers off guard isn’t just lender fees, title insurance, attorney or settlement fees, and state transfer taxes. It’s prepaids. Lenders typically make you pay your entire first year of homeowners insurance upfront, plus prepaid daily interest and a few months of property taxes to seed your escrow account. It’s your money going toward future bills, sure, but it still has to leave your bank account on closing day.' },
    { p: 'throuly Scout is a great alternative if you’d like to take a more self-directed path, giving you the tools to guide your purchase so you can ask the seller to put money that might otherwise cover commission toward your closing costs instead. Just keep in mind that seller credits are always negotiable and capped by your loan type.' },
    { photo: 'costs-table', alt: '' },
    { h2: '3. The Monthly Bills That Quietly Creep Up' },
    { p: 'Even if you lock in a 30-year fixed-rate mortgage, your monthly payment isn’t totally frozen, only the principal and interest are. A few things routinely push real monthly costs higher than buyers expect:' },
    { points: [
      ['The Year-1 property tax jump', 'This is easily one of the nastiest surprises for new homeowners. Listing sites usually show what the previous owner paid, and if they lived there for 15 years under a local tax cap, their bill was artificially low. Once you buy at today’s price, the county often reassesses the home to your purchase price. When your lender catches up, your escrow account comes up short, and your monthly payment jumps to cover both the higher tax and the shortfall from the year before.'],
      ['Homeowners insurance renewals', 'Insurance rates have been climbing fast, especially anywhere near wildfire, hail, or storm zones, plenty of buyers see a $500 to $1,000 jump on their very first renewal.'],
      ['Utilities you didn’t pay as a renter', 'Apartments often roll water, sewer, or trash pickup into the rent. In a house, those show up as separate bills, and heating or cooling a bigger space can easily add $300 to $400 a month compared to what you paid while renting.'],
      ['PMI and HOA dues', 'Put down less than 20% on a conventional loan and you’ll pay private mortgage insurance (often $150–$475/month until you build enough equity), while FHA loans carry mortgage insurance for most or all of the loan’s life. If there’s an HOA, remember those dues can rise too.'],
    ] },
    { h2: '4. Death by a Thousand $200 Hardware Store Runs' },
    { p: 'Everyone budgets mentally for a broken furnace or a leaky roof. What actually wrecks most first-year budgets is the endless pile of $50-to-$500 stuff you never needed when you rented:' },
    { points: [
      ['Window coverings', 'Previous owners often take their curtains when they leave. Buying blinds or rods for a whole house, especially big windows, adds up shockingly fast.'],
      ['Basic house and yard gear', 'Changing all the exterior locks on day one, fresh smoke-detector batteries, trash cans, a lawn mower, a snow shovel, hoses, ladders, a decent drill, cleaning supplies, and paint.'],
      ['The "Month 2" appliance betrayal', 'Houses have a funny habit of holding together for a two-hour inspection, only for a 15-year-old dishwasher to leak or a sink trap to give out once you actually start using it every day.'],
    ] },
    { p: 'You don’t need to buy all of this in week one, plenty of homeowners live with lawn chairs in the living room for a few months and survive just fine. The key is leaving yourself a real cash cushion after closing so a bad water heater or a trip to the hardware store doesn’t go straight onto a credit card.' },
    { h2: 'How to See Your Real Numbers Before You Fall in Love With a House' },
    { p: 'Before you start touring places, or letting a listing’s bare mortgage estimate trick you into stretching too thin, run the full math on a real target price.' },
    { p: 'Check your readiness with throuly Home Readiness Calculator. Instead of giving you a vague national guess, it lets you test Conventional, FHA, VA, and USDA loans side by side and lays out your true cash-to-close and monthly payment line by line, including local property taxes, PMI, homeowners insurance, HOA dues, and state-specific closing fees. Better yet, every field has a manual override, so if you get a real insurance quote or check the county assessor’s website to estimate your post-sale tax bill, you can drop those exact numbers straight in and see if the payment still feels comfortable.' },
    { shot: 'afford', alt: 'A budget of $620,000, with the monthly cost, debt-to-income and cash to close checked', caption: 'What you can afford, line by line' },
    { p: 'Buying a house shouldn’t feel like a financial ambush. When you plan for closing costs, tax resets, utilities, and a buffer for those inevitable first-year fixes upfront, you stop guessing, and you actually get to enjoy moving in.' },
  ],
  repairs: [
    { p: 'Let’s be honest: prepping your house for a sale is weirdly stressful. You can spend months and tens of thousands of dollars making your place look amazing, only for someone to walk through for twenty minutes with a clipboard and barely blink at it.' },
    { p: 'Here’s the catch nobody tells you upfront: buyers fall in love with vibes, but appraisers grade on a strict math sheet. They’re looking at recent neighborhood sales ("comps"), square footage, and overall condition, not your taste in smart thermostats. Fixing up a house is already expensive and stressful enough, so before you spend a dime, here’s what actually moves the needle on an appraisal, and what’s better left alone.' },
    { h2: '10 Fixes That Actually Raise Your Appraisal' },
    { from: 1, points: [
      ['Add livable square footage.', 'Nothing moves an appraisal faster than more usable space. Finishing a basement, converting an attic, or closing in a screened porch literally changes the price-per-square-foot math the appraiser starts from.'],
      ['Add a bathroom (or even a half-bath).', 'Going from one bath to two, or carving a main-floor powder room out of an oversized closet, bumps your home into a completely different comp bracket.'],
      ['Do a minor kitchen refresh, not a full gut.', 'You don’t need a six-figure remodel to get a better condition grade. Freshly painted cabinets, new hardware, modern lighting, and stone countertops do almost all the heavy lifting for a fraction of the price.'],
      ['Freshen up dated bathrooms.', 'Swapping an old vanity, updating light fixtures, putting in a modern toilet, or re-glazing a chipped tub keeps a tired bathroom from dragging down your whole house’s score.'],
      ['Replace the old door.', 'It sounds boring, right? Yet upgrading a dented or basic door to a clean, insulated steel or carriage-style model is one of the rare projects that regularly pays back more than it costs.'],
      ['Knock out the nagging little fixes.', 'Patching drywall dings, fixing leaky faucets, replacing cracked panes, or adjusting sticking doors won’t magically add bonus value, but ignoring them will definitely hurt you. Visible neglect pushes appraisers straight to the bottom of your comp range.'],
      ['Replace an aging roof.', 'A brand-new roof won’t shoot your valuation into the stratosphere, but a worn-out one will sink it fast. Replacing it lowers your home’s "effective age" on the appraisal form and protects your overall condition grade. It’s also a relief for buyers, nobody wants to drain their savings at closing only to get hit with a huge replacement bill or an insurance headache a year later.'],
    ] },
    { photo: 'repairs-2', alt: '' },
    { from: 8, points: [
      ['An upgraded core system.', 'A newer HVAC system, water heater, electrical panel, or better windows and insulation tell an appraiser the house is solid under the hood, and in 2027, energy-efficient upgrades carry real weight.'],
      ['Fix the cheap safety stuff.', 'Deals can get held up over $100 fixes way more often than people think. Appraisers may call out missing stair handrails, missing smoke or carbon monoxide detectors, and peeling exterior paint on window trim or a backyard shed.'],
      ['Deep clean, declutter, and tidy up the yard.', 'Appraisers are still human. A spotless house with a freshly mowed lawn, trimmed hedges, and a clean front walkway feels bigger and better cared for the second they pull up, and it is easily the cheapest win on this list.'],
    ] },
    { tip: 'Never assume an appraiser will notice your new HVAC or updated plumbing during a quick walkthrough. Take a minute to walk them through the highlights in person. Point out the repairs and upgrades you’ve made, when you did them, and the quality of each update. You’re doing their homework for them so nothing gets missed.' },
  ],
  projects: [
    { p: 'Here is the annoying catch nobody tells you before you swing a sledgehammer: getting buyers to love a feature during a walkthrough is one thing, and getting an appraiser to give you dollar-for-dollar credit for it is another. People will happily ooh and aah over a dream backyard or a custom closet someone else paid for. The appraiser walking behind them with a clipboard? Usually less impressed.' },
    { p: 'If you are doing any of these projects because you genuinely want to enjoy them and plan to stay put for years, go for it. Just don’t count on the appraisal to pay you back when it is time to sell or refinance.' },
    { from: 1, points: [
      ['Swimming pools.', 'People love the idea of a backyard pool during a hot July open house. On paper, though, an in-ground pool that costs $50,000 to $100,000 to build rarely pays back close to what you put in, with typical ROI landing anywhere from 5% to 56% depending on where you live. Unless every other house in your Sun Belt neighborhood already has one, plenty of appraisers (and buyers, especially in cooler climates) treat a pool as a costly nice-to-have rather than a major value booster.'],
      ['Overbuilding for your block.', 'Buyers will gladly fall for imported marble and a restaurant-grade range, right up until the appraisal hits a wall. Appraisers cannot ignore the ceiling set by recent comparable sales nearby. If the priciest similar home on your block sold for $400,000, spending $80,000 on a dream kitchen is not going to magically push your appraisal to $480,000.'],
      ['Sacrificing bedrooms or garages.', 'Turning a fourth bedroom into a massive walk-in closet or converting your garage into a home gym looks awesome during a showing, especially to the right buyer. On the appraisal sheet, though, it actively hurts your math. Drop from four bedrooms to three, and you are suddenly stacked up against three-bedroom comps, no matter how amazing that closet is.'],
    ] },
    { photo: 'projects-2', alt: '' },
    { from: 4, points: [
      ['Solar panels (especially leased or financed ones).', 'Buyers love lower electric bills, and plenty of homeowners assume a typical $25,000 solar setup will pay for itself on appraisal day. Under Fannie Mae rules, though, leased panels and power purchase agreements are treated as personal property and cannot be included in your home’s appraised value, and separately financed systems treated as personal property or loan collateral run into the same wall. A lease can also complicate a buyer’s loan approval if the monthly payment counts against their debt-to-income ratio, which is why plenty of buyers hesitate to take over someone else’s contract. Even when you own the panels outright, appraisers can only give credit if local sales prove buyers actually pay extra for solar, which often works out to a fraction of what you spent, or nothing at all in some markets.'],
      ['Built-in tech and custom audio.', 'Integrated surround sound, server racks, and complex smart-home setups make a walkthrough feel slick. The problem is that tech ages fast and is not a core structural system like a roof or plumbing. Buyers might think it is a cool bonus, yet appraisers generally put its value at zero.'],
    ] },
    { p: 'That does not mean your house has to feel like a bland beige box. Spend money on the stuff you actually want to live with, just be honest about whether it is a lifestyle upgrade or a financial return. When appraisal day rolls around, usable space, solid mechanics, and a clean, well-kept home will always beat pricey ‘nice-to-have’ upgrades.' },
  ],
  scout: [
    { p: 'Buying your first home is exciting, and honestly, a little overwhelming. Most people just want to poke around, see what they can actually afford, and figure out how all of this works without getting hit with spam calls or sales pressure the second they click a listing.' },
    { p: 'That’s why we built throuly Scout. It’s a private, all-in-one space that takes you from your very first search all the way to closing day. Your personal info stays yours and is never sold to anyone, so whether you’re just testing the waters or ready to tour houses, you can run real numbers and move at your own pace.' },
    { shot: 'search', alt: 'Home search on throuly Scout, with homes that fit a pre-approval', caption: 'Home search on throuly Scout' },
    { link: 'Get Started on throuly Scout', to: '/signup?role=buy' },
    { h2: 'Step 1: Run Your Numbers' },
    { p: 'Figuring out what a house will actually cost every month is usually the most frustrating part of house hunting, nobody wants to do property tax and HOA math over and over again for every single house they click on.' },
    { p: 'Before you start falling for listings, run your numbers first with the Home Readiness Calculator so you know your comfort zone upfront. To take the guesswork out of your budget, you get three simple calculators with line-by-line numbers you can tweak yourself:' },
    { points: [
      ['Home Readiness Calculator', 'See what comfortably fits your budget, with local property taxes, PMI, insurance, HOA dues, and state closing fees already factored in.'],
      ['Rent vs. Buy Calculator', 'Stack what you pay in rent today against the true net cost of owning.'],
      ['Market Analyzer', 'Plug in any U.S. address, ZIP code, or city to check local affordability, neighborhood trends, and long-term value.'],
    ] },
    { h2: 'Step 2: Browse Listings' },
    { p: 'Once you have that baseline, you can browse homes on throuly Scout, get instant price-drop alerts, and line up your favorites side by side to see the real monthly cost in one view.' },
    { shot: 'afford', alt: 'A budget of $620,000, with the monthly cost, debt-to-income and cash to close checked', caption: 'What you can afford, line by line' },
    { h2: 'Step 3: Connect With Experts and Prepare Your Offer' },
    { p: 'Once you find a house you are interested in, things get real pretty fast, and you get to decide how hands-on you want to be:' },
    { points: [
      ['Stay Self-Directed With On-Demand Advisory', 'Prefer running the show yourself? Handle your search and outreach on your own, and book a quick session with a licensed local pro only when you want expert input on pricing, negotiation, or contract details.'],
      ['Work With a Full-Representation Agent', 'Want a dedicated partner in your corner from the first tour to closing day? Match with a vetted local agent to handle showings, write and submit your offer, and negotiate for you, with fees laid out clearly upfront.'],
      ['Private Messaging', 'Ask sellers questions inside a protected inbox that keeps your personal phone number and email private until you decide to share them.'],
    ] },
    { h2: 'Step 4: Go From Offer to Keys in One Unified Workspace' },
    { p: 'Getting your offer accepted feels amazing, right up until the deadlines, paperwork, and scattered email chains start piling up. Instead of hunting through your inbox for an inspection report at 9 PM, throuly Scout keeps you, the seller, and your agent completely in sync in one hub:' },
    { points: [
      ['Interactive Milestone Tracker', 'A visual, step-by-step checklist covering earnest money, inspections, appraisals, loan underwriting, and title clearance so you always know what’s done and what’s next.'],
      ['Encrypted Document Vault', 'Keep disclosures, HOA rules, inspection reports, and signed contracts organized in one secure spot.'],
      ['Centralized Deal Communication', 'Track every update, file, and message with your agent in one place all the way to closing day.'],
    ] },
    { shot: 'vault', alt: 'Deal documents in the vault, shared only with verified buyers', caption: 'Every file for the deal in one vault' },
    { h2: 'Built-In Support for Buyers: Luna AI' },
    { p: 'Nobody grows up knowing what "escrow," "closing disclosures," or "inspection contingencies" actually mean, and trying to Google them at midnight usually just makes things more confusing. We built simple help right into your workspace:' },
    { points: [
      ['Ask Luna AI Anything', 'Stuck on weird real estate jargon or a line item you don’t recognize? Chat with Luna AI anytime for a clear breakdown of what it means and what happens next.'],
      ['Guides & Resources', 'Short, easy-to-read checklists and guides covering every stage, from saving for a down payment to getting ready for closing day.'],
    ] },
    { luna: ['What does escrow mean?', 'A neutral third party holds the money and documents until the sale closes.'] },
    { p: 'Buying your first home is a huge milestone, not a test you’re supposed to pass by yourself. With private browsing, honest numbers, flexible expert support, Luna AI on standby, and one organized closing workspace, throuly Scout gives you everything you need to go from "just looking" to holding the keys.' },
  ],
  list: [
    { p: 'Selling a house comes with a weird mix of stress right out of the gate. You’re trying to figure out what your place is actually worth, get it in front of real buyers without leaving money on the table or overpaying an agent, and keep track of offers, disclosures, and deadlines once things start moving fast.' },
    { p: 'throuly List puts all of that into one private workspace, from early listing prep to signing the final closing papers. You get to sell on your own terms and move only when you’re ready, without agents calling while you’re still weighing your options. Everything you need to price your home, field buyer interest, and close the sale is right there whenever you decide to make a move.' },
    { shot: 'listing', alt: 'The seller dashboard, with the listing, its views and its offers', caption: 'Your listing, views and offers on throuly List' },
    { link: 'Get Started on throuly List', to: '/signup?role=sell' },
    { h2: 'Step 1: Price Your Home, Prep Your Listing, and Go Live' },
    { p: 'Picking an asking price feels high-stakes because it is, price too high and your house sits; price too low and you leave real money on the table. throuly List gives you straightforward local data and tools so you aren’t just guessing:' },
    { points: [
      ['Market Analyzer & Neighborhood Comps', 'Plug in your address or ZIP code to check recent nearby sales, pricing trends, and what local buyers can actually afford before locking in your number.'],
      ['Home Prep & Listing Hub', 'Work through simple repair and staging checklists to get photo-ready, build your listing with clean templates, and publish straight to the MLS so buyers see your home everywhere they already search.'],
      ['Live Demand Analytics', 'Once you’re live, watch real-time views, saves, and buyer engagement in one dashboard so you can see how the market is reacting week by week.'],
    ] },
    { shot: 'market', alt: 'Median price $545,000, 21 days on market and a price trend of +2.1%', caption: 'Local prices, speed and trend' },
    { h2: 'Step 2: Screen Buyer Inquiries and Match With Experts' },
    { p: 'Once your listing goes up, the messages start coming in, and not everyone asking questions is ready to buy. throuly List shields your personal info and lets you decide how hands-on you want to be:' },
    { points: [
      ['Filtered Buyer Messaging', 'Answer questions and weed out casual browsers inside a protected inbox. No surprise calls or flooded inbox, and you decide who actually gets your contact info.'],
      ['Stay Self-Directed With On-Demand Advisory', 'Prefer running your own showings and handling the sale yourself? Stay independent and book a quick session with a licensed local pro only when you want expert input on a price adjustment, negotiation strategy, or contract fine print.'],
      ['Work With a Full-Representation Agent', 'Want someone handling the day-to-day workload? Match with a vetted local agent through throuly Compass to manage marketing, buyer tours, negotiations, and paperwork for you, with fees laid out upfront.'],
    ] },
    { shot: 'messages', alt: 'A buyer asking to see the home on Saturday, and the seller replying', caption: 'Buyer questions stay inside throuly' },
    { h2: 'Step 3: Compare Offers by Net Proceeds and Track Offers to Closing' },
    { p: 'Here’s something a lot of sellers learn the hard way: the highest offer on paper isn’t always the best one. Contingencies, closing timelines, and requests for seller credits all change what actually lands in your bank account. When bids arrive, throuly List pulls your numbers, files, and deadlines into one shared workspace:' },
    { shot: 'offers', alt: 'Two offers side by side: $598,000 and $605,000, with terms and closing dates', caption: 'Two offers, side by side' },
    { points: [
      ['Side-by-Side Offer Comparison', 'Stack competing offers in one view to compare purchase prices, contingencies, target closing dates, and your estimated net proceeds automatically.'],
      ['Interactive Milestone Tracker', 'Follow a visual roadmap covering earnest money, buyer inspections, appraisals, loan underwriting, and title clearance so you, the buyer, and your agent stay aligned every step of the way.'],
      ['Encrypted Document Vault', 'Store seller disclosures, HOA rules, inspection reports, and signed contracts in one secure spot instead of digging through old email threads.'],
      ['Sell-to-Buy Coordination', 'Selling your current place while buying your next one? Sync both timelines in one view so your contingency windows and closing dates actually line up.'],
    ] },
    { h2: 'Built-In Support for Sellers' },
    { p: 'Unless you sell houses for a living, paperwork like seller disclosures, inspection responses, and settlement statements can feel like another language. You shouldn’t have to decode it alone:' },
    { points: [
      ['Ask Luna AI Anything', 'Reviewing paperwork late at night and hit a term that makes no sense? Chat with Luna AI anytime to translate real estate jargon, understand disclosure rules, or check what comes next.'],
      ['Guides & Checklists', 'Short, step-by-step checklists covering everything from pre-listing repairs and photo prep to getting ready for closing day.'],
    ] },
    { luna: ['What are net proceeds?', 'The money you keep from the sale after your loan payoff, taxes and closing costs are paid.'] },
    { h2: 'Protection Against Unauthorized Sales' },
    { p: 'Even if you aren’t planning to list anytime soon, you shouldn’t have to worry about someone trying to sell your home behind your back. throuly List is designed to help protect homeowners from unauthorized sales, especially if your house is already paid off. It’s extra peace of mind that your home stays yours until you’re actually ready to move.' },
    { p: 'Getting your home on the market shouldn’t mean giving up your privacy or losing track of your own sale. With protected buyer messaging, clear net-proceeds math, flexible access to local pros, Luna AI whenever you get stuck, and one organized closing workspace, throuly List keeps you in full view from listing day to final signature.' },
  ],
}
