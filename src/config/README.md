# Client configuration reference

Every client is one file in `src/config/clients/`. Nothing in `src/components/`
should ever import a specific client file directly — components only ever see
config through `useClientConfig()` (see `branding/ThemeProvider.jsx`).

## Schema

```js
export default {
  brand: {
    name: 'Client Name',        // shown in sidebar + browser tab title
    logo: null,                 // path to a logo image, or null for an initial-letter badge
    colors: {
      primary: '#...',          // accent — buttons, active states, links
      secondary: '#...',        // sidebar / header chrome (usually dark)
      background: '#...',       // page background
      surface: '#...',          // cards, input bar, panels sitting on the background
      text: '#...',             // body text color
    },
    font: 'Inter',               // Google Fonts family name, used everywhere unless overridden below
    fonts: {                     // OPTIONAL — override individual roles
      display: 'Fraunces',       // headings / brand mark
      body: 'Inter',             // paragraph text
      mono: 'IBM Plex Mono',     // timestamps, refs, figures — rarely needs changing
    },
    borderRadius: '8px',         // base radius; UI derives a small/base/large scale from this
  },

  chatbot: {
    assistantName: 'AI Assistant',
    assistantAvatar: null,       // path to an avatar image, or null for an initial-letter badge
    welcomeMessage: 'How can I help?',
    welcomeSubtext: '',          // optional supporting line under the welcome message
    placeholder: 'Message the assistant...',
    disclaimer: '',              // optional small print under the composer
    suggestedQuestions: [],      // 0-4 shown on the empty state; fewer than 4 still lays out fine
  },

  features: {
    sidebar: true,        // whether the conversation sidebar renders at all
    fileUpload: false,    // shows/hides the attach button in the composer
    voiceInput: false,    // shows/hides the mic button in the composer
    statusBadge: false,   // shows/hides the header status pill (uses extras.statusText)
  },

  extras: {                // OPTIONAL — only read when a matching feature is on
    statusText: '',        // shown in the header when features.statusBadge is true
    supportAgent: {         // shown in the sidebar footer
      name: '',
      role: '',
      initials: '',
    },
  },
}
```

## Only 5 colors — where do the rest come from?

`primary` and `secondary` are expanded into full 50–900 shade scales at
runtime (`src/config/theme-utils.js`), and `background`/`surface`/`text` are
used to derive muted text, hover states, and borders. You never need to pick
individual shades — just the 5 base colors above.

## Adding a client

1. Copy `clientA.js` → `clientD.js`, edit the fields.
2. Add it to the registry in `src/config/index.js`:
   ```js
   import clientD from './clients/clientD'
   export const clients = { clientA, clientB, clientC, clientD }
   ```
3. Preview it locally, or build it:
   ```
   VITE_CLIENT=clientD npm run dev      # preview
   VITE_CLIENT=clientD npm run build    # isolated production build
   ```

No component file changes, ever.
