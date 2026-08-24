import { ArrowUpRight } from 'lucide-react'
import Card from '../ui/Card'
import { useClientConfig } from '../branding/ThemeProvider'

export default function SuggestedQuestions({ onSelect }) {
  const { chatbot } = useClientConfig()
  const questions = chatbot.suggestedQuestions ?? []

  if (questions.length === 0) return null

  return (
    <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2">
      {questions.map((q, i) => (
        <Card
          key={q}
          interactive
          onClick={() => onSelect?.(q)}
          className="flex items-start justify-between gap-2 px-3.5 py-3 text-left"
        >
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 font-mono text-[11px] text-primary-600">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="text-[13px] leading-snug text-text">{q}</span>
          </div>
          <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-text-faint" />
        </Card>
      ))}
    </div>
  )
}
