import { useEffect, useRef, useState } from 'react'
import Device from '../components/Device.tsx'
import PortfolioApp, { toTab } from '../components/PortfolioApp.tsx'
import RotatingText from '../components/reactbits/RotatingText.tsx'
import ScrollReveal from '../components/reactbits/ScrollReveal.tsx'
import Travel, { type TravelHandle } from '../components/Travel.tsx'
import Landscape from '../components/Landscape.tsx'
import { AppLink } from '../components/Launch.tsx'
import { projects } from '../data/projects.ts'
import { profile, uses, delivered, stops } from '../data/profile.ts'
import { gsap, useGSAP, ScrollTrigger, MOTION_OK, reduced, settle, useFrames } from '../lib.ts'
import type { Drive, Go } from '../types.ts'

const WIDE = '(min-width: 1000px)'
const take = 'I take an app from the first screen to the Play Store and App Store. When it needs a model, I can train one too: my master’s is in Artificial Intelligence.'
const phrases = uses.map(u => u[0])

/* On wide screens the page scrolls past five short statements while the phone
   stays put and opens the matching tab. On phones only the app is shown. */
export default function Home() {
  const root = useRef<HTMLElement>(null)
  const travel = useRef<TravelHandle>(null)
  const hold = useRef(0)
  const [calm] = useState(reduced)
  const still = !useFrames() || calm
  const [tab, setTab] = useState(() => toTab(sessionStorage.getItem('tab')))

  const [pick, setPick] = useState<string | null>(null)
  // How far the page has read into the open tab. The phone scrolls along until
  // the visitor scrolls it by hand.
  const drive: Drive = useRef({ tab, y: 0, hand: false })
  drive.current.tab = tab

  useEffect(() => { sessionStorage.setItem('tab', tab) }, [tab])

  useEffect(() => {
    document.title = `${profile.name}, ${profile.role}`
    const y = Number(sessionStorage.getItem('home-scroll') || 0)
    sessionStorage.removeItem('home-scroll')
    ScrollTrigger.refresh()
    if (!y && window.matchMedia(WIDE).matches) setTab('home')
    window.scrollTo(0, y)
  }, [])

  // Without motion the phone stays put and only its tab follows the page.
  useGSAP(() => {
    if (!still) return
    gsap.matchMedia().add(WIDE, () => {
      gsap.utils.toArray<HTMLElement>('.say').forEach(s => ScrollTrigger.create({
        trigger: s, start: 'top 55%', end: 'bottom 55%',
        onToggle: self => { if (self.isActive && Date.now() > hold.current) setTab(toTab(s.id)) }
      }))
    })
  }, { scope: root, dependencies: [still], revertOnUpdate: true })

  // The page is longer while the phone travels, so everything is measured again.
  useEffect(() => { ScrollTrigger.refresh() }, [still])

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(`${WIDE} and ${MOTION_OK}`, () => {
      const screen = root.current!.querySelector('.screen')!
      const byHand = () => { drive.current.hand = true; gsap.killTweensOf(screen) }
      const events = ['wheel', 'pointerdown', 'keydown']
      events.forEach(e => screen.addEventListener(e, byHand, { passive: true }))
      gsap.utils.toArray<HTMLElement>('.say').forEach(s => ScrollTrigger.create({
        trigger: s, start: 'top top', end: 'bottom 55%',
        onUpdate: self => {
          const d = drive.current
          d.y = self.progress * innerHeight * 0.75
          if (d.tab === s.id && !d.hand) gsap.to(screen, { scrollTop: Math.min(d.y, screen.scrollHeight - screen.clientHeight), duration: 0.35, ease: 'power2.out', overwrite: true })
        }
      }))
      return () => events.forEach(e => screen.removeEventListener(e, byHand))
    })
    // Opening: the phone rises and turns to face you, then opens its app.
    mm.add(`${WIDE} and ${MOTION_OK}`, () => {
      if (window.scrollY > 40 || sessionStorage.getItem('home-scroll')) return
      settle(gsap.from('.device', { ease: 'power3.out', y: 260, rotationY: -38, rotationX: 14, transformPerspective: 1400, duration: 1.3, clearProps: 'transform' }))
    })
    // Night at the top of the page, first light by the time you reach contact.
    mm.add(`${WIDE} and ${MOTION_OK}`, () => {
      gsap.set('.sky .sun', { y: 240 })
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 } })
        .fromTo('.sky-dawn', { opacity: 0 }, { opacity: 1 }, 0)
        .fromTo('.sky .sun', { y: 240 }, { y: 0 }, 0)
        .to('.sky [data-layer=far]', { y: -26 }, 0)
        .to('.sky [data-layer=near]', { y: -14 }, 0)
    })
  }, { scope: root })

  // The apps come out of the phone and take their places as you reach them.
  useGSAP(() => {
    if (still) return
    gsap.matchMedia().add(WIDE, () => {
      const phone = root.current!.querySelector<HTMLElement>('.hold')!
      const icons = gsap.utils.toArray<HTMLElement>('.grid li')
      const x = (li: HTMLElement) => phone.offsetLeft + phone.offsetWidth / 2 - li.offsetLeft - li.offsetWidth / 2
      gsap.from(icons, {
        x: (_, li) => x(li), y: i => (i % 9 - 4) * 34, rotation: i => (i % 2 ? 50 : -50), scale: 0.7,
        ease: 'power2.out', stagger: { each: 0.05, from: 'end' },
        scrollTrigger: { trigger: '#projects', start: 'top 60%', end: 'top 5%', scrub: 0.4, invalidateOnRefresh: true }
      })
    })
  }, { scope: root, dependencies: [still], revertOnUpdate: true })

  const go: Go = id => {
    setTab(id)
    if (window.matchMedia(WIDE).matches) {
      const y = document.getElementById(id)!.getBoundingClientRect().top + window.scrollY
      if (travel.current!.jump(y)) return
      hold.current = Date.now() + 1100
      document.getElementById(id)!.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })
    } else window.scrollTo(0, 0)
  }

  return (
    <main id="main" tabIndex={-1} className={`stage ${still ? '' : 'travels'}`} ref={root}>
      <div className="sky" aria-hidden="true"><div className="sky-dawn" /><Landscape /></div>
      <div className="says">
        <section className="say" id="home">
          <p className="big">I build mobile apps for{' '}
            {still ? <span className="use">finding a home and paying the bills</span>
              : <RotatingText texts={phrases} mainClassName="use" splitBy="words" staggerDuration={0.04} rotationInterval={2600} loop={false} transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }} />}
          </p>
          <p className="more">This portfolio is an app too. Use the phone, or scroll and it follows you.</p>
        </section>
        <section className="say" id="projects">
          <div className="part">
          <p className="big">{delivered} mobile and web apps delivered</p>
          <ul className="grid" aria-label="Open a project">
            {projects.map(p => <li key={p.slug}><AppLink project={p} title={p.name} onPointerEnter={() => setPick(p.slug)} onPointerLeave={() => setPick(null)} onFocus={() => setPick(p.slug)} onBlur={() => setPick(null)}><img src={p.icon} width="120" height="120" alt={p.name} loading="lazy" /></AppLink></li>)}
          </ul>
          </div>
          <div className="orbit" />
        </section>
        <section className="say" id="skills">
          <p className="big">React Native first</p>
          {still ? <p className="more">{take}</p>
            : <ScrollReveal baseRotation={0} baseOpacity={0.25} enableBlur={false} containerClassName="more" wordAnimationEnd="bottom 60%">{take}</ScrollReveal>}
        </section>
        <section className="say" id="experience">
          <p className="big">Making apps since 2016</p>
          <ol className="stops">{stops.map(([place, what]) => <li key={place}><b>{place}</b>{what}</li>)}</ol>
        </section>
        <section className="say" id="contact">
          <p className="big">Have an app in mind?</p>
          <p className="more"><a href={`mailto:${profile.email}`}>{profile.email}</a><br /><a href={profile.tel}>{profile.phone}</a></p>
        </section>
      </div>
      <Travel ref={travel} still={still} onTab={setTab}><Device><PortfolioApp tab={tab} go={go} pick={pick} drive={drive} /></Device></Travel>
    </main>
  )
}
