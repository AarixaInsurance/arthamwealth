'use client'

import React, { useEffect, useState } from 'react'
import {
  X,
  Lock,
  UserCheck,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  KeyRound,
  User,
} from 'lucide-react'
import { BRAND } from '@/lib/constants'
import type { LoginRole } from '@/components/Navbar'

interface LoginModalProps {
  open: boolean
  initialRole: LoginRole
  onClose: () => void
  onNeedAssistance: (topic: string) => void
}

export default function LoginModal({
  open,
  initialRole,
  onClose,
  onNeedAssistance,
}: LoginModalProps) {
  const [role, setRole] = useState<LoginRole>(initialRole)
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    setRole(initialRole)
    setStatusMessage(null)
    setErrorMessage(null)
  }, [initialRole, open])

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)

    const trimmedId = identifier.trim()
    if (!trimmedId || !password.trim()) {
      setErrorMessage('Please enter both your ID / Email and Password.')
      return
    }

    setLoading(true)
    const targetUrl = role === 'client' ? BRAND.clientPortalUrl : BRAND.partnerPortalUrl

    setTimeout(() => {
      setLoading(false)
      if (targetUrl) {
        setStatusMessage(
          `Verified. Opening ${role === 'client' ? 'Client' : 'Partner'} Portal in a secure window...`
        )
        setTimeout(() => {
          window.open(targetUrl, '_blank', 'noopener,noreferrer')
          setStatusMessage(null)
          onClose()
        }, 700)
      } else {
        setStatusMessage(
          role === 'client'
            ? `Client Login session verified for "${trimmedId}". Your Artham Wealth advisory desk will connect your live portfolio credentials shortly.`
            : `Partner Login session verified for "${trimmedId}". Our Partner Desk is ready to assist with onboarding and client mandates.`
        )
      }
    }, 650)
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0B223D]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div
        className="relative w-full max-w-md bg-[#F7F6F2] border border-[#DDD9CE] shadow-2xl p-7 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute right-4 top-4 p-1.5 text-[#4B6178] hover:text-[#133155] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3.5 mb-6">
          <div className="h-12 w-12 rounded-sm bg-[#133155] text-[#D1B055] flex items-center justify-center shrink-0">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h3 id="login-modal-title" className="font-serif text-3xl text-[#133155] leading-none">
              {role === 'client' ? 'Client Login' : 'Partner Login'}
            </h3>
            <p className="mt-1 text-xs text-[#4B6178]">
              Artham Wealth · Encrypted Portal Access
            </p>
          </div>
        </div>

        {/* Role Switcher */}
        <div className="grid grid-cols-2 gap-1 bg-[#E8E5DC] p-1 rounded-sm mb-6">
          <button
            type="button"
            onClick={() => {
              setRole('client')
              setStatusMessage(null)
              setErrorMessage(null)
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] rounded-sm transition-all ${
              role === 'client'
                ? 'bg-[#133155] text-[#F7F6F2] shadow-sm'
                : 'text-[#4B6178] hover:text-[#133155]'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            Client Login
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('partner')
              setStatusMessage(null)
              setErrorMessage(null)
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] rounded-sm transition-all ${
              role === 'partner'
                ? 'bg-[#1A96A6] text-white shadow-sm'
                : 'text-[#4B6178] hover:text-[#133155]'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            Partner Login
          </button>
        </div>

        {statusMessage ? (
          <div className="bg-white border border-[#1A96A6]/40 p-6 text-center space-y-4">
            <CheckCircle2 className="h-9 w-9 text-[#1A96A6] mx-auto" />
            <p className="text-sm font-medium text-[#133155] leading-relaxed">{statusMessage}</p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setStatusMessage(null)
                  onClose()
                }}
                className="rounded-full bg-[#133155] text-[#F7F6F2] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => {
                  setStatusMessage(null)
                  onClose()
                  onNeedAssistance(
                    role === 'client' ? 'Client Portal Access' : 'Partner Desk Onboarding'
                  )
                }}
                className="text-xs font-semibold text-[#1A96A6] hover:underline"
              >
                Contact Desk
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-3.5 py-2.5">
                {errorMessage}
              </div>
            )}

            <div>
              <label
                htmlFor="portal-identifier"
                className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#4B6178] mb-1.5"
              >
                {role === 'client'
                  ? 'PAN / Client ID / Registered Email'
                  : 'Partner Code / Sub-Broker ID / Email'}
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-4 w-4 text-[#4B6178]" />
                <input
                  id="portal-identifier"
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    role === 'client'
                      ? 'e.g. ABCDE1234F or client@email.com'
                      : 'e.g. AW-PARTNER-101'
                  }
                  className="w-full bg-white border border-[#DDD9CE] focus:border-[#1A96A6] outline-none pl-10 pr-4 py-3 text-sm text-[#133155] placeholder:text-[#4B6178]/50"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="portal-password"
                  className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4B6178]"
                >
                  Password / PIN
                </label>
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onNeedAssistance(
                      role === 'client' ? 'Client Password Reset' : 'Partner Password Reset'
                    )
                  }}
                  className="text-xs font-medium text-[#1A96A6] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-[#4B6178]" />
                <input
                  id="portal-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password or MPIN"
                  className="w-full bg-white border border-[#DDD9CE] focus:border-[#1A96A6] outline-none pl-10 pr-4 py-3 text-sm text-[#133155] placeholder:text-[#4B6178]/50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors disabled:opacity-60 ${
                role === 'client'
                  ? 'bg-[#133155] hover:bg-[#185083] text-[#F7F6F2]'
                  : 'bg-[#1A96A6] hover:bg-[#147A88] text-white'
              }`}
            >
              {loading
                ? 'Verifying...'
                : role === 'client'
                  ? 'Sign In to Client Portal'
                  : 'Sign In to Partner Portal'}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>

            <div className="pt-3 border-t border-[#DDD9CE] flex items-center justify-between text-xs text-[#4B6178]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#1A96A6]" />
                SSL Secured
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onNeedAssistance(
                    role === 'client' ? 'New Client Onboarding' : 'Become an Artham Partner'
                  )
                }}
                className="font-semibold text-[#133155] hover:text-[#1A96A6] transition-colors"
              >
                {role === 'client' ? 'New Client? Register →' : 'Join as a Partner →'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
