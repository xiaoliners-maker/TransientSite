import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { CONTACT } from '../../data/siteData'

export default function MessengerFloat() {
  const [showTip, setShowTip] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowTip(true), 2500)
    const t2 = setTimeout(() => setShowTip(false), 7000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-[150] flex flex-col items-end gap-2">
      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            className="flex items-center gap-2 bg-dark text-white text-xs font-medium px-4 py-2.5 rounded-2xl shadow-xl whitespace-nowrap"
          >
            <span>Chat with us — we're here to help!</span>
            <button onClick={() => setShowTip(false)} className="text-white/50 hover:text-white transition-colors ml-1">
              <X size={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={CONTACT.messenger}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message on Messenger"
        className="w-14 h-14 rounded-full bg-[#0084FF] flex items-center justify-center text-white shadow-[0_4px_20px_rgba(0,132,255,0.45)] hover:shadow-[0_6px_28px_rgba(0,132,255,0.55)] transition-shadow"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring', stiffness: 300 }}
      >
        <MessageCircle size={24} strokeWidth={1.75} />
      </motion.a>
    </div>
  )
}
