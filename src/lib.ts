import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })

/* Browsers may send few or no frames (page in the background, a very busy
   phone). Then an animation would stop halfway and leave things hidden, so a
   clock ends it: whatever happens, the page settles on its real content. */
export function settle<T extends gsap.core.Tween | gsap.core.Timeline>(tween: T): T {
  const late = setTimeout(() => tween.progress(1), (tween.delay() + tween.totalDuration() + 0.5) * 1000)
  const done = tween.vars.onComplete
  tween.eventCallback('onComplete', () => { clearTimeout(late); done?.() })
  tween.eventCallback('onInterrupt', () => clearTimeout(late))
  return tween
}

// False while the browser sends almost no frames (three a second or fewer).
export function useFrames() {
  const [ok, setOk] = useState(true)
  useEffect(() => {
    let frames = 0
    let id = requestAnimationFrame(function tick() { frames++; id = requestAnimationFrame(tick) })
    const check = setInterval(() => { setOk(frames > 3); frames = 0 }, 1000)
    return () => { cancelAnimationFrame(id); clearInterval(check) }
  }, [])
  return ok
}

export { gsap, useGSAP, ScrollTrigger }
