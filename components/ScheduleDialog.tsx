'use client'

import React, { useEffect, useState } from 'react'
import { X, Loader2, CheckCircle2 } from 'lucide-react'

interface ScheduleDialogProps {
  open: boolean
  initialInterest?: string
  onClose: () => void
}

export default function ScheduleDialog({
  open,
  initialInterest,
  onClose,
}: ScheduleDialogProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '11:00',
    interest: initialInterest || 'Mutual Funds',
    notes: '',
  })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (initialInterest) {
      setForm((prev) => ({ ...prev, interest: initialInterest }))
    }
    setDone(false)
    setError(null)
  }, [initialInterest, open])

  if (!open) return null

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.preferredDate) {
      setError('Please fill in name, email, phone, and preferred date.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'meeting', ...form }),
      })
      if (!res.ok) throw new Error('Request failed')
      setDone(true)
    } catch {
      setError('Could not schedule right now. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputCls =
    'w-full bg-transparent border-b border-[#DDD9CE] focus:border-[#1A96A6] outline-none py-3 text-[#133155] placeholder:text-[#4B6178]/45'

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0B223D]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-dialog-title"
    >
      <div
        className="relative bg-[#F7F6F2] max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-[#DDD9CE] shadow-2xl p-8 lg:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close schedule dialog"
          className="absolute top-4 right-4 p-1.5 text-[#133155] hover:text-[#1A96A6]"
        >
          <X className="h-5 w-5" />
        </button>

        {done ? (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="h-12 w-12 text-[#1A96A6] mx-auto" />
            <h3 className="font-serif text-4xl text-[#133155]">Meeting Requested</h3>
            <p className="text-sm text-[#4B6178] max-w-md mx-auto leading-relaxed">
              Thank you, {form.name}. Our advisor will confirm your{' '}
              <span className="font-semibold text-[#133155]">{form.interest}</span> session for{' '}
              {form.preferredDate} shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-[#133155] text-[#F7F6F2] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em]"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow text-[#1A96A6]">Schedule a Consultation</p>
            <h3
              id="schedule-dialog-title"
              className="mt-4 font-serif text-4xl lg:text-5xl text-[#133155] leading-tight"
            >
              A 30-minute conversation.
            </h3>
            <p className="mt-2 text-[#4B6178]">
              Zero pressure. Complete clarity on your wealth &amp; protection roadmap.
            </p>

            {error && (
              <div className="mt-5 bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-3">
                {error}
              </div>
            )}

            <form onSubmit={submit} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                  Name
                </label>
                <input
                  required
                  className={inputCls}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className={inputCls}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                  Phone
                </label>
                <input
                  required
                  className={inputCls}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                  Interested In
                </label>
                <select
                  className={inputCls}
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                >
                  <option>Mutual Funds</option>
                  <option>Systematic Investment Plans</option>
                  <option>SIP Planning</option>
                  <option>Portfolio Management (PMS)</option>
                  <option>Alternative Investments (AIF &amp; SIF)</option>
                  <option>Bonds &amp; Corporate Deposits</option>
                  <option>GIFT City &amp; NRI Desk</option>
                  <option>Life &amp; Health Insurance</option>
                  <option>Asset &amp; Corporate Risk</option>
                  <option>Retirement</option>
                  <option>Child Education</option>
                  <option>Partner Onboarding</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  className={inputCls}
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                  Preferred Time
                </label>
                <input
                  type="time"
                  className={inputCls}
                  value={form.preferredTime}
                  onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                  Notes (optional)
                </label>
                <textarea
                  rows={3}
                  className={`${inputCls} resize-none`}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
              <div className="md:col-span-2 flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 bg-[#C9A23F] hover:bg-[#D1B055] text-[#0B223D] px-7 py-4 rounded-full text-xs font-bold uppercase tracking-[0.16em] disabled:opacity-60"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Confirm Meeting'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
