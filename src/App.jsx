import { useState } from 'react'
import AppShell from './components/layout/AppShell'
import ChatWindow from './components/chat/ChatWindow'
import ChatInput from './components/chat/ChatInput'

const DRAFT_KEY = 'draft'

function titleFromMessage(text) {
  return text.length > 48 ? `${text.slice(0, 48)}…` : text
}

function timeNow() {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

export default function App() {
  // Sidebar conversation list — starts empty; a new entry is added the
  // moment the first message is sent in a fresh conversation.
  const [conversations, setConversations] = useState([])
  // Each conversation keeps its own message thread, keyed by id.
  // The in-progress draft (before it becomes a real conversation) lives
  // under DRAFT_KEY.
  const [threads, setThreads] = useState({})
  const [isThinking, setIsThinking] = useState(false)
  const [activeId, setActiveId] = useState(null)

  const threadKey = activeId ?? DRAFT_KEY
  const messages = threads[threadKey] ?? []

  const handleSend = (text) => {
    const isNewDraft = activeId === null
    const userMessage = { id: `m${Date.now()}`, role: 'user', content: text, timestamp: timeNow() }
    let targetId = activeId

    if (isNewDraft) {
      const newConversation = { id: `c${Date.now()}`, title: titleFromMessage(text) }
      targetId = newConversation.id
      setConversations((prev) => [newConversation, ...prev])
      setActiveId(newConversation.id)
      setThreads((prev) => ({
        ...prev,
        [newConversation.id]: [userMessage],
        [DRAFT_KEY]: [],
      }))
    } else {
      setThreads((prev) => ({
        ...prev,
        [targetId]: [...(prev[targetId] ?? []), userMessage],
      }))
    }

    setIsThinking(true)
    // Mock async reply — replace with a real API call.
    setTimeout(() => {
      setIsThinking(false)
      setThreads((prev) => ({
        ...prev,
        [targetId]: [
          ...(prev[targetId] ?? []),
          {
            id: `m${Date.now()}`,
            role: 'assistant',
            content: "Thanks — I'll look into that and follow up with what I find.",
            timestamp: timeNow(),
          },
        ],
      }))
    }, 900)
  }

  const handleNewChat = () => {
    setThreads((prev) => ({ ...prev, [DRAFT_KEY]: [] }))
    setActiveId(null)
    setIsThinking(false)
  }

  const handleSelectConversation = (item) => {
    setActiveId(item.id)
    setIsThinking(false)
  }

  return (
    <AppShell
      conversations={conversations}
      activeId={activeId}
      onNewChat={handleNewChat}
      onSelectConversation={handleSelectConversation}
    >
      <main className="min-h-0 flex-1 overflow-y-auto">
        <ChatWindow
          messages={messages}
          isThinking={isThinking}
          onSelectSuggestion={(q) => handleSend(q)}
        />
      </main>
      <ChatInput onSend={handleSend} disabled={isThinking} />
    </AppShell>
  )
}
