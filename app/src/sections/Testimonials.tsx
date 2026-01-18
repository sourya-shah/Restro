import { useEffect, useRef, useState } from 'react'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    quote: "An absolutely transcendent dining experience. The ribeye was cooked to perfection, and the atmosphere made our anniversary unforgettable.",
    author: "Sarah Mitchell",
    role: "Food Critic, NY Times",
    rating: 5,
  },
  {
    quote: "Nerik has redefined what fine dining means to me. Every dish is a work of art, and the service is impeccable.",
    author: "Michael Chen",
    role: "Restaurant Enthusiast",
    rating: 5,
  },
  {
    quote: "The attention to detail is remarkable. From the moment you walk in, you feel like royalty. A true culinary gem.",
    author: "Emma Rodriguez",
    role: "Travel Blogger",
    rating: 5,
  },
  {
    quote: "I've dined at Michelin-starred restaurants around the world, and Nerik stands among the best. The duck breast is legendary.",
    author: "James Thompson",
    role: "Executive Chef",
    rating: 5,
  },
  {
    quote: "A perfect blend of tradition and innovation. The sommelier's wine pairings elevated each course beautifully.",
    author: "Lisa Park",
    role: "Wine Enthusiast",
    rating: 5,
  },
  {
    quote: "From the appetizers to the desserts, every bite was perfection. The chocolate lava cake is a must-try.",
    author: "David Kim",
    role: "Local Foodie",
    rating: 5,
  },
]

const TestimonialCard = ({ testimonial, isPaused }: { testimonial: typeof testimonials[0]; isPaused: boolean }) => {
  return (
    <div className={`flex-shrink-0 w-[400px] mx-6 p-8 bg-white rounded-2xl shadow-soft transition-all duration-300 ${isPaused ? 'scale-105 shadow-elevated' : ''}`}>
      <Quote className="w-8 h-8 text-amber-400 mb-4" />
      <p className="font-body text-nerik-dark leading-relaxed mb-6 text-sm">
        "{testimonial.quote}"
      </p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-nerik-light flex items-center justify-center">
          <span className="font-display text-lg text-nerik-black">
            {testimonial.author.charAt(0)}
          </span>
        </div>
        <div>
          <h4 className="font-display text-nerik-black">{testimonial.author}</h4>
          <p className="font-alt text-xs text-nerik-dark">{testimonial.role}</p>
        </div>
      </div>
      <div className="flex gap-1 mt-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
    </div>
  )
}

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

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

  // Double the testimonials for seamless loop
  const doubledTestimonials = [...testimonials, ...testimonials]

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-nerik-black overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="w-full">
        {/* Header */}
        <div className="text-center mb-16 px-6">
          <span
            className={`inline-block font-alt text-xs tracking-[0.3em] uppercase text-amber-400 mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Testimonials
          </span>
          <h2
            className={`font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            What Our Guests Say
          </h2>
        </div>

        {/* Marquee Container */}
        <div
          className={`relative transition-all duration-700 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '0.3s' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-nerik-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-nerik-black to-transparent z-10" />

          {/* Scrolling Track */}
          <div 
            className={`flex ${isPaused ? '' : 'animate-marquee'}`}
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            {doubledTestimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={index} 
                testimonial={testimonial} 
                isPaused={isPaused}
              />
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div
          className={`flex flex-wrap justify-center gap-8 sm:gap-16 mt-16 px-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.5s' }}
        >
          {[
            { value: '50K+', label: 'Happy Guests' },
            { value: '4.9', label: 'Average Rating' },
            { value: '15+', label: 'Awards Won' },
            { value: '9', label: 'Years of Service' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl sm:text-4xl text-amber-400 mb-1">{stat.value}</p>
              <p className="font-alt text-xs text-white/60 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
