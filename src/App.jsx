import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { swapPage, switchLights } from './app/pageSwap.js'
import { matchRoute, navigate, subscribeToRoute } from './app/router.js'
import { applyDocumentMeta, pageMeta } from './app/seo.js'
import { readPortfolioView, writePortfolioView } from './app/uiState.js'
import PortfolioShell from './components/shell/PortfolioShell.jsx'
import AboutPage from './pages/AboutPage.jsx'
import BlogDetailPage from './pages/BlogDetailPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import CollectionPage from './pages/CollectionPage.jsx'
import ExperiencePage from './pages/ExperiencePage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'

const pages = {
  home: HomePage, about: AboutPage, projects: ProjectsPage, projectDetail: ProjectDetailPage,
  experience: ExperiencePage, collection: CollectionPage, blog: BlogPage, blogDetail: BlogDetailPage, notFound: NotFoundPage,
}

const storage = () => {
  try { return window.localStorage } catch { return undefined }
}

export default function App() {
  const [route, setRoute] = useState(() => matchRoute(window.location.pathname))
  const [view, setView] = useState(() => readPortfolioView(storage()))
  const shown = useRef(route)
  const Page = pages[route.name]

  useEffect(() => {
    window.scrollTo(0, window.history.state?.scroll ?? 0)
    return subscribeToRoute((event) => {
      const next = matchRoute(window.location.pathname)
      if (next.path === shown.current.path) return
      const previous = shown.current
      shown.current = next
      swapPage(previous, next, () => {
        window.scrollTo(0, 0)
        flushSync(() => setRoute(next))
        window.scrollTo(0, event.state?.scroll ?? 0)
        document.getElementById('main-content').focus({ preventScroll: true })
      })
    })
  }, [])

  useEffect(() => applyDocumentMeta(pageMeta(route.path)), [route.path])

  // Personal is the site with the lights off, Professional with the lights on. tokens.css holds both.
  useLayoutEffect(() => {
    document.documentElement.dataset.view = view
    document.querySelector('meta[name="theme-color"]').content = view === 'professional' ? '#ffffff' : '#0f0c14'
  }, [view])

  const changeView = (next, button) => {
    if (next === view) return
    writePortfolioView(storage(), next)
    switchLights(next === 'professional', button, () => {
      document.querySelector('.menu').close()
      flushSync(() => setView(next))
      window.scrollTo(0, 0)
      if (route.name !== 'home') navigate('/')
    })
  }

  return <PortfolioShell path={route.path} view={view} onViewChange={changeView}>
    <Page key={route.path} path={route.path} view={view} slug={route.params.slug} />
  </PortfolioShell>
}
