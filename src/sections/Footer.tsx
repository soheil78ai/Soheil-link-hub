import { ArrowUp } from 'lucide-react'
import { BrandMark } from '../components/BrandMark'
import { ExternalLink } from '../components/ExternalLink'
import { configuredSocialLinks } from '../config/site'
import type { Content } from '../i18n/content'
import type { Locale } from '../types/site'

export function Footer({ locale, content }: { locale: Locale; content: Content }) {
  const footerLinks = configuredSocialLinks.filter((link) => ['website', 'github', 'instagram'].includes(link.id))

  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div>
          <BrandMark />
          <p className="footer-owner">{content.footer.identity}</p>
        </div>
        <nav aria-label={locale === 'fa' ? 'پیوندهای پایین صفحه' : 'Footer links'}>
          {footerLinks.map((link) => (
            <ExternalLink key={link.id} href={link.url!}>{link.label[locale]}</ExternalLink>
          ))}
        </nav>
      </div>
      <div className="shell footer-meta">
        <p>{content.footer.credit}</p>
        <p>© {new Date().getFullYear()} SOHEIL AI SYSTEMS</p>
        <a href="#top" aria-label={content.footer.backToTop}><ArrowUp size={17} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}
