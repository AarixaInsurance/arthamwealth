'use client'

import React from 'react'
import { ArrowRight } from 'lucide-react'

interface CTABannerProps {
  onSchedule: () => void
}

export default function CTABanner({ onSchedule }: CTABannerProps) {
  return (
    <section className="bg-[#F7F6F2]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-12 lg:py-20">
        <div
          className="relative text-[#F7F6F2] overflow-hidden border border-[#185083]"
          style={{
            background: 'linear-gradient(120deg, #0B223D 0%, #133155 58%, #166575 100%)',
          }}
        >
          <div className="absolute -right-16 -bottom-16 w-[360px] h-[360px] rounded-full bg-[#D1B055]/15 pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 p-10 lg:p-16 items-center">
            <div className="lg:col-span-8">
              <p className="eyebrow text-[#D1B055]">Begin Your Mandate</p>
              <h3 className="mt-4 font-serif text-4xl lg:text-6xl leading-[1.02]">
                Plan. Invest. <em className="italic text-[#11B5CA]">Protect.</em> Together.
              </h3>
              <p className="mt-5 text-[#F7F6F2]/80 max-w-2xl text-base lg:text-lg">
                A focused 30-minute consultation with our wealth desk — clarity on asset
                allocation, fixed income, and family risk protection.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={onSchedule}
                className="inline-flex items-center gap-3 bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-7 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-transform hover:scale-[1.03]"
              >
                Schedule a Meeting
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
