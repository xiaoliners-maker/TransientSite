import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { TESTIMONIALS } from '../data/siteData'
import StarRating from '../components/ui/StarRating'

export default function TestimonialsSection() {
  const [ref, inView] = useInView()

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-tag">Guest Reviews</span>
          <h2 className="section-title mb-4">What Our Guests Are Saying</h2>
          <p className="section-sub">Hundreds of happy guests have made precious memories here.</p>
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640:  { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
        >
          {TESTIMONIALS.map(t => (
            <SwiperSlide key={t.id}>
              <div className="bg-cream rounded-2xl p-7 relative h-full flex flex-col hover:-translate-y-1 transition-transform duration-300 hover:shadow-[0_12px_32px_rgba(44,31,14,0.1)]">
                {/* Quote icon */}
                <div className="absolute top-5 right-5 opacity-20">
                  <Quote size={32} className="text-gold fill-gold" strokeWidth={0} />
                </div>

                <StarRating rating={t.rating} size={13} />
                <p className="font-serif italic text-muted text-base leading-relaxed my-4 flex-1">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-warm/60">
                  <div className="w-10 h-10 rounded-full bg-warm flex items-center justify-center shrink-0">
                    <span className="font-serif font-semibold text-brown text-sm">{t.initials}</span>
                  </div>
                  <div>
                    <p className="font-medium text-dark text-sm">{t.name}</p>
                    <p className="text-xs text-muted">{t.origin}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
