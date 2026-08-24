// ─────────────────────────────────────────────────────────────────────────
// Color utilities for the theme system.
//
// Clients only ever supply flat colors (primary, secondary, background,
// surface, text — see config/clients/*.js). This file turns those flat
// colors into the full set of shades/tints the UI actually needs (hover
// states, borders, muted text, etc.), so nobody has to hand-pick 10
// shades per color when onboarding a client.
// ─────────────────────────────────────────────────────────────────────────

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  return [r, g, b]
}

// Linear-interpolate two RGB triplets. `t` = 0 returns `from`, `t` = 1 returns `to`.
function mixRgb(from, to, t) {
  return from.map((channel, i) => Math.round(channel + (to[i] - channel) * t))
}

function rgbToVar([r, g, b]) {
  return `${r} ${g} ${b}`
}

const WHITE = [255, 255, 255]
const BLACK = [0, 0, 0]

// Mix ratios toward white (lighter shades) and black (darker shades).
// This mirrors roughly how most Tailwind-style palettes are built: light
// shades are mostly white with a hint of the base hue, dark shades are
// mostly black with a hint of the base hue, 500 is the base color itself.
const LIGHT_MIX = { 50: 0.95, 100: 0.9, 200: 0.78, 300: 0.64, 400: 0.34 }
const DARK_MIX = { 600: 0.14, 700: 0.28, 800: 0.44, 900: 0.6 }

/**
 * Generate a 50–900 shade scale (as CSS-variable-ready "R G B" strings)
 * from a single hex color.
 */
export function generateScale(hex) {
  const base = hexToRgb(hex)
  const scale = { DEFAULT: rgbToVar(base), 500: rgbToVar(base) }

  for (const [shade, t] of Object.entries(LIGHT_MIX)) {
    scale[shade] = rgbToVar(mixRgb(base, WHITE, t))
  }
  for (const [shade, t] of Object.entries(DARK_MIX)) {
    scale[shade] = rgbToVar(mixRgb(base, BLACK, t))
  }
  return scale
}

/**
 * Mix two hex colors and return a CSS-variable-ready "R G B" string.
 * Used for derived tokens like muted text or subtle borders, which are
 * a blend of the text/border color and the background rather than a
 * shade of one single color.
 */
export function mixHex(hexA, hexB, t) {
  return rgbToVar(mixRgb(hexToRgb(hexA), hexToRgb(hexB), t))
}

export function hexToVar(hex) {
  return rgbToVar(hexToRgb(hex))
}

// Fixed semantic color, intentionally NOT part of client config — every
// client gets the same "success/resolved" green so status meaning stays
// consistent across brands.
const SUCCESS_HEX = '#3E8F68'

/**
 * Build the full set of CSS variables (color + radius + font) for a given
 * client config. This is the single place that turns a 5-color client
 * config into everything the Tailwind tokens in tailwind.config.js need.
 */
export function buildThemeVariables(config) {
  const { colors, borderRadius = '10px' } = config.brand

  const vars = {}

  // Primary / secondary: full generated scales.
  const primaryScale = generateScale(colors.primary)
  const secondaryScale = generateScale(colors.secondary)
  for (const [shade, value] of Object.entries(primaryScale)) {
    vars[shade === 'DEFAULT' ? '--color-primary' : `--color-primary-${shade}`] = value
  }
  for (const [shade, value] of Object.entries(secondaryScale)) {
    vars[shade === 'DEFAULT' ? '--color-secondary' : `--color-secondary-${shade}`] = value
  }

  // Flat tokens.
  vars['--color-background'] = hexToVar(colors.background)
  vars['--color-surface'] = hexToVar(colors.surface)
  vars['--color-text'] = hexToVar(colors.text)

  // Derived tokens — blends rather than shades, since these sit between
  // two different base colors (text/border color and the page background).
  vars['--color-surface-muted'] = mixHex(colors.surface, colors.text, 0.05)
  vars['--color-text-muted'] = mixHex(colors.text, colors.background, 0.38)
  vars['--color-text-faint'] = mixHex(colors.text, colors.background, 0.58)
  vars['--color-border'] = mixHex(colors.background, colors.text, 0.14)

  // Fixed semantic scale (success/resolved) — same for every client.
  const successScale = generateScale(SUCCESS_HEX)
  vars['--color-success-100'] = successScale[100]
  vars['--color-success-400'] = successScale[400]
  vars['--color-success-600'] = successScale[600]

  // Border radius scale, derived from a single base value in px.
  const base = parseInt(borderRadius, 10) || 10
  vars['--radius-base'] = `${base}px`
  vars['--radius-lg'] = `${base + 6}px`
  vars['--radius-xl'] = `${base + 10}px`

  return vars
}
