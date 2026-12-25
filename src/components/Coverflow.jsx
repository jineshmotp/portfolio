import { useEffect, useRef } from 'react'
import { AppLink } from './Launch.jsx'
import Laptop from './Laptop.jsx'
import { projects } from '../data/projects.js'
import { reduced } from '../lib.js'

const apps = projects.filter(p => p.phone && p.shots[0])
const sites = projects.filter(p => !p.phone && p.shots[0])

const Frame = ({ web, name, children }) => (web ? <Laptop title={name}>{children}</Laptop> : children)

/* Real app screens in a row you swipe, or websites on laptops. Each one turns to face you as it reaches
   the middle. */
export default function Coverflow({ web }) {
  const row = useRef(null)
  const turn = () => {
    const box = row.current
    if (!box || reduced()) return
    const mid = box.scrollLeft + box.clientWidth / 2
    for (const li of box.children) {
      const d = Math.max(-1.6, Math.min(1.6, (li.offsetLeft + li.offsetWidth / 2 - mid) / li.offsetWidth))
      li.firstChild.style.transform = `perspective(700px) rotateY(${(-d * 32).toFixed(1)}deg) scale(${(1 - Math.abs(d) * 0.13).toFixed(3)})`
    }
  }
  useEffect(() => {
    const box = row.current
    const li = box.children[web ? 0 : 2]
    box.scrollLeft = li.offsetLeft + li.offsetWidth / 2 - box.clientWidth / 2
    turn()
    const ro = new ResizeObserver(turn)
    ro.observe(box)
    return () => ro.disconnect()
  }, [])
  return (
    <ul className={`flow ${web ? 'flow-web' : ''}`} ref={row} onScroll={turn} aria-label={web ? 'Websites' : 'App screens'}>
      {(web ? sites : apps).map(p => <li key={p.slug}><AppLink project={p}><Frame web={web} name={p.name}><img src={p.shots[0].src} width={p.shots[0].w} height={p.shots[0].h} alt="" loading="lazy" draggable="false" /></Frame><span>{p.name}</span></AppLink></li>)}
    </ul>
  )
}
