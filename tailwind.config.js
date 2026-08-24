/** @type {import('tailwindcss').Config} */

// Every color/radius token below resolves to a CSS variable, never a fixed
// value. The variables themselves are written at runtime by
// ThemeProvider (see src/components/branding/ThemeProvider.jsx) based on
// the active client's config (see src/config/clients/*.js).
//
// "/ <alpha-value>" is what lets Tailwind opacity modifiers keep working
// on these tokens (e.g. bg-primary-800/60), which is why the variables
// store raw "R G B" triplets rather than hex or rgb() strings.
function cssColor(variable) {
  return `rgb(var(${variable}) / <alpha-value>)`
}

const primaryShades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]
const secondaryShades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Brand accent — buttons, active states, highlights.
        primary: {
          DEFAULT: cssColor('--color-primary'),
          ...Object.fromEntries(primaryShades.map((s) => [s, cssColor(`--color-primary-${s}`)])),
        },
        // Brand secondary — sidebar/header chrome, dark surfaces.
        secondary: {
          DEFAULT: cssColor('--color-secondary'),
          ...Object.fromEntries(secondaryShades.map((s) => [s, cssColor(`--color-secondary-${s}`)])),
        },
        // Page background.
        background: {
          DEFAULT: cssColor('--color-background'),
        },
        // Card/input/panel surfaces sitting on top of the background.
        surface: {
          DEFAULT: cssColor('--color-surface'),
          muted: cssColor('--color-surface-muted'),
        },
        // Body text, derived scale for secondary/tertiary text.
        text: {
          DEFAULT: cssColor('--color-text'),
          muted: cssColor('--color-text-muted'),
          faint: cssColor('--color-text-faint'),
        },
        // Hairline borders/dividers.
        border: {
          DEFAULT: cssColor('--color-border'),
        },
        // Fixed semantic color (not client-configurable) — used for
        // "resolved/success" indicators only when a client opts in.
        success: {
          100: cssColor('--color-success-100'),
          400: cssColor('--color-success-400'),
          600: cssColor('--color-success-600'),
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        theme: 'var(--radius-base)',
        'theme-lg': 'var(--radius-lg)',
        'theme-xl': 'var(--radius-xl)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,15,15,0.06), 0 4px 14px rgba(15,15,15,0.07)',
        panel: '0 10px 32px rgba(15,15,15,0.10)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(6px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.35s ease-out',
        pulseDot: 'pulseDot 1.3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
