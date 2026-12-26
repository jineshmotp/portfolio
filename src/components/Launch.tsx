import { createContext, useCallback, useContext, useRef, type ComponentPropsWithoutRef, type MouseEvent, type ReactNode } from 'react'
import { useLocation } from 'wouter'
import { at } from '../data/site.ts'
import { gsap, reduced, settle } from '../lib.ts'
import type { Project } from '../data/projects.ts'

interface Launch {
  launch: (project: Project, from: Element | null) => void
  close: (project: Project) => void
}
const LaunchContext = createContext<Launch>({ launch() {}, close() {} })

/* Opening a project looks like launching an app: the icon grows into a splash
   screen in the app's colour, the page changes behind it, the splash clears. */
export function LaunchProvider({ children }: { children: ReactNode }) {
  const splash = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const busy = useRef(false)
  const [here, navigate] = useLocation()

  const launch = useCallback((project: Project, from: Element | null) => {
    const to = `/apps/${project.slug}/`
    if (busy.current) return
    if (here === '/') sessionStorage.setItem('home-scroll', String(window.scrollY))
    if (!from || reduced()) return navigate(to)

    busy.current = true
    const r = from.getBoundingClientRect()
    const w = document.documentElement.clientWidth
    const h = window.innerHeight
    const size = 112
    image.current!.src = project.icon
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

  /* Going back closes the app: its splash shrinks into the icon it came from. */
  const close = useCallback((project: Project) => {
    if (busy.current) return
    if (reduced()) return navigate('/')
    busy.current = true
    const w = document.documentElement.clientWidth
    const h = window.innerHeight
    const size = 112
    image.current!.src = project.icon
    const from = document.querySelector('.p-icon')!.getBoundingClientRect()
    gsap.set(splash.current, { display: 'block', opacity: 0, backgroundColor: project.color, clipPath: 'inset(0px 0px 0px 0px round 0px)' })
    gsap.set(image.current, { x: from.left, y: from.top, width: size, height: size, scale: from.width / size, transformOrigin: '0 0' })
    settle(gsap.timeline({ onComplete: leave })
      .to(splash.current, { opacity: 1, duration: 0.2, ease: 'power1.out' })
      .to(image.current, { x: w / 2 - size / 2, y: h / 2 - size / 2, scale: 1, duration: 0.3, ease: 'power3.inOut' }, 0))

    function leave() {
      navigate('/')
      setTimeout(() => {
        const icon = [...document.querySelectorAll<HTMLImageElement>(`[data-app="${project.slug}"] img`)].find(el => {
          const r = el.getBoundingClientRect()
          return !el.closest('[inert], .card-shot') && r.width > 20 && r.top > 0 && r.bottom < h && r.left > 0 && r.right < w
        })
        const tl = gsap.timeline({ onComplete: () => { gsap.set(splash.current, { display: 'none' }); busy.current = false } })
        if (icon) {
          const r = icon.getBoundingClientRect()
          tl.fromTo(splash.current, { clipPath: 'inset(0px 0px 0px 0px round 48px)' }, { clipPath: `inset(${r.top}px ${w - r.right}px ${h - r.bottom}px ${r.left}px round ${r.width * 0.24}px)`, duration: 0.45, ease: 'power3.inOut' })
            .to(image.current, { x: r.left, y: r.top, scale: r.width / size, duration: 0.45, ease: 'power3.inOut' }, '<')
            .to(splash.current, { opacity: 0, duration: 0.12 })
        } else tl.to(splash.current, { opacity: 0, duration: 0.3 })
        settle(tl)
      }, 80)
    }
  }, [navigate])

  return (
    <LaunchContext.Provider value={{ launch, close }}>
      {children}
      <div className="splash" ref={splash} aria-hidden="true"><img ref={image} alt="" /></div>
    </LaunchContext.Provider>
  )
}

/* A normal link to the project, so it can be shared, opened in a tab or
   followed by keyboard. Plain clicks get the launch. */
interface AppLinkProps extends ComponentPropsWithoutRef<'a'> {
  project: Project
  iconSelector?: string // what the splash grows out of
}
export function AppLink({ project, children, iconSelector = 'img', ...rest }: AppLinkProps) {
  const { launch } = useContext(LaunchContext)
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
    e.preventDefault()
    launch(project, e.currentTarget.querySelector(iconSelector) || e.currentTarget)
  }
  return <a href={at(`apps/${project.slug}/`)} data-app={project.slug} onClick={onClick} {...rest}>{children}</a>
}

export function BackLink({ project, children }: { project: Project; children: ReactNode }) {
  const { close } = useContext(LaunchContext)
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
    e.preventDefault()
    close(project)
  }
  return <a href={at('')} className="back" onClick={onClick}>{children}</a>
}
