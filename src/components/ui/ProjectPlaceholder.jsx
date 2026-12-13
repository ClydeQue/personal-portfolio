export default function ProjectPlaceholder({ project, className = '' }) {
  const { eyebrow, title, text } = project.placeholder
  return <div className={`project-placeholder ${className}`} role="img" aria-label={`${project.title}: placeholder artwork; screenshots coming soon`}>
    <span className="project-placeholder__eyebrow">{eyebrow}</span>
    <strong>{title}</strong>
    <p>{text}</p>
    <small>Private system · Screenshots coming soon</small>
  </div>
}
