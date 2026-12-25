import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../lib.js'

const HEAD = 0.55 // the drawn end stays this far down the window
const LEFT = -30 // the line runs in the margin beside each statement

/* One line joins the whole page. It leaves a statement, touches the phone at the
   moment the phone opens the next tab, and comes back to the next statement.
   Beside the work history it passes through the places in order. */
export default function Route({ still }) {
  const svg = useRef(null)

  useGSAP(() => {
    const box = svg.current.parentElement
    const [track, path] = svg.current.querySelectorAll('path')
    const [ping, dot] = svg.current.querySelectorAll('circle')
    const stops = [...box.querySelectorAll('.stops li')]
    const pos = { s: 0 }
    let table = []
    let touches = []
    let total = 0
    let max = 1
    let last = 0
    let marks = []

    const build = () => {
      const top = box.getBoundingClientRect().top
      const rel = el => el.getBoundingClientRect()
      const says = [...box.querySelectorAll('.say')]
      const edge = document.querySelector('.stage .device').offsetLeft + document.querySelector('.stage .hold').offsetLeft - box.offsetLeft + 6
      const text = says.map(s => [rel(s.firstElementChild).top - top, rel(s.lastElementChild).bottom - top])
      touches = says.slice(1).map(s => ({ x: edge, y: rel(s).top - top }))
      const bend = (x0, y0, x1, y1) => `C${x0} ${y0 + (y1 - y0) * 0.6} ${x1} ${y1 - (y1 - y0) * 0.6} ${x1} ${y1}`
      let d = `M${LEFT} ${text[0][0] + 12}V${text[0][1]}`
      touches.forEach((t, i) => {
        const [a, b] = text[i + 1]
        d += bend(LEFT, text[i][1], t.x, t.y) + bend(t.x, t.y, LEFT, Math.max(a, t.y + 60)) + `V${b}`
      })
      track.setAttribute('d', d)
      path.setAttribute('d', d)
      total = path.getTotalLength()
      table = Array.from({ length: 401 }, (_, i) => path.getPointAtLength((total * i) / 400).y)
      marks = stops.map(li => rel(li).top - top + 14)
      max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      path.style.strokeDasharray = still ? '' : `${total} ${total}`
      stops.forEach(li => li.classList.toggle('lit', !!still))
      if (!still) draw()
    }

    // The line always runs downwards, so one height has one place on it.
    const draw = () => {
      const p = pos.s
      const end = table[400]
      const y = Math.min(end, p * max + innerHeight * HEAD + Math.max(0, p - 0.85) / 0.15 * innerHeight * 0.4)
      let i = table.findIndex(v => v >= y)
      if (i < 1) i = i === 0 ? 1 : 400
      const at = (total / 400) * (i - 1 + gsap.utils.clamp(0, 1, (y - table[i - 1]) / (table[i] - table[i - 1] || 1)))
      path.style.strokeDashoffset = total - at
      const pt = path.getPointAtLength(at)
      dot.setAttribute('cx', pt.x)
      dot.setAttribute('cy', pt.y)
      stops.forEach((li, n) => li.classList.toggle('lit', pt.y >= marks[n]))
      const hit = touches.find(t => (last < t.y) !== (pt.y < t.y))
      if (hit && last) gsap.fromTo(ping, { attr: { cx: hit.x, cy: hit.y, r: 6 }, opacity: 0.9 }, { attr: { r: 90 }, opacity: 0, duration: 0.8, ease: 'power2.out', overwrite: true })
      last = pt.y
    }

    build()
    ScrollTrigger.addEventListener('refresh', build)
    if (!still) {
      gsap.to(pos, { s: 1, ease: 'none', onUpdate: draw, scrollTrigger: { trigger: '.stage', start: 'top top', end: 'bottom bottom', scrub: 0.25 } })
    }
    return () => ScrollTrigger.removeEventListener('refresh', build)
  }, { dependencies: [still], revertOnUpdate: true })

  return (
    <svg className={`route ${still ? 'route-still' : ''}`} ref={svg} aria-hidden="true">
      <path className="route-track" /><path className="route-line" />
      <circle className="route-ping" cx="0" cy="0" r="0" /><circle className="route-dot" cx="0" cy="0" r="7" />
    </svg>
  )
}
