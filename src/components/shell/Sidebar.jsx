import { useRef } from 'react'
import { MOTION, gsap, useGSAP } from '../../app/motion.js'
import { portfolio } from '../../data/portfolio.js'
import Mark from '../brand/Mark.jsx'
import { markPieces } from '../brand/mark.js'
import Button from '../ui/Button.jsx'
import Link from '../ui/Link.jsx'
import ViewSwitch from './ViewSwitch.jsx'

const { identity, navigation, resume, socials } = portfolio
const isAt = (path, to) => path === to || (to !== '/' && path.startsWith(`${to}/`))

// Rows down from the top of the list. The second group starts half a row lower.
function placeOf(path) {
  let row = 0
  for (const [group, links] of navigation.entries()) {
    const index = links.findIndex((link) => isAt(path, link.path))
    if (index >= 0) return { row: row + index + group / 2, color: markPieces[(row + index) % markPieces.length].color }
    row += links.length
  }
  return null
}

function Brand({ onClick }) {
  return <Link className="brand" href="/" aria-label={`${identity.shortName}, home`} onClick={onClick}><Mark /><span>{identity.shortName}</span></Link>
}

function Navigation({ path, onClick }) {
  const nav = useRef(null)
  const last = useRef(null)

  useGSAP(() => {
    const place = placeOf(path)
    const from = last.current
    last.current = place
    if (place && from && place.row !== from.row && window.matchMedia(MOTION).matches) {
      // It leaves like a drop: long and thin on the way, round again where it lands.
      const far = Math.abs(place.row - from.row)
      gsap.to('.nav__marker', { yPercent: place.row * 100, duration: .5, ease: 'power3.inOut', overwrite: true })
      gsap.timeline({ defaults: { overwrite: 'auto' } })
        .to('.nav__marker i', { scaleY: 1 + Math.min(far, 4) * .45, scaleX: .62, backgroundColor: place.color, duration: .25, ease: 'power2.in' })
        .to('.nav__marker i', { scaleY: 1, scaleX: 1, duration: .7, ease: 'elastic.out(1.1, .42)' })
    } else {
      gsap.set('.nav__marker', { yPercent: (place?.row ?? 0) * 100 })
      gsap.set('.nav__marker i', { scale: place ? 1 : 0, backgroundColor: place?.color })
    }
  }, { scope: nav, dependencies: [path] })

  return <nav className="nav" aria-label="Main" ref={nav}>
    <span className="nav__marker" aria-hidden="true"><i /></span>
    {navigation.map((links) => <ul key={links[0].path}>
      {links.map((link) => <li key={link.path}>
        <Link href={link.path} onClick={onClick} aria-current={isAt(path, link.path) ? 'page' : undefined}>{link.label}</Link>
      </li>)}
    </ul>)}
  </nav>
}

function Reach({ view, onViewChange }) {
  return <div className="reach">
    <ViewSwitch view={view} onChange={onViewChange} />
    <Button href={socials.email} icon="mail">Email me</Button>
    <ul className="reach__links">
      <li><Link href={resume}>Resume</Link></li>
      <li><Link href={socials.github}>GitHub</Link></li>
      <li><Link href={socials.linkedin}>LinkedIn</Link></li>
    </ul>
  </div>
}

// The sidebar of every page. Small screens get a bar with a Menu button instead.
export default function Sidebar({ path, view, onViewChange }) {
  const menu = useRef(null)
  const open = () => {
    menu.current.showModal()
    menu.current.focus() // Safari would otherwise draw a focus ring around the logo.
  }
  const close = () => menu.current.close()

  return <header className="sidebar">
    <div className="sidebar__top">
      <Brand />
      <button className="button button--plain sidebar__menu" type="button" aria-haspopup="dialog" onClick={open}>Menu</button>
    </div>
    <div className="sidebar__body">
      <Navigation path={path} />
      <Reach view={view} onViewChange={onViewChange} />
    </div>

    <dialog className="menu" ref={menu} tabIndex={-1} aria-label="Menu">
      <div className="menu__top">
        <Brand onClick={close} />
        <Button icon="close" tone="plain" onClick={close}>Close</Button>
      </div>
      <Navigation path={path} onClick={close} />
      <Reach view={view} onViewChange={onViewChange} />
    </dialog>
  </header>
}
