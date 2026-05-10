import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { motion } from 'framer-motion'
import { Users, Phone, CheckCircle2, Sparkles } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { ROOMS, CONTACT } from '../data/siteData'

function RoomCard({ room, delay }) {
  const [ref, inView] = useInView()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className={`relative bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(44,31,14,0.07)] hover:shadow-[0_16px_48px_rgba(44,31,14,0.14)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col ${room.featured ? 'ring-2 ring-gold' : ''}`}
    >
      {room.featured && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-gold text-white text-[10px] font-medium tracking-wider uppercase px-3 py-1 rounded-full shadow-md">
          <Sparkles size={9} strokeWidth={2.5} />
          Most Popular
        </div>
      )}

      {/* Image */}
      <div className="h-[220px] overflow-hidden">
        <img
          src={room.image}
          alt={room.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        {/* Price overlay */}
        <div className="absolute top-3 right-3 bg-dark/70 backdrop-blur-sm text-gold font-serif font-semibold text-base px-3 py-1 rounded-full">
          {room.price}<span className="text-white/60 font-sans font-normal text-xs">/{room.period}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-serif text-xl text-dark font-medium mb-2">{room.title}</h3>
        <p className="text-sm text-muted leading-relaxed mb-4">{room.desc}</p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {room.amenities.map(a => (
            <span key={a} className="flex items-center gap-1 bg-cream border border-warm text-brown text-[11px] font-medium px-2.5 py-1 rounded-full">
              <CheckCircle2 size={9} className="text-gold" strokeWidth={2.5} />
              {a}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-warm/50">
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <Users size={13} strokeWidth={1.75} className="text-gold" />
            {room.guests}
          </span>
          <a
            href={CONTACT.tel}
            className="flex items-center gap-1.5 bg-gold hover:bg-gold-dark text-white text-xs font-medium tracking-wide uppercase px-4 py-2 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-gold/30"
          >
            <Phone size={11} strokeWidth={2.5} />
            Reserve Now
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function RoomsSection() {
  const [titleRef, titleInView] = useInView()

  return (
    <section className="bg-cream py-24 px-6" id="rooms">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="section-tag">Accommodations</span>
          <h2 className="section-title mb-4">Our Rooms &amp; Rates</h2>
          <p className="section-sub">Each room is thoughtfully designed for maximum comfort, featuring quality beds, modern amenities, and a relaxing atmosphere.</p>
        </motion.div>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {ROOMS.map((room, i) => (
            <RoomCard key={room.id} room={room} delay={i * 0.1} />
          ))}
        </div>

        {/* Mobile Swiper */}
        <div className="md:hidden">
          <Swiper
            modules={[Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1}
            className="pb-10"
          >
            {ROOMS.map(room => (
              <SwiperSlide key={room.id}>
                <RoomCard room={room} delay={0} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
