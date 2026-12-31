'use client'

import React from 'react'
import { ArrowRight, Briefcase, Compass, UserCheck } from 'lucide-react'
import { BRAND, HERO_STATS } from '@/lib/constants'
import type { LoginRole } from '@/components/Navbar'

interface HeroProps {
  onPrimary: () => void
  onExploreStory: () => void
  onOpenLogin: (role: LoginRole) => void
}

export default function Hero({ onPrimary, onExploreStory, onOpenLogin }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[96vh] w-full overflow-hidden bg-[#0B223D] text-[#F7F6F2] pt-20"
    >
      {/* Ambient architectural background inspired by Artham Wealth navy, teal & gold */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 78% 22%, rgba(26, 150, 166, 0.22), transparent 46%), radial-gradient(circle at 18% 75%, rgba(201, 162, 63, 0.14), transparent 42%), linear-gradient(135deg, #091B30 0%, #133155 52%, #0B223D 100%)',
        }}
      />

      {/* Rising trajectory SVG curves echoing the logo arrow */}
      <svg
        className="absolute inset-0 h-full w-full pointer-events-none opacity-25"
        viewBox="0 0 1440 860"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-40 690 C 280 650, 560 470, 860 320 C 1090 205, 1260 155, 1490 95"
          stroke="#11B5CA"
          strokeWidth="2"
          strokeDasharray="6 8"
        />
        <path
          d="M-40 760 C 340 710, 620 550, 940 380 C 1150 265, 1300 205, 1490 150"
          stroke="#D1B055"
          strokeWidth="1.5"
        />
      </svg>

      {/* Subtle floating emblem watermark */}
      <div className="hidden lg:block absolute right-14 top-36 opacity-[0.07] pointer-events-none animate-float-slow">
        <img src={BRAND.mark} alt="" className="w-[340px] h-[340px] object-contain" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12 pt-20 pb-20 lg:pt-28 lg:pb-28">
        <p className="eyebrow text-[#11B5CA]">
          Wealth Advisory · Asset Distribution · Risk Protection
        </p>

        <h1 className="mt-6 font-serif text-[clamp(2.8rem,6.8vw,6.1rem)] leading-[0.96] tracking-tight max-w-5xl text-[#F7F6F2]">
          Charting <em className="italic text-[#11B5CA]">Wealth.</em>
          <br />
          Securing <em className="italic text-[#D1B055]">Legacies.</em>
        </h1>

        <p className="mt-8 max-w-2xl text-lg lg:text-xl text-[#F7F6F2]/85 leading-relaxed font-light">
          Every financial journey needs clear direction and upward momentum. For individuals,
          families, NRIs, and corporates, Artham Wealth aligns disciplined investing with
          comprehensive protection under one trusted roof.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onPrimary}
            className="group inline-flex items-center gap-3 rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-all hover:scale-[1.02]"
          >
            Start Your Journey
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={onExploreStory}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#F7F6F2]/35 hover:border-[#11B5CA] text-[#F7F6F2] px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] backdrop-blur-sm transition-colors"
          >
            <Compass className="h-4 w-4 text-[#11B5CA]" />
            Explore the Story
          </button>
        </div>

        {/* Dual login quick pills */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#F7F6F2]/60 mr-1">
            Portal Access:
          </span>
          <button
            type="button"
            onClick={() => onOpenLogin('client')}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#1A96A6] border border-white/20 text-[#F7F6F2] px-4 py-2 text-xs font-semibold tracking-wide transition-colors"
          >
            <UserCheck className="h-3.5 w-3.5 text-[#11B5CA]" />
            Client Login
          </button>
          <button
            type="button"
            onClick={() => onOpenLogin('partner')}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#C9A23F] hover:text-[#0B223D] border border-white/20 text-[#F7F6F2] px-4 py-2 text-xs font-semibold tracking-wide transition-colors"
          >
            <Briefcase className="h-3.5 w-3.5 text-[#D1B055]" />
            Partner Login
          </button>
        </div>

        {/* Trust strip */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-4xl">
          {HERO_STATS.map((stat) => (
            <div key={stat.k} className="border-l-2 border-[#1A96A6]/60 pl-5">
              <div className="font-serif text-4xl lg:text-5xl text-[#F7F6F2]">{stat.k}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.16em] text-[#F7F6F2]/70">
                {stat.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
