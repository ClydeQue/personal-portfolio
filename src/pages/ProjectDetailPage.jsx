import { useState } from 'react'
import { shareProject } from '../app/share.js'
import ProjectScreens from '../components/project/ProjectScreens.jsx'
import ProjectTile from '../components/project/ProjectTile.jsx'
import { tileColors } from '../components/project/tileLayout.js'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import Link from '../components/ui/Link.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import { projectBySlug, relatedProjects } from '../data/selectors.js'
import NotFoundPage from './NotFoundPage.jsx'

function Gallery({ project }) {
  if (project.placeholder) return <p>There are no public screenshots of this one yet.</p>
  return <div className="gallery">
    {project.gallery.map((image, index) => {
      const alt = project.galleryAlt?.[index] ?? `${project.title} screenshot ${index + 1}`
      return <Link key={image} href={image}><img src={image} alt={alt} loading="lazy" /></Link>
    })}
  </div>
}

export default function ProjectDetailPage({ slug, path }) {
  const project = projectBySlug(slug)
  const [shared, setShared] = useState('')
  if (!project) return <NotFoundPage path={path} />

  const { title, summary, notice, externalUrl, externalLabel, companyUrl, sourceUrl } = project
  const share = async () => setShared(await shareProject({ title, text: summary, url: window.location.href }))

  return <article className="case" style={tileColors(project.look)}>
    <header className="case__band">
      <div className="case__intro frame">
        <Link className="back" href="/projects"><Icon name="back" />All projects</Link>
        <PageTitle>{title}</PageTitle>
        <p className="lead">{summary}</p>
        {notice && <p className="case__notice">{notice}</p>}
        <div className="actions">
          {externalUrl && <Button href={externalUrl} icon="open">Visit the site</Button>}
          {companyUrl && <Button href={companyUrl} icon="open">{externalLabel}</Button>}
          {sourceUrl && <Button href={sourceUrl} icon="github" tone={externalUrl ? 'plain' : 'solid'}>View source</Button>}
          <Button icon="share" tone="plain" onClick={share}>Share</Button>
          <span role="status">{shared}</span>
        </div>
      </div>
      <div className="frame"><ProjectScreens project={project} alt={project.placeholder ? '' : `${title} main screen`} eager /></div>
    </header>

    <div className="case__body frame">
      <dl className="facts">
        <div><dt>My role</dt><dd>{project.role}</dd></div>
        <div><dt>Made for</dt><dd>{project.company}</dd></div>
        <div><dt>When</dt><dd>{project.period}</dd></div>
        <div><dt>Built with</dt><dd>{project.technologies.join(', ')}</dd></div>
      </dl>
      <section><h2>What I built</h2><ul>{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></section>
      {project.bodySections.map(({ heading, points }) => <section key={heading}>
        <h2>{heading}</h2><ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
      </section>)}
      <section className="case__gallery"><h2>{project.galleryLabel ?? 'Screenshots'}</h2><Gallery project={project} /></section>
    </div>

    <aside className="section frame" aria-labelledby="next-title">
      <h2 id="next-title">More projects</h2>
      <div className="tiles">{relatedProjects(slug).map((related) => <ProjectTile key={related.slug} project={related} />)}</div>
    </aside>
  </article>
}
