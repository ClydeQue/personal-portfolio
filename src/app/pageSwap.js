import { MOTION } from './motion.js'

const coverOf = (slug) => slug && document.querySelector(`[data-cover="${slug}"]`)
const canAnimate = () => document.startViewTransition && window.matchMedia(MOTION).matches
let lights

// Swaps the page. When a project is opened or closed, its screenshot travels between the two pages.
export function swapPage(from, to, update) {
  if (lights || !canAnimate()) return update()

  const slug = to.name === 'projectDetail' ? to.params.slug : from.params.slug
  const leaving = coverOf(slug)
  if (leaving) leaving.style.viewTransitionName = 'cover'

  let arriving
  const transition = document.startViewTransition(() => {
    if (leaving) leaving.style.viewTransitionName = ''
    update()
    arriving = coverOf(slug)
    if (arriving) arriving.style.viewTransitionName = 'cover'
  })
  // A second click skips the running transition, which rejects `ready`. The page is already right.
  transition.ready.catch(() => {})
  return transition.finished.finally(() => { if (arriving) arriving.style.viewTransitionName = '' })
}

// Turns the page light or dark. The light page grows out of the pressed button, or shrinks back into it.
export function switchLights(on, button, update) {
  if (!canAnimate()) return update()

  const { left, top, width, height } = button.getBoundingClientRect()
  const [x, y] = [left + width / 2, top + height / 2]
  const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  const root = document.documentElement
  root.dataset.lights = on ? 'on' : 'off'

  const transition = document.startViewTransition(update)
  lights = transition
  transition.ready.then(() => root.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
    { duration: 750, easing: 'cubic-bezier(.65, 0, .25, 1)', direction: on ? 'normal' : 'reverse', fill: 'both', pseudoElement: `::view-transition-${on ? 'new' : 'old'}(root)` },
  )).catch(() => {})
  return transition.finished.finally(() => {
    if (lights !== transition) return
    lights = undefined
    delete root.dataset.lights
  })
}
