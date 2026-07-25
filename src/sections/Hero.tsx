import { lazy, Suspense } from 'react'
import { ArrowDownLeft, ArrowDownRight, ArrowUpLeft, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { siteConfig } from '../config/site'
import type { Content } from '../i18n/content'
import type { Locale } from '../types/site'

const SpatialBackdrop = lazy(() => import('../components/SpatialBackdrop'))

export function Hero({ locale, content }: { locale: Locale; content: Content }) {
  const reduceMotion = useReducedMotion()
  const ArrowUp = locale === 'fa' ? ArrowUpLeft : ArrowUpRight
  const ArrowDown = locale === 'fa' ? ArrowDownLeft : ArrowDownRight

  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <Suspense fallback={<div className="spatial-backdrop spatial-backdrop--fallback" aria-hidden="true" />}>
        <SpatialBackdrop />
      </Suspense>
      <div className="hero-copy">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <h1 id="hero-title">{content.hero.title}</h1>
        <p className="hero-lead">{content.hero.lead}</p>
        <div className="hero-actions">
          <a className="button button--primary" href="#contact">
            {content.hero.primaryCta}
            <ArrowDown size={19} aria-hidden="true" />
          </a>
          <a className="button button--secondary" href="#work">
            {content.hero.secondaryCta}
            <ArrowUp size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
      <motion.div
        className="hero-visual"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="portrait-frame">
          <picture>
            <source srcSet={`${import.meta.env.BASE_URL}${siteConfig.assets.portraitAvif}`} type="image/avif" />
            <source srcSet={`${import.meta.env.BASE_URL}${siteConfig.assets.portraitWebp}`} type="image/webp" />
            <img
              src={`${import.meta.env.BASE_URL}${siteConfig.assets.portrait}`}
              alt={content.hero.portraitAlt}
              width="1080"
              height="1080"
              fetchPriority="high"
            />
          </picture>
          <div className="portrait-vignette" aria-hidden="true" />
        </div>
        <div className="hero-logo" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}${siteConfig.assets.logoDisplay}`} alt="" width="150" height="150" />
        </div>
        <div className="availability-badge"><span />{content.hero.availability}</div>
        <div className="visual-orbit visual-orbit--one" aria-hidden="true" />
        <div className="visual-orbit visual-orbit--two" aria-hidden="true" />
      </motion.div>
      <div className="hero-index" aria-hidden="true">01 <span /> 08</div>
    </section>
  )
}
