import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react'
import Icon, { type IconName } from './Icon.tsx'
import { AppLink } from './Launch.tsx'
import Launcher from './Launcher.tsx'
import Coverflow from './Coverflow.tsx'
import Landscape from './Landscape.tsx'
import FaceMeasure from './FaceMeasure.tsx'
import CountUp from './reactbits/CountUp.tsx'
import SpotlightCard from './reactbits/SpotlightCard.tsx'
import { featured, projects, type Project } from '../data/projects.ts'
import { profile, work, skills, study, about, delivered, highlights, training, services, interests } from '../data/profile.ts'
import { at } from '../data/site.ts'
import { gsap, useGSAP, MOTION_OK, reduced, settle } from '../lib.ts'
import type { Drive, Go, Kind, Link, TabId } from '../types.ts'
import react from '../icons/react.svg'
import typescript from '../icons/typescript.svg'
import redux from '../icons/redux.svg'
import expo from '../icons/expo.svg'
import android from '../icons/android.svg'
import apple from '../icons/apple.svg'

const apps = projects.filter(p => p.kind === 'app')
const sites = projects.filter(p => p.kind === 'web')
const tech: [name: string, src: string, mono?: boolean][] = [['React Native', react], ['TypeScript', typescript], ['Redux', redux], ['Expo', expo, true], ['Android', android], ['iOS', apple, true]]
export const tabs: [id: TabId, label: string, icon: IconName][] = [['home', 'Home', 'home'], ['projects', 'Projects', 'layers'], ['skills', 'Skills', 'code'], ['experience', 'Experience', 'work'], ['contact', 'Contact', 'mail']]

// A saved or scrolled-to name, or Home when it is not one of the tabs.
export const toTab = (id: string | null): TabId => tabs.find(t => t[0] === id)?.[0] ?? 'home'

const top4 = featured.slice(0, 4)

const Chips = ({ of }: { of: string[] }) => <ul className="chips">{of.map(t => <li key={t}>{t}</li>)}</ul>

// The window scrolls on phones, the phone's own screen scrolls on wide pages.
const scrollerOf = (el: HTMLElement) => (window.matchMedia('(min-width: 1000px)').matches ? el.closest('.screen')! : window)

/* Cards whose screenshots rise out of their pocket as you scroll to them. */
function Cards({ list, pick }: { list: Project[]; pick?: string | null }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>('.card-shot').forEach(s => gsap.from(s, {
        y: 28, ease: 'none', scrollTrigger: { trigger: s.closest('.card'), scroller: scrollerOf(s), start: 'top bottom', end: 'top 45%', scrub: true }
      }))
    })
  }, { scope: root, dependencies: [list], revertOnUpdate: true })
  return <div className="cards" ref={root}>{list.map(p => <ProjectCard key={p.slug} p={p} picked={pick === p.slug} />)}</div>
}

function ProjectCard({ p, picked }: { p: Project; picked: boolean }) {
  return (
    <SpotlightCard className={`card ${picked ? 'picked' : ''}`} spotlightColor="#8f73ff" spotlightSize={200} flare={false}>
      <AppLink project={p} iconSelector=".card-icon" className="card-link">
        <img className="card-icon" src={p.icon} width="56" height="56" alt="" />
        <div className="card-text">
          <h3>{p.name}</h3>
          <p>{p.line}</p>
          <Chips of={p.stack.slice(0, 2)} />
        </div>
        {p.phone && p.shots[0] && <div className="card-shot" aria-hidden="true"><img src={p.shots[0].src} width={p.shots[0].w} height={p.shots[0].h} alt="" loading="lazy" /></div>}
        {!p.phone && p.shots[0] && <div className="card-lap" aria-hidden="true"><img src={p.shots[0].src} width={p.shots[0].w} height={p.shots[0].h} alt="" loading="lazy" /></div>}
      </AppLink>
    </SpotlightCard>
  )
}

const Head = ({ title, onAll, as: H = 'h2' }: { title: string; onAll?: () => void; as?: 'h1' | 'h2' }) => (
  <div className="head"><H>{title}</H>{onAll && <button onClick={onAll}>View all<span className="sr"> in {title}</span></button>}</div>
)

interface ScreenProps { go: Go; pick: string | null }

function HomeTab({ go }: ScreenProps) {
  return (
    <>
      <div className="hero">
        <div className="hero-photo"><i /><img src={at('img/me/cutout.webp')} width="760" height="1062" alt={`Portrait of ${profile.name}`} /></div>
        <p className="hi">Hi, I’m</p>
        <h1>{profile.first}<br />{profile.last}</h1>
        <p className="role">{profile.role}</p>
        <p className="pitch">I build and release mobile apps for Android and iOS with React Native.</p>
        <div className="acts">
          <button className="btn" onClick={() => go('projects')}><Icon name="phone" size={18} />View projects</button>
          <a className="btn btn-line" href={profile.resume} download><Icon name="down" size={18} />Resume</a>
        </div>
      </div>
      <ul className="stats">
        <li><Icon name="phone" /><p><b><CountUp to={parseInt(delivered)} suffix="+" duration={1.2} trigger="load" /></b>Mobile and web apps</p></li>
        <li><Icon name="layers" /><p><b><CountUp to={10} suffix="+" duration={1.2} trigger="load" /></b>Years in tech</p></li>
        <li><Icon name="code" /><p><b className="word">React Native</b>Specialist</p></li>
      </ul>
      <p className="about">{about}</p>
      <Head title="Tech stack" onAll={() => go('skills')} />
      <ul className="tech">{tech.map(([n, src, mono]) => <li key={n}><img className={mono ? 'mono' : ''} src={src} width="28" height="28" alt="" />{n}</li>)}</ul>
      <Head title="App screens" />
      <Coverflow />
      <Head title="Websites" />
      <Coverflow web />
      <Head title="Featured projects" onAll={() => go('projects')} />
      <Cards list={top4} />
    </>
  )
}

function ProjectsTab({ pick }: ScreenProps) {
  const [kind, setKind] = useState<Kind>('app')
  const root = useRef<HTMLDivElement>(null)
  const was = useRef(kind)

  // Pointing at an app beside the phone finds it inside the phone.
  useEffect(() => {
    const p = pick && projects.find(x => x.slug === pick)
    if (p) setKind(p.kind)
  }, [pick])
  useEffect(() => {
    const card = pick && root.current!.querySelector('.picked')
    if (!card) return
    const screen = card.closest('.screen')!
    const y = screen.scrollTop + card.getBoundingClientRect().top - screen.getBoundingClientRect().top - screen.clientHeight * 0.3
    gsap.to(screen, { scrollTop: Math.max(0, Math.min(y, screen.scrollHeight - screen.clientHeight)), duration: reduced() ? 0 : 0.45, ease: 'power3.out', overwrite: true })
  }, [pick, kind])

  useGSAP(() => {
    if (was.current === kind) return
    was.current = kind
    gsap.matchMedia().add(MOTION_OK, () => {
      settle(gsap.from('.cards', { x: kind === 'web' ? 60 : -60, opacity: 0, duration: 0.35, ease: 'power3.out', clearProps: 'all' }))
    })
  }, { scope: root, dependencies: [kind] })
  return (
    <div ref={root}>
      <Head as="h1" title="Projects" />
      <div className="seg" role="group" aria-label="Kind of project" data-kind={kind}>
        <button aria-pressed={kind === 'app'} onClick={() => setKind('app')}>Mobile apps ({apps.length})</button>
        <button aria-pressed={kind === 'web'} onClick={() => setKind('web')}>Websites ({sites.length})</button>
      </div>
      <Cards list={kind === 'app' ? apps : sites} pick={pick} />
    </div>
  )
}

const SkillsTab = () => (
  <>
    <Head as="h1" title="Skills" />
    <ul className="tech">{tech.map(([n, src, mono]) => <li key={n}><img className={mono ? 'mono' : ''} src={src} width="28" height="28" alt="" />{n}</li>)}</ul>
    <div className="cards">
      {skills.map(([k, v], i) => (
        <section className="card plain" key={k}>
          <h3>{k}</h3><Chips of={v.split(', ')} />
          {i === 2 && <><FaceMeasure /><p className="note">JemsOptical reads the face shape and pupil distance, then suggests frames. The lines are drawn here to explain it.</p></>}
        </section>
      ))}
    </div>
  </>
)

const ExperienceTab = () => (
  <>
    <Head as="h1" title="Experience" />
    <ul className="did high" aria-label="Career highlights">{highlights.map(h => <li key={h}>{h}</li>)}</ul>
    <ol className="line">
      {work.map(j => (
        <li key={j.when} className={j.now ? 'now' : ''}>
          <p className="when">{j.when}</p>
          <h3>{j.title}</h3>
          <p className="at">{j.url ? <a href={j.url} target="_blank" rel="noreferrer">{j.at}</a> : j.at}, {j.place}</p>
          <p>{j.text}</p>
        </li>
      ))}
    </ol>
    <Head title="Study" />
    <ol className="line">{study.map(([t, at, y, more]) => <li key={t}><p className="when">{y}</p><h3>{t}</h3><p className="at">{at}</p>{more && <p>{more}</p>}</li>)}</ol>
    <details className="card train">
      <summary>Training and certificates ({training.length})</summary>
      <ul>{training.map(([t, at, y]) => <li key={t}><b>{t}</b>{at}, {y}</li>)}</ul>
    </details>
  </>
)

/* On phones the portrait steps out in front of the sunrise here. On wide pages it
   steps out of the phone instead. */
function Sunrise() {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      settle(gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.sun', { attr: { cy: 420 }, duration: 1.1 }, 0.1)
        .from('.rise-me', { yPercent: 45, scale: 0.6, duration: 0.9, clearProps: 'transform' }, 0.15))
    })
  }, { scope: root })
  return <div className="rise" ref={root} aria-hidden="true"><Landscape /><img className="rise-me" src={at('img/me/cutout.webp')} width="760" height="1062" alt="" /></div>
}

const reach: [name: string, text: string, href: string, icon: IconName][] = [['Call', profile.phone, profile.tel, 'call'], ['WhatsApp', 'Send a message', profile.whatsapp, 'chat'], ['Email', profile.email, `mailto:${profile.email}`, 'mail'], ['Resume', 'Open the PDF', profile.resume, 'down']]
const menuLinks: Link[] = [['Resume', profile.resume], ['WhatsApp', profile.whatsapp], ...profile.links, ...interests]

const ContactTab = () => (
  <>
    <Sunrise />
    <Head as="h1" title="Contact" />
    <p className="pitch wide">Have an app in mind? Call, message or write.</p>
    <div className="cards">
      {reach.map(([t, d, href, icon]) => {
        const inner = <><span className="tile"><Icon name={icon} /></span><span><b>{t}</b>{d}</span></>
        return <a key={t} href={href} className="card reach">{inner}</a>
      })}
    </div>
    <ul className="social">{profile.links.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noreferrer">{n}</a></li>)}</ul>
    <Head title="What I can help with" />
    <Chips of={services} />
    <Head title="Away from code" />
    <ul className="social">{interests.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noreferrer">{n}</a></li>)}</ul>
    <p className="city"><Icon name="pin" size={18} />{profile.city}</p>
  </>
)

const SCREENS: Record<TabId, ComponentType<ScreenProps>> = { home: HomeTab, projects: ProjectsTab, skills: SkillsTab, experience: ExperienceTab, contact: ContactTab }

export default function PortfolioApp({ tab, go, pick, drive }: ScreenProps & { tab: TabId; drive: Drive }) {
  const root = useRef<HTMLDivElement>(null)
  const last = useRef(tab)
  const desk = useRef<HTMLDivElement>(null)
  const [menu, setMenu] = useState(false)
  // First visit: the phone shows its home screen, then opens this app.
  const [atDesk, setAtDesk] = useState(() => !reduced() && !sessionStorage.getItem('opened'))
  const Screen = SCREENS[tab]

  // Tabs slide the way they do in a native app: towards the tab you picked.
  useGSAP(() => {
    const order = tabs.map(t => t[0])
    const dir = Math.sign(order.indexOf(tab) - order.indexOf(last.current))
    last.current = tab
    const screen = root.current!.querySelector('.screen')!
    gsap.killTweensOf(screen)
    drive.current.hand = false
    screen.scrollTop = 0
    if (!dir) return
    gsap.matchMedia().add(MOTION_OK, () => {
      settle(gsap.from('.page', { x: 70 * dir, opacity: 0, duration: 0.38, ease: 'power3.out', clearProps: 'all' }))
    })
  }, { scope: root, dependencies: [tab] })

  const { contextSafe } = useGSAP(() => {
    if (!atDesk) return void gsap.set(desk.current, { autoAlpha: 0 })
    settle(gsap.from('.icons li', { scale: 0, duration: 0.5, ease: 'back.out(1.6)', stagger: 0.025, delay: 0.35, clearProps: 'transform' }))
    gsap.fromTo('.me-icon i', { scale: 1 }, { scale: 0.84, duration: 0.16, repeat: 1, yoyo: true, delay: 1.75 })
    const auto = setTimeout(() => openApp(), 2100)
    const stop = () => clearTimeout(auto)
    desk.current!.addEventListener('pointerdown', stop)
    desk.current!.addEventListener('focusin', stop)
    return stop
  }, { scope: root })

  const openApp = contextSafe(() => {
    sessionStorage.setItem('opened', '1')
    setAtDesk(false)
    if (reduced()) return void gsap.set(desk.current, { autoAlpha: 0 })
    const box = desk.current!.getBoundingClientRect()
    const r = desk.current!.querySelector('.me-icon i')!.getBoundingClientRect()
    gsap.set(desk.current, { transformOrigin: `${r.left + r.width / 2 - box.left}px ${r.top + r.height / 2 - box.top}px` })
    const tl = gsap.timeline()
      .to(desk.current, { scale: 5, autoAlpha: 0, duration: 0.55, ease: 'power2.in' })
      .set(desk.current, { scale: 1 })
    if (root.current!.querySelector('.page-home')) tl.from('.page-home .hero > *:not(.hero-photo), .page-home .stats li, .page-home .tech li', { y: 24, opacity: 0, duration: 0.45, stagger: 0.035, ease: 'power3.out', clearProps: 'all' }, 0.4)
      .from('.page-home .hero-photo img', { y: 50, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'all' }, 0.45)
    settle(tl)
  })
  const showDesk = contextSafe(() => {
    setAtDesk(true)
    setMenu(false)
    settle(gsap.fromTo(desk.current, { scale: reduced() ? 1 : 1.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: reduced() ? 0 : 0.4, ease: 'power3.out' }))
  })

  useEffect(() => {
    if (!menu) return
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenu(false)
      root.current!.querySelector<HTMLElement>('.burger')!.focus()
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [menu])

  return (
    <div className="app" ref={root}>
      <Launcher ref={desk} open={atDesk} onOpen={openApp} />
      <div className="screen" tabIndex={-1} inert={atDesk}>
        <header className="top">
          <button className="logo" aria-label="Show all my apps" title="Show all my apps" onClick={showDesk}><Icon name="code" size={24} /></button>
          <button className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} size={26} /></button>
          {menu && (
            <ul className="menu">
              {menuLinks.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noreferrer">{n}</a></li>)}
            </ul>
          )}
        </header>
        <div className={`page page-${tab}`} key={tab}><Screen go={go} pick={pick} /></div>
      </div>
      <nav className="tabbar" aria-label="Sections" inert={atDesk} style={{ '--i': tabs.findIndex(t => t[0] === tab) } as CSSProperties}>
        <span className="tab-pill" aria-hidden="true" />
        {tabs.map(([id, label, icon]) => (
          <button key={id} aria-current={tab === id ? 'page' : undefined} onClick={() => go(id)}>
            <Icon name={icon} fill={tab === id && id === 'home'} />{label}
          </button>
        ))}
      </nav>
    </div>
  )
}
