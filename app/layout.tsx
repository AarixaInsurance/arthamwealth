import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import AutoRefreshWatcher from '@/components/AutoRefreshWatcher'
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
    'Artham Wealth — AMFI Registered Mutual Fund Distributor offering goal-based SIP planning, mutual fund distribution, retirement SWP, fixed income, and protection solutions.',
  keywords: [
    'Artham Wealth',
    'Mutual Fund Distributor',
    'SIP Planning',
    'SWP Income',
    'Bonds and Corporate FDs',
    'Client Login',
    'Partner Login',
  ],
  icons: {
    icon: '/artham-mark.png',
    apple: '/artham-mark.png',
  },
  openGraph: {
    title: 'Artham Wealth | Charting Wealth. Securing Legacies.',
    description:
      'Disciplined mutual fund distribution, financial calculators, and Client & Partner portals.',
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
        <AutoRefreshWatcher />
        {children}
      </body>
    </html>
  )
}
