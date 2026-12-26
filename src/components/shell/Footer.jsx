import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { portfolio } from '../../data/portfolio.js'
import Mark from '../brand/Mark.jsx'
import Button from '../ui/Button.jsx'
import Link from '../ui/Link.jsx'

const MarkModel = lazy(() => import('../brand/MarkModel.jsx'))

// The flat logo is there from the start. The solid one loads when the visitor gets close to it.
function PlayableMark() {
  const button = useRef(null)
  const [near, setNear] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setNear(true)
      observer.disconnect()
    }, { rootMargin: '600px' })
    observer.observe(button.current)
    return () => observer.disconnect()
  }, [])

  return <button className="contact__mark" type="button" ref={button} aria-pressed={open} aria-label="Take the Clyde Que mark apart" onClick={() => setOpen(!open)}>
    <Mark />
    {near && <Suspense><MarkModel open={open} /></Suspense>}
  </button>
}

export default function Footer() {
  const { identity, socials, resume } = portfolio
  return <footer className="footer">
    <section className="contact frame" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Have a project or a role in mind?</h2>
        <p>Tell me what the work looks like today and what you want to make easier.</p>
        <div className="actions">
          <Button href={socials.email} icon="mail">Email me</Button>
          <Button href={`${socials.email}?subject=Portfolio%20call%20request`} icon="calendar" tone="plain">Schedule a call</Button>
        </div>
      </div>
      <PlayableMark />
    </section>
    <div className="footer__links frame">
      <span>© {new Date().getFullYear()} {identity.name}</span>
      <nav aria-label="More">
        <Link href="/blog">Writing</Link>
        <Link href="/collection">Collection</Link>
        <Link href={resume}>Resume</Link>
        <Link href={socials.github}>GitHub</Link>
        <Link href={socials.linkedin}>LinkedIn</Link>
      </nav>
    </div>
  </footer>
}
