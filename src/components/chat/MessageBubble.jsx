import AssistantAvatar from '../branding/AssistantAvatar'
import Card from '../ui/Card'

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex animate-fadeUp justify-end">
        <div className="max-w-[75%] rounded-theme-lg rounded-tr-sm bg-secondary-800 px-4 py-2.5 text-[14px] leading-relaxed text-white shadow-card">
          {message.content}
          <div className="mt-1 text-right font-mono text-[10px] text-secondary-300">
            {message.timestamp}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex animate-fadeUp justify-start gap-3">
      <AssistantAvatar size="sm" className="mt-0.5" />

      <div className="min-w-0 max-w-[78%]">
        <div className="border-l-2 border-dashed border-border pl-3.5">
          <p className="text-[14px] leading-relaxed text-text">{message.content}</p>

          {message.figures && (
            <div className="mt-3 flex flex-wrap gap-2">
              {message.figures.map((f) => (
                <Card key={f.label} className="px-2.5 py-1.5">
                  <p className="text-[10px] uppercase tracking-[0.08em] text-text-faint">
                    {f.label}
                  </p>
                  <p className="font-mono text-[13px] font-medium text-text">{f.value}</p>
                </Card>
              ))}
            </div>
          )}

          <div className="mt-1.5 font-mono text-[10px] text-text-faint">{message.timestamp}</div>
        </div>
      </div>
    </div>
  )
}
