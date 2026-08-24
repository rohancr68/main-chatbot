import Avatar from '../ui/Avatar'
import { useClientConfig } from './ThemeProvider'

/** The assistant's avatar in chat — an image if configured, else an initial badge. */
export default function AssistantAvatar({ size = 'sm', className = '' }) {
  const { chatbot } = useClientConfig()

  return (
    <Avatar
      src={chatbot.assistantAvatar}
      fallback={chatbot.assistantName.charAt(0).toUpperCase()}
      size={size}
      shape="square"
      className={className}
    />
  )
}
