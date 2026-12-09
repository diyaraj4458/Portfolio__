import { MotionConfig } from 'framer-motion'
import { AboutSection } from './components/AboutSection'
import { AmbientBackground } from './components/AmbientBackground'
import { CertificationsSection } from './components/CertificationsSection'
import { ContactSection } from './components/ContactSection'
import { EducationSection } from './components/EducationSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { StrengthsSection } from './components/StrengthsSection'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <AmbientBackground />
        <Navbar />

        <main id="main-content" className="flex-1">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <CertificationsSection />
          <StrengthsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
