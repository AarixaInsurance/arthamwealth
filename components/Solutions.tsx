import React from 'react'
import Link from 'next/link'
import {
  TrendingUp,
  PiggyBank,
  Layers,
  Clock,
  Landmark,
  ShieldCheck,
  FileSpreadsheet,
  Building2,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'
import { BRAND, SOLUTIONS } from '@/lib/constants'

const ICONS = [
  TrendingUp,
  PiggyBank,
  Layers,
  Clock,
  Landmark,
  ShieldCheck,
  FileSpreadsheet,
  Building2,
]

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="bg-[#0B223D] text-[#F7F6F2] relative overflow-hidden"
    >
      <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-[#1A96A6]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#C9A23F]/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#11B5CA]">Our Solutions</p>
            <h2 className="mt-5 font-serif text-4xl lg:text-6xl leading-[1.0] tracking-tight">
              Structured financial <em className="italic text-[#D1B055]">solutions</em>
              <br />
              for every stage of life.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#F7F6F2]/80 leading-relaxed">
              Mutual fund distribution, SIPs, fixed income, protection, tax filing, and
              financing — select any card to see more details.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#F7F6F2]/15">
          {SOLUTIONS.map((sol, idx) => {
            const Icon = ICONS[idx % ICONS.length]
            const portalCtaLabel =
              sol.id === 'mutual-funds'
                ? 'Invest Now'
                : sol.id === 'sip'
                  ? 'Start SIP'
                  : null

            return (
              <div
                key={sol.id}
                className="group bg-[#0B223D] p-8 hover:bg-[#133155] transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <Icon
                    className="h-7 w-7 text-[#11B5CA] group-hover:text-[#D1B055] transition-colors"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-5 font-serif text-2xl lg:text-3xl leading-tight text-[#F7F6F2]">
                    <Link
                      href={`/solutions/${sol.id}`}
                      className="hover:text-[#11B5CA] transition-colors"
                    >
                      {sol.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm text-[#F7F6F2]/75 leading-relaxed">{sol.desc}</p>
                  <ul className="mt-4 space-y-1.5">
                    {sol.highlights.map((h) => (
                      <li key={h} className="text-xs text-[#F7F6F2]/60 flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-[#D1B055]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/solutions/${sol.id}`}
                    className="text-xs uppercase tracking-[0.16em] text-[#11B5CA] hover:text-[#D1B055] transition-colors inline-flex items-center gap-1.5 font-semibold"
                  >
                    See more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  {portalCtaLabel && (
                    <a
                      href={BRAND.clientPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors"
                    >
                      {portalCtaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
