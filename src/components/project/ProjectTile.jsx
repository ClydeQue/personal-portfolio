import Link from '../ui/Link.jsx'
import ProjectScreens from './ProjectScreens.jsx'

export const tileColors = ({ ground, ink }) => ({ '--tile': ground, '--tile-ink': ink })

export default function ProjectTile({ project, ...props }) {
  return <article className="tile" style={tileColors(project.look)} data-tilt {...props}>
    <div className="tile__text">
      <h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2>
      <p className="tile__meta">{project.category}, {project.period}</p>
      <p>{project.summary}</p>
    </div>
    <ProjectScreens project={project} />
  </article>
}
