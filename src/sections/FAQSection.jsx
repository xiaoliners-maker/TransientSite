import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { FAQS } from '../data/siteData'

export default function FAQSection() {
  const [open, setOpen] = useState(null)
  const [ref, inView] = useInView()

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-tag">FAQ</span>
          <h2 className="section-title mb-4">Frequently Asked Questions</h2>
          <p className="section-sub mx-auto text-center">Everything you need to know before your visit.</p>
        </motion.div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-cream rounded-xl overflow-hidden border border-warm/30 hover:border-gold/25 transition-colors duration-300"
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-beige transition-colors duration-200"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-medium text-dark text-[0.92rem] leading-snug pr-2">{faq.q}</span>
                <span className="w-7 h-7 rounded-full bg-gold/12 flex items-center justify-center shrink-0 transition-colors duration-200">
                  {open === i
                    ? <Minus size={13} className="text-gold-dark" strokeWidth={2.5} />
                    : <Plus size={13} className="text-gold" strokeWidth={2.5} />
                  }
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <p className="px-6 pb-5 text-[0.88rem] text-muted leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
