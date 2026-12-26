import { MOTION } from './motion.js'

const coverOf = (slug) => slug && document.querySelector(`[data-cover="${slug}"]`)

// Swaps the page. When a project is opened or closed, its screenshot travels between the two pages.
export function swapPage(from, to, update) {
  if (!document.startViewTransition || !window.matchMedia(MOTION).matches) return update()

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
