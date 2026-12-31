'use client'

import React from 'react'
import {
  TrendingUp,
  PiggyBank,
  Layers,
  Clock,
  Landmark,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react'
import { SOLUTIONS } from '@/lib/constants'

const ICONS = [TrendingUp, PiggyBank, Layers, Clock, Landmark, ShieldCheck]

interface SolutionsProps {
  onSelectSolution: (title: string) => void
}

export default function Solutions({ onSelectSolution }: SolutionsProps) {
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
              Mutual fund distribution, goal-based SIPs, fixed income, and family risk
              protection — structured cleanly for individuals, families, and retirees.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#F7F6F2]/15">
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
                  <h3 className="mt-5 font-serif text-2xl lg:text-3xl leading-tight text-[#F7F6F2]">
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
                  Request details <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
