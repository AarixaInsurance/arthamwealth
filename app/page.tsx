'use client'

import React, { useState } from 'react'
import Navbar, { type LoginRole } from '@/components/Navbar'
import Hero from '@/components/Hero'
import StoryChapters from '@/components/StoryChapters'
import Solutions from '@/components/Solutions'
import Calculators from '@/components/Calculators'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import LoginModal from '@/components/LoginModal'

export default function HomePage() {
  const [loginOpen, setLoginOpen] = useState(false)
  const [loginRole, setLoginRole] = useState<LoginRole>('client')
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined)

  const openLogin = (role: LoginRole) => {
    setLoginRole(role)
    setLoginOpen(true)
  }

  const jumpToContact = (topic?: string) => {
    if (topic) setContactTopic(topic)
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2] text-[#133155]">
      <Navbar onOpenLogin={openLogin} />

      <Hero
        onStartJourney={() => jumpToContact()}
        onExploreSolutions={() => scrollTo('solutions')}
        onOpenLogin={openLogin}
      />

      <StoryChapters />

      <Solutions onSelectSolution={(title) => jumpToContact(title)} />

      <Calculators onBuildPlan={(interest) => jumpToContact(interest)} />

      <ContactSection preselectedTopic={contactTopic} />

      <Footer onOpenLogin={openLogin} />

      <LoginModal
        open={loginOpen}
        initialRole={loginRole}
        onClose={() => setLoginOpen(false)}
        onNeedAssistance={(topic) => jumpToContact(topic)}
      />
    </main>
  )
}
