export const BRAND = {
  name: 'Artham Wealth',
  tagline: 'Charting Wealth. Securing Legacies.',
  logo: '/artham-logo.png',
  mark: '/artham-mark.png',
  phone: '+91 98100 00000',
  email: 'info@arthamwealth.com',
  address: 'New Delhi · Mumbai · Pan-India Desk',
  clientPortalUrl: process.env.NEXT_PUBLIC_CLIENT_PORTAL_URL || '',
  partnerPortalUrl: process.env.NEXT_PUBLIC_PARTNER_PORTAL_URL || '',
}

export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'The Story', id: 'story' },
  { label: 'Solutions', id: 'solutions' },
  { label: 'Calculators', id: 'calculators' },
  { label: 'Portals', id: 'portals' },
  { label: 'Insights', id: 'insights' },
  { label: 'Contact', id: 'contact' },
]

export const HERO_STATS = [
  { k: '500+', v: 'HNI & Corporate Clients' },
  { k: '15Y+', v: 'Advisory Experience' },
  { k: '₹250 Cr+', v: 'Assets Guided' },
  { k: '360°', v: 'Wealth & Risk Suite' },
]

export const CHAPTERS = [
  {
    n: '01',
    title: 'The Foundation',
    caption: 'Save with Intent',
    body: 'Every enduring fortune begins with structured discipline. We help you convert idle cash flows into purposeful reserves aligned with your family milestones.',
  },
  {
    n: '02',
    title: 'The Momentum',
    caption: 'Invest Strategically',
    body: 'Thoughtful asset allocation across mutual funds, SIPs, fixed income, and bespoke portfolios gives your capital steady upward trajectory.',
  },
  {
    n: '03',
    title: 'The Compounding',
    caption: 'Grow Across Cycles',
    body: 'Markets shift with seasons; disciplined portfolios do not panic. Research-led reviews and timely rebalancing keep your wealth compounding quietly.',
  },
  {
    n: '04',
    title: 'The Shield',
    caption: 'Protect Every Pillar',
    body: 'True wealth creation requires downside protection. Life, health, commercial, and asset insurance safeguard everything your family has built.',
  },
  {
    n: '05',
    title: 'The Legacy',
    caption: 'Preserve & Inherit',
    body: 'A thoughtfully structured estate endures across generations. We align taxation, liquidity, and succession readiness for long-term peace of mind.',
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
    desc: 'Goal-aligned equity, hybrid, and debt fund allocation backed by periodic portfolio reviews.',
    highlights: ['Goal-based asset allocation', 'Periodic rebalancing & health check'],
  },
  {
    id: 'sip',
    title: 'Systematic Investment Plans',
    desc: 'Automated monthly investing that turns market volatility into long-term wealth discipline.',
    highlights: ['Step-up SIP planning', 'Milestone-linked cash flow design'],
  },
  {
    id: 'pms',
    title: 'Portfolio Management (PMS)',
    desc: 'Concentrated, actively managed equity strategies tailored for HNI and family office mandates.',
    highlights: ['Curated institutional managers', 'Dedicated portfolio reporting'],
  },
  {
    id: 'aif',
    title: 'Alternative Investments (AIF & SIF)',
    desc: 'Diversify beyond listed equities with structured credit, private equity, and specialised funds.',
    highlights: ['Category II & III strategies', 'Institutional-grade diligence'],
  },
  {
    id: 'fixed-income',
    title: 'Bonds & Corporate Deposits',
    desc: 'Predictable yield instruments including sovereign G-Secs, RBI bonds, and top-rated corporate FDs.',
    highlights: ['AAA / AA+ rated issuers', 'Flexible monthly or cumulative payouts'],
  },
  {
    id: 'gift-city',
    title: 'GIFT City & NRI Desk',
    desc: 'Cross-border USD wealth structuring and global diversification via IFSC-regulated avenues.',
    highlights: ['USD-denominated global access', 'End-to-end NRI onboarding'],
  },
  {
    id: 'life-health',
    title: 'Life & Health Insurance',
    desc: 'Comprehensive term protection, family mediclaim, critical illness, and group cover solutions.',
    highlights: ['Pure protection term covers', 'Cashless claim support desk'],
  },
  {
    id: 'asset-corporate',
    title: 'Asset & Corporate Risk',
    desc: 'Protect homes, vehicles, transit cargo, machinery, and enterprise liabilities under one roof.',
    highlights: ['Fire, marine & motor covers', 'D&O, cyber & commercial liability'],
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'They never pushed a flavour-of-the-month product. They built a calm, structured roadmap that compounds while I focus on my business.',
    name: 'Rajeshwar Kulkarni',
    role: 'Managing Director, Industrial Manufacturing',
  },
  {
    quote:
      'Having one desk for our family mutual funds, corporate deposits, and health cover gives us complete clarity every quarter.',
    name: 'Dr. Meenakshi Verma',
    role: 'Senior Consultant & HNI Investor',
  },
  {
    quote:
      'As a distribution partner, the onboarding speed, consolidated reporting, and advisory depth make Artham Wealth effortless to work with.',
    name: 'Sandeep Bansal',
    role: 'Wealth Associate & Partner',
  },
]

export const INSIGHTS = [
  {
    title: 'Why Asset Allocation Matters More Than Timing Market Peaks',
    tag: 'Wealth Strategy',
    read: '5 min read',
    summary:
      'How disciplined rebalancing across equity, debt, and liquidity buffers reduces drawdowns without sacrificing compounding.',
  },
  {
    title: 'Bonds, G-Secs & Corporate FDs: Building a Predictable Income Ladder',
    tag: 'Fixed Income',
    read: '6 min read',
    summary:
      'Structuring maturity ladders across sovereign and high-grade corporate instruments for steady post-tax cash flows.',
  },
  {
    title: 'Protecting Family Net Worth: Term Cover, Health Top-Ups & Asset Risk',
    tag: 'Risk Protection',
    read: '4 min read',
    summary:
      'Why medical inflation and business liabilities make periodic protection audits essential for growing families.',
  },
]

export const FOOTER_LEGAL_LINKS = [
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Investor Grievance', href: '/grievance' },
  { label: 'SID / SAI & KIM', href: '/sid' },
]
