import { useEffect, useRef, useState } from 'react'
import { Search, Leaf, Wheat, Flame } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  tags: string[]
}

const menuData: MenuItem[] = [
  {
    id: '1',
    name: 'Seared Scallops',
    description: 'Pan-seared scallops with pea puree, crispy prosciutto, and microgreens',
    price: 24,
    image: '/menu-appetizer-1.jpg',
    category: 'appetizers',
    tags: ['gluten-free'],
  },
  {
    id: '2',
    name: 'Burrata Caprese',
    description: 'Creamy burrata with heirloom tomatoes, aged balsamic, and fresh basil',
    price: 18,
    image: '/menu-appetizer-2.jpg',
    category: 'appetizers',
    tags: ['vegetarian', 'gluten-free'],
  },
  {
    id: '3',
    name: 'Ribeye Steak',
    description: 'Prime ribeye with herb butter, roasted asparagus, and garlic mashed potatoes',
    price: 52,
    image: '/menu-main-1.jpg',
    category: 'mains',
    tags: [],
  },
  {
    id: '4',
    name: 'Duck Breast',
    description: 'Pan-seared duck with cherry reduction, caramelized root vegetables, and thyme',
    price: 46,
    image: '/menu-main-2.jpg',
    category: 'mains',
    tags: ['spicy'],
  },
  {
    id: '5',
    name: 'Salmon Risotto',
    description: 'Pan-seared salmon with creamy lemon risotto, dill, and capers',
    price: 42,
    image: '/menu-main-3.jpg',
    category: 'mains',
    tags: ['gluten-free'],
  },
  {
    id: '6',
    name: 'Wild Mushroom Risotto',
    description: 'Creamy arborio rice with wild mushrooms, truffle oil, and parmesan',
    price: 34,
    image: '/menu-main-4.jpg',
    category: 'mains',
    tags: ['vegetarian', 'gluten-free'],
  },
  {
    id: '7',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center, vanilla ice cream, and raspberries',
    price: 14,
    image: '/menu-dessert-1.jpg',
    category: 'desserts',
    tags: ['vegetarian'],
  },
  {
    id: '8',
    name: 'Classic Tiramisu',
    description: 'Layered espresso-soaked ladyfingers with mascarpone and cocoa',
    price: 12,
    image: '/menu-dessert-2.jpg',
    category: 'desserts',
    tags: ['vegetarian'],
  },
  {
    id: '9',
    name: 'Berry Panna Cotta',
    description: 'Vanilla bean panna cotta with berry coulis and fresh fruit',
    price: 12,
    image: '/menu-dessert-3.jpg',
    category: 'desserts',
    tags: ['vegetarian', 'gluten-free'],
  },
  {
    id: '10',
    name: 'Old Fashioned',
    description: 'Premium bourbon with bitters, orange peel, and a luxardo cherry',
    price: 16,
    image: '/menu-beverage-1.jpg',
    category: 'beverages',
    tags: [],
  },
  {
    id: '11',
    name: 'Champagne Cocktail',
    description: 'Sparkling prosecco with fresh strawberry and a hint of elderflower',
    price: 18,
    image: '/menu-beverage-2.jpg',
    category: 'beverages',
    tags: [],
  },
]

const categories = [
  { id: 'all', label: 'All Items' },
  { id: 'appetizers', label: 'Appetizers' },
  { id: 'mains', label: 'Main Courses' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'beverages', label: 'Beverages' },
]

const tagConfig: Record<string, { icon: typeof Leaf; label: string; color: string }> = {
  'vegetarian': { icon: Leaf, label: 'Vegetarian', color: 'bg-green-100 text-green-700' },
  'vegan': { icon: Leaf, label: 'Vegan', color: 'bg-green-100 text-green-700' },
  'gluten-free': { icon: Wheat, label: 'Gluten-Free', color: 'bg-amber-100 text-amber-700' },
  'spicy': { icon: Flame, label: 'Spicy', color: 'bg-red-100 text-red-700' },
}

const Menu = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeTags, setActiveTags] = useState<string[]>([])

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

  const filteredItems = menuData.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTags = activeTags.length === 0 || activeTags.some(tag => item.tags.includes(tag))
    
    return matchesCategory && matchesSearch && matchesTags
  })

  const toggleTag = (tag: string) => {
    setActiveTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  const allTags = Object.keys(tagConfig)

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-nerik-light"
    >
      <div className="w-full px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className={`inline-block font-alt text-xs tracking-[0.3em] uppercase text-amber-600 mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Our Menu
          </span>
          <h2
            className={`font-display text-4xl sm:text-5xl lg:text-6xl text-nerik-black mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Signature Dishes
          </h2>
          <p
            className={`font-body text-nerik-dark max-w-2xl mx-auto transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            Explore our carefully curated selection of dishes, each crafted with passion and the finest ingredients
          </p>
        </div>

        {/* Search and Filters */}
        <div
          className={`mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.3s' }}
        >
          <div className="max-w-md mx-auto mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-nerik-dark/50" />
              <Input
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 rounded-full border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500 font-body"
              />
            </div>
          </div>

          {/* Dietary Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {allTags.map((tag) => {
              const config = tagConfig[tag]
              const isActive = activeTags.includes(tag)
              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-alt tracking-wide transition-all duration-300 ${
                    isActive
                      ? `${config.color} shadow-soft`
                      : 'bg-white text-nerik-dark hover:bg-nerik-dark hover:text-white'
                  }`}
                >
                  <config.icon className="w-3 h-3" />
                  {config.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="flex justify-center mb-12 bg-transparent">
            {categories.map((cat, index) => (
              <TabsTrigger
                key={cat.id}
                value={cat.id}
                className={`font-alt text-xs sm:text-sm tracking-wider uppercase px-4 sm:px-6 py-3 rounded-full transition-all duration-300 data-[state=active]:bg-nerik-black data-[state=active]:text-white data-[state=inactive]:text-nerik-dark data-[state=inactive]:hover:bg-white ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${0.4 + index * 0.05}s` }}
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Menu Items Grid */}
          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-0">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems
                  .filter(item => cat.id === 'all' || item.category === cat.id)
                  .map((item, index) => (
                    <div
                      key={item.id}
                      className={`group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                      }`}
                      style={{ transitionDelay: `${0.1 + index * 0.05}s` }}
                    >
                      {/* Image */}
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        {/* Tags Overlay */}
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                          {item.tags.map((tag) => {
                            const config = tagConfig[tag]
                            return (
                              <span
                                key={tag}
                                className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-alt ${config.color}`}
                              >
                                <config.icon className="w-3 h-3" />
                                {config.label}
                              </span>
                            )
                          })}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-display text-lg text-nerik-black group-hover:text-amber-600 transition-colors duration-300">
                            {item.name}
                          </h3>
                          <span className="font-display text-lg text-amber-600">
                            ${item.price}
                          </span>
                        </div>
                        <p className="font-body text-xs text-nerik-dark leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>

              {filteredItems.filter(item => cat.id === 'all' || item.category === cat.id).length === 0 && (
                <div className="text-center py-12">
                  <p className="font-body text-nerik-dark">No dishes found matching your criteria.</p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}

export default Menu
