import { useRef } from 'react'
import { at } from '../data/site.ts'
import { gsap, useGSAP, MOTION_OK, settle } from '../lib.ts'

/* What the JemsOptical model works out, drawn over the real screen. */
export default function FaceMeasure() {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.set('[pathLength]', { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.set('text, .dot', { opacity: 0 })
      const tl = gsap.timeline({ paused: true })
        .to('.m-face', { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' })
        .to('.m-width', { strokeDashoffset: 0, duration: 0.5 })
        .to('.t-width', { opacity: 1, duration: 0.2 })
        .to('.dot', { opacity: 1, duration: 0.2 })
        .to('.m-pd', { strokeDashoffset: 0, duration: 0.5 })
        .to('.t-pd', { opacity: 1, duration: 0.2 })
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { settle(tl.play()); io.disconnect() } }, { threshold: 0.6 })
      io.observe(root.current!)
      return () => io.disconnect()
    })
  }, { scope: root })
  return (
    <div className="measure-pic" ref={root}>
      <img src={at('img/screens/jems-face.webp')} width="796" height="714" alt="JemsOptical frame picker with a cartoon face and the result: detected face shape, round" />
      <svg className="measure" viewBox="0 0 796 714" aria-hidden="true">
        <path className="m-face" pathLength="1" d="M244 250 C244 130 556 130 556 250 C560 400 530 500 400 510 C270 500 240 400 244 250Z" />
        <path className="m-width" pathLength="1" d="M236 330 H564" />
        <text className="t-width" x="584" y="342">Face width</text>
        <circle className="dot" cx="338" cy="263" r="8" /><circle className="dot" cx="458" cy="263" r="8" />
        <path className="m-pd" pathLength="1" d="M338 263 V205 H458 V263" />
        <text className="t-pd" x="226" y="180" textAnchor="end">Pupil distance</text>
      </svg>
    </div>
  )
}
