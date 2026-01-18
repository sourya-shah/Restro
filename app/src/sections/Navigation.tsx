import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface NavigationProps {
  scrolled: boolean
  onNavigate: (id: string) => void
  onReserve: () => void
}

const Navigation = ({ scrolled, onNavigate, onReserve }: NavigationProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY < 100) {
        setVisible(true)
      } else if (currentScrollY > lastScrollY) {
        setVisible(false)
      } else {
        setVisible(true)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'Menu', id: 'menu' },
    { label: 'About', id: 'about' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-luxury ${
          scrolled && visible
            ? 'py-3 bg-white/95 backdrop-blur-md shadow-soft'
            : 'py-6 bg-transparent'
        } ${visible ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="w-full px-6 lg:px-12 xl:px-20">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => onNavigate('hero')}
              className={`font-display text-2xl lg:text-3xl font-medium tracking-wide transition-colors duration-300 ${
                scrolled ? 'text-nerik-black' : 'text-white'
              }`}
            >
              Nerik
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`font-alt text-sm tracking-wider uppercase transition-all duration-300 hover:opacity-70 ${
                    scrolled ? 'text-nerik-black' : 'text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className={`transition-colors duration-300 ${
                  scrolled ? 'text-nerik-black hover:bg-nerik-light' : 'text-white hover:bg-white/10'
                }`}
              >
                <Phone className="w-5 h-5" />
              </Button>
              <Button
                onClick={onReserve}
                className={`font-alt text-xs tracking-wider uppercase px-6 py-2 rounded-full transition-all duration-300 ${
                  scrolled
                    ? 'bg-nerik-black text-white hover:bg-nerik-dark'
                    : 'bg-white text-nerik-black hover:bg-nerik-light'
                }`}
              >
                Reserve Table
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors duration-300 ${
                scrolled ? 'text-nerik-black' : 'text-white'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ease-luxury ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="absolute inset-0 bg-nerik-black/95 backdrop-blur-lg" onClick={() => setMobileMenuOpen(false)} />
        
        <div className="relative h-full flex flex-col items-center justify-center gap-8">
          {navLinks.map((link, index) => (
            <button
              key={link.id}
              onClick={() => {
                onNavigate(link.id)
                setMobileMenuOpen(false)
              }}
              className="font-display text-3xl text-white hover:text-amber-400 transition-colors duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {link.label}
            </button>
          ))}
          
          <Button
            onClick={() => {
              onReserve()
              setMobileMenuOpen(false)
            }}
            className="mt-8 font-alt text-sm tracking-wider uppercase px-8 py-3 bg-white text-nerik-black rounded-full hover:bg-amber-400 transition-colors duration-300"
          >
            Reserve Table
          </Button>
        </div>
      </div>
    </>
  )
}

export default Navigation
