const SIZES = {
  sm: 'h-7 w-7 text-[13px]',
  md: 'h-8 w-8 text-[13px]',
  lg: 'h-9 w-9 text-[16px]',
}

/**
 * Generic avatar: shows an image when `src` is provided, otherwise a
 * colored badge with `fallback` text (usually a single initial).
 * Purely presentational — doesn't know about client config.
 */
export default function Avatar({
  src,
  fallback = '?',
  size = 'md',
  shape = 'square', // 'square' | 'circle'
  bgClassName = 'bg-primary-500',
  textClassName = 'text-secondary-900',
  className = '',
}) {
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-theme'
  const sizeClass = SIZES[size] ?? SIZES.md

  if (src) {
    return (
      <img
        src={src}
        alt=""
        className={`${sizeClass} ${shapeClass} shrink-0 object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center font-display font-semibold ${sizeClass} ${shapeClass} ${bgClassName} ${textClassName} ${className}`}
    >
      {fallback}
    </div>
  )
}
