import { Facebook, Instagram, MessageCircle, ArrowUp, Mail, Phone, MapPin } from 'lucide-react'

interface FooterProps {
  onNavigate: (id: string) => void
}

const Footer = ({ onNavigate }: FooterProps) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'Menu', id: 'menu' },
    { label: 'About', id: 'about' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' },
  ]

  const legalLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ]

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: MessageCircle, label: 'WhatsApp', href: '#' },
  ]

  return (
    <footer className="relative w-full bg-nerik-black text-white">
      {/* Main Footer Content */}
      <div className="w-full px-6 lg:px-12 xl:px-20 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <button
              onClick={() => onNavigate('hero')}
              className="font-display text-3xl text-white mb-4 inline-block hover:text-amber-400 transition-colors duration-300"
            >
              Nerik
            </button>
            <p className="font-body text-white/60 text-sm leading-relaxed mb-6">
              A culinary journey where tradition meets innovation. Experience the art of fine dining in the heart of New York.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-600 transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-alt text-xs tracking-[0.2em] uppercase text-white/40 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="font-body text-white/70 hover:text-amber-400 transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-alt text-xs tracking-[0.2em] uppercase text-white/40 mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://maps.google.com/?q=123+Culinary+Lane+New+York"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/70 hover:text-amber-400 transition-colors duration-300"
                >
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span className="font-body text-sm">
                    123 Culinary Lane<br />New York, NY 10001
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+12125550123"
                  className="flex items-center gap-3 text-white/70 hover:text-amber-400 transition-colors duration-300"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span className="font-body text-sm">+1 (212) 555-0123</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@nerikrestaurant.com"
                  className="flex items-center gap-3 text-white/70 hover:text-amber-400 transition-colors duration-300"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="font-body text-sm">hello@nerikrestaurant.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Newsletter */}
          <div>
            <h4 className="font-alt text-xs tracking-[0.2em] uppercase text-white/40 mb-6">
              Opening Hours
            </h4>
            <div className="space-y-2 mb-8">
              <div className="flex justify-between text-sm">
                <span className="font-body text-white/70">Monday - Friday</span>
                <span className="font-body text-white">10:00 AM - 11:00 PM</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-body text-white/70">Saturday - Sunday</span>
                <span className="font-body text-white">9:00 AM - 12:00 AM</span>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-alt text-xs tracking-[0.2em] uppercase text-white/40 mb-4">
                Newsletter
              </h4>
              <p className="font-body text-white/60 text-sm mb-3">
                Subscribe for exclusive offers and updates.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-white/10 rounded-lg text-white placeholder:text-white/40 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400 font-body"
                />
                <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-500 transition-colors duration-300 font-alt text-xs uppercase tracking-wider">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full px-6 lg:px-12 xl:px-20 py-6 border-t border-white/10">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-white/40 text-xs">
            © {currentYear} Nerik Restaurant. All rights reserved.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-white/40 hover:text-white/70 text-xs transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 bg-amber-600 text-white rounded-full shadow-elevated hover:bg-amber-500 hover:scale-110 transition-all duration-300 z-40 flex items-center justify-center"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  )
}

export default Footer
