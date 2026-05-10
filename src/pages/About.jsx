import { motion } from 'framer-motion'
import { Heart, ShieldCheck, Leaf, Clock } from 'lucide-react'
import PageWrapper from '../components/ui/PageWrapper'
import AboutSection from '../sections/AboutSection'
import TestimonialsSection from '../sections/TestimonialsSection'
import CTASection from '../sections/CTASection'
import { useInView } from '../hooks/useInView'

const values = [
  {
    icon: Heart,
    title: 'Warm Hospitality',
    desc: "We treat every guest like family. From the moment you arrive, you'll feel the genuine warmth and care we put into every detail of your stay.",
  },
  {
    icon: ShieldCheck,
    title: 'Clean & Safe',
    desc: 'Rooms are thoroughly cleaned and sanitized before every check-in. Your health and safety are our top priority.',
  },
  {
    icon: Leaf,
    title: 'Peaceful Environment',
    desc: 'Our home is designed to be a true retreat — quiet, relaxing, and close to the spiritual heart of Manaoag.',
  },
  {
    icon: Clock,
    title: 'Always Available',
    desc: "Have a question or need something during your stay? We're always just a message or call away to help.",
  },
]

function ValuesSection() {
  const [ref, inView] = useInView()
  return (
    <section className="bg-cream py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-tag">Our Values</span>
          <h2 className="section-title mb-4">Why Guests Choose Us</h2>
          <p className="section-sub">We built this home with one goal: to make every guest feel comfortable, safe, and welcomed.</p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-7 hover:-translate-y-1.5 transition-all duration-300 hover:shadow-[0_12px_32px_rgba(44,31,14,0.1)]"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/12 flex items-center justify-center mb-5">
                <Icon size={20} className="text-gold-dark" strokeWidth={1.6} />
              </div>
              <h3 className="font-serif text-dark text-lg font-medium mb-2">{title}</h3>
              <p className="text-sm text-muted leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <PageWrapper>
      {/* Page Hero */}
      <div className="relative pt-36 pb-20 px-6 bg-dark overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1400&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 to-dark" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.span
            className="section-tag"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Our Story
          </motion.span>
          <motion.h1
            className="font-serif text-white font-light text-4xl md:text-5xl leading-tight mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            About Arlleane Sidney's<br />
            <em className="text-gold italic">Relaxation Home</em>
          </motion.h1>
          <motion.p
            className="text-white/60 text-base leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A family-run transient in Poblacion Manaoag dedicated to providing a warm, comfortable, and affordable home for every visitor.
          </motion.p>
        </div>
      </div>

      <AboutSection />
      <ValuesSection />
      <TestimonialsSection />
      <CTASection />
    </PageWrapper>
  )
}
