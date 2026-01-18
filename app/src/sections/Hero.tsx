import { useEffect, useRef, useState } from 'react'
import { MapPin, Clock, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeroProps {
  onReserve: () => void
  onOrder: () => void
}

const Hero = ({ onReserve, onOrder }: HeroProps) => {
  const heroRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    
    const handleScroll = () => {
      if (!imageRef.current) return
      const scrollY = window.scrollY
      const parallaxValue = scrollY * 0.4
      imageRef.current.style.transform = `translateY(${parallaxValue}px) scale(${1 + scrollY * 0.0002})`
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu')
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background Image with Parallax */}
      <div
        ref={imageRef}
        className={`absolute inset-0 transition-all duration-1000 ${
          isLoaded ? 'scale-100 blur-0' : 'scale-110 blur-sm'
        }`}
      >
        <img
          src="/hero-food.jpg"
          alt="Gourmet cuisine at Nerik Restaurant"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20 pt-24">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Title */}
          <h1
            className={`font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-4 tracking-tight transition-all duration-1000 ease-impact ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            Nerik
          </h1>

          {/* Subtitle */}
          <p
            className={`font-alt text-lg sm:text-xl md:text-2xl text-white/90 tracking-[0.3em] uppercase mb-12 transition-all duration-1000 ease-luxury ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.5s' }}
          >
            Restaurant & Bar
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 transition-all duration-1000 ease-luxury ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.7s' }}
          >
            <Button
              onClick={onReserve}
              className="group font-alt text-xs tracking-widest uppercase px-8 py-6 bg-white text-nerik-black rounded-full hover:bg-amber-50 transition-all duration-300 shadow-elevated hover:shadow-2xl"
            >
              <span className="relative z-10">Reserve Table</span>
            </Button>
            
            <Button
              onClick={onOrder}
              variant="outline"
              className="group font-alt text-xs tracking-widest uppercase px-8 py-6 bg-transparent border-white text-white rounded-full hover:bg-white hover:text-nerik-black transition-all duration-300"
            >
              <span className="relative z-10">Order Online</span>
            </Button>
          </div>

          {/* Info Row */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-white/80 transition-all duration-1000 ease-luxury ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.9s' }}
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="font-alt text-sm tracking-wide">123 Culinary Lane, New York</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span className="font-alt text-sm tracking-wide">10:00 AM - 11:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToMenu}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-all duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '1.2s' }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-alt text-xs tracking-widest uppercase">Explore</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </button>
    </section>
  )
}

export default Hero
