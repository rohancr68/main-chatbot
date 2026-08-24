/**
 * Generic surface card. `interactive` adds hover affordances for cards
 * that act like buttons (e.g. suggested questions).
 */
export default function Card({ interactive = false, className = '', children, ...props }) {
  const interactiveClass = interactive
    ? 'transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-panel cursor-pointer'
    : ''

  return (
    <div
      className={`rounded-theme-lg border border-border bg-surface shadow-card ${interactiveClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
