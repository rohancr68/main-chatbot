import clientA from './clients/clientA.js'
import clientB from './clients/clientB.js'
import clientC from './clients/clientC.js'

// ─────────────────────────────────────────────────────────────────────────
// This registry is read ONLY by scripts/prepare-client.mjs (a Node script
// that runs before dev/build). No component or app code imports this file
// — that's what keeps each build isolated to a single client's data.
//
// Add a new client by importing its config above and adding one line here.
// The key is what you'll use for VITE_CLIENT (see prepare-client.mjs).
// ─────────────────────────────────────────────────────────────────────────
export const clients = {
  clientA,
  clientB,
  clientC,
}

export const defaultClientId = 'clientA'
