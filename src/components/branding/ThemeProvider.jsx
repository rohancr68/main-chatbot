import { createContext, useContext, useLayoutEffect, useMemo } from 'react'
import { getActiveClientConfig } from '../../config/resolveClient'
import { buildThemeVariables } from '../../config/theme-utils'

const ClientConfigContext = createContext(null)

function applyCssVariables(vars) {
  const root = document.documentElement
  for (const [name, value] of Object.entries(vars)) {
    root.style.setProperty(name, value)
  }
}

function applyFontVariables(brand) {
  const root = document.documentElement
  const display = brand.fonts?.display || brand.font
  const body = brand.fonts?.body || brand.font
  const mono = brand.fonts?.mono || 'IBM Plex Mono'

  root.style.setProperty('--font-display', `"${display}", ui-sans-serif, system-ui, sans-serif`)
  root.style.setProperty('--font-body', `"${body}", ui-sans-serif, system-ui, sans-serif`)
  root.style.setProperty('--font-mono', `"${mono}", ui-monospace, SFMono-Regular, monospace`)

  loadGoogleFont(display)
  loadGoogleFont(body)
  loadGoogleFont(mono)
}

// Injects (or reuses) a Google Fonts <link> for a given family name, so a
// client config can name any Google Fonts family without touching index.html.
function loadGoogleFont(family) {
  const id = `font-${family.replace(/\s+/g, '-').toLowerCase()}`
  if (document.getElementById(id)) return

  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  const familyParam = family.trim().replace(/\s+/g, '+')
  link.href = `https://fonts.googleapis.com/css2?family=${familyParam}:wght@400;500;600;700&display=swap`
  document.head.appendChild(link)
}

export function ThemeProvider({ children }) {
  const config = useMemo(() => getActiveClientConfig(), [])

  useLayoutEffect(() => {
    applyCssVariables(buildThemeVariables(config))
    applyFontVariables(config.brand)
    document.title = `${config.brand.name} — ${config.chatbot.assistantName}`
  }, [config])

  return (
    <ClientConfigContext.Provider value={config}>{children}</ClientConfigContext.Provider>
  )
}

/** Read the active client's full config anywhere in the component tree. */
export function useClientConfig() {
  const config = useContext(ClientConfigContext)
  if (!config) {
    throw new Error('useClientConfig must be used within a ThemeProvider')
  }
  return config
}
