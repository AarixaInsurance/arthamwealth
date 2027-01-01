export const BRAND = {
  name: 'Artham Wealth',
  holderName: 'Barendra Narayan Karmakar',
  arn: 'ARN-99986',
  euin: 'E120107',
  tagline: 'Charting Wealth. Securing Legacies.',
  logo: '/artham-logo.png',
  mark: '/artham-mark.png',
  phone: '+91 98044 21440',
  email: 'barendra.karmakar@gmail.com',
  address: 'GA 85, 837 Rajdanga Main Road, Kolkata - 700107',
  clientPortalUrl:
    process.env.NEXT_PUBLIC_CLIENT_PORTAL_URL || 'https://fundwell.wealthsys.app/',
  partnerPortalUrl:
    process.env.NEXT_PUBLIC_PARTNER_PORTAL_URL || 'https://mfd.wealthspaze.com/',
}

export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Process', id: 'story' },
  { label: 'Solutions', id: 'solutions' },
  { label: 'Calculators', id: 'calculators' },
  { label: 'Contact', id: 'contact' },
]

export const HERO_STATS = [
  { k: 'AMFI Reg.', v: 'Mutual Fund Distributor' },
  { k: 'Goal-First', v: 'SIP & SWP Planning' },
  { k: 'Kolkata', v: 'Rajdanga Distribution Desk' },
  { k: 'Paperless', v: 'Digital Onboarding & SIPs' },
]

export const PROCESS_CHAPTERS = [
  {
    n: '01',
    title: 'Discovery & Mapping',
    caption: 'Clarify Goals',
    body: 'We begin by understanding your current holdings, cash flows, liabilities, and timelines across every family milestone.',
  },
  {
    n: '02',
    title: 'Asset Allocation',
    caption: 'Structured Mix',
    body: 'Your investment horizon and comfort with market cycles shape a disciplined equity, hybrid, and fixed-income blueprint.',
  },
  {
    n: '03',
    title: 'Paperless Execution',
    caption: 'Seamless Setup',
    body: 'Fast digital KYC, e-Mandate SIP registration, and consolidated folio execution.',
  },
  {
    n: '04',
    title: 'Periodic Review',
    caption: 'Stay on Track',
    body: 'Regular portfolio reviews, goal progress tracking, and timely rebalancing as markets and life goals evolve.',
  },
]

export interface SolutionItem {
  id: string
  title: string
  tagline: string
  horizon: string
  idealFor: string
  desc: string
  overview: string
  highlights: string[]
  keyPoints: { title: string; detail: string }[]
  considerations: string[]
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'mutual-funds',
    title: 'Mutual Funds',
    tagline: 'Diversified Market Participation Across Equity, Index & Debt',
    horizon: '3 to 10+ Years',
    idealFor: 'Individuals, families, and retirees seeking goal-aligned diversification',
    desc: 'Goal-aligned equity, index, and debt mutual fund selection with periodic portfolio reviews.',
    overview:
      'Mutual funds pool capital across professionally managed baskets of equities, debt instruments, or money-market securities. We map categories—such as Flexi-Cap, Large-Cap, Mid-Cap, ELSS, and Short-Duration Debt—to your time horizon and liquidity needs rather than chasing recent performance tables.',
    highlights: ['Goal-based allocation', 'Consolidated folio tracking'],
    keyPoints: [
      {
        title: 'Diversified Exposure',
        detail: 'Spread capital across sectors and market capitalizations to reduce single-stock concentration.',
      },
      {
        title: 'Category Discipline',
        detail: 'Match equity schemes to long-term milestones and debt/liquid categories to near-term reserves.',
      },
      {
        title: 'Tax-Saving ELSS',
        detail: 'Utilize Section 80C tax-saving equity funds with a 3-year statutory lock-in for long-term wealth creation.',
      },
      {
        title: 'Consolidated Tracking',
        detail: 'Monitor folios, capital gains summaries, and asset mix cleanly through the Client Login portal.',
      },
    ],
    considerations: [
      'Mutual fund returns fluctuate with market and interest-rate movements.',
      'Periodic portfolio reviews help keep equity-debt weights aligned as goals approach.',
    ],
  },
  {
    id: 'sip',
    title: 'Systematic Investment Plans (SIP)',
    tagline: 'Automated Monthly Discipline for Long-Term Compounding',
    horizon: '5+ Years',
    idealFor: 'Salaried professionals, business owners, and young families building wealth monthly',
    desc: 'Automated monthly investing to harness rupee-cost averaging and long-term compounding.',
    overview:
      'A Systematic Investment Plan (SIP) lets you invest a fixed sum every month via automated e-Mandate. By buying more units when prices dip and fewer when markets rally, SIPs average out acquisition cost over time and remove emotional timing errors.',
    highlights: ['Step-up SIP alignment', 'Milestone-linked horizons'],
    keyPoints: [
      {
        title: 'Rupee-Cost Averaging',
        detail: 'Convert routine market volatility into systematic accumulation across market cycles.',
      },
      {
        title: 'Step-Up Flexibility',
        detail: 'Increase monthly SIP contributions annually in line with income growth to reach goals faster.',
      },
      {
        title: 'Accessible Starting Points',
        detail: 'Begin with modest monthly amounts and scale across dedicated education, home, or retirement buckets.',
      },
      {
        title: 'Paperless e-Mandate',
        detail: 'Set up recurring bank mandates digitally with easy pause, modify, or top-up options.',
      },
    ],
    considerations: [
      'Consistency through market corrections is essential for SIP compounding to work.',
      'Align each SIP with a clear target year and gradually shift toward lower-volatility categories near the goal.',
    ],
  },
  {
    id: 'hybrid',
    title: 'Hybrid & Dynamic Allocation',
    tagline: 'Built-In Balance Between Growth Potential & Cushion',
    horizon: '3 to 5+ Years',
    idealFor: 'Moderate-risk investors and first-time equity participants seeking smoother journeys',
    desc: 'Balanced Advantage and Multi-Asset funds designed to calibrate equity and debt exposure.',
    overview:
      'Hybrid and Dynamic Asset Allocation funds combine equities, fixed income, and in multi-asset strategies, commodities within one scheme. Fund managers dynamically adjust allocations based on market valuations, helping soften drawdowns without requiring frequent manual switches.',
    highlights: ['Valuation-aware balancing', 'Smoother drawdown profile'],
    keyPoints: [
      {
        title: 'Dynamic Rebalancing',
        detail: 'Balanced Advantage Funds trim equity exposure when valuations stretch and add when markets cool.',
      },
      {
        title: 'Multi-Asset Cushion',
        detail: 'Combine equity, debt, and gold/silver allocations to diversify across uncorrelated asset classes.',
      },
      {
        title: 'Tax-Efficient Reallocation',
        detail: 'Internal portfolio rebalancing inside the fund avoids triggering repeated capital gains events.',
      },
      {
        title: 'Bridge for Conservative Savers',
        detail: 'Offers a measured entry path for investors transitioning gradually from fixed deposits to market-linked avenues.',
      },
    ],
    considerations: [
      'Equity-oriented hybrid funds remain subject to market swings over short horizons.',
      'Review asset-mix rules of each scheme before matching it to a 3–5 year goal.',
    ],
  },
  {
    id: 'retirement-swp',
    title: 'Retirement & SWP Income',
    tagline: 'Build Your Corpus & Generate Predictable Monthly Cash Flow',
    horizon: '10+ Years / Post-Retirement',
    idealFor: 'Pre-retirees accumulating a nest egg and retirees seeking monthly cash flow',
    desc: 'Build a resilient retirement corpus and transition into Systematic Withdrawal Plans for cash flow.',
    overview:
      'Retirement planning spans two stages: accumulating an inflation-beating corpus during working years, and drawing steady monthly income afterward. Through Systematic Withdrawal Plans (SWP), you redeem fixed monthly amounts while the remaining balance stays invested.',
    highlights: ['Flexible monthly payouts', 'Inflation-conscious planning'],
    keyPoints: [
      {
        title: 'Accumulation Roadmap',
        detail: 'Estimate future retirement expenses factoring inflation so purchasing power holds steady.',
      },
      {
        title: 'Custom Monthly SWP',
        detail: 'Withdraw a fixed amount on a chosen date each month to supplement pension or rental income.',
      },
      {
        title: 'Bucket Structuring',
        detail: 'Keep 2–3 years of near-term withdrawals in liquid/short-duration buckets while core funds stay invested.',
      },
      {
        title: 'Tax-Conscious Withdrawals',
        detail: 'Only the capital-gain portion of each SWP unit redemption is subject to applicable capital gains tax.',
      },
    ],
    considerations: [
      'Withdrawal rates should stay calibrated to corpus size and expected return to avoid premature depletion.',
      'Keep emergency medical liquidity separate from regular SWP buckets.',
    ],
  },
  {
    id: 'fixed-income',
    title: 'Bonds & Corporate Deposits',
    tagline: 'Predictable Fixed-Income Cash Flows & Capital Stability',
    horizon: '1 to 7 Years',
    idealFor: 'Conservative investors, senior citizens, and treasury surpluses seeking defined yields',
    desc: 'Predictable yield avenues including sovereign securities, RBI bonds, and rated corporate FDs.',
    overview:
      'Fixed-income instruments anchor a portfolio by reducing overall volatility and delivering scheduled interest payouts. We facilitate access to RBI Floating Rate Savings Bonds, Government Securities, listed Non-Convertible Debentures, and high-grade corporate fixed deposits.',
    highlights: ['High-grade issuers', 'Monthly or cumulative payouts'],
    keyPoints: [
      {
        title: 'Sovereign & AAA Focus',
        detail: 'Prioritize sovereign-backed RBI bonds, G-Secs, and CRISIL/ICRA high-rated corporate issuers.',
      },
      {
        title: 'Payout Flexibility',
        detail: 'Choose monthly, quarterly, annual, or cumulative interest structures tailored to household cash flows.',
      },
      {
        title: 'Maturity Laddering',
        detail: 'Stagger maturities across 1, 3, and 5 years to balance yield certainty with periodic liquidity.',
      },
      {
        title: 'Senior Citizen Benefits',
        detail: 'Capture additional interest rate slabs offered on eligible corporate deposits.',
      },
    ],
    considerations: [
      'Corporate deposits carry issuer credit risk and lower liquidity than liquid mutual funds.',
      'Interest earned is typically taxed according to your applicable income slab.',
    ],
  },
  {
    id: 'insurance',
    title: 'Life, Health & Asset Protection',
    tagline: 'Safeguarding Family Income, Medical Reserves & Physical Assets',
    horizon: 'Ongoing Risk Cover',
    idealFor: 'Earning members, families with dependents, and business or property owners',
    desc: 'Term life cover, family mediclaim, and asset protection plans to safeguard what your family builds.',
    overview:
      'Long-term compounding stays intact only when unforeseen medical bills or loss of earning capacity do not force early liquidation of investments. We help structure pure term life cover, family floater health policies with super top-ups, and general asset insurance.',
    highlights: ['Pure protection term plans', 'Cashless health & asset cover'],
    keyPoints: [
      {
        title: 'Pure Term Life Cover',
        detail: 'Protect dependents and active liabilities with high sum-assured term plans separate from investments.',
      },
      {
        title: 'Health & Critical Illness',
        detail: 'Cashless family mediclaim paired with super top-ups to counter rising hospitalization costs.',
      },
      {
        title: 'Motor, Home & Travel',
        detail: 'Comprehensive covers for vehicles, residential property, and domestic or international travel.',
      },
      {
        title: 'Claim Desk Assistance',
        detail: 'Dedicated documentation support for policyholders and nominees when a claim arises.',
      },
    ],
    considerations: [
      'Full and accurate medical and lifestyle disclosure at proposal stage prevents claim disputes later.',
      'Review sum assured periodically after marriage, childbirth, or new home loans.',
    ],
  },
  {
    id: 'incometax-gst',
    title: 'IncomeTax & GST Calculation Filing',
    tagline: 'Streamlined Tax Computation, ITR & GST Return Filing Support',
    horizon: 'Annual & Monthly Compliance',
    idealFor: 'Salaried individuals, professionals, traders, and MSME businesses',
    desc: 'Accurate income tax computation, ITR preparation, and timely GST calculation and return filing.',
    overview:
      'Keeping tax calculations and statutory filings organized protects both individuals and businesses from late fees and reconciliation gaps. We assist with Income Tax calculation and return filing alongside regular GST calculation, input reconciliation, and periodic GST return filing.',
    highlights: ['ITR calculation & filing', 'Monthly / quarterly GST filing'],
    keyPoints: [
      {
        title: 'Income Tax Computation & ITR',
        detail: 'Prepare Form 16, capital gains statements, deduction schedules, and timely Income Tax Return filings.',
      },
      {
        title: 'GST Calculation & Returns',
        detail: 'Monthly and quarterly GSTR computation, output liability checks, and structured return filing.',
      },
      {
        title: 'Capital Gains Alignment',
        detail: 'Coordinate equity and mutual fund redemption statements cleanly with annual tax summaries.',
      },
      {
        title: 'Calendar Discipline',
        detail: 'Stay ahead of advance-tax installments and statutory due dates without last-minute rush.',
      },
    ],
    considerations: [
      'Keep bank statements, Form 26AS/AIS, and GST invoices reconciled ahead of filing cutoffs.',
      'Applicable tax regimes and deductions depend on individual income structures and statutory rules.',
    ],
  },
  {
    id: 'loans',
    title: 'Home, Project & Personal Loans',
    tagline: 'Tailored Financing for Housing, Business Projects & Personal Needs',
    horizon: '1 to 25 Years',
    idealFor: 'Homebuyers, growing enterprises executing projects, and salaried/self-employed borrowers',
    desc: 'Structured Home Loan, Project Loan, and Personal Loan assistance across banks and NBFCs.',
    overview:
      'Access the right credit facility without unnecessary paperwork bottlenecks. We facilitate Home Loans for residential purchases or balance transfers, Project Loans for business expansion and capital expenditure, and Personal Loans for short-term household milestones.',
    highlights: ['Home & balance transfer loans', 'Project & personal financing'],
    keyPoints: [
      {
        title: 'Home Loan',
        detail: 'Competitive housing finance for new property purchase, construction, or rate-saving balance transfers.',
      },
      {
        title: 'Project Loan',
        detail: 'Term finance and working-capital project structuring for commercial expansion, machinery, and MSMEs.',
      },
      {
        title: 'Personal Loan',
        detail: 'Quick collateral-free personal financing for education, family events, or medical contingencies.',
      },
      {
        title: 'End-to-End Documentation',
        detail: 'Eligibility assessment, lender comparison, and sanction coordination through a single desk.',
      },
    ],
    considerations: [
      'Sanction terms, interest rates, and processing fees depend on lender underwriting and credit profile.',
      'Keep EMIs balanced within comfortable monthly cash-flow ratios alongside ongoing SIP commitments.',
    ],
  },
]

export const CONTACT_TOPICS = [
  'Mutual Funds',
  'Systematic Investment Plans (SIP)',
  'Hybrid & Dynamic Allocation',
  'Retirement & SWP Income',
  'Bonds & Corporate Deposits',
  'Life & Asset Protection',
  'Health Insurance',
  'IncomeTax & GST Calculation Filing',
  'Home Loan',
  'Project Loan',
  'Personal Loan',
  'Retirement Planning',
  'Child Education Planning',
  'Client Portal Access',
]

export const FOOTER_LEGAL_LINKS = [
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Investor Grievance', href: '/grievance' },
  { label: 'SID / SAI & KIM', href: '/sid' },
]
