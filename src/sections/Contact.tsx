import { ArrowUpLeft, ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '../components/ExternalLink'
import { LinkIcon } from '../components/LinkIcon'
import { Reveal } from '../components/Reveal'
import { contactLinks, siteConfig } from '../config/site'
import type { Content } from '../i18n/content'
import type { Locale } from '../types/site'

export function Contact({ locale, content }: { locale: Locale; content: Content }) {
  const Arrow = locale === 'fa' ? ArrowUpLeft : ArrowUpRight
  const preferredContact = contactLinks.find((link) => link.id !== 'website')

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <Reveal className="contact-inner shell">
        <p className="section-label">{content.contact.label}</p>
        <h2 id="contact-title">{content.contact.title}</h2>
        <p className="contact-lead">{content.contact.body}</p>
        <p className="contact-description">{content.contact.description}</p>
        <div className="contact-actions">
          {preferredContact ? (
            <ExternalLink className="button button--primary button--large" href={preferredContact.url!}>
              <LinkIcon name={preferredContact.icon} />
              {content.contact.primary}
              <Arrow size={20} aria-hidden="true" />
            </ExternalLink>
          ) : (
            <ExternalLink className="button button--primary button--large" href={siteConfig.officialWebsite}>
              {content.contact.primary}
              <Arrow size={20} aria-hidden="true" />
            </ExternalLink>
          )}
          <ExternalLink className="text-link" href={siteConfig.officialWebsite}>
            {content.contact.website}
            <Arrow size={18} aria-hidden="true" />
          </ExternalLink>
        </div>
      </Reveal>
    </section>
  )
}
