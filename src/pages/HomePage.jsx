import { Suspense, useEffect, useRef } from 'react'
import { optional } from '../app/optional.js'
import FeaturedWork from '../components/project/FeaturedWork.jsx'
import ActivityHeatmap from '../components/ui/ActivityHeatmap.jsx'
import Button from '../components/ui/Button.jsx'
import { Education, Recognition } from '../components/ui/Credentials.jsx'
import Entries from '../components/ui/Entries.jsx'
import Link from '../components/ui/Link.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import RichText from '../components/ui/RichText.jsx'
import Roles from '../components/ui/Roles.jsx'
import TechList from '../components/ui/TechList.jsx'
import { portfolio } from '../data/portfolio.js'

const ParticlePortrait = optional(() => import('../components/portrait/ParticlePortrait.jsx'))
const { identity, resume, bio, associations, projects, experiencePhases } = portfolio

// Both views open with the same person in the same place: loose particles in the dark, or his photo in the light.
function PersonalHero() {
  const frame = useRef(null)
  useEffect(() => { new Image().src = identity.portrait }, []) // So the photo is there when the light goes on.

  return <section className="hero" aria-labelledby="home-title">
    <div className="hero__text">
      <PageTitle id="home-title">I’m <br />{identity.shortName}</PageTitle>
      <p className="lead">{identity.statement}</p>
      <div className="actions">
        <Button href="/projects">View projects</Button>
        <Button href={resume} icon="resume" tone="plain">View resume</Button>
      </div>
    </div>
    <div className="hero__stage"><div className="hero__frame" ref={frame} /></div>
    <Suspense><ParticlePortrait alt="A figure made of particles" frame={frame} /></Suspense>
  </section>
}

function ProfessionalHero() {
  return <section className="hero" aria-labelledby="home-title">
    <div className="hero__text">
      <PageTitle id="home-title">{identity.name}</PageTitle>
      <p className="lead">{identity.role}</p>
      <div className="actions">
        <Button href={resume} icon="resume">View resume</Button>
        <Button href="/projects" tone="plain">View projects</Button>
      </div>
    </div>
    <div className="hero__stage hero__stage--photo">
      <div className="hero__frame"><img src={identity.portrait} alt={identity.name} width="1086" height="1449" fetchPriority="high" decoding="sync" /></div>
    </div>
  </section>
}

function PersonalHome() {
  return <>
    <PersonalHero />
    <section className="intro" aria-label="About me">
      <p className="intro__text"><RichText paragraph={bio[0]} /></p>
      <ul className="associations" aria-label="Where I work and study">
        {associations.map(({ name, logo, href }) => <li key={name}><Link href={href}><img src={logo} alt={name} /></Link></li>)}
      </ul>
      <Button href="/about" tone="plain">Read my story</Button>
    </section>
    <section className="section" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title">Selected work</h2>
        <Button href="/projects" tone="plain">See all {projects.length} projects</Button>
      </div>
      <p className="lead"><RichText paragraph={bio[1]} /></p>
      <FeaturedWork />
    </section>
    <section className="section" aria-labelledby="career-title">
      <div className="section-head">
        <h2 id="career-title">Work experience</h2>
        <Button href="/experience" tone="plain">See what I did</Button>
      </div>
      <ol className="career">
        {experiencePhases.map(({ organization, role, period }) => <li key={organization}><h3>{role}</h3><p>{organization}</p><p>{period}</p></li>)}
      </ol>
    </section>
    <section className="section" aria-labelledby="stack-title">
      <h2 id="stack-title">What I work with</h2>
      <p className="lead"><RichText paragraph={bio[2]} /></p>
      <TechList />
    </section>
    <section className="section" aria-labelledby="recognition-title">
      <h2 id="recognition-title">Recognition</h2>
      <Recognition />
    </section>
    <div className="section"><ActivityHeatmap /></div>
  </>
}

function ProfessionalHome() {
  return <div className="resume">
    <ProfessionalHero />
    <section aria-labelledby="resume-about">
      <h2 id="resume-about">About</h2>
      <div className="prose">{bio.map((paragraph, index) => <p key={index}><RichText paragraph={paragraph} /></p>)}</div>
    </section>
    <section aria-labelledby="resume-experience">
      <h2 id="resume-experience">Work experience</h2>
      <Roles />
    </section>
    <section aria-labelledby="resume-projects">
      <div className="section-head">
        <h2 id="resume-projects">Projects</h2>
        <Button href="/projects" tone="plain">See all {projects.length} projects</Button>
      </div>
      <Entries items={projects.slice(0, 6).map(({ slug, title, summary, period, look }) => ({ title, href: `/projects/${slug}`, text: summary, note: period, color: look.ground }))} />
    </section>
    <section aria-labelledby="resume-stack">
      <h2 id="resume-stack">Tech stack</h2>
      <TechList />
    </section>
    <section aria-labelledby="resume-education">
      <h2 id="resume-education">Education</h2>
      <Education />
    </section>
    <section aria-labelledby="resume-recognition">
      <h2 id="resume-recognition">Recognition</h2>
      <Recognition />
    </section>
    <ActivityHeatmap />
  </div>
}

export default function HomePage({ view }) {
  return view === 'professional' ? <ProfessionalHome /> : <PersonalHome />
}
