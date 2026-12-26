import { portfolio } from '../../data/portfolio.js'
import Link from './Link.jsx'

export function Recognition() {
  return <ul className="awards">
    {portfolio.recognition.map(({ title, label, detail }) => <li key={title}><h3>{title}</h3><p><strong>{label}</strong> {detail}</p></li>)}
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
