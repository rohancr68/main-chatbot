import { Menu, MessageSquareCodeIcon } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { useClientConfig } from '../branding/ThemeProvider'

export default function Header({ onToggleSidebar, sidebarEnabled }) {
  const { chatbot, features, extras } = useClientConfig()
  const agentInitials = extras?.supportAgent?.initials ?? chatbot.assistantName.charAt(0).toUpperCase()

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface/90 px-4 backdrop-blur">
  <div className="flex min-w-0 items-center gap-3">
    <button
      onClick={onToggleSidebar}
      className="rounded-md p-1.5 text-text-muted hover:bg-surface-muted md:hidden"
      aria-label="Toggle sidebar"
    >
      <Menu size={18} />
    </button>

    <div className="h-[20px] w-px bg-border" />

    <span className="flex items-center gap-2 truncate font-display text-[20px] font-semibold text-text">
      {chatbot.assistantName}
      <MessageSquareCodeIcon size={17} />
    </span>
  </div>
</header>
  )
}
