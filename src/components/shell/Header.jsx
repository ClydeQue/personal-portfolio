import { useRef } from 'react'
import { portfolio } from '../../data/portfolio.js'
import Mark from '../brand/Mark.jsx'
import Button from '../ui/Button.jsx'
import Link from '../ui/Link.jsx'
import ViewSwitch from './ViewSwitch.jsx'

function Brand({ onClick }) {
  const { shortName } = portfolio.identity
  return <Link className="brand" href="/" aria-label={`${shortName}, home`} onClick={onClick}><Mark /><span>{shortName}</span></Link>
}

function Navigation({ path, onClick, ...props }) {
  return <nav aria-label="Main" {...props}>
    {portfolio.navigation.map((item) => <Link
      key={item.path} href={item.path} onClick={onClick}
      aria-current={path === item.path || path.startsWith(`${item.path}/`) ? 'page' : undefined}
    >{item.label}</Link>)}
  </nav>
}

export default function Header({ path, view, onViewChange }) {
  const menu = useRef(null)
  const open = () => {
    menu.current.showModal()
    menu.current.focus() // Safari would otherwise draw a focus ring around the logo.
  }
  const close = () => menu.current.close()
  const email = <Button href={portfolio.socials.email} icon="mail">Email me</Button>

  return <header className="header">
    <div className="header__row frame">
      <Brand />
      <Navigation className="header__nav" path={path} />
      <ViewSwitch view={view} onChange={onViewChange} />
      {email}
      <button className="button button--plain header__menu" type="button" aria-haspopup="dialog" onClick={open}>Menu</button>
    </div>

    <dialog className="menu" ref={menu} tabIndex={-1} aria-label="Menu">
      <div className="menu__top">
        <Brand onClick={close} />
        <Button icon="close" tone="plain" onClick={close}>Close</Button>
      </div>
      <Navigation className="menu__nav" path={path} onClick={close} />
      <ViewSwitch view={view} onChange={(next) => { close(); onViewChange(next) }} />
      {email}
    </dialog>
  </header>
}
