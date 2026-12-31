'use client'

import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/constants'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const item = TESTIMONIALS[index]

  const next = () => setIndex((p) => (p + 1) % TESTIMONIALS.length)
  const prev = () => setIndex((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section className="bg-[#0B223D] text-[#F7F6F2] relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow text-[#11B5CA]">Client &amp; Partner Voices</p>
            <h2 className="mt-6 font-serif text-5xl lg:text-6xl leading-[0.98]">
              Trusted across
              <br />
              <em className="italic text-[#D1B055]">generations</em>.
            </h2>
          </div>

          <div className="lg:col-span-8 relative">
            <Quote
              className="absolute -top-5 -left-2 h-14 w-14 text-[#1A96A6]/35"
              strokeWidth={1.2}
            />
            <blockquote className="relative font-serif text-3xl lg:text-5xl leading-[1.16] text-[#F7F6F2] italic">
              &ldquo;{item.quote}&rdquo;
            </blockquote>

            <div className="mt-10 flex items-center justify-between gap-4">
              <div>
                <div className="font-serif text-2xl text-[#F7F6F2]">{item.name}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-[#D1B055] mt-1">
                  {item.role}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="h-11 w-11 rounded-full border border-white/30 hover:border-[#11B5CA] hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="h-11 w-11 rounded-full border border-white/30 hover:border-[#D1B055] hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
