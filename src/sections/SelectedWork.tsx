import { ArrowUpLeft, ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '../components/ExternalLink'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../config/site'
import type { Content } from '../i18n/content'
import type { Locale } from '../types/site'

export function SelectedWork({ locale, content }: { locale: Locale; content: Content }) {
  const Arrow = locale === 'fa' ? ArrowUpLeft : ArrowUpRight

  return (
    <section className="section work-section shell" id="work" aria-labelledby="work-title">
      <Reveal>
        <SectionHeading id="work-title" label={content.work.label} title={content.work.title} description={content.work.description} />
      </Reveal>
      <div className="work-list">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.06}>
            <article className="project-row">
              <div className="project-index">{String(index + 1).padStart(2, '0')}</div>
              <div className="project-copy">
                <span className="project-status">{content.work.soon}</span>
                <h3>{project.title[locale]}</h3>
                <p>{project.description[locale]}</p>
                {project.technologies.length > 0 && (
                  <ul aria-label="Technologies">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                )}
              </div>
              {project.url && (
                <ExternalLink className="project-link" href={project.url} aria-label={content.work.visit}>
                  <Arrow size={22} aria-hidden="true" />
                </ExternalLink>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
