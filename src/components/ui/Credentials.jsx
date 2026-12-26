import { portfolio } from '../../data/portfolio.js'
import Link from './Link.jsx'

export function Recognition() {
  return <ul className="awards">
    {portfolio.recognition.map(({ award, event, detail }) => <li key={award}><h3>{award}</h3><p><strong>{event}</strong> {detail}</p></li>)}
  </ul>
}

export function Education() {
  const { school, degree, period, logo, href, summary } = portfolio.education
  return <div className="education">
    <img src={logo} alt="" width="96" height="96" loading="lazy" />
    <div>
      <h3>{degree}</h3>
      <p><Link href={href}>{school}</Link>, {period}</p>
      <p>{summary}</p>
    </div>
  </div>
}
