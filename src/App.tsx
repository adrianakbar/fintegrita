import { useEffect, useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { ClientDemoShowcase } from '@/components/ClientDemoShowcase'
import { SakEtapSection } from '@/components/SakEtapSection'
import { FeaturesAndModules } from '@/components/FeaturesAndModules'
import { ProjectGallerySection } from '@/components/ProjectGallerySection'
import { AcademySpotlight } from '@/components/AcademySpotlight'
import {
  ContactAndBannerSection,
  FaqSection,
  FloatingDock,
  Footer,
  TeamSection,
} from '@/components/TeamFaqContactFooter'
import { SERVICE_OPTIONS } from '@/data/fintegrita'

export default function App() {
  const [activeClientTab, setActiveClientTab] = useState('arroudhoh-dashboard')
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0])
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === 'undefined') return false
    return document.documentElement.classList.contains('dark')
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem('fintegrita-theme', next ? 'dark' : 'light')
      } catch {
        // Ignore storage errors (private mode / quota)
      }
      return next
    })
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="konten-utama">
        <HeroSection onSelectClientTab={setActiveClientTab} />
        <ClientDemoShowcase
          activeTab={activeClientTab}
          onTabChange={setActiveClientTab}
          onSelectService={setSelectedService}
        />
        <SakEtapSection />
        <FeaturesAndModules />
        <ProjectGallerySection onSelectService={setSelectedService} />
        <AcademySpotlight />
        <TeamSection />
        <FaqSection />
        <ContactAndBannerSection
          service={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer onSelectClientTab={setActiveClientTab} />
      <FloatingDock isDark={isDark} onToggleTheme={handleToggleTheme} />
    </div>
  )
}
