'use client'

import React from 'react'
import {
  TrendingUp,
  PiggyBank,
  Briefcase,
  Layers,
  Landmark,
  Globe,
  HeartPulse,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react'
import { SOLUTIONS } from '@/lib/constants'

const ICONS = [
  TrendingUp,
  PiggyBank,
  Briefcase,
  Layers,
  Landmark,
  Globe,
  HeartPulse,
  ShieldCheck,
]

interface SolutionsProps {
  onSelectSolution: (title: string) => void
}

export default function Solutions({ onSelectSolution }: SolutionsProps) {
  return (
    <section
      id="solutions"
      className="bg-[#0B223D] text-[#F7F6F2] relative overflow-hidden"
    >
      <div className="absolute -top-32 -right-32 w-[460px] h-[460px] rounded-full bg-[#1A96A6]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[460px] h-[460px] rounded-full bg-[#C9A23F]/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#11B5CA]">Our Solutions</p>
            <h2 className="mt-6 font-serif text-5xl lg:text-7xl leading-[0.98] tracking-tight">
              End-to-end financial <em className="italic text-[#D1B055]">solutions</em>
              <br />
              for wealth creation &amp; protection.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base lg:text-lg text-[#F7F6F2]/80 leading-relaxed">
              Investment distribution, fixed income, global access, and risk protection —
              curated for individuals, HNIs, NRIs, and corporate treasuries across India.
            </p>
            <button
              type="button"
              onClick={() => onSelectSolution('Mutual Funds')}
              className="mt-6 inline-flex items-center gap-2 border border-[#D1B055]/60 hover:border-[#D1B055] hover:bg-[#D1B055] hover:text-[#0B223D] text-[#F7F6F2] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              Talk to an Advisor
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#F7F6F2]/15">
          {SOLUTIONS.map((sol, idx) => {
            const Icon = ICONS[idx % ICONS.length]
            return (
              <button
                key={sol.id}
                type="button"
                onClick={() => onSelectSolution(sol.title)}
                className="text-left group bg-[#0B223D] p-8 lg:p-10 hover:bg-[#133155] transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <Icon
                    className="h-7 w-7 text-[#11B5CA] group-hover:text-[#D1B055] transition-colors"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-6 font-serif text-2xl lg:text-3xl leading-tight text-[#F7F6F2]">
                    {sol.title}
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
                <div className="mt-6 text-xs uppercase tracking-[0.18em] text-[#11B5CA] group-hover:text-[#D1B055] transition-colors flex items-center gap-1.5">
                  Explore mandate <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
