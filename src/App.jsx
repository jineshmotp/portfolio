import { useEffect, useRef } from 'react'
import { Route, Switch, useLocation } from 'wouter'
import { ScrollTrigger } from './lib.js'
import { bySlug } from './data/projects.js'
import { LaunchProvider } from './components/Launch.jsx'
import Home from './pages/Home.jsx'
import Project from './pages/Project.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  useEffect(() => {
    history.scrollRestoration = 'manual'
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])
  // After a page change, keyboard and screen reader users start at the new page.
  const [path] = useLocation()
  const seen = useRef(path)
  useEffect(() => {
    if (seen.current === path) return
    seen.current = path
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [path])
  return (
    <LaunchProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/apps/:slug">
          {({ slug }) => (bySlug[slug] ? <Project key={slug} project={bySlug[slug]} /> : <NotFound />)}
        </Route>
        <Route component={NotFound} />
      </Switch>
    </LaunchProvider>
  )
}
