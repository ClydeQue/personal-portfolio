import ActivityHeatmap from '../components/ui/ActivityHeatmap.jsx'
import Button from '../components/ui/Button.jsx'
import { Education, Recognition } from '../components/ui/Credentials.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import Roles from '../components/ui/Roles.jsx'
import { portfolio } from '../data/portfolio.js'

export default function ExperiencePage() {
  return <div className="page frame">
    <header className="page-head">
      <PageTitle>Work and experience</PageTitle>
      <p className="lead">I build, test, and maintain web applications with teams and clients.</p>
      <Button href={portfolio.resume} icon="resume">View resume</Button>
    </header>
    <h2 className="sr-only">Roles</h2>
    <Roles showLocations />
    <section className="section" aria-labelledby="recognition-title">
      <h2 id="recognition-title">Recognition</h2>
      <Recognition />
    </section>
    <section className="section" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <Education />
    </section>
    <div className="section"><ActivityHeatmap /></div>
  </div>
}
