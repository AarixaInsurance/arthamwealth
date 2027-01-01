import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Clock,
  Info,
  Users,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { BRAND, SOLUTIONS } from '@/lib/constants'

export function generateStaticParams() {
  return SOLUTIONS.map((sol) => ({ slug: sol.id }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const sol = SOLUTIONS.find((s) => s.id === params.slug)
  if (!sol) {
    return { title: 'Solution Not Found | Artham Wealth' }
  }
  return {
    title: `${sol.title} | Artham Wealth`,
    description: sol.desc,
  }
}

export default function SolutionDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const solution = SOLUTIONS.find((s) => s.id === params.slug)
  if (!solution) {
    notFound()
  }

  const otherSolutions = SOLUTIONS.filter((s) => s.id !== solution.id)

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#133155] flex flex-col">
      <Navbar />

      {/* Header Hero Banner */}
      <section className="bg-[#0B223D] text-[#F7F6F2] pt-32 pb-16 lg:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 82% 25%, rgba(26, 150, 166, 0.22), transparent 46%), linear-gradient(135deg, #091B30 0%, #133155 60%, #0B223D 100%)',
          }}
        />
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-10">
          <Link
            href="/#solutions"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#11B5CA] hover:text-[#D1B055] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All Solutions
          </Link>

          <p className="mt-6 eyebrow text-[#D1B055]">{solution.tagline}</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#F7F6F2]">
            {solution.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F7F6F2]/80 max-w-3xl leading-relaxed font-light">
            {solution.overview}
          </p>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
            <div className="bg-white/5 border border-white/15 px-5 py-4 flex items-start gap-3">
              <Clock className="h-5 w-5 text-[#11B5CA] shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#F7F6F2]/60">
                  Typical Horizon
                </div>
                <div className="mt-1 text-sm font-semibold text-[#F7F6F2]">
                  {solution.horizon}
                </div>
              </div>
            </div>
            <div className="bg-white/5 border border-white/15 px-5 py-4 flex items-start gap-3">
              <Users className="h-5 w-5 text-[#D1B055] shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#F7F6F2]/60">
                  Best Suited For
                </div>
                <div className="mt-1 text-sm font-semibold text-[#F7F6F2]">
                  {solution.idealFor}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Brief Details */}
      <main className="flex-1 mx-auto max-w-[1200px] w-full px-6 lg:px-10 py-16 lg:py-20 space-y-14">
        <div>
          <p className="eyebrow text-[#1A96A6]">Key Highlights</p>
          <h2 className="mt-3 font-serif text-3xl lg:text-4xl text-[#133155]">
            How {solution.title} support your plan
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {solution.keyPoints.map((pt) => (
              <div
                key={pt.title}
                className="bg-white border border-[#DDD9CE] p-7 space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-[#1A96A6] shrink-0" />
                  <h3 className="font-serif text-2xl text-[#133155]">{pt.title}</h3>
                </div>
                <p className="text-sm text-[#4B6178] leading-relaxed">{pt.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Considerations & Next Step */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#DDD9CE] p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-[#133155]">
              <Info className="h-5 w-5 text-[#C9A23F]" />
              <h3 className="font-serif text-2xl">Key Considerations</h3>
            </div>
            <ul className="space-y-3 text-sm text-[#4B6178] leading-relaxed">
              {solution.considerations.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1A96A6] mt-2 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#0B223D] text-[#F7F6F2] p-8 flex flex-col justify-between">
            <div>
              <p className="eyebrow text-[#11B5CA]">Next Step</p>
              <h3 className="mt-3 font-serif text-3xl leading-snug">
                Explore {solution.title}
              </h3>
              <p className="mt-3 text-sm text-[#F7F6F2]/75 leading-relaxed">
                Request a callback with your timeline or run numbers in our interactive
                calculators.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              {(solution.id === 'mutual-funds' || solution.id === 'sip') && (
                <a
                  href={BRAND.clientPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A96A6] hover:bg-[#147A88] text-white px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                >
                  {solution.id === 'mutual-funds' ? 'Invest Now' : 'Start SIP'}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <Link
                href={`/?topic=${encodeURIComponent(
                  solution.id === 'loans'
                    ? 'Home Loan'
                    : solution.id === 'insurance'
                      ? 'Life & Asset Protection'
                      : solution.title
                )}#contact`}
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                Request Callback
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#calculators"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 hover:border-[#11B5CA] text-[#F7F6F2] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
              >
                <Calculator className="h-4 w-4 text-[#11B5CA]" />
                Calculators
              </Link>
            </div>
          </div>
        </div>

        {/* Other Solutions */}
        <div className="pt-8 border-t border-[#DDD9CE]">
          <p className="eyebrow text-[#1A96A6]">Explore More</p>
          <h3 className="mt-3 font-serif text-3xl text-[#133155]">Other Solutions</h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherSolutions.map((item) => (
              <Link
                key={item.id}
                href={`/solutions/${item.id}`}
                className="bg-white border border-[#DDD9CE] hover:border-[#1A96A6] p-5 flex items-center justify-between gap-4 transition-colors group"
              >
                <div>
                  <div className="font-serif text-xl text-[#133155] group-hover:text-[#1A96A6] transition-colors">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#4B6178] mt-1">{item.horizon}</div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#1A96A6] shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
