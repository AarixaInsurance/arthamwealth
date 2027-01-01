'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Briefcase, UserCheck, Compass } from 'lucide-react'
import { BRAND, FOOTER_LEGAL_LINKS, NAV_LINKS, SOLUTIONS } from '@/lib/constants'

export default function Footer() {
  const pathname = usePathname()
  const router = useRouter()

  const navigateTo = (id: string) => {
    if (pathname === '/') {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    router.push(id === 'home' ? '/' : `/#${id}`)
  }

  return (
    <footer className="bg-[#0B223D] text-[#F7F6F2] relative overflow-hidden border-t border-[#185083]/40">
      <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full bg-[#1A96A6]/12 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-16 lg:py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="inline-block bg-[#F7F6F2] px-4 py-2.5 rounded-sm">
              <img
                src={BRAND.logo}
                alt="Artham Wealth"
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="mt-6 text-[#F7F6F2]/75 max-w-sm leading-relaxed text-sm font-light">
              AMFI Registered Mutual Fund Distributor ({BRAND.arn} · EUIN: {BRAND.euin}) led
              by <strong>{BRAND.holderName}</strong>, dedicated to goal-based investing and
              transparent client service.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BRAND.clientPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#11B5CA]/60 hover:bg-[#1A96A6] text-[#F7F6F2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <UserCheck className="h-3.5 w-3.5" />
                Client Login
              </a>
              <a
                href={BRAND.partnerPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <Briefcase className="h-3.5 w-3.5" />
                Partner Login
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h5 className="eyebrow text-[#11B5CA]">Navigate</h5>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(item.id)}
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
            <ul className="mt-5 space-y-2.5">
              {SOLUTIONS.map((sol) => (
                <li key={sol.id}>
                  <Link
                    href={`/solutions/${sol.id}`}
                    className="text-[#F7F6F2]/75 hover:text-[#11B5CA] text-sm flex items-center gap-2 transition-colors"
                  >
                    <Compass className="h-3.5 w-3.5 text-[#D1B055] shrink-0" />
                    <span>{sol.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h5 className="eyebrow text-[#11B5CA]">Office &amp; Compliance</h5>
            <ul className="mt-5 space-y-2.5 text-sm text-[#F7F6F2]/80">
              <li>{BRAND.phone}</li>
              <li>{BRAND.email}</li>
              <li>{BRAND.address}</li>
            </ul>

            <ul className="mt-5 pt-4 border-t border-white/10 space-y-2 text-sm">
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

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <p className="text-xs text-[#F7F6F2]/60 shrink-0">
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.arn}. All rights reserved.
          </p>
          <p className="text-xs text-[#F7F6F2]/60 max-w-3xl leading-relaxed">
            Mutual fund investments are subject to market risks. Read all scheme related
            documents carefully. Past performance is not an indicator of future returns.
          </p>
        </div>
      </div>
    </footer>
  )
}
