import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone, MessageCircle, BedDouble } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { CONTACT } from '../data/siteData'

export default function CTASection() {
  const [ref, inView] = useInView()

  return (
    <section className="relative py-28 px-6 overflow-hidden bg-dark">
      {/* Radial glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-gold/8 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-gold/6 blur-[60px] pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Ready to Stay?</span>
          <h2 className="font-serif text-white font-light leading-tight mb-5" style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}>
            Book Your <em className="text-gold">Relaxing Stay</em> Today
          </h2>
          <p className="text-white/60 text-base leading-relaxed mb-10 max-w-xl mx-auto">
            Experience the warmth, comfort, and convenience of Arlleane Sidney's Relaxation Home. We'd love to welcome you and your family.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={CONTACT.tel} className="btn-primary shadow-lg shadow-gold/25">
              <Phone size={14} strokeWidth={2.5} />
              Call Now
            </a>
            <a
              href={CONTACT.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <MessageCircle size={14} strokeWidth={2} />
              Message on Messenger
            </a>
            <Link to="/rooms" className="btn-outline">
              <BedDouble size={14} strokeWidth={1.75} />
              View Rooms
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
