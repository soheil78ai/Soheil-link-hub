import { BrainCircuit, DatabaseZap, Route, TrendingUp } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import type { Content } from '../i18n/content'

const icons = [DatabaseZap, BrainCircuit, Route, TrendingUp]

export function SystemFlow({ content }: { content: Content }) {
  return (
    <section id="system-flow" className="section system-flow-section shell" aria-labelledby="system-flow-title">
      <Reveal>
        <SectionHeading
          id="system-flow-title"
          label={content.systemFlow.label}
          title={content.systemFlow.title}
          description={content.systemFlow.description}
        />
      </Reveal>

      <Reveal className="system-stage">
        <div className="system-stage__floor" aria-hidden="true" />
        <div className="system-stage__beam" aria-hidden="true" />
        <div className="system-stage__core" aria-hidden="true">
          <span>SOHEIL AI SYSTEMS</span>
          <strong>{content.systemFlow.core}</strong>
          <i />
        </div>
        <ol className="system-flow-list">
          {content.systemFlow.steps.map((step, index) => {
            const Icon = icons[index]
            return (
              <li key={step.title}>
                <span className="system-flow-list__index">0{index + 1}</span>
                <div className="system-flow-list__icon">
                  <Icon size={20} strokeWidth={1.55} aria-hidden="true" />
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </Reveal>
    </section>
  )
}
