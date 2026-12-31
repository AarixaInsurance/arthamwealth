'use client'

import React from 'react'
import { UserCheck, Briefcase, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react'
import type { LoginRole } from '@/components/Navbar'

interface PortalAccessProps {
  onOpenLogin: (role: LoginRole) => void
}

export default function PortalAccess({ onOpenLogin }: PortalAccessProps) {
  return (
    <section id="portals" className="bg-white border-y border-[#DDD9CE]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-28">
        <div className="max-w-3xl">
          <p className="eyebrow text-[#1A96A6]">Dedicated Digital Access</p>
          <h2 className="mt-5 font-serif text-4xl lg:text-6xl text-[#133155] leading-[1.02]">
            Two tailored portals.
            <br />
            Built for <em className="italic text-[#1A96A6]">Clients</em> &amp;{' '}
            <em className="italic text-[#C9A23F]">Partners</em>.
          </h2>
          <p className="mt-5 text-base lg:text-lg text-[#4B6178] leading-relaxed">
            Whether you are reviewing your family&apos;s consolidated net worth or managing
            client mandates as an Artham Wealth partner, sign in securely from one place.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Client Login Card */}
          <div className="bg-[#F7F6F2] border border-[#DDD9CE] p-8 sm:p-10 lg:p-12 flex flex-col justify-between lift">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="h-12 w-12 rounded-sm bg-[#133155] text-[#11B5CA] flex items-center justify-center">
                  <UserCheck className="h-6 w-6" />
                </div>
                <span className="eyebrow text-[#1A96A6]">Investor Access</span>
              </div>
              <h3 className="mt-6 font-serif text-3xl lg:text-4xl text-[#133155]">
                Client Portal Login
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4B6178] leading-relaxed">
                Track real-time portfolio valuation, SIP schedules, capital gains reports,
                asset allocation, and insurance policy vaults for your entire family.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#133155]/85">
                {[
                  'Consolidated family wealth & XIRR performance view',
                  'SIP tracking, tax reports & transaction history',
                  'Secure document vault for KYC & policy schedules',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#1A96A6] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDD9CE] flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#4B6178]">
                <ShieldCheck className="h-4 w-4 text-[#1A96A6]" />
                256-bit Encrypted Session
              </span>
              <button
                type="button"
                onClick={() => onOpenLogin('client')}
                className="inline-flex items-center gap-2 rounded-full bg-[#133155] hover:bg-[#185083] text-[#F7F6F2] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                Client Login
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Partner Login Card */}
          <div className="bg-[#0B223D] text-[#F7F6F2] border border-[#185083] p-8 sm:p-10 lg:p-12 flex flex-col justify-between lift">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="h-12 w-12 rounded-sm bg-[#1A96A6]/20 border border-[#1A96A6]/40 text-[#D1B055] flex items-center justify-center">
                  <Briefcase className="h-6 w-6" />
                </div>
                <span className="eyebrow text-[#D1B055]">Associate &amp; Sub-Broker Desk</span>
              </div>
              <h3 className="mt-6 font-serif text-3xl lg:text-4xl text-[#F7F6F2]">
                Partner Portal Login
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#F7F6F2]/75 leading-relaxed">
                Empower your advisory practice with multi-asset distribution, client
                onboarding workflows, AUM analytics, and unified back-office execution.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#F7F6F2]/85">
                {[
                  'Unified client AUM dashboard & SIP book monitoring',
                  'Multi-asset execution across MF, Bonds, PMS & Insurance',
                  'Dedicated relationship manager & research desk access',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#D1B055] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#F7F6F2]/65">
                <ShieldCheck className="h-4 w-4 text-[#D1B055]" />
                Partner ID / Code Authentication
              </span>
              <button
                type="button"
                onClick={() => onOpenLogin('partner')}
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Partner Login
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
