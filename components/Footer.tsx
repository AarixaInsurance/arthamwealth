'use client'

import React from 'react'
import Link from 'next/link'
import { Briefcase, UserCheck, Compass } from 'lucide-react'
import { BRAND, FOOTER_LEGAL_LINKS, NAV_LINKS, SOLUTIONS } from '@/lib/constants'
import type { LoginRole } from '@/components/Navbar'

interface FooterProps {
  onOpenLogin?: (role: LoginRole) => void
}

export default function Footer({ onOpenLogin }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0B223D] text-[#F7F6F2] relative overflow-hidden border-t border-[#185083]/40">
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#1A96A6]/12 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-20 lg:py-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="inline-block bg-[#F7F6F2] px-4 py-2.5 rounded-sm">
              <img
                src={BRAND.logo}
                alt="Artham Wealth"
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="mt-7 text-[#F7F6F2]/75 max-w-sm leading-relaxed text-base font-light">
              Disciplined wealth distribution, fixed income structuring, and comprehensive
              protection — helping families, NRIs, and corporates build enduring legacies.
            </p>

            {onOpenLogin && (
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenLogin('client')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#11B5CA]/60 hover:bg-[#1A96A6] text-[#F7F6F2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  Client Login
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLogin('partner')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  Partner Login
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <h5 className="eyebrow text-[#11B5CA]">Navigate</h5>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="text-[#F7F6F2]/75 hover:text-[#D1B055] text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h5 className="eyebrow text-[#11B5CA]">Solutions</h5>
            <ul className="mt-6 space-y-3">
              {SOLUTIONS.slice(0, 6).map((sol) => (
                <li
                  key={sol.id}
                  className="text-[#F7F6F2]/75 text-sm flex items-center gap-2"
                >
                  <Compass className="h-3.5 w-3.5 text-[#D1B055] shrink-0" />
                  <span>{sol.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h5 className="eyebrow text-[#11B5CA]">Connect &amp; Compliance</h5>
            <ul className="mt-6 space-y-3 text-sm text-[#F7F6F2]/80">
              <li>{BRAND.phone}</li>
              <li>{BRAND.email}</li>
              <li>{BRAND.address}</li>
            </ul>

            <ul className="mt-6 pt-5 border-t border-white/10 space-y-2.5 text-sm">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#F7F6F2]/70 hover:text-[#11B5CA] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <p className="text-xs text-[#F7F6F2]/60 shrink-0">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="text-xs text-[#F7F6F2]/60 max-w-3xl leading-relaxed">
            Mutual fund investments are subject to market risks. Please read all scheme
            related documents carefully before investing. Insurance and financing products
            are subject to respective issuer terms, underwriting, and regulatory guidelines.
          </p>
        </div>
      </div>
    </footer>
  )
}
