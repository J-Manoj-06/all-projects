import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import AboutSection from './sections/AboutSection'
import ContactSection from './sections/ContactSection'
import HeroSection from './sections/HeroSection'
import ProcessSection from './sections/ProcessSection'
import ProjectsSection from './sections/ProjectsSection'
import ServicesSection from './sections/ServicesSection'
import StatsSection from './sections/StatsSection'
import TestimonialsSection from './sections/TestimonialsSection'

function App() {
  return (
    <div className="relative overflow-hidden bg-primary text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ProcessSection />
        <TestimonialsSection />
        <StatsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
