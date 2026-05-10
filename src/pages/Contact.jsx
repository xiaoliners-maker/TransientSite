import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MessageCircle, MapPin, Send, CheckCircle } from 'lucide-react'
import PageWrapper from '../components/ui/PageWrapper'
import LocationSection from '../sections/LocationSection'
import FAQSection from '../sections/FAQSection'
import { CONTACT } from '../data/siteData'

const quickActions = [
  {
    icon: Phone,
    title: 'Call or Text',
    desc: 'Fastest way to reserve. Available daily.',
    action: 'Call Now',
    href: CONTACT.tel,
    color: 'bg-green-50 border-green-100',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-700',
    btnClass: 'bg-green-600 hover:bg-green-700 text-white',
  },
  {
    icon: MessageCircle,
    title: 'Facebook Messenger',
    desc: 'Message us anytime on Facebook.',
    action: 'Send Message',
    href: CONTACT.messenger,
    color: 'bg-blue-50 border-blue-100',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    btnClass: 'bg-[#0084FF] hover:bg-[#0073e6] text-white',
  },
  {
    icon: Mail,
    title: 'Email Us',
    desc: 'For inquiries and special requests.',
    action: 'Send Email',
    href: `mailto:${CONTACT.email}`,
    color: 'bg-gold/5 border-gold/20',
    iconBg: 'bg-gold/12',
    iconColor: 'text-gold-dark',
    btnClass: 'bg-gold hover:bg-gold-dark text-white',
  },
]

function InquiryForm() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', checkin: '', checkout: '', guests: '', message: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Build WhatsApp / mailto message
    const body = `Hi! I'd like to inquire about a booking.\n\nName: ${form.name}\nPhone: ${form.phone}\nCheck-in: ${form.checkin}\nCheck-out: ${form.checkout}\nGuests: ${form.guests}\nMessage: ${form.message}`
    const mailtoUrl = `mailto:${CONTACT.email}?subject=Booking Inquiry&body=${encodeURIComponent(body)}`
    window.open(mailtoUrl)
    setSent(true)
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-16 gap-4"
      >
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle size={32} className="text-green-600" strokeWidth={1.5} />
        </div>
        <h3 className="font-serif text-dark text-2xl font-medium">Inquiry Sent!</h3>
        <p className="text-muted text-sm max-w-xs">Your email client has opened with your inquiry. We'll get back to you as soon as possible.</p>
        <button
          onClick={() => setSent(false)}
          className="btn-outline-dark mt-2"
        >
          Send Another Inquiry
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-muted uppercase tracking-widest mb-1.5">Full Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your full name"
            className="w-full bg-cream border border-warm rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-muted uppercase tracking-widest mb-1.5">Phone Number *</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="09xx xxx xxxx"
            className="w-full bg-cream border border-warm rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium text-muted uppercase tracking-widest mb-1.5">Check-in Date</label>
          <input
            type="date"
            name="checkin"
            value={form.checkin}
            onChange={handleChange}
            className="w-full bg-cream border border-warm rounded-xl px-4 py-3 text-sm text-dark focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-muted uppercase tracking-widest mb-1.5">Check-out Date</label>
          <input
            type="date"
            name="checkout"
            value={form.checkout}
            onChange={handleChange}
            className="w-full bg-cream border border-warm rounded-xl px-4 py-3 text-sm text-dark focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-muted uppercase tracking-widest mb-1.5">No. of Guests</label>
          <input
            type="number"
            name="guests"
            value={form.guests}
            onChange={handleChange}
            min="1"
            max="20"
            placeholder="e.g. 4"
            className="w-full bg-cream border border-warm rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-muted uppercase tracking-widest mb-1.5">Message / Special Requests</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder="Tell us more about your stay, any special requests, or questions..."
          className="w-full bg-cream border border-warm rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors resize-none"
        />
      </div>
      <button type="submit" className="btn-primary self-start">
        <Send size={13} strokeWidth={2.5} />
        Send Inquiry
      </button>
    </form>
  )
}

export default function Contact() {
  return (
    <PageWrapper>
      {/* Page Hero */}
      <div className="relative pt-36 pb-20 px-6 bg-dark overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 to-dark" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.span
            className="section-tag"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Get in Touch
          </motion.span>
          <motion.h1
            className="font-serif text-white font-light text-4xl md:text-5xl leading-tight mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Contact &amp; <em className="text-gold italic">Booking</em>
          </motion.h1>
          <motion.p
            className="text-white/60 text-base leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Reach out through any of the channels below. We respond quickly and look forward to welcoming you.
          </motion.p>
        </div>
      </div>

      {/* Quick Contact Cards */}
      <section className="bg-cream py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-16">
            {quickActions.map(({ icon: Icon, title, desc, action, href, color, iconBg, iconColor, btnClass }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`rounded-2xl border p-7 flex flex-col gap-4 ${color}`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg}`}>
                  <Icon size={18} className={iconColor} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-serif text-dark text-lg font-medium mb-1">{title}</h3>
                  <p className="text-sm text-muted">{desc}</p>
                </div>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-xs font-medium tracking-wide uppercase px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 self-start ${btnClass}`}
                >
                  {action}
                </a>
              </motion.div>
            ))}
          </div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-[0_4px_32px_rgba(44,31,14,0.08)] p-8 md:p-10"
          >
            <div className="flex items-start gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gold/12 flex items-center justify-center shrink-0">
                <Send size={16} className="text-gold-dark" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="font-serif text-dark text-2xl font-medium">Send an Inquiry</h2>
                <p className="text-muted text-sm mt-0.5">Fill out the form and we'll get back to you promptly.</p>
              </div>
            </div>
            <InquiryForm />
          </motion.div>
        </div>
      </section>

      <LocationSection />
      <FAQSection />
    </PageWrapper>
  )
}
