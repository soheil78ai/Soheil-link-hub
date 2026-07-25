export type Locale = 'fa' | 'en'

export type LinkIcon =
  | 'website'
  | 'github'
  | 'linkedin'
  | 'telegram'
  | 'bale'
  | 'whatsapp'
  | 'instagram'

export interface SiteLink {
  id: string
  label: { fa: string; en: string }
  url?: string
  icon: LinkIcon
  featured?: boolean
}

export interface Project {
  id: string
  title: { fa: string; en: string }
  description: { fa: string; en: string }
  technologies: string[]
  image?: string
  url?: string
  caseStudyUrl?: string
  status?: 'published' | 'coming-soon'
}
