import { useState } from 'react'
import { X, ShoppingBag, Plus, Minus, Check, Clock, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface OrderModalProps {
  open: boolean
  onClose: () => void
}

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

const menuItems = [
  { id: '1', name: 'Seared Scallops', price: 24, category: 'appetizers' },
  { id: '2', name: 'Burrata Caprese', price: 18, category: 'appetizers' },
  { id: '3', name: 'Ribeye Steak', price: 52, category: 'mains' },
  { id: '4', name: 'Duck Breast', price: 46, category: 'mains' },
  { id: '5', name: 'Salmon Risotto', price: 42, category: 'mains' },
  { id: '6', name: 'Wild Mushroom Risotto', price: 34, category: 'mains' },
  { id: '7', name: 'Chocolate Lava Cake', price: 14, category: 'desserts' },
  { id: '8', name: 'Classic Tiramisu', price: 12, category: 'desserts' },
  { id: '9', name: 'Berry Panna Cotta', price: 12, category: 'desserts' },
]

const categories = [
  { id: 'all', label: 'All' },
  { id: 'appetizers', label: 'Appetizers' },
  { id: 'mains', label: 'Main Courses' },
  { id: 'desserts', label: 'Desserts' },
]

const OrderModal = ({ open, onClose }: OrderModalProps) => {
  const [cart, setCart] = useState<CartItem[]>([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [orderStep, setOrderStep] = useState<'menu' | 'checkout' | 'success'>('menu')
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup')
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
  })

  const addToCart = (item: typeof menuItems[0]) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : null
        }
        return item
      }).filter(Boolean) as CartItem[]
    )
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  const handleCheckout = () => {
    if (orderStep === 'menu') {
      setOrderStep('checkout')
    }
  }

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setOrderStep('success')
    
    // Reset after showing success
    setTimeout(() => {
      setOrderStep('menu')
      setCart([])
      setCustomerInfo({ name: '', phone: '', email: '', address: '', notes: '' })
      onClose()
    }, 3000)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-nerik-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-nerik-light">
          <div>
            <h2 className="font-display text-2xl text-nerik-black">
              {orderStep === 'menu' && 'Order Online'}
              {orderStep === 'checkout' && 'Checkout'}
              {orderStep === 'success' && 'Order Confirmed'}
            </h2>
            <p className="font-body text-sm text-nerik-dark mt-1">
              {orderStep === 'menu' && 'Fresh meals delivered to your door or ready for pickup'}
              {orderStep === 'checkout' && 'Complete your order'}
              {orderStep === 'success' && 'Your delicious meal is on its way'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-nerik-light flex items-center justify-center hover:bg-nerik-dark hover:text-white transition-colors duration-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[calc(90vh-180px)] overflow-y-auto">
          {orderStep === 'menu' && (
            <div className="grid lg:grid-cols-3 gap-0">
              {/* Menu Items */}
              <div className="lg:col-span-2 p-6">
                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-4 py-2 rounded-full font-alt text-xs tracking-wider uppercase transition-all duration-300 ${
                        activeCategory === cat.id
                          ? 'bg-nerik-black text-white'
                          : 'bg-nerik-light text-nerik-dark hover:bg-nerik-dark hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Menu Grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 bg-nerik-light rounded-xl"
                    >
                      <div>
                        <h4 className="font-display text-lg text-nerik-black">{item.name}</h4>
                        <p className="font-body text-sm text-amber-600 font-medium">${item.price}</p>
                      </div>
                      <Button
                        onClick={() => addToCart(item)}
                        size="icon"
                        className="w-10 h-10 rounded-full bg-nerik-black hover:bg-amber-600"
                      >
                        <Plus className="w-5 h-5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cart Sidebar */}
              <div className="lg:col-span-1 bg-nerik-light p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-xl text-nerik-black">Your Cart</h3>
                  <div className="flex items-center gap-2 bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
                    <ShoppingBag className="w-4 h-4" />
                    <span className="font-alt text-xs">{cartCount} items</span>
                  </div>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingBag className="w-12 h-12 text-nerik-dark/20 mx-auto mb-3" />
                    <p className="font-body text-nerik-dark/60 text-sm">Your cart is empty</p>
                    <p className="font-alt text-xs text-nerik-dark/40 mt-1">Add items to get started</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between bg-white p-3 rounded-lg"
                        >
                          <div className="flex-1">
                            <h5 className="font-display text-sm text-nerik-black">{item.name}</h5>
                            <p className="font-body text-xs text-amber-600">${item.price}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-7 h-7 rounded-full bg-nerik-light flex items-center justify-center hover:bg-nerik-dark hover:text-white transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-body text-sm text-nerik-black w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-7 h-7 rounded-full bg-nerik-light flex items-center justify-center hover:bg-nerik-dark hover:text-white transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-nerik-dark/10 pt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-alt text-sm text-nerik-dark uppercase tracking-wider">
                          Total
                        </span>
                        <span className="font-display text-2xl text-nerik-black">
                          ${cartTotal.toFixed(2)}
                        </span>
                      </div>
                      <Button
                        onClick={handleCheckout}
                        className="w-full py-5 rounded-xl bg-nerik-black hover:bg-amber-600 text-white font-alt text-sm tracking-widest uppercase transition-all duration-300"
                      >
                        Proceed to Checkout
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {orderStep === 'checkout' && (
            <div className="p-6">
              {/* Order Type Selection */}
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setOrderType('pickup')}
                  className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all duration-300 ${
                    orderType === 'pickup'
                      ? 'border-amber-500 bg-amber-50'
                      : 'border-nerik-light bg-nerik-light'
                  }`}
                >
                  <Clock className="w-5 h-5" />
                  <span className="font-alt text-sm tracking-wider uppercase">Pickup</span>
                </button>
                <button
                  onClick={() => setOrderType('delivery')}
                  className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all duration-300 ${
                    orderType === 'delivery'
                      ? 'border-amber-500 bg-amber-50'
                      : 'border-nerik-light bg-nerik-light'
                  }`}
                >
                  <Truck className="w-5 h-5" />
                  <span className="font-alt text-sm tracking-wider uppercase">Delivery</span>
                </button>
              </div>

              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                      Name *
                    </Label>
                    <Input
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      required
                      placeholder="John Doe"
                      className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                      Phone *
                    </Label>
                    <Input
                      type="tel"
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                      required
                      placeholder="+1 (555) 000-0000"
                      className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                    Email *
                  </Label>
                  <Input
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    required
                    placeholder="john@example.com"
                    className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>

                {orderType === 'delivery' && (
                  <div className="space-y-2">
                    <Label className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                      Delivery Address *
                    </Label>
                    <Input
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                      required
                      placeholder="123 Main St, New York, NY 10001"
                      className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                    Order Notes (Optional)
                  </Label>
                  <textarea
                    value={customerInfo.notes}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                    placeholder="Any special instructions or dietary requirements..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-nerik-dark/10 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 resize-none font-body text-sm"
                  />
                </div>

                {/* Order Summary */}
                <div className="bg-nerik-light rounded-xl p-4">
                  <h4 className="font-display text-lg text-nerik-black mb-3">Order Summary</h4>
                  <div className="space-y-2 mb-3">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="font-body text-nerik-dark">
                          {item.name} x {item.quantity}
                        </span>
                        <span className="font-body text-nerik-black">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-nerik-dark/10 pt-3 flex justify-between">
                    <span className="font-alt text-sm uppercase tracking-wider text-nerik-dark">
                      Total
                    </span>
                    <span className="font-display text-lg text-nerik-black">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full py-6 rounded-xl bg-nerik-black hover:bg-amber-600 text-white font-alt text-sm tracking-widest uppercase transition-all duration-300"
                >
                  Place Order
                </Button>
              </form>
            </div>
          )}

          {orderStep === 'success' && (
            <div className="py-12 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-display text-2xl text-nerik-black mb-2">Order Confirmed!</h3>
              <p className="font-body text-nerik-dark mb-4">
                Thank you for your order. We'll start preparing it right away.
              </p>
              <div className="flex items-center justify-center gap-2 text-amber-600">
                <Clock className="w-4 h-4" />
                <span className="font-alt text-sm">
                  Estimated {orderType === 'pickup' ? 'pickup' : 'delivery'} time: 30-45 minutes
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default OrderModal
