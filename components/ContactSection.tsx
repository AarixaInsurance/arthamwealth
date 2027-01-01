'use client'

import React, { useEffect, useState } from 'react'
import { Mail, Phone, MapPin, ArrowRight, Loader2, CheckCircle2, UserCheck } from 'lucide-react'
import { BRAND } from '@/lib/constants'

interface ContactSectionProps {
  preselectedTopic?: string
}

export default function ContactSection({ preselectedTopic }: ContactSectionProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: preselectedTopic || 'Mutual Funds',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  useEffect(() => {
    if (preselectedTopic) {
      setForm((prev) => ({ ...prev, topic: preselectedTopic }))
      return
    }
    const topicParam = new URLSearchParams(window.location.search).get('topic')
    if (topicParam) {
      setForm((prev) => ({ ...prev, topic: topicParam }))
    }
  }, [preselectedTopic])

  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback(null)
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFeedback({ type: 'err', text: 'Please fill in your name, email, and message.' })
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'contact', ...form }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Could not submit inquiry')
      setFeedback({
        type: 'ok',
        text: 'Thank you! Our team has received your callback request and will connect within one business day.',
      })
      setForm({
        name: '',
        email: '',
        phone: '',
        topic: 'Mutual Funds',
        message: '',
      })
    } catch {
      setFeedback({ type: 'err', text: 'Unable to submit right now. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const inputCls =
    'w-full bg-transparent border-b border-[#DDD9CE] focus:border-[#1A96A6] outline-none py-3 text-[#133155] placeholder:text-[#4B6178]/45 transition-colors'

  return (
    <section id="contact" className="bg-white border-t border-[#DDD9CE]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#1A96A6]">Kolkata Distribution Desk</p>
            <h2 className="mt-5 font-serif text-4xl lg:text-6xl text-[#133155] leading-[1.0] tracking-tight">
              Connect with{' '}
              <em className="italic text-[#1A96A6]">{BRAND.name}</em>
            </h2>
            <p className="mt-6 text-base text-[#4B6178] max-w-md leading-relaxed">
              Whether you are starting a monthly SIP or reviewing existing mutual fund folios,
              reach out for a clear, jargon-free conversation.
            </p>

            <div className="mt-9 space-y-5">
              <div className="flex items-start gap-4">
                <UserCheck className="h-5 w-5 text-[#C9A23F] mt-1 shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                    ARN Holder
                  </div>
                  <div className="font-serif text-xl text-[#133155]">{BRAND.holderName}</div>
                  <div className="text-xs text-[#1A96A6] font-semibold mt-0.5">
                    {BRAND.arn} · EUIN: {BRAND.euin}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#C9A23F] mt-1 shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                    Phone / WhatsApp
                  </div>
                  <a
                    href="tel:+919804421440"
                    className="font-serif text-xl text-[#133155] hover:text-[#1A96A6]"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-[#C9A23F] mt-1 shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                    Email
                  </div>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-serif text-xl text-[#133155] hover:text-[#1A96A6]"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#C9A23F] mt-1 shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                    Office Address
                  </div>
                  <div className="font-serif text-lg text-[#133155]">{BRAND.address}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={submitContact}
              className="bg-[#F7F6F2] border border-[#DDD9CE] p-8 lg:p-12 space-y-7"
            >
              {feedback && (
                <div
                  className={`p-4 border text-sm flex items-start gap-2.5 ${
                    feedback.type === 'ok'
                      ? 'bg-[#1A96A6]/10 border-[#1A96A6]/35 text-[#133155]'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}
                >
                  {feedback.type === 'ok' && (
                    <CheckCircle2 className="h-4 w-4 text-[#1A96A6] mt-0.5 shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    className={inputCls}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Anirban Chatterjee"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className={inputCls}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="contact-phone"
                    className={inputCls}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98xxxxxxxx"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-topic"
                    className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="contact-topic"
                    className={inputCls}
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    <option>Mutual Funds</option>
                    <option>Systematic Investment Plans</option>
                    <option>Hybrid &amp; Dynamic Allocation</option>
                    <option>Retirement &amp; SWP Income</option>
                    <option>Bonds &amp; Corporate Deposits</option>
                    <option>Life, Health &amp; Asset Protection</option>
                    <option>Retirement</option>
                    <option>Child Education</option>
                    <option>Partner Desk Onboarding</option>
                    <option>Client Portal Access</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    className={`${inputCls} resize-none`}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your investment goals, folio review needs, or partner inquiry..."
                  />
                </div>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
                <p className="text-xs text-[#4B6178] max-w-md">
                  Your details stay strictly confidential with the Artham Wealth desk.
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 bg-[#133155] hover:bg-[#1A96A6] text-[#F7F6F2] px-7 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Request Callback
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
