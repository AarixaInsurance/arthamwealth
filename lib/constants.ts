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
  { k: 'ARN-99986', v: 'AMFI Registered MFD' },
  { k: 'E120107', v: 'EUIN Identifier' },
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
    body: 'Fast digital KYC, e-Mandate SIP registration, and consolidated folio execution under ARN-99986.',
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
  desc: string
  highlights: string[]
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'mutual-funds',
    title: 'Mutual Funds',
    desc: 'Goal-aligned equity, index, and debt mutual fund selection with periodic portfolio reviews.',
    highlights: ['Goal-based allocation', 'Consolidated folio tracking'],
  },
  {
    id: 'sip',
    title: 'Systematic Investment Plans',
    desc: 'Automated monthly investing to harness rupee-cost averaging and long-term compounding.',
    highlights: ['Step-up SIP alignment', 'Milestone-linked horizons'],
  },
  {
    id: 'hybrid',
    title: 'Hybrid & Dynamic Allocation',
    desc: 'Balanced Advantage and Multi-Asset funds designed to calibrate equity and debt exposure.',
    highlights: ['Valuation-aware balancing', 'Smoother drawdown profile'],
  },
  {
    id: 'retirement-swp',
    title: 'Retirement & SWP Income',
    desc: 'Build a resilient retirement corpus and transition into Systematic Withdrawal Plans for cash flow.',
    highlights: ['Flexible monthly payouts', 'Inflation-conscious planning'],
  },
  {
    id: 'fixed-income',
    title: 'Bonds & Corporate Deposits',
    desc: 'Predictable yield avenues including sovereign securities, RBI bonds, and rated corporate FDs.',
    highlights: ['High-grade issuers', 'Monthly or cumulative payouts'],
  },
  {
    id: 'insurance',
    title: 'Life, Health & Asset Protection',
    desc: 'Term life cover, family mediclaim, and asset protection plans to safeguard what your family builds.',
    highlights: ['Pure protection term plans', 'Cashless health & asset cover'],
  },
]

export const FOOTER_LEGAL_LINKS = [
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Investor Grievance', href: '/grievance' },
  { label: 'SID / SAI & KIM', href: '/sid' },
]
