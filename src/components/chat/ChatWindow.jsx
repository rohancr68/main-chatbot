import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble'
import SuggestedQuestions from './SuggestedQuestions'
import AssistantAvatar from '../branding/AssistantAvatar'
import { useClientConfig } from '../branding/ThemeProvider'

export default function ChatWindow({ messages, onSelectSuggestion, isThinking }) {
  const bottomRef = useRef(null)
  const { chatbot } = useClientConfig()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  if (messages.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-6">
        <div className="mb-8 text-center">
          <AssistantAvatar className="mx-auto mb-4 !h-12 !w-12"/>
          <h1 className="font-display text-[28px] font-semibold tracking-tight text-text">
            {chatbot.welcomeMessage}
          </h1>
          {chatbot.welcomeSubtext && (
            <p className="mt-1.5 text-[13px] text-text-muted">{chatbot.welcomeSubtext}</p>
          )}
        </div>
        <SuggestedQuestions onSelect={onSelectSuggestion} />
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5 px-4 py-6 md:px-0">
      {messages.map((m) => (
        <MessageBubble key={m.id} message={m} />
      ))}

      {isThinking && (
        <div className="flex animate-fadeUp items-center gap-3">
          <AssistantAvatar size="sm" />
          <div className="flex items-center gap-1 border-l-2 border-dashed border-border py-1.5 pl-3.5">
            <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-text-faint [animation-delay:0ms]" />
            <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-text-faint [animation-delay:150ms]" />
            <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-text-faint [animation-delay:300ms]" />
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  )
}
