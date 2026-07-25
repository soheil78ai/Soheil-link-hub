import { siteConfig } from '../config/site'

interface BrandMarkProps {
  compact?: boolean
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <a className={`brand-mark${compact ? ' brand-mark--compact' : ''}`} href="#top" aria-label="Soheil AI Systems — home">
      <img src={`${import.meta.env.BASE_URL}${siteConfig.assets.logoDisplay}`} alt="" width="64" height="64" />
      <span>
        <strong>SOHEIL</strong>
        <small>AI SYSTEMS</small>
      </span>
    </a>
  )
}
