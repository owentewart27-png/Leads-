export default function RatingStars({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)

  const cls = size === 'md' ? 'text-lg' : 'text-sm'

  return (
    <span className={`${cls} leading-none`}>
      {'★'.repeat(full).split('').map((_, i) => (
        <span key={`f${i}`} className="text-amber-400">★</span>
      ))}
      {half && <span className="text-amber-300">★</span>}
      {'☆'.repeat(empty).split('').map((_, i) => (
        <span key={`e${i}`} className="text-gray-600">☆</span>
      ))}
    </span>
  )
}
