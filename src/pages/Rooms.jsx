import { motion } from 'framer-motion'
import { Phone, CheckCircle2, Users, Sparkles, Info } from 'lucide-react'
import PageWrapper from '../components/ui/PageWrapper'
import RoomsSection from '../sections/RoomsSection'
import AmenitiesSection from '../sections/AmenitiesSection'
import CTASection from '../sections/CTASection'
import { CONTACT } from '../data/siteData'

const policies = [
  { label: 'Parking',    value: 'Free on-site' },
  { label: 'WiFi',       value: 'Free included' },
  { label: 'Smoking',    value: 'Designated area only' },
]

export default function Rooms() {
  return (
    <PageWrapper>
      {/* Page Hero */}
      <div className="relative pt-36 pb-20 px-6 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&q=80')` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 to-dark" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.span
            className="section-tag"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Accommodations
          </motion.span>
          <motion.h1
            className="font-serif text-white font-light text-4xl md:text-5xl leading-tight mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Our Rooms &amp; Suites
          </motion.h1>
          <motion.p
            className="text-white/60 text-base leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Every room is thoughtfully furnished for comfort, cleanliness, and a peaceful stay near the Minor Basilica of Manaoag.
          </motion.p>
        </div>
      </div>

      {/* Rooms list */}
      <RoomsSection />

      {/* House Policies */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gold/12 flex items-center justify-center">
              <Info size={16} className="text-gold-dark" strokeWidth={1.75} />
            </div>
            <div>
              <span className="section-tag mb-0">House Policies</span>
            </div>
          </div>
          <h2 className="section-title mb-8">Good to Know Before You Arrive</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
            {policies.map(({ label, value }) => (
              <div key={label} className="bg-cream rounded-xl p-5 border border-warm/30">
                <p className="text-[11px] font-medium text-muted uppercase tracking-widest mb-1">{label}</p>
                <p className="font-medium text-dark text-[0.92rem]">{value}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/20 rounded-2xl p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center shrink-0">
              <Sparkles size={20} className="text-gold-dark" strokeWidth={1.6} />
            </div>
            <div className="flex-1">
              <h4 className="font-serif text-dark text-lg font-medium mb-1">Ready to reserve your room?</h4>
              <p className="text-sm text-muted">Call or message us directly. We respond quickly and will help you secure the best room for your stay.</p>
            </div>
            <a href={CONTACT.tel} className="btn-primary shrink-0">
              <Phone size={13} strokeWidth={2.5} />
              Call Now
            </a>
          </div>
        </div>
      </section>

      <AmenitiesSection />
      <CTASection />
    </PageWrapper>
  )
}
