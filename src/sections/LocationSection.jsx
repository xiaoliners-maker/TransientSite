import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, MessageCircle, Navigation } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { CONTACT } from '../data/siteData'

const contactItems = [
  {
    icon: MapPin,
    label: 'Address',
    value: '181 Soriano St., Manaoag, Pangasinan, Philippines 2430',
    href: null,
  },
  {
    icon: Phone,
    label: 'Phone / Viber',
    value: CONTACT.phone,
    href: CONTACT.tel,
  },
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
]

export default function LocationSection() {
  const [ref, inView] = useInView()

  return (
    <section className="bg-cream py-24 px-6" id="contact">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-tag">Find Us</span>
          <h2 className="section-title mb-4">Location &amp; Contact</h2>
          <p className="section-sub">Conveniently situated in the heart of Manaoag, just steps from the beloved Basilica.</p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(44,31,14,0.12)] h-[400px] lg:h-[480px]"
          >
            <iframe
              src={CONTACT.mapEmbed}
              title="Location Map"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-4"
          >
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-[0_2px_12px_rgba(44,31,14,0.05)]">
                <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <Icon size={17} className="text-gold-dark" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-muted uppercase tracking-widest mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-dark font-medium text-[0.95rem] hover:text-gold-dark transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-dark font-medium text-[0.95rem]">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Messenger CTA */}
            <div className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-[0_2px_12px_rgba(44,31,14,0.05)]">
              <div className="w-11 h-11 rounded-xl bg-[#0084FF]/10 flex items-center justify-center shrink-0">
                <MessageCircle size={17} className="text-[#0084FF]" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-[11px] font-medium text-muted uppercase tracking-widest mb-1.5">Messenger</p>
                <a
                  href={CONTACT.messenger}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0084FF] hover:bg-[#0073e6] text-white text-xs font-medium tracking-wide uppercase px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#0084FF]/30"
                >
                  <MessageCircle size={12} strokeWidth={2.5} />
                  Message on Facebook
                </a>
              </div>
            </div>

            {/* Highlight card */}
            <div className="bg-gradient-to-br from-gold to-gold-dark rounded-xl p-6 text-white">
              <div className="flex items-start gap-3">
                <Navigation size={18} strokeWidth={1.75} className="shrink-0 mt-0.5 opacity-80" />
                <div>
                  <h4 className="font-serif text-lg font-medium mb-1">5 Minutes to the Basilica</h4>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Walk or drive to the Minor Basilica of Our Lady of Manaoag in just minutes — perfect for pilgrims and devotees seeking convenience.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
