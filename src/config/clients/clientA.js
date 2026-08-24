// ─────────────────────────────────────────────────────────────────────────
// CLIENT CONFIG — this is the ONLY file you touch to onboard "HaulWise".
// See src/config/README.md for the full field reference.
// ─────────────────────────────────────────────────────────────────────────

export default {
  brand: {
    name: 'HaulWise',
    logo: null, // e.g. '/logos/haulwise.svg' — falls back to an initial badge when null
    colors: {
      primary: '#FF6A13', // accent — buttons, active states, highlights
      secondary: '#1E3640', // sidebar / header chrome
      background: '#F2F1EC', // page background
      surface: '#FFFFFF', // cards, input bar, panels
      text: '#20262A', // body text
    },
    font: 'Barlow Condensed', // used for display + body unless `fonts` below overrides
    fonts: {
      body: 'Work Sans', // optional per-role override
    },
    borderRadius: '8px',
  },

  chatbot: {
    assistantName: 'HaulWise Assistant',
    assistantAvatar: null, // e.g. '/avatars/haulwise-bot.png' — falls back to initial badge
    welcomeMessage: 'What are we tracking down?',
    welcomeSubtext: 'Ask about a shipment, an exception, or draft a customer update.',
    placeholder: 'Message support — shipment #, carrier, or ticket ref...',
    disclaimer:
      'Shipment data reflects the latest carrier ping. Confirm before customer-facing communication.',
    suggestedQuestions: [
      'Track my shipment',
      'Where is my package?',
      'Why is my shipment delayed?',
      "What's my estimated delivery date?",
    ],
  },

  features: {
    sidebar: true,
    fileUpload: true,
    voiceInput: false,
    statusBadge: true, // shows the live-status pill in the header
  },

  // Optional — only used when the matching feature flag is on.
  extras: {
    statusText: 'Queue: 6 open · 81% on-time',
    supportAgent: { name: 'Priya Nair', role: 'Support Desk · Tier 2', initials: 'PN' },
  },
}
