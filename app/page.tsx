'use client'

import React, { useState } from 'react'
import Navbar from '@/components/Navbar'
import MarketTicker from '@/components/MarketTicker'
import Hero from '@/components/Hero'
import StoryChapters from '@/components/StoryChapters'
import Solutions from '@/components/Solutions'
import Calculators from '@/components/Calculators'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function HomePage() {
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined)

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
      <Navbar />

      <MarketTicker />

      <Hero
        onStartJourney={() => jumpToContact()}
        onExploreSolutions={() => scrollTo('solutions')}
      />

      <StoryChapters />

      <Solutions />

      <Calculators onBuildPlan={(interest) => jumpToContact(interest)} />

      <ContactSection preselectedTopic={contactTopic} />

      <Footer />
    </main>
  )
}
