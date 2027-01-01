'use client'

import React, { useMemo, useState } from 'react'
import { Calculator, TrendingUp, Landmark, Wallet, GraduationCap, ArrowRight } from 'lucide-react'

function formatINR(n: number): string {
  if (!Number.isFinite(n) || n < 0) return '₹0'
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

interface SliderRowProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (val: number) => void
  suffix?: '%' | 'yr'
  id: string
}

function SliderRow({ label, value, min, max, step, onChange, suffix, id }: SliderRowProps) {
  const fmt = (v: number) =>
    suffix === '%' ? `${v}%` : suffix === 'yr' ? `${v} yr` : formatINR(v)

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-sm text-[#133155]/85 font-medium">
          {label}
        </label>
        <span className="font-serif text-2xl text-[#133155] font-semibold">{fmt(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[#1A96A6] h-1.5 cursor-pointer bg-[#DDD9CE] rounded-lg"
      />
      <div className="flex justify-between text-[10px] uppercase tracking-[0.18em] text-[#4B6178] mt-1.5">
        <span>{fmt(min)}</span>
        <span>{fmt(max)}</span>
      </div>
    </div>
  )
}

type CalcTab = 'sip' | 'lumpsum' | 'swp' | 'goal'

interface CalculatorsProps {
  onBuildPlan: (interest: string) => void
}

export default function Calculators({ onBuildPlan }: CalculatorsProps) {
  const [tab, setTab] = useState<CalcTab>('sip')

  // SIP
  const [sipMonthly, setSipMonthly] = useState(15000)
  const [sipYears, setSipYears] = useState(15)
  const [sipRate, setSipRate] = useState(12)

  // Lumpsum
  const [lumpAmount, setLumpAmount] = useState(500000)
  const [lumpYears, setLumpYears] = useState(10)
  const [lumpRate, setLumpRate] = useState(12)

  // SWP
  const [swpCorpus, setSwpCorpus] = useState(5000000)
  const [swpMonthly, setSwpMonthly] = useState(35000)
  const [swpRate, setSwpRate] = useState(8)
  const [swpYears, setSwpYears] = useState(15)

  // Goal (Retirement / Child Education)
  const [goalType, setGoalType] = useState<'Retirement' | 'Child Education'>('Retirement')
  const [goalTargetToday, setGoalTargetToday] = useState(5000000)
  const [goalYears, setGoalYears] = useState(15)
  const [goalInflation, setGoalInflation] = useState(6)
  const [goalReturn, setGoalReturn] = useState(12)

  const sip = useMemo(() => {
    const n = sipYears * 12
    const r = sipRate / 12 / 100
    const fv = sipMonthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
    const invested = sipMonthly * n
    return { fv, invested, gains: fv - invested }
  }, [sipMonthly, sipYears, sipRate])

  const lumpsum = useMemo(() => {
    const fv = lumpAmount * Math.pow(1 + lumpRate / 100, lumpYears)
    return { fv, invested: lumpAmount, gains: fv - lumpAmount }
  }, [lumpAmount, lumpYears, lumpRate])

  const swp = useMemo(() => {
    const months = swpYears * 12
    const r = swpRate / 100 / 12
    let balance = swpCorpus
    let withdrawn = 0
    for (let i = 0; i < months; i++) {
      balance = balance * (1 + r) - swpMonthly
      if (balance <= 0) {
        withdrawn += Math.max(0, swpMonthly + balance)
        balance = 0
        break
      }
      withdrawn += swpMonthly
    }
    return { remaining: balance, withdrawn }
  }, [swpCorpus, swpMonthly, swpRate, swpYears])

  const goal = useMemo(() => {
    const futureCorpus = goalTargetToday * Math.pow(1 + goalInflation / 100, goalYears)
    const n = goalYears * 12
    const r = goalReturn / 12 / 100
    const monthlySip = futureCorpus / (((Math.pow(1 + r, n) - 1) / r) * (1 + r))
    return { futureCorpus, monthlySip }
  }, [goalTargetToday, goalYears, goalInflation, goalReturn])

  return (
    <section id="calculators" className="bg-[#F7F6F2] relative">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#1A96A6]">Plan Your Numbers</p>
            <h2 className="mt-5 font-serif text-4xl lg:text-6xl text-[#133155] leading-[1.0] tracking-tight">
              Visualise your <em className="italic text-[#1A96A6]">compounding</em>
              <br />
              before you invest.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#4B6178] leading-relaxed">
              Interactive calculators for SIPs, lump-sum investments, SWP monthly cash flow,
              and inflation-adjusted retirement or education targets.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-b border-[#DDD9CE]" role="tablist">
          {[
            { id: 'sip' as const, label: 'SIP Calculator', icon: TrendingUp },
            { id: 'lumpsum' as const, label: 'Lumpsum', icon: Landmark },
            { id: 'swp' as const, label: 'SWP Income', icon: Wallet },
            { id: 'goal' as const, label: 'Retirement & Child', icon: GraduationCap },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] border-b-2 -mb-px transition-colors ${
                tab === t.id
                  ? 'border-[#C9A23F] text-[#133155]'
                  : 'border-transparent text-[#4B6178] hover:text-[#133155]'
              }`}
            >
              <t.icon className="h-4 w-4 text-[#1A96A6]" />
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'sip' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#DDD9CE] p-8 lg:p-10 space-y-7">
              <div className="flex items-center gap-3">
                <Calculator className="h-5 w-5 text-[#1A96A6]" />
                <h3 className="font-serif text-3xl text-[#133155]">Systematic Investment Plan</h3>
              </div>
              <SliderRow
                id="sip-monthly"
                label="Monthly Investment"
                value={sipMonthly}
                min={1000}
                max={200000}
                step={500}
                onChange={setSipMonthly}
              />
              <SliderRow
                id="sip-years"
                label="Investment Period"
                value={sipYears}
                min={1}
                max={40}
                step={1}
                suffix="yr"
                onChange={setSipYears}
              />
              <SliderRow
                id="sip-rate"
                label="Expected Annual Return"
                value={sipRate}
                min={4}
                max={20}
                step={0.5}
                suffix="%"
                onChange={setSipRate}
              />
            </div>

            <div className="lg:col-span-5 bg-[#0B223D] text-[#F7F6F2] p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="eyebrow text-[#11B5CA]">Projected Outcome</p>
                <div className="mt-5">
                  <div className="text-xs uppercase tracking-[0.18em] text-[#F7F6F2]/60">
                    Future Value
                  </div>
                  <div className="mt-2 font-serif text-5xl text-[#F7F6F2]">
                    {formatINR(sip.fv)}
                  </div>
                </div>

                <div className="mt-7 h-2.5 w-full rounded-full bg-white/10 overflow-hidden flex">
                  <div
                    className="bg-[#1A96A6] h-full"
                    style={{ width: `${Math.round((sip.invested / sip.fv) * 100)}%` }}
                  />
                  <div className="bg-[#D1B055] h-full flex-1" />
                </div>

                <div className="mt-7 grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-[#11B5CA]">
                      Total Invested
                    </div>
                    <div className="mt-1 font-serif text-2xl">{formatINR(sip.invested)}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-[#D1B055]">
                      Estimated Gain
                    </div>
                    <div className="mt-1 font-serif text-2xl text-[#D1B055]">
                      {formatINR(sip.gains)}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBuildPlan('Systematic Investment Plans (SIP)')}
                className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Start This Plan <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {tab === 'lumpsum' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#DDD9CE] p-8 lg:p-10 space-y-7">
              <div className="flex items-center gap-3">
                <Landmark className="h-5 w-5 text-[#1A96A6]" />
                <h3 className="font-serif text-3xl text-[#133155]">Lump-Sum Planner</h3>
              </div>
              <SliderRow
                id="lump-amount"
                label="One-Time Investment"
                value={lumpAmount}
                min={25000}
                max={10000000}
                step={25000}
                onChange={setLumpAmount}
              />
              <SliderRow
                id="lump-years"
                label="Time Horizon"
                value={lumpYears}
                min={1}
                max={35}
                step={1}
                suffix="yr"
                onChange={setLumpYears}
              />
              <SliderRow
                id="lump-rate"
                label="Expected Annual Return"
                value={lumpRate}
                min={4}
                max={20}
                step={0.5}
                suffix="%"
                onChange={setLumpRate}
              />
            </div>

            <div className="lg:col-span-5 bg-[#0B223D] text-[#F7F6F2] p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="eyebrow text-[#11B5CA]">Projected Value</p>
                <div className="mt-5">
                  <div className="text-xs uppercase tracking-[0.18em] text-[#F7F6F2]/60">
                    Future Value
                  </div>
                  <div className="mt-2 font-serif text-5xl">{formatINR(lumpsum.fv)}</div>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-[#11B5CA]">
                      Principal
                    </div>
                    <div className="mt-1 font-serif text-2xl">{formatINR(lumpsum.invested)}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-[#D1B055]">
                      Wealth Gain
                    </div>
                    <div className="mt-1 font-serif text-2xl text-[#D1B055]">
                      {formatINR(lumpsum.gains)}
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onBuildPlan('Mutual Funds')}
                className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Plan Allocation <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {tab === 'swp' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#DDD9CE] p-8 lg:p-10 space-y-7">
              <div className="flex items-center gap-3">
                <Wallet className="h-5 w-5 text-[#1A96A6]" />
                <h3 className="font-serif text-3xl text-[#133155]">
                  Systematic Withdrawal Plan (SWP)
                </h3>
              </div>
              <SliderRow
                id="swp-corpus"
                label="Initial Corpus"
                value={swpCorpus}
                min={500000}
                max={30000000}
                step={250000}
                onChange={setSwpCorpus}
              />
              <SliderRow
                id="swp-monthly"
                label="Monthly Withdrawal"
                value={swpMonthly}
                min={5000}
                max={250000}
                step={2500}
                onChange={setSwpMonthly}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <SliderRow
                  id="swp-rate"
                  label="Expected Return"
                  value={swpRate}
                  min={4}
                  max={14}
                  step={0.5}
                  suffix="%"
                  onChange={setSwpRate}
                />
                <SliderRow
                  id="swp-years"
                  label="Withdrawal Duration"
                  value={swpYears}
                  min={1}
                  max={30}
                  step={1}
                  suffix="yr"
                  onChange={setSwpYears}
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0B223D] text-[#F7F6F2] p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="eyebrow text-[#11B5CA]">Remaining Corpus ({swpYears} Yrs)</p>
                <div className="mt-4 font-serif text-5xl">{formatINR(swp.remaining)}</div>
                <div className="mt-8 grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-[#11B5CA]">
                      Initial Corpus
                    </div>
                    <div className="mt-1 font-serif text-2xl">{formatINR(swpCorpus)}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-[#D1B055]">
                      Total Withdrawn
                    </div>
                    <div className="mt-1 font-serif text-2xl text-[#D1B055]">
                      {formatINR(swp.withdrawn)}
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onBuildPlan('Retirement & SWP Income')}
                className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Plan Retirement Cashflow <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {tab === 'goal' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#DDD9CE] p-8 lg:p-10 space-y-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-[#1A96A6]" />
                  <h3 className="font-serif text-3xl text-[#133155]">{goalType} Planner</h3>
                </div>
                <div className="inline-flex rounded-full bg-[#F7F6F2] p-1 border border-[#DDD9CE]">
                  {(['Retirement', 'Child Education'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGoalType(g)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        goalType === g
                          ? 'bg-[#133155] text-[#F7F6F2]'
                          : 'text-[#4B6178] hover:text-[#133155]'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <SliderRow
                id="goal-target"
                label="Goal Cost in Today's Value"
                value={goalTargetToday}
                min={500000}
                max={50000000}
                step={250000}
                onChange={setGoalTargetToday}
              />
              <SliderRow
                id="goal-years"
                label="Years to Goal"
                value={goalYears}
                min={3}
                max={35}
                step={1}
                suffix="yr"
                onChange={setGoalYears}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <SliderRow
                  id="goal-inflation"
                  label="Assumed Inflation"
                  value={goalInflation}
                  min={3}
                  max={12}
                  step={0.5}
                  suffix="%"
                  onChange={setGoalInflation}
                />
                <SliderRow
                  id="goal-return"
                  label="Expected Return"
                  value={goalReturn}
                  min={6}
                  max={16}
                  step={0.5}
                  suffix="%"
                  onChange={setGoalReturn}
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0B223D] text-[#F7F6F2] p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="eyebrow text-[#11B5CA]">Inflation-Adjusted Target</p>
                <div className="mt-4">
                  <div className="text-xs uppercase tracking-[0.18em] text-[#F7F6F2]/60">
                    Future Corpus Needed
                  </div>
                  <div className="mt-2 font-serif text-4xl lg:text-5xl text-[#F7F6F2]">
                    {formatINR(goal.futureCorpus)}
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/15">
                  <div className="text-xs uppercase tracking-[0.18em] text-[#D1B055]">
                    Monthly SIP Required
                  </div>
                  <div className="mt-2 font-serif text-3xl lg:text-4xl text-[#D1B055]">
                    {formatINR(goal.monthlySip)} / mo
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onBuildPlan(`${goalType} Planning`)}
                className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Create Goal Plan <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
