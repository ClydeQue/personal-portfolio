import { useRef } from 'react'
import { MOTION, gsap, useGSAP } from '../../app/motion.js'
import { portfolio } from '../../data/portfolio.js'
import EmploymentCertificate from './EmploymentCertificate.jsx'

// Every role on one path, drawn from the arcs of the mark. The path fills in as the visitor reads down.
export default function Roles({ showLocations = false }) {
  const list = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.utils.toArray('.role').forEach((role) => gsap.fromTo(role.querySelector('.role__path'), { clipPath: 'inset(0% 0% 100% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: role, start: 'top 72%', end: 'bottom 72%', scrub: .3 },
      }))
    })
  }, { scope: list })

  return <ol className="roles" ref={list}>
    {portfolio.experiencePhases.map((item) => <li className="role" key={item.organization}>
      <span className="role__path" aria-hidden="true" />
      <div className="role__text">
        <h3>{item.role}</h3>
        <p className="role__place"><strong>{item.organization}</strong>{showLocations && <span>{item.location}</span>}<span>{item.period}{item.duration && `, ${item.duration}`}</span></p>
        <p>{item.summary}</p>
        <ul className="chips" aria-label="Skills">{item.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        {item.certificate && <EmploymentCertificate certificate={item.certificate} />}
      </div>
    </li>)}
  </ol>
}
