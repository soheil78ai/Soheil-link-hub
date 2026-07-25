import type { Project, SiteLink } from '../types/site'

export const siteConfig = {
  brand: 'SOHEIL AI SYSTEMS',
  owner: {
    fa: 'سهیل حاجی حیدری',
    en: 'Soheil Hajiheidari',
  },
  canonicalUrl: 'https://go.soheilai.com/',
  officialWebsite: 'https://soheilai.com',
  assets: {
    logo: 'brand/logo.png',
    logoDisplay: 'brand/logo-512.webp',
    portrait: 'brand/soheil-profile.jpg',
    portraitWebp: 'brand/soheil-profile.webp',
    portraitAvif: 'brand/soheil-profile.avif',
  },
} as const

export const knownUrls = {
  github: 'https://github.com/soheil78ai',
  instagram: 'https://instagram.com/soheil.aisystems',
} as const

// Replace TODO_* values with valid https:// URLs. Unconfigured links are hidden safely.
const optionalUrls = {
  linkedin: 'TODO_LINKEDIN_URL',
  telegram: 'TODO_TELEGRAM_URL',
  bale: 'TODO_BALE_URL',
  whatsapp: 'TODO_WHATSAPP_URL',
} as const

const normalizeOptionalUrl = (value: string): string | undefined =>
  /^https:\/\//i.test(value) ? value : undefined

export const socialLinks: SiteLink[] = [
  {
    id: 'website',
    label: { fa: 'وب‌سایت رسمی', en: 'Official Website' },
    url: siteConfig.officialWebsite,
    icon: 'website',
    featured: true,
  },
  {
    id: 'github',
    label: { fa: 'گیت‌هاب', en: 'GitHub' },
    url: knownUrls.github,
    icon: 'github',
  },
  {
    id: 'instagram',
    label: { fa: 'اینستاگرام', en: 'Instagram' },
    url: knownUrls.instagram,
    icon: 'instagram',
  },
  {
    id: 'linkedin',
    label: { fa: 'لینکدین', en: 'LinkedIn' },
    url: normalizeOptionalUrl(optionalUrls.linkedin),
    icon: 'linkedin',
  },
  {
    id: 'telegram',
    label: { fa: 'تلگرام', en: 'Telegram' },
    url: normalizeOptionalUrl(optionalUrls.telegram),
    icon: 'telegram',
  },
  {
    id: 'bale',
    label: { fa: 'بله', en: 'Bale' },
    url: normalizeOptionalUrl(optionalUrls.bale),
    icon: 'bale',
  },
  {
    id: 'whatsapp',
    label: { fa: 'واتس‌اپ', en: 'WhatsApp' },
    url: normalizeOptionalUrl(optionalUrls.whatsapp),
    icon: 'whatsapp',
  },
]

export const configuredSocialLinks = socialLinks.filter((link) => Boolean(link.url))

export const contactLinks = socialLinks.filter(
  (link) => link.url && ['whatsapp', 'telegram', 'bale', 'website'].includes(link.id),
)

export const projects: Project[] = [
  {
    id: 'case-studies',
    title: { fa: 'مطالعات موردی در حال آماده‌سازی', en: 'Case studies in preparation' },
    description: {
      fa: 'جزئیات پروژه‌های منتخب و نتایج قابل‌اندازه‌گیری، پس از تکمیل مستندسازی در این بخش منتشر می‌شوند.',
      en: 'Selected project details and measurable outcomes will be published here once documentation is complete.',
    },
    technologies: [],
    status: 'coming-soon',
  },
]
