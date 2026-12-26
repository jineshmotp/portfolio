import { useEffect, useRef, useState, type CSSProperties, type UIEvent } from 'react'
import Device from '../components/Device.tsx'
import Laptop from '../components/Laptop.tsx'
import Icon from '../components/Icon.tsx'
import { AppLink, BackLink } from '../components/Launch.tsx'
import { projects, type Project as ProjectData } from '../data/projects.ts'
import { profile } from '../data/profile.ts'
import { gsap, useGSAP, MOTION_OK, reduced, settle } from '../lib.ts'

export default function Project({ project: p }: { project: ProjectData }) {
  const root = useRef<HTMLElement>(null)
  const reel = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [said, setSaid] = useState('')
  const next = projects[(projects.indexOf(p) + 1) % projects.length]

  // The phone takes the shape of the real screenshots, so nothing is cropped.
  const first = p.shots[0]
  const dw = first ? Math.max(310, Math.min(400, first.w + 60)) : 400
  const dh = first ? Math.round((dw - 26) * first.h / first.w + 26) : 850

  useEffect(() => {
    document.title = `${p.name}, built by ${profile.name}`
    window.scrollTo(0, 0)
  }, [p])

  useGSAP(() => {
    if (!p.shots.length) return
    gsap.matchMedia().add(MOTION_OK, () => {
      if (!p.phone) return void settle(gsap.from('.lid', { rotationX: -78, transformPerspective: 1600, transformOrigin: '50% 100%', duration: 0.9, ease: 'power3.out', clearProps: 'transform' }))
      settle(gsap.from('.shots > li', { y: 60, duration: 0.7, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' }))
    })
  }, { scope: root })

  const turn = (n: number) => reel.current!.scrollTo({ left: (at + n) * reel.current!.clientWidth, behavior: reduced() ? 'auto' : 'smooth' })

  // The phone's own share sheet where there is one, otherwise copy the address.
  const share = async () => {
    const url = location.origin + location.pathname
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) return await navigator.share({ title: document.title, url })
      await navigator.clipboard.writeText(url)
      setSaid('Link copied')
    } catch (e) {
      if (!(e instanceof Error && e.name === 'AbortError')) setSaid(url)
    }
  }

  const shots = (
    <ul className="shots">
      {p.shots.map((s, n) => <li key={s.src}><img src={s.src} width={s.w} height={s.h} alt={`${p.name}, screen ${n + 1}`} /></li>)}
    </ul>
  )
  const follow = (e: UIEvent<HTMLDivElement>) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))
  const turner = p.shots.length > 1 && (
    <div className="turn">
      <button aria-label="Previous screen" disabled={at === 0} onClick={() => turn(-1)}><Icon name="back" size={22} /></button>
      <span>{at + 1} of {p.shots.length}</span>
      <button aria-label="Next screen" disabled={at === p.shots.length - 1} onClick={() => turn(1)}><Icon name="next" size={22} /></button>
    </div>
  )
  return (
    <main id="main" tabIndex={-1} className={`project ${p.phone ? '' : 'is-web'}`} ref={root} style={{ '--c': p.color, '--dw': `${dw}px`, '--dh': `${dh}px` } as CSSProperties}>
      <div className="p-text">
        <BackLink project={p}><Icon name="back" size={20} />Back</BackLink>
        <img className="p-icon" src={p.icon} width="96" height="96" alt="" />
        <h1>{p.name}</h1>
        <p className="p-line">{p.line}</p>
        {p.shots.length > 0 && !p.phone && (
          <div className="p-lap">
            <Laptop title={p.name}><div className="reel" ref={reel} tabIndex={0} role="group" aria-label={`Screens from ${p.name}`} onScroll={follow}>{shots}</div></Laptop>
            {turner}
          </div>
        )}
        {p.shots.length > 0 && p.phone && <div className="p-shots" tabIndex={0} role="group" aria-label={`Screens from ${p.name}`}>{shots}</div>}
        <p className="p-about">{p.about}</p>
        <h2>What I did</h2>
        <ul className="did">{p.did.map(d => <li key={d}>{d}</li>)}</ul>
        <h2>Built with</h2>
        <ul className="chips">{p.stack.map(t => <li key={t}>{t}</li>)}</ul>
        {p.client && (
          <dl className="facts">
            <div><dt>Client</dt><dd>{p.client}</dd></div>
            <div><dt>Status</dt><dd>{p.status}</dd></div>
          </dl>
        )}
        <div className="p-share"><button className="btn btn-line" onClick={share}><Icon name="share" size={18} />Share this project</button><span role="status">{said}</span></div>
        <AppLink project={next} className="card reach next"><img src={next.icon} width="56" height="56" alt="" /><span><b>{next.name}</b>Next project</span></AppLink>
      </div>
      {p.phone && (
        <div className="hold p-hold">
          <Device className="device-shots">{p.shots.length ? <div className="reel" ref={reel} tabIndex={0} role="group" aria-label={`Screens from ${p.name}`} onScroll={follow}>{shots}</div> : <div className="boot"><img src={p.icon} width="130" height="130" alt="" /></div>}</Device>
          {turner}
        </div>
      )}
    </main>
  )
}
