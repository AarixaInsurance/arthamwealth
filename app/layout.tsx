import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Artham Wealth | Charting Wealth. Securing Legacies.',
  description:
    'Artham Wealth — Wealth advisory, mutual fund distribution, SIP planning, PMS, AIF, corporate fixed income, GIFT City solutions, and comprehensive insurance protection for individuals, HNIs, NRIs, and corporates.',
  keywords: [
    'Artham Wealth',
    'Wealth Management India',
    'Mutual Funds',
    'SIP Planning',
    'Portfolio Management Services',
    'Corporate Deposits and Bonds',
    'Insurance Advisory',
    'Client Login',
    'Partner Login',
  ],
  openGraph: {
    title: 'Artham Wealth | Charting Wealth. Securing Legacies.',
    description:
      'Disciplined wealth creation, risk protection, and dedicated Client & Partner portals.',
    siteName: 'Artham Wealth',
    locale: 'en_IN',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#133155',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-[#F7F6F2] text-[#133155]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
