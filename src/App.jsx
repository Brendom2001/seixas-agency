import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'

import Preloader from './components/Preloader'
import HeroSection from './components/HeroSection'
import MarqueeSection from './components/MarqueeSection'
import AuthoritySection from './components/AuthoritySection'
import PortfolioSection from './components/PortfolioSection'
import HowItWorksSection from './components/HowItWorksSection'
import PackagesSection from './components/PackagesSection'
import TargetAudienceSection from './components/TargetAudienceSection'
import TestimonialsSection from './components/TestimonialsSection'
import ObjectionsSection from './components/ObjectionsSection'
import FinalCTA from './components/FinalCTA'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader />}
      </AnimatePresence>

      <div className="overflow-x-hidden bg-[#09080F]">
        <HeroSection />
        <MarqueeSection />
        <AuthoritySection />
        <PortfolioSection />
        <HowItWorksSection />
        <PackagesSection />
        <TargetAudienceSection />
        <TestimonialsSection />
        <ObjectionsSection />
        <FinalCTA />
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  )
}
