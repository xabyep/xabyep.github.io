import './index.css'
import './i18n/config'
import NavBar from './components/layout/NavBar'
import Footer from './components/sections/footer/Footer'
import HeroSection from './components/sections/hero/HeroSection'
import StorySection from './components/sections/story/StorySection'
import SkillsSection from './components/sections/skills/SkillsSection'
import ExperienceSection from './components/sections/experience/ExperienceSection'
import ContactSection from './components/sections/contact/ContactSection'

function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <NavBar />
      <main>
        <HeroSection />
        <StorySection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
