import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { BRAND } from '@/lib/constants'

interface LegalPageShellProps {
  eyebrow: string
  title: string
  children: React.ReactNode
}

export default function LegalPageShell({ eyebrow, title, children }: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#133155] flex flex-col">
      <header className="bg-[#F7F6F2]/95 border-b border-[#DDD9CE]">
        <div className="mx-auto max-w-[1100px] px-6 h-20 flex items-center justify-between">
          <Link href="/" aria-label="Artham Wealth Home">
            <img src={BRAND.logo} alt="Artham Wealth" className="h-12 w-auto object-contain" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#133155] hover:text-[#1A96A6] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-[1100px] w-full px-6 py-16 lg:py-24">
        <p className="eyebrow text-[#1A96A6]">{eyebrow}</p>
        <h1 className="mt-4 font-serif text-4xl lg:text-6xl text-[#133155] leading-tight">
          {title}
        </h1>
        <div className="mt-6 h-[2px] w-16 bg-[#C9A23F]" />
        <div className="mt-10 bg-white border border-[#DDD9CE] p-8 lg:p-12 space-y-6 text-[#4B6178] leading-relaxed text-base">
          {children}
        </div>
      </main>

      <footer className="bg-[#0B223D] text-[#F7F6F2]/70 py-8 text-xs">
        <div className="mx-auto max-w-[1100px] px-6 flex flex-col sm:flex-row justify-between gap-4">
          <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
          <span>Mutual fund investments are subject to market risks. Read all scheme related documents carefully.</span>
        </div>
      </footer>
    </div>
  )
}
