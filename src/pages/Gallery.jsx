import { motion } from 'framer-motion'
import PageWrapper from '../components/ui/PageWrapper'
import GallerySection from '../sections/GallerySection'
import CTASection from '../sections/CTASection'

export default function Gallery() {
  return (
    <PageWrapper>
      {/* Page Hero */}
      <div className="relative pt-36 pb-20 px-6 bg-dark overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1505693314120-0d443867891c?w=1400&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 to-dark" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.span
            className="section-tag"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Photo Gallery
          </motion.span>
          <motion.h1
            className="font-serif text-white font-light text-4xl md:text-5xl leading-tight mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            See It for Yourself
          </motion.h1>
          <motion.p
            className="text-white/60 text-base leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Browse through our spaces — from cozy bedrooms and modern bathrooms to shared living areas and our peaceful surroundings.
          </motion.p>
        </div>
      </div>

      <GallerySection />
      <CTASection />
    </PageWrapper>
  )
}
