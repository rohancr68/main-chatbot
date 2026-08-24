import { PenSquare, Search } from 'lucide-react'
import Logo from '../branding/Logo'
import Avatar from '../ui/Avatar'
import { useClientConfig } from '../branding/ThemeProvider'

export default function Sidebar({ isOpen, onNewChat, activeId, onSelectConversation, conversations }) {
  const { brand, chatbot, extras } = useClientConfig()
  const agent = extras?.supportAgent

  return (
    <aside
      className={`flex h-full w-[276px] shrink-0 flex-col bg-secondary-900 text-secondary-50 transition-all duration-200 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } fixed inset-y-0 left-0 z-30 md:static md:translate-x-0`}
    >
      <div className="flex items-center gap-2.5 px-4 pt-5">
        <Logo size="md" />
        <div className="min-w-0 leading-tight">
          <p className="truncate font-display text-[17px] font-semibold tracking-tight text-secondary-50">
            {brand.name}
          </p>
          <p className="truncate text-[10.5px] uppercase tracking-[0.16em] text-secondary-300">
            {chatbot.assistantName}
          </p>
        </div>
      </div>

      <div className="mt-6 px-3">
        <button
          onClick={onNewChat}
          className="group flex w-full items-center justify-between rounded-theme border border-secondary-600/70 bg-secondary-800/60 px-3 py-2.5 text-sm text-secondary-50 transition-colors hover:border-primary-500/60 hover:bg-secondary-800"
        >
          <span className="flex items-center gap-2">
            <PenSquare size={15} className="text-primary-400" />
            New chat
          </span>
        </button>

        <div className="mt-2.5 flex items-center gap-2 rounded-theme px-3 py-2 text-secondary-300">
          <Search size={14} />
          <input
            placeholder="Search conversations"
            className="w-full bg-transparent text-[13px] placeholder:text-secondary-400 focus:outline-none"
          />
        </div>
      </div>

      <nav className="mt-2 flex-1 overflow-y-auto px-3 pb-3">
        <div className="mt-4">
          <p className="px-2 pb-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-secondary-400">
            Recent
          </p>
          <div className="mx-2 mb-2 border-t border-secondary-700/70" />

          {conversations.length === 0 ? (
            <p className="px-2 py-1.5 text-[12.5px] text-secondary-400">
              Conversations you start will show up here.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {conversations.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onSelectConversation?.(item)}
                    className={`flex w-full items-start rounded-theme px-2.5 py-2 text-left text-[13px] leading-snug transition-colors ${
                      item.id === activeId
                        ? 'bg-secondary-700/80 text-secondary-50'
                        : 'text-secondary-200 hover:bg-secondary-800/70 hover:text-secondary-100'
                    }`}
                  >
                    <span className="truncate">{item.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>

      {agent && (
        <div className="border-t border-secondary-700/80 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <Avatar fallback={agent.initials} bgClassName="bg-primary-500" textClassName="text-secondary-900" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[13px] font-medium text-secondary-50">{agent.name}</p>
              <p className="truncate text-[11px] text-secondary-300">{agent.role}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
