import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollY } from '../../hooks/useScrollY'
import { NAV_LINKS, CONTACT } from '../../data/siteData'

export default function Navbar() {
  const scrollY  = useScrollY()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const solid    = scrollY > 60

  const handleNav = (path) => {
    setOpen(false)
    navigate(path)
  }

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 lg:px-10 ${
          solid
            ? 'bg-cream/95 backdrop-blur-md border-b border-warm/60 shadow-[0_2px_20px_rgba(44,31,14,0.06)] py-3'
            : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <button
            onClick={() => handleNav('/')}
            className="flex flex-col leading-tight text-left bg-transparent border-0 p-0 cursor-pointer"
          >
            <span className={`font-serif font-semibold text-lg tracking-tight transition-colors duration-500 ${solid ? 'text-dark' : 'text-white'}`}>
              Arlleane Sidney's
            </span>
            <span className={`font-serif italic font-light text-sm transition-colors duration-500 ${solid ? 'text-gold-dark' : 'text-gold'}`}>
              Relaxation Home
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
            {NAV_LINKS.map(({ label, path }) => (
              <li key={path}>
                <button
                  onClick={() => handleNav(path)}
                  className={`text-xs font-medium tracking-widest uppercase transition-colors duration-300 bg-transparent border-0 cursor-pointer ${
                    isActive(path)
                      ? 'text-gold'
                      : solid
                        ? 'text-muted hover:text-gold-dark'
                        : 'text-white/80 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a
            href={CONTACT.tel}
            className="hidden md:inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white text-xs font-medium tracking-widest uppercase px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5"
          >
            <Phone size={13} strokeWidth={2.5} />
            Book Now
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg bg-transparent border-0 cursor-pointer"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} className={solid ? 'text-dark' : 'text-white'} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] bg-dark flex flex-col items-center justify-center gap-8 px-8"
          >
            <button
              className="absolute top-5 right-6 text-white/60 hover:text-white transition-colors bg-transparent border-0 cursor-pointer"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>

            {NAV_LINKS.map(({ label, path }, i) => (
              <motion.button
                key={path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => handleNav(path)}
                className={`font-serif text-4xl font-light transition-colors bg-transparent border-0 cursor-pointer ${
                  isActive(path) ? 'text-gold' : 'text-white hover:text-gold'
                }`}
              >
                {label}
              </motion.button>
            ))}

            <motion.a
              href={CONTACT.tel}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.07 }}
              className="flex items-center gap-2 text-gold font-medium text-base mt-4"
              onClick={() => setOpen(false)}
            >
              <Phone size={16} />
              {CONTACT.phone}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
