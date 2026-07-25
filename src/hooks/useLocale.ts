import { useCallback, useEffect, useState } from 'react'
import type { Locale } from '../types/site'

const STORAGE_KEY = 'soheil-ai-locale'

const getInitialLocale = (): Locale => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'fa' || saved === 'en') return saved
  } catch {
    // Storage may be unavailable in privacy modes; Persian remains the default.
  }
  return 'fa'
}

export const useLocale = () => {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLocale)
    } catch {
      // The experience still works when storage is blocked.
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === 'fa' ? 'fa' : 'en'
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr'
    document.title =
      locale === 'fa'
        ? 'سهیل حاجی حیدری | Soheil AI Systems — هوش مصنوعی و اتوماسیون کسب‌وکار'
        : 'Soheil Hajiheidari | Soheil AI Systems — AI & Business Automation'
  }, [locale])

  return { locale, setLocale }
}
