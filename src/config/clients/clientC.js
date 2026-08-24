export default {
  brand: {
    name: 'Monark',
    logo: null,
    colors: {
      primary: '#B0202E',
      secondary: '#0B1F3A',
      background: '#F7F4EE',
      surface: '#FFFFFF',
      text: '#232A33',
    },
    font: 'Fraunces', // serif display — different tone entirely from the logistics clients
    fonts: {
      body: 'Inter',
    },
    borderRadius: '6px',
  },

  chatbot: {
    assistantName: 'Monark Assistant',
    assistantAvatar: null,
    welcomeMessage: 'Where should we start today?',
    welcomeSubtext: 'Ask about a client portfolio, a fund\u2019s positioning, or draft a note.',
    placeholder: 'Message the Monark assistant...',
    disclaimer: 'Portfolio figures are illustrative. Verify against custodian statements before client use.',
    suggestedQuestions: [
      'Summarize the Sharma household portfolio drift since June',
      'Compare mid-cap exposure across all five funds',
      'Draft a client-ready note on rebalancing to target allocation',
      'What changed in the ICICI Prudential Focused Equity mandate?',
    ],
  },

  features: {
    sidebar: true,
    fileUpload: true, // e.g. uploading a client statement
    voiceInput: true,
    statusBadge: false, // no "queue" concept for this client — badge stays hidden
  },

  extras: {
    statusText: '',
    supportAgent: { name: 'Kshitij Chandak', role: 'Monark · WealthKube', initials: 'KC' },
  },
}
