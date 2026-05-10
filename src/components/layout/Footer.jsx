import { useNavigate } from 'react-router-dom'
import { Phone, Mail, MapPin, MessageCircle, ArrowUp } from 'lucide-react'
import { NAV_LINKS, CONTACT } from '../../data/siteData'

export default function Footer() {
  const navigate = useNavigate()

  return (
    <footer className="bg-[#1A0E05] text-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-8">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/[0.08]">

          {/* Brand */}
          <div>
            <h3 className="font-serif text-white text-xl font-semibold mb-1">Arlleane Sidney's</h3>
            <p className="font-serif italic text-gold font-light text-sm mb-4">Relaxation Home</p>
            <p className="text-sm leading-relaxed max-w-xs">
              A cozy, comfortable, and affordable transient home near the Minor Basilica of Our Lady of Manaoag, Pangasinan.
            </p>
            <div className="flex items-start gap-2 mt-4 text-sm">
              <MapPin size={14} className="text-gold mt-0.5 shrink-0" />
              <span>{CONTACT.address}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold text-xs font-medium tracking-widest uppercase mb-5">Quick Links</h4>
            <ul className="flex flex-col gap-3 list-none m-0 p-0">
              {NAV_LINKS.map(({ label, path }) => (
                <li key={path}>
                  <button
                    onClick={() => navigate(path)}
                    className="text-sm text-white/50 hover:text-gold transition-colors duration-200 bg-transparent border-0 cursor-pointer p-0 text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold text-xs font-medium tracking-widest uppercase mb-5">Get in Touch</h4>
            <ul className="flex flex-col gap-4 list-none m-0 p-0">
              <li>
                <a href={CONTACT.tel} className="flex items-center gap-3 text-sm hover:text-gold transition-colors group">
                  <span className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-gold/15 flex items-center justify-center transition-colors">
                    <Phone size={13} className="text-gold" />
                  </span>
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-sm hover:text-gold transition-colors group">
                  <span className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-gold/15 flex items-center justify-center transition-colors">
                    <Mail size={13} className="text-gold" />
                  </span>
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.messenger} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm hover:text-gold transition-colors group">
                  <span className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-gold/15 flex items-center justify-center transition-colors">
                    <MessageCircle size={13} className="text-gold" />
                  </span>
                  Facebook Messenger
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Arlleane Sidney's Relaxation Home. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-9 h-9 rounded-full bg-gold hover:bg-gold-dark flex items-center justify-center transition-all duration-300 hover:-translate-y-1 text-white cursor-pointer border-0"
          >
            <ArrowUp size={15} strokeWidth={2.5} />
          </button>
        </div>

      </div>
    </footer>
  )
}
