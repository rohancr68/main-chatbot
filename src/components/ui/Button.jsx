const VARIANTS = {
  primary:
    'bg-primary-500 text-white hover:bg-primary-600 disabled:opacity-30 disabled:cursor-not-allowed',
  secondary:
    'bg-secondary-800 text-white hover:bg-secondary-700 disabled:opacity-30 disabled:cursor-not-allowed',
  ghost:
    'text-text-muted hover:bg-surface-muted hover:text-text disabled:opacity-30 disabled:cursor-not-allowed',
  outline:
    'border border-border text-text hover:border-primary-300 hover:bg-surface-muted disabled:opacity-30 disabled:cursor-not-allowed',
}

const SIZES = {
  sm: 'h-7 px-2.5 text-[12.5px]',
  md: 'h-9 px-3.5 text-[13.5px]',
  icon: 'h-8 w-8', // square, for icon-only buttons
}

/**
 * Generic button. Variants and sizes are the only knobs — colors always
 * resolve through the semantic tokens (primary/secondary/surface/etc.),
 * so this component never needs to know which client is active.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-1.5 rounded-theme font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
