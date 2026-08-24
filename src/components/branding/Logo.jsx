import Avatar from '../ui/Avatar'
import { useClientConfig } from './ThemeProvider'

/** The client's brand mark — an image logo if configured, else an initial badge. */
export default function Logo({ size = 'md', className = '' }) {
  const { brand } = useClientConfig()

  return (
    <Avatar
      src={brand.logo}
      fallback={brand.name.charAt(0).toUpperCase()}
      size={size}
      shape="square"
      className={className}
    />
  )
}
