import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import type { Content } from '../i18n/content'

export function Introduction({ content }: { content: Content }) {
  return (
    <section className="section intro-section shell" aria-labelledby="intro-title">
      <Reveal className="intro-grid">
        <SectionHeading id="intro-title" label={content.intro.label} title={content.intro.title} />
        <div className="intro-copy">
          <p>{content.intro.body}</p>
          <p className="intro-note">{content.intro.note}</p>
        </div>
      </Reveal>
    </section>
  )
}
