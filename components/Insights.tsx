'use client'

import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { INSIGHTS } from '@/lib/constants'

interface InsightsProps {
  onReadInsight: (topic: string) => void
}

export default function Insights({ onReadInsight }: InsightsProps) {
  return (
    <section id="insights" className="bg-[#F7F6F2]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-32">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="eyebrow text-[#1A96A6]">Insights &amp; Perspectives</p>
            <h2 className="mt-6 font-serif text-5xl lg:text-7xl text-[#133155] leading-[0.98] tracking-tight max-w-3xl">
              Clear thinking.
              <br />
              <em className="italic text-[#1A96A6]">Steady</em> compounding.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#133155] border-b border-[#133155] pb-1 hover:text-[#1A96A6] hover:border-[#1A96A6] transition-colors self-start lg:self-auto"
          >
            Request Market Briefs <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INSIGHTS.map((post, idx) => (
            <article
              key={post.title}
              className="group lift bg-white border border-[#DDD9CE] flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div
                  className="h-40 p-6 flex flex-col justify-between relative overflow-hidden"
                  style={{
                    background:
                      idx === 0
                        ? 'linear-gradient(135deg, #0B223D 0%, #185083 100%)'
                        : idx === 1
                          ? 'linear-gradient(135deg, #133155 0%, #1A96A6 100%)'
                          : 'linear-gradient(135deg, #0B223D 0%, #133155 65%, #3B3219 100%)',
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#F7F6F2]/80">
                    <span className="text-[#11B5CA] font-bold">{post.tag}</span>
                    <span>{post.read}</span>
                  </div>
                  <div className="font-serif text-5xl text-white/15 leading-none select-none">
                    0{idx + 1}
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="font-serif text-2xl text-[#133155] leading-snug group-hover:text-[#1A96A6] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#4B6178] leading-relaxed">{post.summary}</p>
                </div>
              </div>

              <div className="px-8 pb-8">
                <button
                  type="button"
                  onClick={() => onReadInsight(post.tag)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#133155] hover:text-[#1A96A6] transition-colors"
                >
                  Discuss this note <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
