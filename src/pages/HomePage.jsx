import { Suspense, lazy, useRef } from 'react'
import { setGround } from '../app/ground.js'
import { MOTION, ScrollTrigger, gsap, useGSAP } from '../app/motion.js'
import FeaturedWork from '../components/project/FeaturedWork.jsx'
import ProjectTile from '../components/project/ProjectTile.jsx'
import ActivityHeatmap from '../components/ui/ActivityHeatmap.jsx'
import Button from '../components/ui/Button.jsx'
import { Education, Recognition } from '../components/ui/Credentials.jsx'
import Link from '../components/ui/Link.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import RichText from '../components/ui/RichText.jsx'
import Roles from '../components/ui/Roles.jsx'
import TechList from '../components/ui/TechList.jsx'
import { portfolio } from '../data/portfolio.js'

const ParticlePortrait = lazy(() => import('../components/portrait/ParticlePortrait.jsx'))
const { identity, resume, socials, bio, associations, projects } = portfolio

// The face stands on orange. Scrolling turns it, and its dots leave to form the mark on white,
// next to the paragraph that says where Clyde works.
function Opening() {
  const root = useRef(null)
  const pose = useRef({ morph: 0, turn: 0 })

  useGSAP(() => {
    gsap.matchMedia().add({ moving: `${MOTION} and (min-height: 600px)`, any: 'all' }, ({ conditions }) => {
      if (conditions.moving) {
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: '.opening__track', start: 'top top', end: 'bottom bottom', scrub: .6 },
          onUpdate: () => setGround(timeline.progress() < .56),
        })
        timeline
          .to(pose.current, { turn: Math.PI * 2, duration: .72, ease: 'power2.inOut' }, .1)
          .to(pose.current, { morph: 1, duration: .66 }, .14)
          .to('.opening__ground', { opacity: 0, duration: .34 }, .24)
          .set({}, {}, 1)
        setGround(true)
      } else {
        ScrollTrigger.create({ trigger: '.opening__track', start: 'top bottom', end: 'bottom 80', onToggle: ({ isActive }) => setGround(isActive) })
      }
      return () => setGround(false)
    })
  }, { scope: root })

  return <section className="opening" ref={root} aria-labelledby="home-title">
    <div className="opening__track">
      <div className="opening__stage">
        <div className="opening__ground" />
        <Suspense><ParticlePortrait alt={`Portrait of ${identity.name} drawn in dots`} pose={pose} /></Suspense>
      </div>
      <div className="opening__cap"><div className="opening__ground" /></div>
      <div className="opening__hello frame">
        <PageTitle id="home-title">I’m <br />{identity.shortName}</PageTitle>
        <p className="lead">{identity.statement}</p>
        <div className="actions">
          <Button href="/projects">View projects</Button>
          <Button href={resume} icon="resume" tone="plain">View resume</Button>
        </div>
      </div>
    </div>
    <div className="opening__about frame">
      <div>
        <p className="statement"><RichText paragraph={bio[0]} /></p>
        <ul className="associations" aria-label="Where I work and study">
          {associations.map(({ name, logo, href }) => <li key={name}><Link href={href}><img src={logo} alt={name} /></Link></li>)}
        </ul>
        <Button href="/about" tone="plain">Read my story</Button>
      </div>
    </div>
  </section>
}

function PersonalHome() {
  return <>
    <Opening />
    <section className="section frame" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title">Selected work</h2>
        <Button href="/projects" tone="plain">See all {projects.length} projects</Button>
      </div>
      <p className="lead"><RichText paragraph={bio[1]} /></p>
      <FeaturedWork />
    </section>
    <section className="section frame" aria-labelledby="stack-title">
      <h2 id="stack-title">What I work with</h2>
      <p className="lead"><RichText paragraph={bio[2]} /></p>
      <TechList />
    </section>
    <section className="section frame" aria-labelledby="recognition-title">
      <h2 id="recognition-title">Recognition</h2>
      <Recognition />
    </section>
    <div className="section frame"><ActivityHeatmap /></div>
  </>
}

function ProfessionalHome() {
  return <div className="resume frame">
    <header className="resume__head">
      <img src={identity.portrait} alt={identity.name} width="1086" height="1449" fetchPriority="high" />
      <div>
        <PageTitle>{identity.name}</PageTitle>
        <p className="lead">{identity.role}</p>
        <div className="actions">
          <Button href={resume} icon="resume">View resume</Button>
          <Button href={socials.email} icon="mail" tone="plain">Email me</Button>
          <Button href={socials.github} icon="github" tone="plain">GitHub</Button>
          <Button href={socials.linkedin} icon="linkedin" tone="plain">LinkedIn</Button>
        </div>
      </div>
    </header>
    <section aria-labelledby="resume-about">
      <h2 id="resume-about">About</h2>
      <div className="prose">{bio.map((paragraph, index) => <p key={index}><RichText paragraph={paragraph} /></p>)}</div>
    </section>
    <section aria-labelledby="resume-experience">
      <h2 id="resume-experience">Work experience</h2>
      <Roles />
    </section>
    <section aria-labelledby="resume-projects">
      <h2 id="resume-projects">Recent projects</h2>
      <div>
        <div className="tiles">{projects.slice(0, 4).map((project) => <ProjectTile key={project.slug} project={project} />)}</div>
        <Button href="/projects" tone="plain">See all {projects.length} projects</Button>
      </div>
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
