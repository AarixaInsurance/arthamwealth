'use client'

import React from 'react'
import { PROCESS_CHAPTERS } from '@/lib/constants'

export default function StoryChapters() {
  return (
    <section id="story" className="relative bg-[#F7F6F2] grain">
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12 py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow text-[#1A96A6]">How We Work</p>
          <h2 className="mt-5 font-serif text-4xl lg:text-6xl text-[#133155] leading-[1.02] tracking-tight">
            Four clear steps.{' '}
            <em className="italic text-[#1A96A6]">One disciplined</em> path.
          </h2>
          <p className="mt-5 text-base lg:text-lg text-[#4B6178] max-w-2xl leading-relaxed">
            From mapping your goals to paperless KYC execution and periodic portfolio reviews,
            every step is built for clarity and long-term compounding.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_CHAPTERS.map((step) => (
            <div
              key={step.n}
              className="bg-white border border-[#DDD9CE] p-8 flex flex-col justify-between lift"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="num-stroke text-5xl leading-none">{step.n}</span>
                  <span className="eyebrow text-[#1A96A6]">{step.caption}</span>
                </div>
                <h3 className="mt-6 font-serif text-2xl lg:text-3xl text-[#133155] leading-snug">
                  {step.title}
                </h3>
                <div className="mt-4 h-[2px] w-12 bg-[#C9A23F]" />
                <p className="mt-4 text-sm text-[#4B6178] leading-relaxed">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
