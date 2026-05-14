import HeroSection from './components/HeroSection'
import AuthoritySection from './components/AuthoritySection'
import HowItWorksSection from './components/HowItWorksSection'
import PackagesSection from './components/PackagesSection'
import TargetAudienceSection from './components/TargetAudienceSection'
import TestimonialsSection from './components/TestimonialsSection'
import ObjectionsSection from './components/ObjectionsSection'
import FinalCTA from './components/FinalCTA'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="overflow-x-hidden bg-[#0D0D0D]">
      <HeroSection />
      <AuthoritySection />
      <HowItWorksSection />
      <PackagesSection />
      <TargetAudienceSection />
      <TestimonialsSection />
      <ObjectionsSection />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
