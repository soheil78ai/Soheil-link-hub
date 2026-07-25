import { ArrowUpLeft, ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '../components/ExternalLink'
import { LinkIcon } from '../components/LinkIcon'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { configuredSocialLinks } from '../config/site'
import type { Content } from '../i18n/content'
import type { Locale } from '../types/site'

export function QuickAccess({ locale, content }: { locale: Locale; content: Content }) {
  const Arrow = locale === 'fa' ? ArrowUpLeft : ArrowUpRight

  return (
    <section className="section quick-section shell" aria-labelledby="quick-title">
      <Reveal>
        <SectionHeading id="quick-title" label={content.quick.label} title={content.quick.title} description={content.quick.description} />
      </Reveal>
      <div className="access-grid">
        {configuredSocialLinks.map((link, index) => (
          <Reveal key={link.id} delay={index * 0.05} className={link.featured ? 'access-item access-item--featured' : 'access-item'}>
            <ExternalLink href={link.url!} aria-label={`${link.label[locale]} — ${content.quick.open}`}>
              <span className="access-icon"><LinkIcon name={link.icon} size={link.featured ? 27 : 21} /></span>
              <span className="access-label">
                <small>{link.featured ? 'SOHEIL.AI' : `0${index + 1}`}</small>
                <strong>{link.label[locale]}</strong>
              </span>
              <Arrow className="access-arrow" size={21} aria-hidden="true" />
            </ExternalLink>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
