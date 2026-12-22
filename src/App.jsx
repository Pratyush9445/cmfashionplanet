import { useReveal } from './hooks/useReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Collections from './components/Collections'
import Gallery from './components/Gallery'
import WhyChooseUs from './components/WhyChooseUs'
import VisitStore from './components/VisitStore'
import Proprietor from './components/Proprietor'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  useReveal()
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Proprietor />
        <Collections />
        <Gallery />
        <WhyChooseUs />
        <VisitStore />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
