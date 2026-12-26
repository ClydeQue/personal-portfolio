import { useRef } from 'react'
import { MOTION, gsap, useGSAP } from '../../app/motion.js'

// A project's real screens, standing in space on the client's colour. They lie back until the visitor
// scrolls to them (or, on the first screen, until the page opens), and lean toward the pointer when they
// sit inside something clickable (`data-tilt`).
// Systems without public screenshots show whose they are instead.
export default function ProjectScreens({ project, alt = '', eager = false, showSecond = false }) {
  const root = useRef(null)
  const { main, second, tall, centred, size: [width, height] = [1440, 900] } = project.look
  // A case study shows its screen first. Home fetches its four quietly, so a fast scroll never meets an empty slab.
  const priority = eager ? 'high' : showSecond ? 'low' : undefined

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add(MOTION, () => {
      const onFirstScreen = root.current.getBoundingClientRect().top + window.scrollY < window.innerHeight
      const rise = onFirstScreen
        ? { duration: 1 }
        : { ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 55%', scrub: .5 } }
      gsap.from('.screens__main', { rotationX: 52, yPercent: 26, z: -220, ...rise })
      if (showSecond && second) gsap.from('.screens__second', { rotationX: 40, yPercent: 105, ...rise })
    })
    media.add(`${MOTION} and (hover: hover) and (pointer: fine)`, () => {
      const host = root.current.closest('[data-tilt]')
      if (!host) return undefined
      const to = Object.fromEntries(['rotationX', 'rotationY', 'z'].map((name) => [name, gsap.quickTo('.screens__scene', name, { duration: .6 })]))
      const lean = ({ clientX, clientY }) => {
        const box = host.getBoundingClientRect()
        to.rotationX(-10 + ((clientY - box.top) / box.height - .5) * -9)
        to.rotationY(((clientX - box.left) / box.width - .5) * 12)
        to.z(36)
      }
      const rest = () => Object.values(to).forEach((move) => move(0))
      host.addEventListener('pointermove', lean)
      host.addEventListener('pointerleave', rest)
      return () => {
        host.removeEventListener('pointermove', lean)
        host.removeEventListener('pointerleave', rest)
      }
    })
  }, { scope: root })

  return <div className="screens" ref={root}>
    <div className="screens__scene">
      {main
        ? <img className={`screens__slab screens__main${centred ? ' screens__main--centred' : ''}`} data-cover={project.slug} src={main} alt={alt} width={width} height={height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority} />
        : <div className="screens__slab screens__main screens__main--logo" data-cover={project.slug}>
          <img src={project.logo} alt="" width="160" height="160" />
          <p>{project.placeholder}</p>
        </div>}
      {showSecond && second && <img className={`screens__slab screens__second${tall ? ' screens__second--tall' : ''}`} src={second} alt="" width={tall ? 800 : 1440} height={tall ? 1280 : 900} loading="lazy" />}
    </div>
  </div>
}
