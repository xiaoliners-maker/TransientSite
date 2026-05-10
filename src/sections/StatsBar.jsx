import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'
import { STATS } from '../data/siteData'

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView()
  const ran = useRef(false)

  useEffect(() => {
    if (!inView || ran.current) return
    ran.current = true
    const duration = 1600
    const steps = 60
    const step = Math.ceil(target / steps)
    let current = 0
    const interval = setInterval(() => {
      current = Math.min(current + step, target)
      setCount(current)
      if (current >= target) clearInterval(interval)
    }, duration / steps)
    return () => clearInterval(interval)
  }, [inView, target])

  return (
    <div ref={ref} className="text-center">
      <p className="font-serif text-white font-semibold leading-none" style={{ fontSize: 'clamp(2rem, 4vw, 2.6rem)' }}>
        {count}{suffix}
      </p>
    </div>
  )
}

export default function StatsBar() {
  return (
    <div className="bg-gold py-10 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {STATS.map(({ value, suffix, label }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <Counter target={value} suffix={suffix} />
            <p className="text-white/75 text-xs tracking-widest uppercase font-medium text-center">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
