import { useEffect, useRef, useState } from 'react'
import { Award, Leaf, Clock, Users } from 'lucide-react'

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized for culinary excellence',
    },
    {
      icon: Leaf,
      title: 'Farm Fresh',
      description: 'Locally sourced organic ingredients',
    },
    {
      icon: Clock,
      title: 'Since 2015',
      description: 'Years of passion and dedication',
    },
    {
      icon: Users,
      title: 'Expert Chefs',
      description: 'World-class culinary team',
    },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-40 h-40 border border-nerik-black rounded-full" />
        <div className="absolute bottom-20 right-10 w-60 h-60 border border-nerik-black rounded-full" />
      </div>

      <div className="w-full px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-1000 ease-luxury ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-elevated">
              <img
                src="/about-dish.jpg"
                alt="Exquisite dish at Nerik"
                className="w-full h-full object-cover"
              />
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-soft">
                <p className="font-display text-3xl text-nerik-black">9+</p>
                <p className="font-alt text-xs text-nerik-dark uppercase tracking-wider">Years of Excellence</p>
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full border-2 border-amber-400/30 rounded-2xl" />
          </div>

          {/* Content Side */}
          <div className="lg:pl-8">
            <span
              className={`inline-block font-alt text-xs tracking-[0.3em] uppercase text-amber-600 mb-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              Our Story
            </span>

            <h2
              className={`font-display text-4xl sm:text-5xl lg:text-6xl text-nerik-black mb-6 leading-tight transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.3s' }}
            >
              A Culinary Journey<br />
              <span className="text-amber-600">Born from Passion</span>
            </h2>

            <div
              className={`space-y-4 mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              <p className="font-body text-nerik-dark leading-relaxed">
                Founded in 2015, Nerik began as a small dream to bring authentic, 
                innovative cuisine to the heart of New York. Our name, derived from ancient 
                culinary traditions, reflects our commitment to honoring timeless techniques 
                while embracing modern creativity.
              </p>
              <p className="font-body text-nerik-dark leading-relaxed">
                Every dish tells a story—a narrative woven from locally sourced ingredients, 
                carefully curated flavors, and the skilled hands of our passionate culinary team. 
                We believe dining is not just about sustenance, but about creating memories 
                that linger long after the last bite.
              </p>
            </div>

            {/* Features Grid */}
            <div
              className={`grid grid-cols-2 gap-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.5s' }}
            >
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group p-4 rounded-xl bg-nerik-light hover:bg-amber-50 transition-all duration-300"
                  style={{ transitionDelay: `${0.6 + index * 0.1}s` }}
                >
                  <feature.icon className="w-6 h-6 text-amber-600 mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="font-display text-lg text-nerik-black mb-1">{feature.title}</h3>
                  <p className="font-alt text-xs text-nerik-dark">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
