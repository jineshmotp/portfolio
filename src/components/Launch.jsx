import { createContext, useCallback, useContext, useRef } from 'react'
import { useLocation } from 'wouter'
import { at } from '../data/site.js'
import { gsap, reduced } from '../lib.js'

const LaunchContext = createContext(() => {})

/* Opening a project looks like launching an app: the icon grows into a splash
   screen in the app's colour, the page changes behind it, the splash clears. */
export function LaunchProvider({ children }) {
  const splash = useRef(null)
  const image = useRef(null)
  const busy = useRef(false)
  const [here, navigate] = useLocation()

  const launch = useCallback((project, from) => {
    const to = `/apps/${project.slug}/`
    if (busy.current) return
    if (here === '/') sessionStorage.setItem('home-scroll', String(window.scrollY))
    if (!from || reduced()) return navigate(to)

    busy.current = true
    const r = from.getBoundingClientRect()
    const w = document.documentElement.clientWidth
    const h = window.innerHeight
    const size = 112
    image.current.src = project.icon
    // Slow phones and busy tabs can hold the animation back: change the page anyway.
    let gone = false
    const go = () => { if (!gone) { gone = true; clearTimeout(late); navigate(to) } }
    const late = setTimeout(() => {
      go()
      tl.progress(1)
    }, 1300)
    const tl = gsap.timeline({ onComplete: () => { busy.current = false } })
      .set(splash.current, {
        display: 'block', opacity: 1, backgroundColor: project.color,
        clipPath: `inset(${r.top}px ${w - r.right}px ${h - r.bottom}px ${r.left}px round ${r.width * 0.24}px)`
      })
      .set(image.current, { x: r.left, y: r.top, width: size, height: size, scale: r.width / size, transformOrigin: '0 0' })
      .to(splash.current, { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 0.5, ease: 'power3.inOut' })
      .to(image.current, { x: w / 2 - size / 2, y: h / 2 - size / 2, scale: 1, duration: 0.5, ease: 'power3.inOut' }, '<')
      .add(go)
      .to(splash.current, { opacity: 0, duration: 0.3, ease: 'power1.out' }, '+=0.18')
      .set(splash.current, { display: 'none' })
  }, [here, navigate])

  return (
    <LaunchContext.Provider value={launch}>
      {children}
      <div className="splash" ref={splash} aria-hidden="true"><img ref={image} alt="" /></div>
    </LaunchContext.Provider>
  )
}

/* A normal link to the project, so it can be shared, opened in a tab or
   followed by keyboard. Plain clicks get the launch. */
export function AppLink({ project, children, iconSelector = 'img', ...rest }) {
  const launch = useContext(LaunchContext)
  const onClick = e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
    e.preventDefault()
    launch(project, e.currentTarget.querySelector(iconSelector) || e.currentTarget)
  }
  return <a href={at(`apps/${project.slug}/`)} onClick={onClick} {...rest}>{children}</a>
}
