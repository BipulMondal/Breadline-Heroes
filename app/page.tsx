'use client'

import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import TheIdea from '@/components/TheIdea'
import WhatWeDo from '@/components/WhatWeDo'
import OurJourney from '@/components/OurJourney'
import HowYouCanHelp from '@/components/HowYouCanHelp'
import OurCulture from '@/components/OurCulture'
import RecentDrives from '@/components/RecentDrives'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="flex flex-col bg-white">
      <Header />
      <Hero />
      <Problem />
      <TheIdea />
      <WhatWeDo />
      <OurJourney />
      <RecentDrives />
      <HowYouCanHelp />
      <OurCulture />
      <Footer />
    </main>
  )
}
