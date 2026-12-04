// Glossary terms from Figma "Glossary / Desktop 1440" (1108:6), Dec 2026.

export type Stage = { id: string; label: string; short: string; title: string; intro: string; terms: [string, string][] }

export const GLOSSARY_NOTE = {"title": "Buying or selling in New York? It is an attorney state.", "body": "Here, real estate attorneys draft the contract and run the closing, and the deposit sits in the seller’s attorney’s escrow account. Terms like Escrow Officer and title company apply in title states."}

export const STAGES: Stage[] = [
  {
    "id": "stage-1",
    "label": "Stage 1",
    "short": "1",
    "title": "Get ready · Money and credit",
    "intro": "Before you tour or list, buyers sort out credit and savings, and sellers check their equity and taxes.",
    "terms": [
      [
        "Amortization",
        "A scheduled payoff table spreading principal and interest across your loan term, heavily front-loaded with interest payments in the early years."
      ],
      [
        "APR (Annual Percentage Rate) vs. Note Rate",
        "Note Rate calculates your base monthly payment; APR reflects your total annual borrowing cost including origination fees, discount points, and lender charges."
      ],
      [
        "ARM (Adjustable-Rate Mortgage)",
        "A home loan with a fixed interest rate for an initial timeframe that later adjusts periodically based on market benchmark indexes."
      ],
      [
        "Assessed Value vs. Market Value",
        "Assessed Value is set by local tax assessors to calculate annual property taxes; Market Value is what a willing buyer actually pays on the open market."
      ],
      [
        "Asset Reserves (PITI Reserves)",
        "Liquid savings remaining in a buyer's account after paying the down payment and closing costs, measured in months of total mortgage payments."
      ],
      [
        "Authorized User Status",
        "Being added to another person's credit card account to inherit credit history, though underwriters frequently discount non-relative accounts."
      ],
      [
        "Capital Gains Tax & Section 121 Exemption",
        "Federal tax rules allowing primary homeowners to exclude up to $250k (single) or $500k (married) in home sale profits if living there 2 of the past 5 years."
      ],
      [
        "CC&Rs (Covenants, Conditions, and Restrictions)",
        "Legally binding deed restrictions governing property usage, architectural modifications, paint colors, and rentals, enforced by an HOA."
      ],
      [
        "Conventional Loan",
        "A standard mortgage originated by private lenders following Fannie Mae and Freddie Mac guidelines rather than direct government insurance."
      ],
      [
        "Credit Utilization Ratio",
        "The percentage of total available revolving credit currently being used; keeping balances low before billing dates maximizes your credit score."
      ],
      [
        "Debt-to-Income Ratio (DTI)",
        "A qualifying metric comparing gross monthly pre-tax income against recurring monthly debt payments."
      ],
      [
        "FHA Loan",
        "A government-backed mortgage allowing credit scores down to 580 with 3.5% down, requiring mandatory lifelong mortgage insurance premiums (MIP)."
      ],
      [
        "First-Time Home Buyer (FTHB) Status",
        "A HUD term for anyone who hasn’t owned a primary home in the past 3 years. It can qualify you for down payment grants."
      ],
      [
        "Fixed-Rate Mortgage",
        "A home loan where the interest rate and monthly principal-and-interest payment remain identical for the entire loan term."
      ],
      [
        "Front-End DTI vs. Back-End DTI",
        "Front-End covers strictly housing costs relative to income; Back-End covers housing plus all other recurring monthly debt combined."
      ],
      [
        "Hard Inquiries vs. Soft Inquiries",
        "Soft credit pulls check background credit without score impact; hard pulls occur during formal applications and temporarily lower scores."
      ],
      [
        "Jumbo Loan & Conforming Limits",
        "A non-conforming mortgage exceeding regional FHFA limits, requiring higher credit scores, larger down payments, and stricter cash reserves."
      ],
      [
        "Manual Underwriting",
        "A detailed, hand-evaluated loan review required when automated underwriting software fails to issue an instant approval."
      ],
      [
        "Pre-Listing Inspection",
        "A comprehensive home inspection commissioned and paid for by a seller prior to listing to uncover and repair hidden flaws early."
      ],
      [
        "Seasoned Funds & Gift Letters",
        "Seasoned funds must sit in a bank for 60+ days; unseasoned family contributions require a signed Gift Letter proving no repayment is required."
      ],
      [
        "Student Loan Income-Driven Repayment (IDR) Calculation",
        "Underwriting rules where $0 IDR statements may default to counting 0.5%–1% of the total balance toward monthly DTI without proper documentation."
      ],
      [
        "The 3-Credit-Score Pull (FICO 2, 4, 5)",
        "Lenders pull Equifax, Experian, and TransUnion mortgage scores, qualifying the loan using the middle score."
      ],
      [
        "Trade-Lines",
        "Individual credit accounts appearing on a credit report; lenders typically require at least 3 active trade-lines open for 12+ months."
      ],
      [
        "Unusual Deposits & Bank Statement Scrubbing",
        "Any non-payroll cash deposit exceeding 50% of monthly gross income requiring paper trails and explanation letters during underwriting."
      ],
      [
        "VA Loan & VA Funding Fee",
        "A 0% down payment mortgage for eligible military personnel and veterans with no monthly PMI, requiring an upfront VA Funding Fee."
      ],
      [
        "Verification of Employment (VOE) & 2-Year History Rule",
        "A lender audit requiring 2 consecutive years of continuous employment history in the same line of work."
      ],
      [
        "Zoning Ordinances & Non-Conforming Use",
        "Municipal laws governing property land use and setbacks, where \"legally non-conforming\" status complicates rebuild rights after damage."
      ]
    ]
  },
  {
    "id": "stage-2",
    "label": "Stage 2",
    "short": "1",
    "title": "Get ready · Approval and your team",
    "intro": "Get pre-approved by a lender, or decide how you will list, so your budget or price is real.",
    "terms": [
      [
        "Agent Commission Structure & Procuring Cause",
        "Compensation split between brokerages; Procuring Cause determines which agent initiated the uninterrupted chain of events earning the commission."
      ],
      [
        "Automated Underwriting System (AUS) / DU / LPA",
        "Automated software algorithms used by mortgage lenders to issue initial conditional loan approvals before human underwriter review."
      ],
      [
        "Broker vs. Agent",
        "An Agent works under a supervising firm; a Broker holds advanced licensing to legally own, operate, and manage an independent brokerage."
      ],
      [
        "Buyer’s Agent",
        "A licensed real estate agent bound by legal fiduciary duty to represent the buyer's financial interests throughout a transaction."
      ],
      [
        "Dual Agency vs. Designated Agency",
        "Dual Agency is one agent representing both sides; Designated Agency is two agents from the same firm representing each party independently."
      ],
      [
        "Exclusive Buyer Agent Agreement (EBAA) & Agent Commission Gap",
        "A contract binding a buyer to an agent, where a Commission Gap clause forces the buyer to cover fee shortfalls if the seller pays less than agreed."
      ],
      [
        "Fiduciary Duty",
        "The strict legal obligation requiring an agent to act with complete loyalty, confidentiality, full disclosure, and obedience toward their client."
      ],
      [
        "FSBO (For Sale By Owner)",
        "A property marketed, negotiated, and managed directly by the homeowner without hiring a listing brokerage."
      ],
      [
        "Listing Agent (Seller's Agent)",
        "A licensed agent contracted by a homeowner to market the property, manage showings, coordinate disclosures, and negotiate sale terms."
      ],
      [
        "Listing Agreement (Exclusive Right to Sell)",
        "A legal contract granting a broker the exclusive right to market a home and collect commission upon sale regardless of who finds the buyer."
      ],
      [
        "LTV (Loan-to-Value Ratio) & CLTV (Combined LTV)",
        "LTV measures your main mortgage against appraised value; CLTV measures all combined loans secured by the property against appraised value."
      ],
      [
        "Mortgage Broker vs. Direct Lender",
        "A Mortgage Broker shops rates across multiple wholesale banks; a Direct Lender originates, underwrites, and funds mortgage loans in-house."
      ],
      [
        "Origination Fee",
        "An administrative processing fee charged by a lender to establish a new mortgage loan application, typically 0.5% to 1% of the loan amount."
      ],
      [
        "PITI",
        "The four foundational components of a total monthly housing payment: Principal, Interest, Property Taxes, and Homeowners Insurance."
      ],
      [
        "PMI vs. MIP",
        "PMI is required on Conventional loans with under 20% down and drops automatically at 20% equity; MIP is required on FHA loans for the life of the loan."
      ],
      [
        "Pre-Approval vs. Pre-Qualification",
        "Pre-Qualification is an unverified estimate; Pre-Approval is a verified audit of tax returns, bank statements, and credit by an underwriter."
      ],
      [
        "Rate Lock & Rate Lock Extension Fee",
        "A formal guarantee securing a specific interest rate for a set window, requiring an extension fee if closing is delayed past expiration."
      ],
      [
        "REALTOR®",
        "A licensed real estate agent or broker holding active membership in the National Association of Realtors and subscribing to its code of ethics."
      ],
      [
        "Seller’s Property Disclosure Statement (SPDS)",
        "A mandatory form where a seller legally details known physical defects, material issues, or past repair histories."
      ]
    ]
  },
  {
    "id": "stage-3",
    "label": "Stage 3",
    "short": "2",
    "title": "Find a house",
    "intro": "Touring is the fun part. These terms help you read a listing so you do not overpay or underprice.",
    "terms": [
      [
        "Appurtenance",
        "A permanent legal right, privilege, or physical improvement (like an assigned parking space or easement) that automatically transfers with property ownership."
      ],
      [
        "Built-Up Area / Gross Living Area (GLA) vs. Carpet Area",
        "Gross Living Area measures total above-grade heated residential space from exterior walls; Carpet Area measures strictly net usable interior floor space."
      ],
      [
        "Buyer’s Market vs. Seller’s Market",
        "A Buyer's Market occurs when housing inventory exceeds 6 months of supply; a Seller's Market occurs when supply drops below 3 months."
      ],
      [
        "CDOM (Continuous Days on Market) vs. DOM",
        "DOM tracks days active on the current listing ID; CDOM tracks cumulative total days listed across multiple agency re-listings."
      ],
      [
        "Chattel vs. Fixtures",
        "Chattel represents moveable personal property that leaves with the seller; Fixtures are permanently attached items that legally transfer with the real estate."
      ],
      [
        "CMA (Comparative Market Analysis)",
        "An informal pricing evaluation prepared by an agent analyzing recent nearby sales to help establish list or offer prices."
      ],
      [
        "Comps (Comparable Sales)",
        "Closed sales of similar nearby properties from the past 3 to 6 months used by appraisers and agents to determine fair market value."
      ],
      [
        "HOA Reserve Study & Special Assessment",
        "A Reserve Study audits long-term HOA repair funds; if underfunded, the HOA levies a mandatory lump-sum Special Assessment on owners to fix shared items."
      ],
      [
        "Listing Jargon: \"Charming Fixer-Upper\" / \"Handyman Special\"",
        "Marketing shorthand signaling that a house requires major structural, plumbing, electrical, or cosmetic renovations."
      ],
      [
        "Listing Jargon: \"Cozy\" or \"Quaint\"",
        "Industry shorthand indicating that the home's square footage or room dimensions are exceptionally small or cramped."
      ],
      [
        "Listing Jargon: \"Custom Features\"",
        "Unique or idiosyncratic layout choices made by a past owner that may be difficult or expensive to alter."
      ],
      [
        "Listing Jargon: \"Investor Special\" / \"As-Is\"",
        "A warning that the seller will perform zero repairs or price concessions, often signaling a property that cannot pass standard loan guidelines."
      ],
      [
        "Listing Jargon: \"Motivated Seller\"",
        "A signal that the owner faces tight timelines or financial pressure and may accept below-market offers or closing cost concessions."
      ],
      [
        "Listing Jargon: \"Ready for Your Decorating Touch\"",
        "A description indicating a structurally sound home featuring heavily outdated finishes and interior decor."
      ],
      [
        "Listing Jargon: \"Up-and-Coming Neighborhood\"",
        "A transitional area experiencing growth that currently lacks established amenities or carries higher crime statistics."
      ],
      [
        "Material Defect",
        "A specific physical issue or hazard that significantly lowers a property's market value or poses an unreasonable safety risk to occupants."
      ],
      [
        "MLS (Multiple Listing Service)",
        "The localized digital database managed by real estate brokerages where property listings and commission offers are published."
      ],
      [
        "Patent Defects vs. Latent Defects",
        "Patent defects are obvious flaws visible during a walk-through; Latent defects are hidden structural or mechanical issues not discoverable by visual inspection."
      ],
      [
        "Pocket Listing / Off-Market Listing / Coming Soon",
        "A property offered for sale privately outside the public MLS through broker networks or word-of-mouth."
      ],
      [
        "Unpermitted Work / Non-Permitted Structure",
        "Property additions or alterations completed without municipal permits, which are often excluded from bank appraisal square footage."
      ]
    ]
  },
  {
    "id": "stage-4",
    "label": "Stage 4",
    "short": "3",
    "title": "Make an offer",
    "intro": "An offer starts the legal negotiation: price, credits, deadlines and your deposit.",
    "terms": [
      [
        "Acceptance (Mutual Execution)",
        "Signing all contract terms without modification, creating a legally binding agreement once delivered back to the initiating party."
      ],
      [
        "Appraisal Gap Guarantee",
        "A contractual commitment where a buyer promises out-of-pocket cash to cover shortfalls if the appraisal comes in below contract price."
      ],
      [
        "As-Is Clause",
        "A contract provision stating the seller will not perform physical repairs or grant credits, while the buyer retains inspection rights to cancel."
      ],
      [
        "Assignment / Assignment of Contract",
        "A legal clause allowing an original contract buyer to transfer their purchasing rights and obligations to a secondary buyer prior to closing."
      ],
      [
        "Attorney State vs. Title State",
        "Title States use escrow/title companies to settle transactions; Attorney States legally require real estate attorneys to draft contracts and handle closing."
      ],
      [
        "Backup Offer",
        "A secondary accepted purchase contract that automatically becomes the primary deal if the initial contract collapses."
      ],
      [
        "Blind Offer",
        "A purchase bid submitted by a buyer without physically touring the property or ground site beforehand."
      ],
      [
        "Cash Offer & Proof of Funds (POF)",
        "An offer made without mortgage contingencies, supported by bank statements (POF) proving liquid capital for the full purchase price."
      ],
      [
        "Counteroffer",
        "A formal response rejecting an initial offer and proposing revised pricing, terms, or timelines."
      ],
      [
        "Discount Points",
        "Upfront fees paid directly to a lender at closing (1 point = 1% of loan amount) in exchange for a permanently lower interest rate."
      ],
      [
        "Due Diligence Fee / Option Period Fee",
        "A non-refundable fee paid directly to the seller in specific states for an exclusive window of time to inspect and cancel for any reason."
      ],
      [
        "Earnest Money Deposit (EMD) / Good Faith Deposit",
        "A cash deposit (typically 1%–3%) held in escrow to prove commitment, credited directly toward down payment and closing costs."
      ],
      [
        "Escalation Clause & Cap",
        "An offer addendum stating your bid will automatically beat higher competing offers by a set increment up to a specified maximum ceiling."
      ],
      [
        "Kick-Out Clause (72-Hour Kick-Out)",
        "A clause allowing a seller with a contingent contract to keep marketing, giving the primary buyer 72 hours to drop contingencies or step aside."
      ],
      [
        "Purchase and Sale Agreement (PSA)",
        "The primary legally binding contract outlining final price, deadlines, financing terms, contingencies, and closing conditions."
      ],
      [
        "Rate Buydown (2-1 Temporary vs. Permanent)",
        "Paying upfront cash to lower interest rates; permanent buydowns last 30 years, while 2-1 buydowns lower rates by 2% in year one and 1% in year two."
      ],
      [
        "Seller Concessions (Seller Credit)",
        "Closing costs paid by the seller out of sale proceeds to help cover buyer processing fees, subject to loan limits."
      ],
      [
        "Waiving Contingencies",
        "Intentionally eliminating contractual safety clauses to make an offer more attractive, putting your Earnest Money Deposit at total risk if the deal fails."
      ]
    ]
  },
  {
    "id": "stage-5",
    "label": "Stages 5 and 6",
    "short": "4–5",
    "title": "Under contract and loan",
    "intro": "The 30 to 45 days when the lender, inspector, title search and appraisal do their work.",
    "terms": [
      [
        "Abstract of Title",
        "A complete historical written summary of public records tracking all past deeds, transfers, legal actions, and owners tied to a parcel of land."
      ],
      [
        "Alienation Clause (Due-on-Sale Clause)",
        "A mortgage provision requiring the entire outstanding loan balance to be paid off immediately if property ownership is transferred or sold."
      ],
      [
        "Appraisal & Low Appraisal",
        "An independent property valuation conducted for the lender; an appraisal below the contract price creates a low appraisal gap."
      ],
      [
        "Appraisal Gap",
        "The shortfall created when a bank's appraisal rates property value below the agreed contract price, requiring extra cash, seller price cuts, or cancellation."
      ],
      [
        "Clear to Close (CTC)",
        "The final underwriter approval confirming all loan conditions have been satisfied and legal documents are cleared for settlement."
      ],
      [
        "CLUE Report (Comprehensive Loss Underwriting Exchange)",
        "An insurance database report tracking a home's 7-year insurance claim history to reveal past water, fire, or liability issues."
      ],
      [
        "Cloud on Title",
        "Any unresolved legal claim, unpaid lien, boundary dispute, or missing owner signature that prevents a clean title transfer and title insurance issuance."
      ],
      [
        "Contingency (Inspection, Appraisal, Financing, Home Sale)",
        "Contractual safety clauses granting specific deadlines to verify property conditions or walk away with your deposit refunded."
      ],
      [
        "Deed Restriction",
        "A permanent legal clause embedded within a property deed limiting future usage, building height, or architectural modifications."
      ],
      [
        "Demand to Close / Notice to Perform",
        "A formal legal notice requiring a party to fulfill an overdue contract condition within 24–48 hours or face default."
      ],
      [
        "Encroachment",
        "A physical violation where a neighboring structure, fence, or driveway extends illegally across a surveyed boundary line."
      ],
      [
        "Encumbrance",
        "Any external liability, mortgage, unpaid lien, or easement attached to real property that limits its clean transfer or value."
      ],
      [
        "Escrow & Escrow Officer",
        "Escrow is a neutral holding account retaining transactional funds and documents; an Escrow Officer coordinates closing requirements among all parties."
      ],
      [
        "Lien (Mechanic’s Lien, Tax Lien, Judgment)",
        "A formal financial claim filed against property to secure payment of an unpaid debt (e.g., contractor Mechanic's Liens or Tax Liens)."
      ],
      [
        "Loan Underwriting & The Underwriting Freeze",
        "Underwriting is the exhaustive financial audit of the borrower; the \"Freeze\" prohibits pulling credit, changing jobs, or buying large items before closing."
      ],
      [
        "Marketable Title",
        "Ownership status free from severe liens or legal clouds, allowing a title insurance company to safely issue a policy."
      ],
      [
        "Pending vs. Active Option / Under Contract",
        "\"Under Contract\" or \"Active Option\" indicates an offer is accepted but contingencies remain; \"Pending\" means all contingencies are cleared for settlement."
      ],
      [
        "Post-Closing Occupancy Agreement (Rent-Back Agreement)",
        "A formal lease allowing the seller to remain living in the home as a tenant for a short window after closing."
      ],
      [
        "Principal",
        "The remaining sum of money borrowed on a mortgage balance, excluding accrued interest charges."
      ],
      [
        "Sewer Scope Inspection",
        "A specialized camera inspection run through the main lateral sewer pipe to detect hidden collapses, tree root intrusions, or offset joints."
      ],
      [
        "Short Sale",
        "A distressed transaction where a lender agrees to accept a sale payoff lower than the seller's outstanding mortgage balance to avoid foreclosure."
      ],
      [
        "Title Search, Chain of Title, Liens & Easements",
        "A Title Search examines historical public records (Chain of Title) to confirm seller ownership, unpaid debts (Liens), and legal access rights (Easements)."
      ]
    ]
  },
  {
    "id": "stage-6",
    "label": "Stage 7",
    "short": "6",
    "title": "Closing day",
    "intro": "Review the final numbers, wire your funds, sign the deed and get your keys.",
    "terms": [
      [
        "Cash to Close (C2C)",
        "The exact final dollar amount a buyer must wire on closing day: Down Payment + Closing Costs + Prepaids - EMD - Seller Credits."
      ],
      [
        "Closing (Settlement)",
        "The final event where settlement paperwork is signed, funds are disbursed, deeds are recorded, and property ownership officially transfers."
      ],
      [
        "Closing Costs",
        "Administrative, legal, title, and lender processing fees (typically 2% to 5% of the total loan amount) required to finalize a purchase."
      ],
      [
        "Closing Disclosure (CD) & TRID 3-Day Rule",
        "A mandatory 5-page form detailing final loan terms and itemized costs, required by federal law to be delivered at least 3 business days before closing."
      ],
      [
        "Deed (Warranty, Special Warranty, Quitclaim)",
        "The physical ownership transfer instrument; Warranty Deeds offer full historical title protection, Special Warranty covers the seller's tenure only, and Quitclaim transfers interest without guarantees."
      ],
      [
        "Down Payment",
        "The upfront portion of the home purchase price paid in liquid cash at settlement, establishing starting baseline equity."
      ],
      [
        "Dry Closing vs. Wet Closing",
        "In a Wet Closing, funds disburse and keys hand over immediately upon signing; in a Dry Closing, funding and key handover are delayed to the next business day."
      ],
      [
        "Equity",
        "The net financial difference between the current fair market value of a property and the total remaining mortgage balances owed against it."
      ],
      [
        "Final Walk-Through",
        "An inspection conducted 24 to 48 hours before closing allowing the buyer to verify that agreed repairs were completed and the property remains in sound condition."
      ],
      [
        "Form 1099-S",
        "The official IRS tax form filed by settlement agents reporting a seller's gross proceeds realized from a real estate transaction."
      ],
      [
        "Prorations (Tax & HOA Prorations)",
        "The daily prorated division of ongoing property expenses calculated so the seller pays for their exact days of ownership and the buyer takes over on closing day."
      ],
      [
        "Recording Fees & Transfer Taxes",
        "Government charges assessed by county recorders and state taxing authorities to officially record the transfer deed and mortgage in public records."
      ],
      [
        "Seller Net Sheet",
        "An itemized financial statement prepared by a title officer or agent showing a seller's estimated net cash proceeds after deducting mortgage payoffs, commissions, and fees."
      ],
      [
        "Title",
        "The abstract legal concept representing true ownership rights and lawful authority to possess real property."
      ],
      [
        "Title Insurance (Lender’s Policy vs. Owner’s Policy)",
        "Insurance protecting against undiscovered historical title flaws; Lender's Policies are mandatory (protecting the bank), while Owner's Policies are optional (protecting buyer equity)."
      ],
      [
        "TRID (TILA-RESPA Integrated Disclosure) & Loan Estimate (LE)",
        "Federal regulations requiring mortgage lenders to provide a standardized Loan Estimate within 3 business days of loan application."
      ],
      [
        "Wire Fraud Verification",
        "Mandatory safety procedures requiring buyers to call their title company using an independently verified contact information to verbally confirm bank routing details before wiring cash."
      ]
    ]
  },
  {
    "id": "stage-7",
    "label": "Stage 8",
    "short": "7",
    "title": "Get the keys and beyond",
    "intro": "After closing: tax filings, paperwork and setting up your home.",
    "terms": [
      [
        "1031 Exchange (Like-Kind Exchange)",
        "A tax strategy allowing real estate investors to defer capital gains taxes by reinvesting sale proceeds into a replacement property within strict 45-day and 180-day deadlines."
      ],
      [
        "Capital Improvement Tracking",
        "Keeping itemized receipts for permanent property upgrades to increase your cost basis, reducing capital gains taxes when you eventually sell."
      ],
      [
        "Escrow Shortage & Escrow Catch-Up",
        "A deficit in your lender escrow account caused by rising local taxes or insurance, resulting in an extra bill and a temporary monthly mortgage payment increase."
      ],
      [
        "Foreclosure",
        "The legal process where a mortgage lender seizes and auctions collateral real estate because a borrower defaulted on monthly loan payments."
      ],
      [
        "Home Warranty (and Coverage Gaps)",
        "An optional service contract covering home system repairs, though coverage gaps, service call fees, and exclusions often make emergency savings a better alternative."
      ],
      [
        "Homestead Exemption",
        "A legal tax filing submitted directly to a county tax assessor that lowers your primary home's taxable value and protects equity against certain judgment creditors."
      ],
      [
        "Property Deed Mail Scams",
        "Deceptive solicitations demanding $80–$200 for \"certified copies\" of your grant deed; ignore these, as official recorded deeds can be retrieved directly from the county clerk for a nominal fee."
      ],
      [
        "Supplemental Tax Bill (Reassessment Shock)",
        "A second property tax bill sent months after closing adjusting taxes from the seller's old tax baseline up to your new purchase price baseline."
      ],
      [
        "Utility Account Transfer & Activation Deposits",
        "Administrative setup fees and security deposits required by local utility providers to establish service accounts in your name upon taking possession."
      ]
    ]
  }
]
