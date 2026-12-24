import { useEffect, useRef, useState } from 'react'
import Device from '../components/Device.jsx'
import PortfolioApp, { tabs } from '../components/PortfolioApp.jsx'
import RotatingText from '../components/reactbits/RotatingText.jsx'
import ScrollReveal from '../components/reactbits/ScrollReveal.jsx'
import Landscape from '../components/Landscape.jsx'
import { AppLink } from '../components/Launch.jsx'
import { projects } from '../data/projects.js'
import { profile, uses, delivered } from '../data/profile.js'
import { gsap, useGSAP, ScrollTrigger, MOTION_OK, reduced, settle, useFrames } from '../lib.js'

const WIDE = '(min-width: 1000px)'
const take = 'I take an app from the first screen to the Play Store and App Store. When it needs a model, I can train one too: my master’s is in Artificial Intelligence.'
const phrases = uses.map(u => u[0])

/* On wide screens the page scrolls past five short statements while the phone
   stays put and opens the matching tab. On phones only the app is shown. */
export default function Home() {
  const root = useRef(null)
  const hold = useRef(0)
  const [calm] = useState(reduced)
  const still = !useFrames() || calm
  const [tab, setTab] = useState(() => sessionStorage.getItem('tab') || 'home')

  useEffect(() => { sessionStorage.setItem('tab', tab) }, [tab])

  useEffect(() => {
    document.title = `${profile.name}, ${profile.role}`
    const y = Number(sessionStorage.getItem('home-scroll') || 0)
    sessionStorage.removeItem('home-scroll')
    ScrollTrigger.refresh()
    if (!y && window.matchMedia(WIDE).matches) setTab('home')
    window.scrollTo(0, y)
  }, [])

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(WIDE, () => {
      gsap.utils.toArray('.say').forEach(s => ScrollTrigger.create({
        trigger: s, start: 'top 55%', end: 'bottom 55%',
        onToggle: self => { if (self.isActive && Date.now() > hold.current) setTab(s.id) }
      }))
    })
    // Opening: the phone rises and turns to face you, then opens its app.
    mm.add(`${WIDE} and ${MOTION_OK}`, () => {
      if (window.scrollY > 40 || sessionStorage.getItem('home-scroll')) return
      settle(gsap.from('.device', { ease: 'power3.out', y: 260, rotationY: -38, rotationX: 14, transformPerspective: 1400, duration: 1.3, clearProps: 'transform' }))
    })
    // Night at the top of the page, first light by the time you reach contact.
    mm.add(`${WIDE} and ${MOTION_OK}`, () => {
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 } })
        .fromTo('.sky-dawn', { opacity: 0 }, { opacity: 1 }, 0)
        .fromTo('.sky .sun', { y: 240 }, { y: 0 }, 0)
        .to('.sky [data-layer=far]', { y: -26 }, 0)
        .to('.sky [data-layer=near]', { y: -14 }, 0)
    })
  }, { scope: root })

  const go = id => {
    setTab(id)
    if (window.matchMedia(WIDE).matches) {
      hold.current = Date.now() + 1100
      document.getElementById(id).scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })
    } else window.scrollTo(0, 0)
  }

  return (
    <main id="main" tabIndex={-1} className="stage" ref={root}>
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
          <p className="big">{delivered} mobile and web apps delivered</p>
          <ul className="grid" aria-label="Open a project">
            {projects.map(p => <li key={p.slug}><AppLink project={p} title={p.name}><img src={p.icon} width="120" height="120" alt={p.name} loading="lazy" /></AppLink></li>)}
          </ul>
        </section>
        <section className="say" id="skills">
          <p className="big">React Native first</p>
          {still ? <p className="more">{take}</p>
            : <ScrollReveal baseRotation={0} baseOpacity={0.25} enableBlur={false} containerClassName="more" wordAnimationEnd="bottom 60%">{take}</ScrollReveal>}
        </section>
        <section className="say" id="experience">
          <p className="big">Making apps since 2016</p>
          <p className="more">I started in Palakkad with Ionic, moved to React Native in Kochi, studied AI in Warsaw, worked in Hyderabad, and now build apps as a freelancer.</p>
        </section>
        <section className="say" id="contact">
          <p className="big">Have an app in mind?</p>
          <p className="more"><a href={`mailto:${profile.email}`}>{profile.email}</a><br /><a href={profile.tel}>{profile.phone}</a></p>
        </section>
      </div>
      <div className="hold"><Device><PortfolioApp tab={tab} go={go} /></Device></div>
    </main>
  )
}
