import { BrandMark } from '../components/BrandMark'
import type { Content } from '../i18n/content'
import type { Locale } from '../types/site'

export function Header({ locale, content, onLocaleChange }: { locale: Locale; content: Content; onLocaleChange: (locale: Locale) => void }) {
  return (
    <header className="site-header">
      <div className="header-inner shell">
        <BrandMark compact />
        <nav aria-label={locale === 'fa' ? 'ناوبری اصلی' : 'Primary navigation'}>
          <a href="#services">{content.nav.services}</a>
          <a href="#work">{content.nav.work}</a>
          <a href="#contact">{content.nav.contact}</a>
        </nav>
        <button
          className="language-switcher"
          type="button"
          onClick={() => onLocaleChange(locale === 'fa' ? 'en' : 'fa')}
          aria-label={content.switchLabel}
        >
          <span className={locale === 'fa' ? 'active' : ''}>فا</span>
          <i aria-hidden="true" />
          <span className={locale === 'en' ? 'active' : ''}>EN</span>
        </button>
      </div>
    </header>
  )
}
