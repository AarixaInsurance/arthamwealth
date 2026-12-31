'use client'

import React from 'react'
import { CHAPTERS } from '@/lib/constants'
import { TrendingUp, ShieldCheck, Landmark } from 'lucide-react'

export default function StoryChapters() {
  return (
    <section id="story" className="relative bg-[#F7F6F2] grain">
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-32">
        <div className="max-w-3xl">
          <p className="eyebrow text-[#1A96A6]">The Story of Your Wealth</p>
          <h2 className="mt-6 font-serif text-5xl lg:text-7xl text-[#133155] leading-[0.98] tracking-tight">
            Five chapters.
            <br />
            <em className="italic text-[#1A96A6]">One disciplined</em> upward arc.
          </h2>
          <p className="mt-8 text-lg text-[#4B6178] max-w-2xl leading-relaxed">
            Wealth is built in deliberate stages — from your first systematic monthly
            allocation to the estate structures that safeguard generations ahead.
          </p>
        </div>

        {/* Visual Showcase Banner */}
        <div className="mt-14 relative overflow-hidden rounded-sm bg-[#0B223D] text-[#F7F6F2] p-8 sm:p-12 lg:p-16 border border-[#185083]/40">
          <div
            className="absolute inset-0 pointer-events-none opacity-80"
            style={{
              background:
                'radial-gradient(circle at 88% 20%, rgba(17, 181, 202, 0.24), transparent 45%), radial-gradient(circle at 12% 88%, rgba(209, 176, 85, 0.16), transparent 40%)',
            }}
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#D1B055]">The Artham Mandate</p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#F7F6F2]">
                Purposeful allocation, calm execution, and enduring family clarity.
              </h3>
            </div>
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {[
                { icon: TrendingUp, label: 'Research-Led Portfolio Design' },
                { icon: ShieldCheck, label: '360° Life, Health & Asset Cover' },
                { icon: Landmark, label: 'Consolidated Client & Partner Desk' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3.5 bg-white/5 border border-white/10 px-4 py-3.5 rounded-sm"
                >
                  <item.icon className="h-5 w-5 text-[#11B5CA] shrink-0" />
                  <span className="text-sm font-medium text-[#F7F6F2]/90">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12">
          {CHAPTERS.map((ch, idx) => {
            const reverse = idx % 2 === 1
            return (
              <div
                key={ch.n}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center py-16 lg:py-24 border-t border-[#DDD9CE]"
              >
                <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="num-stroke text-[110px] lg:text-[165px] leading-none">
                    {ch.n}
                  </div>
                  <div className="mt-4 eyebrow text-[#1A96A6]">
                    Chapter {ch.n} · {ch.caption}
                  </div>
                </div>
                <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
                  <h3 className="font-serif text-4xl lg:text-6xl text-[#133155] leading-[1.04]">
                    {ch.title}
                  </h3>
                  <div className="mt-6 h-[2px] w-16 bg-[#C9A23F]" />
                  <p className="mt-7 text-lg lg:text-xl text-[#4B6178] leading-relaxed max-w-xl">
                    {ch.body}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
