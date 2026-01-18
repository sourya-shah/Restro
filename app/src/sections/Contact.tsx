import { useEffect, useRef, useState } from 'react'
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

interface ContactProps {
  onReserve: () => void
}

const Contact = ({ onReserve }: ContactProps) => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setSubmitSuccess(true)
    setFormData({ name: '', email: '', message: '' })
    
    setTimeout(() => setSubmitSuccess(false), 3000)
  }

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Address',
      value: '123 Culinary Lane, New York, NY 10001',
      href: 'https://maps.google.com/?q=123+Culinary+Lane+New+York',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (212) 555-0123',
      href: 'tel:+12125550123',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@nerikrestaurant.com',
      href: 'mailto:hello@nerikrestaurant.com',
    },
    {
      icon: Clock,
      label: 'Hours',
      value: 'Mon-Sun: 10:00 AM - 11:00 PM',
      href: null,
    },
  ]

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: MessageCircle, label: 'WhatsApp', href: '#' },
  ]

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-nerik-light"
    >
      <div className="w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Side - Contact Info */}
          <div>
            <span
              className={`inline-block font-alt text-xs tracking-[0.3em] uppercase text-amber-600 mb-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Get In Touch
            </span>

            <h2
              className={`font-display text-4xl sm:text-5xl lg:text-6xl text-nerik-black mb-6 leading-tight transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.1s' }}
            >
              Visit Us at<br />
              <span className="text-amber-600">Nerik</span>
            </h2>

            <p
              className={`font-body text-nerik-dark leading-relaxed mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              We would love to hear from you. Whether you have a question about reservations, 
              private events, or just want to say hello, our team is ready to assist you.
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href || '#'}
                  target={item.href?.startsWith('http') ? '_blank' : undefined}
                  rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`group flex items-start gap-4 p-4 bg-white rounded-xl shadow-xs hover:shadow-soft transition-all duration-300 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${0.3 + index * 0.1}s` }}
                >
                  <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-100 transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-alt text-xs text-nerik-dark uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="font-body text-nerik-black group-hover:text-amber-600 transition-colors duration-300">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.7s' }}
            >
              <p className="font-alt text-xs text-nerik-dark uppercase tracking-wider mb-4">
                Follow Us
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-nerik-black text-white flex items-center justify-center hover:bg-amber-600 transition-colors duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Map & Form */}
          <div className="space-y-8">
            {/* Map */}
            <div
              className={`relative h-64 lg:h-80 rounded-2xl overflow-hidden shadow-elevated transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215676734887!2d-73.98784368459378!3d40.75798797932683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1635789012345!5m2!1sen!2sus"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Nerik Restaurant Location"
              />
            </div>

            {/* Contact Form */}
            <div
              className={`bg-white rounded-2xl p-6 sm:p-8 shadow-soft transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.5s' }}
            >
              <h3 className="font-display text-2xl text-nerik-black mb-6">Send Us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500 font-body"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500 font-body"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className="rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500 font-body resize-none"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex-1 py-5 rounded-xl font-alt text-xs tracking-widest uppercase transition-all duration-300 ${
                      submitSuccess
                        ? 'bg-green-500 hover:bg-green-500'
                        : 'bg-nerik-black hover:bg-amber-600'
                    }`}
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : submitSuccess ? (
                      'Message Sent!'
                    ) : (
                      'Send Message'
                    )}
                  </Button>
                  <Button
                    type="button"
                    onClick={onReserve}
                    variant="outline"
                    className="flex-1 py-5 rounded-xl font-alt text-xs tracking-widest uppercase border-nerik-black text-nerik-black hover:bg-nerik-black hover:text-white transition-all duration-300"
                  >
                    Reserve Table
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
