import { useState } from 'react'
import { X, Calendar, Clock, Users, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface ReservationModalProps {
  open: boolean
  onClose: () => void
}

const ReservationModal = ({ open, onClose }: ReservationModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    occasion: '',
    specialRequests: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const timeSlots = [
    '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
    '9:00 PM', '9:30 PM', '10:00 PM',
  ]

  const guestOptions = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+']

  const occasions = [
    'Regular Dining',
    'Birthday',
    'Anniversary',
    'Business Meeting',
    'Date Night',
    'Special Occasion',
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setSubmitSuccess(true)
    
    // Reset form after showing success
    setTimeout(() => {
      setSubmitSuccess(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '',
        occasion: '',
        specialRequests: '',
      })
      onClose()
    }, 2000)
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
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-nerik-light">
          <div>
            <h2 className="font-display text-2xl text-nerik-black">Reserve a Table</h2>
            <p className="font-body text-sm text-nerik-dark mt-1">
              Book your dining experience at Nerik
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-nerik-light flex items-center justify-center hover:bg-nerik-dark hover:text-white transition-colors duration-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          {submitSuccess ? (
            <div className="py-12 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-display text-2xl text-nerik-black mb-2">Reservation Confirmed!</h3>
              <p className="font-body text-nerik-dark">
                We've sent a confirmation email to {formData.email}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="John Doe"
                    className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="john@example.com"
                    className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    placeholder="+1 (555) 000-0000"
                    className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date" className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                    Date *
                  </Label>
                  <div className="relative">
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500 pl-10"
                    />
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-nerik-dark/40" />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                    Time *
                  </Label>
                  <Select
                    value={formData.time}
                    onValueChange={(value) => setFormData({ ...formData, time: value })}
                  >
                    <SelectTrigger className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500">
                      <Clock className="w-4 h-4 text-nerik-dark/40 mr-2" />
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                    Guests *
                  </Label>
                  <Select
                    value={formData.guests}
                    onValueChange={(value) => setFormData({ ...formData, guests: value })}
                  >
                    <SelectTrigger className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500">
                      <Users className="w-4 h-4 text-nerik-dark/40 mr-2" />
                      <SelectValue placeholder="Number" />
                    </SelectTrigger>
                    <SelectContent>
                      {guestOptions.map((num) => (
                        <SelectItem key={num} value={num}>
                          {num} {num === '1' ? 'Guest' : 'Guests'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                    Occasion
                  </Label>
                  <Select
                    value={formData.occasion}
                    onValueChange={(value) => setFormData({ ...formData, occasion: value })}
                  >
                    <SelectTrigger className="py-5 rounded-xl border-nerik-dark/10 focus:border-amber-500 focus:ring-amber-500">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {occasions.map((occasion) => (
                        <SelectItem key={occasion} value={occasion}>
                          {occasion}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="requests" className="font-alt text-xs uppercase tracking-wider text-nerik-dark">
                  Special Requests (Optional)
                </Label>
                <textarea
                  id="requests"
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="Any dietary restrictions, seating preferences, or special occasions..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-nerik-dark/10 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 resize-none font-body text-sm"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-6 rounded-xl bg-nerik-black hover:bg-amber-600 text-white font-alt text-sm tracking-widest uppercase transition-all duration-300 disabled:opacity-50"
              >
                {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
              </Button>

              <p className="text-center font-body text-xs text-nerik-dark/60">
                By confirming, you agree to our cancellation policy. A confirmation email will be sent to your address.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default ReservationModal
