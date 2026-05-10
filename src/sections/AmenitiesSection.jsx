import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { AMENITIES } from '../data/siteData'

export default function AmenitiesSection() {
  const [ref, inView] = useInView()

  return (
    <section className="bg-dark py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-tag">What's Included</span>
          <h2 className="section-title text-white mb-4">Everything You Need<br />for a Perfect Stay</h2>
          <p className="section-sub text-white/55">We've thought of everything so you can focus on rest, prayer, and relaxation.</p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {AMENITIES.map(({ label, icon }, i) => {
            const Icon = Icons[icon] || Icons.Circle
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group flex flex-col items-center gap-3 bg-white/6 hover:bg-gold/12 border border-gold/12 hover:border-gold/35 rounded-2xl py-8 px-4 text-center transition-all duration-300 hover:-translate-y-1 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/15 group-hover:bg-gold/25 flex items-center justify-center transition-colors duration-300">
                  <Icon size={20} className="text-gold" strokeWidth={1.6} />
                </div>
                <span className="text-white/80 group-hover:text-white text-sm font-medium transition-colors duration-300 leading-snug">
                  {label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
