import { useEffect, useState, useRef } from 'react'
import './App.css'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import About from './sections/About'
import Menu from './sections/Menu'
import Gallery from './sections/Gallery'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import ReservationModal from './components/ReservationModal'
import OrderModal from './components/OrderModal'

function App() {
  const [showReservation, setShowReservation] = useState(false)
  const [showOrder, setShowOrder] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div ref={mainRef} className="min-h-screen bg-white">
      <Navigation 
        scrolled={scrolled}
        onNavigate={scrollToSection}
        onReserve={() => setShowReservation(true)}
      />
      
      <main>
        <Hero onReserve={() => setShowReservation(true)} onOrder={() => setShowOrder(true)} />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <Contact onReserve={() => setShowReservation(true)} />
      </main>
      
      <Footer onNavigate={scrollToSection} />
      
      <ReservationModal open={showReservation} onClose={() => setShowReservation(false)} />
      <OrderModal open={showOrder} onClose={() => setShowOrder(false)} />
    </div>
  )
}

export default App
