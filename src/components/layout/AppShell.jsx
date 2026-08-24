import { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import { useClientConfig } from '../branding/ThemeProvider'

/**
 * Top-level page layout. Purely structural — every piece of content it
 * renders (brand, copy, conversation list) comes from props or config,
 * never hardcoded here.
 */
export default function AppShell({ conversations, activeId, onNewChat, onSelectConversation, children }) {
  const { features } = useClientConfig()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {features.sidebar && sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-secondary-900/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {features.sidebar && (
        <Sidebar
          isOpen={sidebarOpen}
          activeId={activeId}
          onNewChat={() => {
            onNewChat()
            setSidebarOpen(false)
          }}
          onSelectConversation={(item) => {
            onSelectConversation(item)
            setSidebarOpen(false)
          }}
          conversations={conversations}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onToggleSidebar={() => setSidebarOpen((v) => !v)} sidebarEnabled={features.sidebar} />
        {children}
      </div>
    </div>
  )
}
