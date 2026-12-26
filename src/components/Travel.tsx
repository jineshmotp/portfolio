import { forwardRef, useImperativeHandle, useRef, type ReactNode } from 'react'
import { AppLink } from './Launch.tsx'
import Laptop from './Laptop.tsx'
import { projects } from '../data/projects.ts'
import { at } from '../data/site.ts'
import { gsap, useGSAP, ScrollTrigger } from '../lib.ts'
import type { TabId } from '../types.ts'

export interface TravelHandle { jump: (y: number) => boolean }
interface TravelProps { still: boolean; onTab: (id: TabId) => void; children: ReactNode }

// Where things sit on the page, measured again on every resize.
type Places = Record<'v' | 'a' | 'o' | 'k' | 'w' | 'e' | 'c' | 'left' | 'mid' | 'h' | 'r', number>
// Everything the phone does at one point of the page.
type Pose = Record<'x' | 'scale' | 'rot' | 'ring' | 'spin' | 'lap' | 'site' | 'skills' | 'work' | 'me', number>

const shown = projects.filter(p => p.phone && p.shots[0])
const sites = projects.filter(p => !p.phone && p.shots[0])
const SMALL = 0.62
const clamp = gsap.utils.clamp(0, 1)
const part = (y: number, a: number, b: number) => clamp((y - a) / (b - a))
const soft = (t: number) => t * t * (3 - 2 * t)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/* The phone carries the page. It turns once between statements and shows the next
   tab when it comes round, stands in the middle while real app screens circle it,
   turns into a laptop for the websites, comes back as a phone, changes sides for the skills, and lets the portrait step out at the end. */
const Travel = forwardRef<TravelHandle, TravelProps>(function Travel({ still, onTab, children }, ref) {
  const root = useRef<HTMLDivElement>(null)
  const api = useRef<{ jump: TravelHandle['jump'] | null }>({ jump: null })
  useImperativeHandle(ref, () => ({ jump: y => api.current.jump?.(y) ?? false }))

  useGSAP(() => {
    if (still) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1000px)', () => {
      const box = root.current!
      const find = <E extends HTMLElement>(q: string) => box.querySelector<E>(q)!
      const turner = find('.turner')
      const side = find('.side')
      const cards = [...box.querySelectorAll<HTMLElement>('.ring li')]
      const track = find('.lap-track')
      const title = find('.web .lap-bar span')
      const name = find('.ring-name')
      const me = box.parentElement!.querySelector('.me-big')
      const now = { y: window.scrollY }
      let g: Places
      let pose: Pose
      let jumping: gsap.core.Tween | null = null
      let front = ''

      const measure = () => {
        const top = (el: Element) => el.getBoundingClientRect().top + window.scrollY
        const $ = (id: string) => top(document.getElementById(id)!)
        const hold = box.parentElement!
        const says = document.querySelector<HTMLElement>('.says')!
        g = {
          v: innerHeight, a: $('projects'), o: top(document.querySelector('.orbit')!), k: $('skills'), w: top(document.querySelector('.orbit')!) + 1.25 * innerHeight, e: $('experience'), c: $('contact'),
          left: says.offsetLeft - hold.offsetLeft, mid: (says.offsetLeft - hold.offsetLeft) / 2,
          h: box.offsetHeight, r: Math.min(560, document.documentElement.clientWidth * 0.37) / SMALL
        }
      }
      const poseAt = (y: number): Pose => {
        const { v, a, o, w, k, e, c, left, mid } = g
        const out = soft(part(y, o - 0.55 * v, o))
        const over = soft(part(y, k - 0.9 * v, k - 0.2 * v))
        const back = soft(part(y, e - 0.9 * v, e - 0.2 * v))
        let rot = 0
        for (const b of [a, w + 0.6 * v, k, e, c]) {
          const t = part(y, b - 0.9 * v, b - 0.2 * v)
          if (t > 0 && t < 1) { rot = soft(t) * 180; if (rot > 90) rot -= 180 }
        }
        return {
          x: mix(mix(mix(0, mid, out), left, over), 0, back),
          scale: mix(mix(1, SMALL, out), 1, over),
          rot,
          ring: soft(part(y, o - 0.3 * v, o + 0.15 * v)) * (1 - soft(part(y, w - 0.55 * v, w - 0.2 * v))),
          spin: part(y, o - 0.3 * v, w - 0.2 * v),
          lap: y >= w + 0.05 * v && y < k - 0.55 * v ? 1 : 0,
          site: part(y, w + 0.4 * v, k - 0.9 * v) * sites.length,
          // Statements step aside while the phone crosses the page.
          skills: 1 - part(y, e - 0.92 * v, e - 0.74 * v),
          work: part(y, e - 0.52 * v, e - 0.3 * v),
          me: soft(part(y, c - 0.5 * v, c - 0.08 * v))
        }
      }
      const tabAt = (y: number): TabId => (['contact', 'experience', 'skills', 'projects'] as const).find((_, i) => y >= [g.c, g.e, g.k, g.a][i] - 0.55 * g.v) || 'home'

      const draw = (p: Pose) => {
        pose = p
        gsap.set(box, { x: p.x, scale: p.scale })
        gsap.set(turner, { rotationY: p.rot, transformPerspective: p.lap > 0.5 ? 3200 : 1500 })
        side.style.opacity = String(part(Math.abs(p.rot), 76, 86))
        const w = g.h * 0.29
        let best = -2
        let first = 0
        cards.forEach((li, i) => {
          const t = (i / cards.length - p.spin) * Math.PI * 2
          const z = Math.cos(t)
          if (z > best) { best = z; first = i }
          li.style.visibility = p.ring > 0.01 ? 'visible' : 'hidden'
          if (p.ring <= 0.01) return
          li.style.width = `${w}px`
          li.style.zIndex = z > 0 && p.ring > 0.45 ? '3' : '0'
          li.style.opacity = String(Math.min(1, p.ring * 1.6))
          li.style.filter = `brightness(${(0.72 + 0.28 * z).toFixed(3)})`
          li.style.transform = `translate(-50%, -50%) translate(${(Math.sin(t) * g.r * p.ring).toFixed(1)}px, ${(z * g.h * 0.12 * p.ring).toFixed(1)}px) perspective(1200px) rotateY(${(Math.sin(t) * 48).toFixed(1)}deg) scale(${((1 + z * 0.26) * mix(0.35, 1, p.ring)).toFixed(3)})`
        })
        box.classList.toggle('ring-on', p.ring > 0.8)
        const says = Math.max(part(p.ring, 0.75, 1), p.lap > 0.5 ? 1 - part(Math.abs(p.rot), 5, 50) : 0)
        name.style.display = says > 0.01 ? 'block' : 'none'
        name.style.opacity = String(says)
        // Each website stays a while, then the next one slides in.
        const lap = p.lap > 0.5
        const n = Math.min(sites.length - 1, Math.floor(p.site))
        const slide = n < sites.length - 1 ? n + soft(part(p.site - n, 0.62, 1)) : n
        box.classList.toggle('is-laptop', lap)
        track.style.transform = `translateX(${-slide * 100}%)`
        const at = lap ? sites[Math.round(slide)] : shown[first]
        if (at.slug !== front) {
          front = at.slug
          name.firstChild!.textContent = at.name
          name.lastChild!.textContent = at.line
          title.textContent = lap ? at.name : ''
        }
        document.getElementById('skills')!.style.opacity = String(p.skills)
        document.getElementById('experience')!.style.opacity = String(p.work)
        gsap.set(me, { xPercent: mix(62, 0, p.me), scale: mix(0.42, 1, p.me), autoAlpha: part(p.me, 0.02, 0.2) })
      }
      const update = () => {
        if (jumping) return
        onTab(tabAt(now.y))
        draw(poseAt(now.y))
      }

      measure()
      update()
      const st = ScrollTrigger.create({
        trigger: '.stage', start: 'top top', end: 'bottom bottom',
        onUpdate: self => gsap.to(now, { y: self.scroll(), duration: 0.35, ease: 'power2.out', overwrite: true, onUpdate: update }),
        onRefresh: self => { measure(); gsap.killTweensOf(now); now.y = self.scroll(); update() }
      })

      // A tapped tab goes straight there instead of playing everything between.
      api.current.jump = y => {
        jumping?.kill()
        const from = { ...pose }
        const to = poseAt(y)
        const t = { k: 0 }
        const says = document.querySelector('.says')
        gsap.killTweensOf(now)
        jumping = gsap.to(t, {
          k: 1, duration: 0.7, ease: 'power3.inOut',
          onUpdate: () => {
            const p = { ...to }
            for (const n of Object.keys(to) as (keyof Pose)[]) p[n] = mix(from[n], to[n], t.k)
            if (from.lap !== to.lap) p.rot = t.k * 180 - (t.k > 0.5 ? 180 : 0)
            draw(p)
          },
          onComplete: () => { gsap.killTweensOf(now); jumping = null; now.y = window.scrollY; update() }
        })
        gsap.fromTo(says, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.1, ease: 'power1.out', clearProps: 'opacity' })
        window.scrollTo({ top: y, behavior: 'instant' })
        return true
      }
      return () => {
        api.current.jump = null
        jumping?.kill()
        gsap.killTweensOf(now)
        st.kill()
        gsap.set([box, turner, me], { clearProps: 'all' })
        gsap.killTweensOf('.says')
        gsap.set('.say, .says', { clearProps: 'opacity' })
        cards.forEach(li => li.removeAttribute('style'))
        box.classList.remove('ring-on', 'is-laptop')
      }
    })
  }, { dependencies: [still], revertOnUpdate: true })

  return (
    <div className="hold">
      <img className="me-big" src={at('img/me/cutout.webp')} width="760" height="1062" alt="" />
      <div className="travel" ref={root}>
        <div className="turner"><i className="side" />{children}
          <div className="web" aria-hidden="true">
            <Laptop><ul className="lap-track">{sites.map(p => <li key={p.slug}><AppLink project={p} tabIndex={-1}><img src={p.shots[0].src} width={p.shots[0].w} height={p.shots[0].h} alt="" draggable="false" /></AppLink></li>)}</ul></Laptop>
          </div>
        </div>
        <ul className="ring" aria-hidden="true">
          {shown.map(p => <li key={p.slug}><AppLink project={p} tabIndex={-1}><img src={p.shots[0].src} width={p.shots[0].w} height={p.shots[0].h} alt="" draggable="false" /></AppLink></li>)}
        </ul>
        <p className="ring-name" aria-hidden="true"><b /><span /></p>
      </div>
    </div>
  )
})
export default Travel
