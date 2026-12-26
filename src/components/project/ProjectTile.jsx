import Link from '../ui/Link.jsx'
import ProjectScreens from './ProjectScreens.jsx'
import { tileColors } from './tileLayout.js'

export default function ProjectTile({ project }) {
  return <article className="tile" style={tileColors(project.look)} data-flip-id={project.slug} data-tilt>
    <div className="tile__text">
      <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
      <p>{project.summary}</p>
      <p className="tile__meta">{project.category}, {project.period}</p>
    </div>
    <ProjectScreens project={project} />
  </article>
}
