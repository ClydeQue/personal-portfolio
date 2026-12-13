import { useState } from 'react'
import { portfolio } from '../data/portfolio.js'
import Icon from '../components/ui/Icon.jsx'
import ProjectShowcaseCard from '../components/ui/ProjectShowcaseCard.jsx'

const groups = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Client work' },
  { id: 'university', label: 'University' },
  { id: 'product', label: 'Products & internship' },
]

function ProjectsPage() {
  const [group, setGroup] = useState('all')
  const visible = group === 'all' ? portfolio.projects : portfolio.projects.filter((project) => project.group === group)

  return (
    <div className="projects-page portfolio-frame">
      <header className="projects-page__intro">
        <h1>Project Featured Showcase</h1>
        <p>Here are some projects I’ve worked on for clients, university offices, events, and my own business. I explain what each one does, how it works, and the part I contributed.</p>
        <div className="projects-page__socials" aria-label="Portfolio links">
          <a href={portfolio.socials.github} aria-label="GitHub"><Icon name="github" /></a>
          <a href={portfolio.socials.linkedin} aria-label="LinkedIn"><Icon name="linkedin" /></a>
          <a href={portfolio.socials.email} aria-label="Email"><Icon name="mail" /></a>
        </div>
      </header>
      <div className="projects-page__filters" role="group" aria-label="Filter projects">
        {groups.map(({ id, label }) => <button type="button" key={id} aria-pressed={group === id} onClick={() => setGroup(id)}>
          {label} <span>{id === 'all' ? portfolio.projects.length : portfolio.projects.filter((project) => project.group === id).length}</span>
        </button>)}
      </div>
      <section className="projects-page__grid" aria-label="Portfolio projects" aria-live="polite">
        {visible.map((project) => <ProjectShowcaseCard project={project} key={project.slug} />)}
      </section>
    </div>
  )
}

export default ProjectsPage
