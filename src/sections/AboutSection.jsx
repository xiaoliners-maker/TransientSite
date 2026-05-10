import { motion } from 'framer-motion'
import { MapPin, Users, BedDouble, ParkingSquare } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const features = [
  { icon: MapPin,        title: 'Near the Basilica',    desc: '5-min walk to the Minor Basilica of Our Lady of Manaoag' },
  { icon: Users,         title: 'Family Friendly',       desc: 'Welcoming all families, groups, and pilgrims' },
  { icon: BedDouble,     title: 'Comfortable Rooms',     desc: 'Clean, fully furnished, and well-maintained rooms' },
  { icon: ParkingSquare, title: 'Safe Parking',          desc: 'Secure on-site parking for cars and motorcycles' },
]

const images = [
  { src: '/photos/11.jpg', alt: 'Standard room with private bathroom', tall: true },
  { src: '/photos/9.jpg',  alt: 'Blue family room' },
  { src: '/photos/10.jpg', alt: 'Yellow bedroom with fan' },
]

export default function AboutSection() {
  const [ref, inView] = useInView()

  return (
    <section className="bg-white py-24 px-6" id="about">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" ref={ref}>

        {/* Images collage */}
        <motion.div
          className="grid grid-cols-2 gap-3 h-[420px]"
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Tall first image */}
          <div className="row-span-2 rounded-2xl overflow-hidden">
            <img
              src={images[0].src}
              alt={images[0].alt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>
          {images.slice(1).map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <span className="section-tag">Our Story</span>
          <h2 className="section-title mb-5">
            A Home Away From Home<br />
            in the Heart of <em className="text-gold">Manaoag</em>
          </h2>
          <p className="section-sub mb-8">
            Arlleane Sidney's Relaxation Home offers a peaceful, comfortable, and affordable retreat for pilgrims, families, and travelers visiting the Minor Basilica. We provide a warm, home-like atmosphere where you can truly rest and recharge after your devotion.
          </p>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="flex items-start gap-3 bg-cream rounded-xl p-4 hover:bg-beige hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-lg bg-gold/15 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-gold-dark" strokeWidth={1.75} />
                </div>
                <div>
                  <h4 className="font-sans font-medium text-dark text-sm mb-0.5">{title}</h4>
                  <p className="text-xs text-muted leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}