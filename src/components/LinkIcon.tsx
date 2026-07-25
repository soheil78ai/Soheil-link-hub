import {
  Github,
  Globe2,
  Instagram,
  Linkedin,
  MessageCircle,
  MessagesSquare,
  Send,
} from 'lucide-react'
import type { LinkIcon as LinkIconName } from '../types/site'

const icons = {
  website: Globe2,
  github: Github,
  linkedin: Linkedin,
  telegram: Send,
  bale: MessagesSquare,
  whatsapp: MessageCircle,
  instagram: Instagram,
}

export function LinkIcon({ name, size = 20 }: { name: LinkIconName; size?: number }) {
  const Icon = icons[name]
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />
}
