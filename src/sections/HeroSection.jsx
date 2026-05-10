import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, MessageCircle, ChevronDown, Star, MapPin } from 'lucide-react'
import { CONTACT } from '../data/siteData'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: 'easeOut' },
})

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('/photos/12.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/55 via-dark/38 to-dark/70" />

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOCIgbnVtT2N0YXZlcz0iNCIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWx0ZXI9InVybCgjbm9pc2UpIiBvcGFjaXR5PSIxIi8+PC9zdmc+')]" />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto">

        {/* Badge */}
        <motion.div
          {...fadeUp(0.1)}
          className="inline-flex items-center gap-2 bg-gold/15 border border-gold/35 text-gold backdrop-blur-sm text-xs font-medium tracking-widest uppercase px-5 py-2 rounded-full mb-8"
        >
          <MapPin size={11} strokeWidth={2.5} />
          Poblacion Manaoag Transient
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(0.25)}
          className="font-serif text-white font-light leading-[1.18] mb-6"
          style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4rem)' }}
        >
          Relax and Stay Comfortably<br />
          <em className="text-gold">Near the Minor Basilica</em><br />
          of Manaoag
        </motion.h1>

        {/* Subtext */}
        <motion.p
          {...fadeUp(0.4)}
          className="text-white/75 font-light leading-relaxed mb-10 mx-auto"
          style={{ fontSize: 'clamp(0.92rem, 2vw, 1.07rem)', maxWidth: '540px' }}
        >
          Only 5 minutes walk · 1 minute drive to the Minor Basilica<br className="hidden sm:block" />
          of Our Lady of Manaoag. Your peaceful home away from home.
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.55)} className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <a href={CONTACT.tel} className="btn-primary shadow-lg shadow-gold/25">
            <Phone size={14} strokeWidth={2.5} />
            Book Now
          </a>
          <a href={CONTACT.messenger} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <MessageCircle size={14} strokeWidth={2} />
            Message Us
          </a>
          <Link to="/rooms" className="btn-outline">
            View Rooms
          </Link>
        </motion.div>

        {/* Review badge */}
        <motion.div {...fadeUp(0.7)} className="inline-flex items-center gap-3 bg-white/8 backdrop-blur-md border border-white/12 rounded-full px-5 py-2.5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={11} className="text-gold fill-gold" strokeWidth={0} />
            ))}
          </div>
          <span className="text-white/80 text-xs font-medium">Highly rated by guests</span>
          <span className="text-white/30 text-xs">·</span>
          <span className="text-white/60 text-xs">Trusted staycation</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-[10px] tracking-widest uppercase font-medium">Scroll</span>
        <ChevronDown size={16} strokeWidth={1.5} />
      </motion.div>
    </section>
  )
}