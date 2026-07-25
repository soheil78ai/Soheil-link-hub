import { useEffect } from 'react'
import { getContent } from './i18n/content'
import { useLocale } from './hooks/useLocale'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Introduction } from './sections/Introduction'
import { PainValue } from './sections/PainValue'
import { QuickAccess } from './sections/QuickAccess'
import { SelectedWork } from './sections/SelectedWork'
import { Services } from './sections/Services'
import { SystemFlow } from './sections/SystemFlow'

function App() {
  const { locale, setLocale } = useLocale()
  const content = getContent(locale)

  useEffect(() => {
    document.body.dataset.locale = locale
  }, [locale])

  return (
    <div className="site" id="top">
      <div className="ambient ambient--one" aria-hidden="true" />
      <div className="ambient ambient--two" aria-hidden="true" />
      <Header locale={locale} content={content} onLocaleChange={setLocale} />
      <main id="main-content">
        <Hero locale={locale} content={content} />
        <Introduction content={content} />
        <QuickAccess locale={locale} content={content} />
        <Services locale={locale} content={content} />
        <SystemFlow content={content} />
        <PainValue content={content} />
        <SelectedWork locale={locale} content={content} />
        <Contact locale={locale} content={content} />
      </main>
      <Footer locale={locale} content={content} />
    </div>
  )
}

export default App
