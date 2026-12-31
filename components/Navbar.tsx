'use client'

import React, { useEffect, useState } from 'react'
import { Menu, X, UserCheck, Briefcase, ArrowUpRight } from 'lucide-react'
import { BRAND, NAV_LINKS } from '@/lib/constants'

export type LoginRole = 'client' | 'partner'

interface NavbarProps {
  onOpenLogin: (role: LoginRole) => void
  onScheduleClick: () => void
}

export default function Navbar({ onOpenLogin, onScheduleClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-[#F7F6F2]/95 backdrop-blur-xl ${
        scrolled ? 'border-b border-[#DDD9CE] shadow-sm' : 'border-b border-[#DDD9CE]/50'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10 h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('home')
          }}
          className="flex items-center shrink-0"
          aria-label="Artham Wealth Home"
        >
          <img
            src={BRAND.logo}
            alt="Artham Wealth"
            className="h-12 sm:h-13 w-auto object-contain"
          />
        </a>

        <nav className="hidden xl:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="relative text-[12px] uppercase tracking-[0.16em] font-semibold text-[#133155] hover:text-[#1A96A6] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-[#C9A23F] after:transition-all"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenLogin('client')}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#133155] text-[#133155] hover:bg-[#133155] hover:text-[#F7F6F2] text-[12px] font-semibold uppercase tracking-[0.13em] px-4 py-2.5 transition-all"
          >
            <UserCheck className="h-3.5 w-3.5" />
            Client Login
          </button>

          <button
            type="button"
            onClick={() => onOpenLogin('partner')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1A96A6] hover:bg-[#147A88] text-white text-[12px] font-semibold uppercase tracking-[0.13em] px-4 py-2.5 transition-all"
          >
            <Briefcase className="h-3.5 w-3.5" />
            Partner Login
          </button>

          <button
            type="button"
            onClick={onScheduleClick}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A23F] hover:bg-[#B38C2D] text-[#0B223D] text-[12px] font-bold uppercase tracking-[0.13em] px-4 py-2.5 transition-all"
          >
            Talk to Advisor
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 text-[#133155] hover:text-[#1A96A6] transition-colors"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F6F2] border-t border-[#DDD9CE] px-6 py-6 space-y-4">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="text-left text-sm uppercase tracking-[0.16em] font-semibold text-[#133155] hover:text-[#1A96A6] py-1"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#DDD9CE] grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenLogin('client')
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#133155] text-[#133155] text-xs font-semibold uppercase tracking-[0.14em] px-4 py-3"
            >
              <UserCheck className="h-4 w-4" />
              Client Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenLogin('partner')
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A96A6] text-white text-xs font-semibold uppercase tracking-[0.14em] px-4 py-3"
            >
              <Briefcase className="h-4 w-4" />
              Partner Login
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onScheduleClick()
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A23F] text-[#0B223D] text-xs font-bold uppercase tracking-[0.15em] px-5 py-3.5"
          >
            Talk to an Advisor
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  )
}
