'use client'

import React, { useState } from 'react'
import Navbar, { type LoginRole } from '@/components/Navbar'
import Hero from '@/components/Hero'
import StoryChapters from '@/components/StoryChapters'
import Solutions from '@/components/Solutions'
import PortalAccess from '@/components/PortalAccess'
import Calculators from '@/components/Calculators'
import Testimonials from '@/components/Testimonials'
import Insights from '@/components/Insights'
import CTABanner from '@/components/CTABanner'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import LoginModal from '@/components/LoginModal'
import ScheduleDialog from '@/components/ScheduleDialog'

export default function HomePage() {
  const [loginOpen, setLoginOpen] = useState(false)
  const [loginRole, setLoginRole] = useState<LoginRole>('client')
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [scheduleInterest, setScheduleInterest] = useState('Mutual Funds')
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined)

  const openLogin = (role: LoginRole) => {
    setLoginRole(role)
    setLoginOpen(true)
  }

  const openSchedule = (interest = 'Mutual Funds') => {
    setScheduleInterest(interest)
    setScheduleOpen(true)
  }

  const jumpToContactWithTopic = (topic: string) => {
    setContactTopic(topic)
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2] text-[#133155]">
      <Navbar onOpenLogin={openLogin} onScheduleClick={() => openSchedule('Mutual Funds')} />

      <Hero
        onPrimary={() => openSchedule('Mutual Funds')}
        onExploreStory={() => scrollTo('story')}
        onOpenLogin={openLogin}
      />

      <StoryChapters />

      <Solutions onSelectSolution={(title) => openSchedule(title)} />

      <PortalAccess onOpenLogin={openLogin} />

      <Calculators onBuildPlan={(interest) => openSchedule(interest)} />

      <Testimonials />

      <Insights onReadInsight={(topic) => jumpToContactWithTopic(topic)} />

      <CTABanner onSchedule={() => openSchedule('Mutual Funds')} />

      <ContactSection preselectedTopic={contactTopic} />

      <Footer onOpenLogin={openLogin} />

      <LoginModal
        open={loginOpen}
        initialRole={loginRole}
        onClose={() => setLoginOpen(false)}
        onNeedAssistance={(topic) => jumpToContactWithTopic(topic)}
      />

      <ScheduleDialog
        open={scheduleOpen}
        initialInterest={scheduleInterest}
        onClose={() => setScheduleOpen(false)}
      />
    </main>
  )
}
