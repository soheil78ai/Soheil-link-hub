export function SectionHeading({ id, label, title, description }: { id?: string; label: string; title: string; description?: string }) {
  return (
    <header className="section-heading">
      <p className="section-label">{label}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  )
}
