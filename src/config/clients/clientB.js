export default {
  brand: {
    name: 'Oceanline',
    logo: null,
    colors: {
      primary: '#10A3A5',
      secondary: '#0F2E3D',
      background: '#EDF2F4',
      surface: '#FFFFFF',
      text: '#182126',
    },
    font: 'Barlow Condensed',
    fonts: {
      body: 'Work Sans',
    },
    borderRadius: '8px',
  },

  chatbot: {
    assistantName: 'Oceanline Support',
    assistantAvatar: null,
    welcomeMessage: 'How can we help with your shipment?',
    welcomeSubtext: 'Ask about tracking, customs, or a delivery exception.',
    placeholder: 'Message Oceanline support — booking ref or container #...',
    disclaimer: 'Tracking data reflects the latest port scan. Confirm before quoting a customer.',
    suggestedQuestions: [
      'Track my container',
      'Where is my shipment right now?',
      'Why is my delivery delayed?',
      "What's my updated ETA?",
    ],
  },

  features: {
    sidebar: true,
    fileUpload: true,
    voiceInput: false,
    statusBadge: true,
  },

  extras: {
    statusText: 'Queue: 4 open · 89% on-time',
    supportAgent: { name: 'Daniel Cruz', role: 'Client Support · Tier 1', initials: 'DC' },
  },
}
