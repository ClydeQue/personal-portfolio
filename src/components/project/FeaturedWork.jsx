import { useRef } from 'react'
import { MOTION, gsap, useGSAP } from '../../app/motion.js'
import { portfolio } from '../../data/portfolio.js'
import Button from '../ui/Button.jsx'
import Link from '../ui/Link.jsx'
import ProjectScreens from './ProjectScreens.jsx'
import { tileColors } from './ProjectTile.jsx'

// Four client systems, one at a time. Each panel stops under the header and the next one slides over it.
export default function FeaturedWork() {
  const list = useRef(null)

  useGSAP(() => {
    const panels = gsap.utils.toArray('.panel')
    // A panel taller than the screen must scroll to its end before it stops, or its last lines are never seen.
    const measure = () => panels.forEach((panel) => panel.style.setProperty('--panel-height', `${panel.offsetHeight}px`))
    const observer = new ResizeObserver(measure)
    panels.forEach((panel) => observer.observe(panel))

    gsap.matchMedia().add(MOTION, () => {
      panels.slice(0, -1).forEach((panel, index) => gsap.to(panel, {
        scale: .93, ease: 'none',
        scrollTrigger: { trigger: panels[index + 1], start: 'top bottom', end: 'top 15%', scrub: true },
      }))
    })
    return () => observer.disconnect()
  }, { scope: list })

  return <ol className="panels" ref={list}>
    {portfolio.projects.slice(0, 4).map((project, index) => {
      const page = `/projects/${project.slug}`
      return <li className="panel" key={project.slug} style={{ ...tileColors(project.look), '--index': index }}>
        <div className="panel__text">
          <h3>{project.title}</h3>
          <p className="panel__client">{project.company}</p>
          <p>{project.summary}</p>
          <div className="actions">
            <Button href={page}>Read the case study</Button>
            {project.externalUrl && <Button href={project.externalUrl} icon="open" tone="plain">Open the site</Button>}
            {project.companyUrl && <Button href={project.companyUrl} icon="open" tone="plain">Client page</Button>}
          </div>
        </div>
        <Link className="panel__screens" href={page} tabIndex={-1} aria-hidden="true" data-tilt><ProjectScreens project={project} showSecond /></Link>
      </li>
    })}
  </ol>
}
