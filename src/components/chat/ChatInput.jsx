import { useState, useRef, useEffect } from 'react'
import { ArrowUp, Paperclip, Mic } from 'lucide-react'
import { useClientConfig } from '../branding/ThemeProvider'

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState('')
  const textareaRef = useRef(null)
  const { chatbot, features } = useClientConfig()

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`
    }
  }, [text])

  const handleSend = () => {
    if (!text.trim() || disabled) return
    onSend(text.trim())
    setText('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="border-t border-border bg-background px-4 py-3 md:px-0">
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex items-end gap-2 rounded-theme-xl border border-border bg-surface px-3 py-2 shadow-card focus-within:border-primary-300 focus-within:shadow-panel">
          {features.fileUpload && (
            <button
              type="button"
              className="mb-1 shrink-0 rounded-theme p-1.5 text-text-faint hover:bg-surface-muted hover:text-text-muted"
              aria-label="Attach file"
            >
              <Paperclip size={17} />
            </button>
          )}

          <textarea
            ref={textareaRef}
            rows={1}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={chatbot.placeholder}
            className="max-h-40 flex-1 resize-none bg-transparent py-1.5 text-[14px] leading-relaxed text-text placeholder:text-text-faint focus:outline-none"
          />

          {features.voiceInput && (
            <button
              type="button"
              className="mb-1 shrink-0 rounded-theme p-1.5 text-text-faint hover:bg-surface-muted hover:text-text-muted"
              aria-label="Voice input"
            >
              <Mic size={17} />
            </button>
          )}

          <button
            onClick={handleSend}
            disabled={!text.trim() || disabled}
            className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-800 text-white transition-colors enabled:hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-30"
            aria-label="Send message"
          >
            <ArrowUp size={16} />
          </button>
        </div>
        {chatbot.disclaimer && (
          <p className="mt-2 text-center text-[10.5px] text-text-faint">{chatbot.disclaimer}</p>
        )}
      </div>
    </div>
  )
}
