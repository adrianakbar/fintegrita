import { useEffect, useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { ClientDemoShowcase } from '@/components/ClientDemoShowcase'
import { SakEtapSection } from '@/components/SakEtapSection'
import { FeaturesAndModules } from '@/components/FeaturesAndModules'
import { AcademySpotlight } from '@/components/AcademySpotlight'
import {
  ContactAndBannerSection,
  FaqSection,
  FloatingDock,
  Footer,
  TeamSection,
} from '@/components/TeamFaqContactFooter'

export default function App() {
  const [activeClientTab, setActiveClientTab] = useState('arroudhoh-dashboard')
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('fintegrita-theme') === 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      window.localStorage.setItem('fintegrita-theme', 'dark')
    } else {
      root.classList.remove('dark')
      window.localStorage.setItem('fintegrita-theme', 'light')
    }
  }, [isDark])

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection onSelectClientTab={setActiveClientTab} />
        <ClientDemoShowcase
          activeTab={activeClientTab}
          onTabChange={setActiveClientTab}
        />
        <SakEtapSection />
        <FeaturesAndModules />
        <AcademySpotlight />
        <TeamSection />
        <FaqSection />
        <ContactAndBannerSection />
      </main>
      <Footer />
      <FloatingDock
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />
    </div>
  )
}
