import { useRef } from 'react'
import { MOTION, gsap, useGSAP } from '../../app/motion.js'
import { portfolio } from '../../data/portfolio.js'
import TechIcon from './TechIcon.jsx'

export default function TechList() {
  const list = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION} and (min-width: 800px)`, () => {
      gsap.utils.toArray('.tech-list__items').forEach((items, index) => gsap.fromTo(items, { x: index % 2 ? -36 : 60 }, {
        x: 0, ease: 'none', scrollTrigger: { trigger: items, start: 'top bottom', end: 'top 45%', scrub: .8 },
      }))
    })
  }, { scope: list })

  return <div className="tech-list" ref={list}>
    {portfolio.techGroups.map(({ title, items }) => <section key={title}>
      <h3>{title}</h3>
      <ul className="tech-list__items">{items.map((name) => <li key={name}><TechIcon name={name} />{name}</li>)}</ul>
    </section>)}
  </div>
}
