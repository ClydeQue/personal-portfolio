import { useRef, useState } from 'react'
import { Flip, MOTION, ScrollTrigger, gsap, useGSAP } from '../app/motion.js'
import ProjectTile from '../components/project/ProjectTile.jsx'
import { tileSpans } from '../components/project/tileLayout.js'
import PageTitle from '../components/ui/PageTitle.jsx'
import { portfolio } from '../data/portfolio.js'

const groups = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Client work' },
  { id: 'university', label: 'University' },
  { id: 'product', label: 'Products & internship' },
]
const projectsIn = (id) => portfolio.projects.filter(({ group }) => id === 'all' || group === id)

export default function ProjectsPage() {
  const grid = useRef(null)
  const before = useRef(null)
  const [group, setGroup] = useState('all')
  const visible = projectsIn(group)
  const spans = tileSpans(visible.length)

  const choose = (id) => {
    if (id === group) return
    before.current = window.matchMedia(MOTION).matches ? Flip.getState(grid.current.children) : null
    setGroup(id)
  }

  useGSAP(() => {
    if (!before.current) return
    const tiles = grid.current.children
    Flip.killFlipsOf(tiles)
    Flip.from(before.current, {
      targets: tiles, duration: .5, simple: true,
      onEnter: (entering) => gsap.fromTo(entering, { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .35, delay: .08 }),
      onComplete: () => ScrollTrigger.refresh(),
    })
  }, { dependencies: [group] })

  return <div className="page frame">
    <header className="page-head">
      <PageTitle>Projects</PageTitle>
      <p className="lead">Here are some projects I’ve worked on for clients, university offices, events, and my own business. I explain what each one does, how it works, and the part I contributed.</p>
    </header>
    <div className="choices" role="group" aria-label="Filter projects">
      {groups.map(({ id, label }) => <button type="button" key={id} aria-pressed={group === id} onClick={() => choose(id)}>
        {label} <span>{projectsIn(id).length}</span>
      </button>)}
    </div>
    <h2 className="sr-only">All projects</h2>
    <p className="sr-only" role="status">Showing {visible.length} projects</p>
    <div className="tiles" ref={grid}>
      {visible.map((project, index) => <ProjectTile key={project.slug} project={project} span={spans[index]} />)}
    </div>
  </div>
}
