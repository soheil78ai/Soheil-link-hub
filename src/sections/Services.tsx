import { ArrowUpLeft, ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import type { Content } from '../i18n/content'
import type { Locale } from '../types/site'

export function Services({ locale, content }: { locale: Locale; content: Content }) {
  const Arrow = locale === 'fa' ? ArrowUpLeft : ArrowUpRight

  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="shell services-layout">
        <Reveal className="services-sticky">
          <SectionHeading id="services-title" label={content.services.label} title={content.services.title} description={content.services.description} />
        </Reveal>
        <div className="service-list">
          {content.services.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <article className="service-row">
                <span className="service-number">0{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.outcome}</p>
                </div>
                <Arrow size={21} aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
