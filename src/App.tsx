import { useEffect, useRef } from 'react'
import { Route, Switch, useLocation } from 'wouter'
import { ScrollTrigger } from './lib.ts'
import { bySlug } from './data/projects.ts'
import { LaunchProvider } from './components/Launch.tsx'
import Home from './pages/Home.tsx'
import Project from './pages/Project.tsx'
import NotFound from './pages/NotFound.tsx'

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
          {({ slug }) => {
            const project = bySlug[slug]
            return project ? <Project key={slug} project={project} /> : <NotFound />
          }}
        </Route>
        <Route component={NotFound} />
      </Switch>
    </LaunchProvider>
  )
}
