'use client'

import React, { useEffect, useState } from 'react'
import { Mail, Phone, MapPin, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react'
import { BRAND } from '@/lib/constants'

interface ContactSectionProps {
  preselectedTopic?: string
}

export default function ContactSection({ preselectedTopic }: ContactSectionProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: preselectedTopic || 'Mutual Funds & Wealth Creation',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  const [newsEmail, setNewsEmail] = useState('')
  const [newsLoading, setNewsLoading] = useState(false)
  const [newsFeedback, setNewsFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  useEffect(() => {
    if (preselectedTopic) {
      setForm((prev) => ({ ...prev, topic: preselectedTopic }))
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
        text: 'Thank you! Our advisory desk has received your note and will connect within 24 hours.',
      })
      setForm({
        name: '',
        email: '',
        phone: '',
        topic: 'Mutual Funds & Wealth Creation',
        message: '',
      })
    } catch {
      setFeedback({ type: 'err', text: 'Unable to submit right now. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const submitNewsletter = async (e: React.FormEvent) => {
    e.preventDefault()
    setNewsFeedback(null)
    if (!newsEmail.trim()) return
    setNewsLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'newsletter', email: newsEmail }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Subscription failed')
      setNewsFeedback({ type: 'ok', text: 'Subscribed to Artham Wealth market notes.' })
      setNewsEmail('')
    } catch {
      setNewsFeedback({ type: 'err', text: 'Could not subscribe. Please check your email.' })
    } finally {
      setNewsLoading(false)
    }
  }

  const inputCls =
    'w-full bg-transparent border-b border-[#DDD9CE] focus:border-[#1A96A6] outline-none py-3 text-[#133155] placeholder:text-[#4B6178]/45 transition-colors'

  return (
    <section id="contact" className="bg-[#F7F6F2]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#1A96A6]">Begin the Conversation</p>
            <h2 className="mt-6 font-serif text-5xl lg:text-7xl text-[#133155] leading-[0.98] tracking-tight">
              A purposeful
              <br />
              <em className="italic text-[#1A96A6]">conversation.</em>
            </h2>
            <p className="mt-7 text-base lg:text-lg text-[#4B6178] max-w-md leading-relaxed">
              Share where your portfolio stands today and the milestones ahead. Our team
              will listen first and structure from clarity.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#C9A23F] mt-1 shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                    Phone
                  </div>
                  <div className="font-serif text-xl text-[#133155]">{BRAND.phone}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-[#C9A23F] mt-1 shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                    Email
                  </div>
                  <div className="font-serif text-xl text-[#133155]">{BRAND.email}</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#C9A23F] mt-1 shrink-0" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]">
                    Advisory Desk
                  </div>
                  <div className="font-serif text-xl text-[#133155]">{BRAND.address}</div>
                </div>
              </div>
            </div>

            <form onSubmit={submitNewsletter} className="mt-12">
              <p className="eyebrow text-[#133155]/75">Market Briefings · Monthly Notes</p>
              <div className="mt-4 flex gap-3 items-end">
                <input
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="your@email.com"
                  aria-label="Newsletter email"
                  className={inputCls}
                />
                <button
                  type="submit"
                  disabled={newsLoading}
                  className="shrink-0 inline-flex items-center gap-2 bg-[#133155] text-[#F7F6F2] px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1A96A6] transition-colors disabled:opacity-60"
                >
                  {newsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Subscribe'}
                </button>
              </div>
              {newsFeedback && (
                <p
                  className={`mt-2.5 text-xs ${
                    newsFeedback.type === 'ok' ? 'text-[#1A96A6]' : 'text-red-600'
                  }`}
                >
                  {newsFeedback.text}
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={submitContact}
              className="bg-white border border-[#DDD9CE] p-8 lg:p-12 space-y-7"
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
                    placeholder="Rajeshwar Kulkarni"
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
                    placeholder="name@company.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="text-[11px] uppercase tracking-[0.2em] text-[#4B6178]"
                  >
                    Phone (optional)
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
                    <option>Mutual Funds &amp; Wealth Creation</option>
                    <option>Systematic Investment Plans</option>
                    <option>Portfolio Management (PMS)</option>
                    <option>Alternative Investments (AIF &amp; SIF)</option>
                    <option>Bonds &amp; Corporate Deposits</option>
                    <option>GIFT City &amp; NRI Desk</option>
                    <option>Life &amp; Health Insurance</option>
                    <option>Asset &amp; Corporate Risk</option>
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
                    placeholder="Share your investment goals, portfolio review needs, or partner inquiry..."
                  />
                </div>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
                <p className="text-xs text-[#4B6178] max-w-md">
                  Your inquiry stays strictly confidential with the Artham Wealth advisory team.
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
                      Send Message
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
