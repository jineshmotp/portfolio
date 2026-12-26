import { useEffect } from 'react'
import { Link } from 'wouter'
import { projects } from '../data/projects.ts'
import { AppLink } from '../components/Launch.tsx'
import { profile } from '../data/profile.ts'

export default function NotFound() {
  useEffect(() => { document.title = `Page not found, ${profile.name}` }, [])
  return (
    <main id="main" tabIndex={-1} className="lost">
      <i className="ghost" aria-hidden="true">?</i>
      <h1>This app is not installed</h1>
      <p>Nothing lives at this address. Go back to the home screen, or open one of these.</p>
      <ul className="lost-apps">
        {projects.filter(p => p.featured).slice(0, 4).map(p => <li key={p.slug}><AppLink project={p}><img src={p.icon} width="60" height="60" alt="" />{p.name}</AppLink></li>)}
      </ul>
      <Link className="btn" href="/">Go to the home screen</Link>
    </main>
  )
}
