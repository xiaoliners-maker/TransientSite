import { Star } from 'lucide-react'

export default function StarRating({ rating = 5, size = 13 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? 'text-gold fill-gold' : 'text-warm fill-warm'}
          strokeWidth={0}
        />
      ))}
    </div>
  )
}
