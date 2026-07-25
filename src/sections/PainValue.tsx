import { Check } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import type { Content } from '../i18n/content'

export function PainValue({ content }: { content: Content }) {
  return (
    <section className="section pain-section" aria-labelledby="pain-title">
      <div className="shell pain-layout">
        <Reveal className="pain-heading">
          <p className="section-label">{content.pain.label}</p>
          <h2 id="pain-title">{content.pain.title}</h2>
        </Reveal>
        <div className="pain-list">
          {content.pain.items.map((item, index) => (
            <Reveal key={item} delay={index * 0.04} className="pain-item">
              <Check size={18} aria-hidden="true" />
              <span>{item}</span>
            </Reveal>
          ))}
        </div>
        <Reveal className="value-statement">
          <p>{content.pain.statement}</p>
          <strong>{content.pain.statementStrong}</strong>
          <span>{content.pain.description}</span>
        </Reveal>
      </div>
    </section>
  )
}
