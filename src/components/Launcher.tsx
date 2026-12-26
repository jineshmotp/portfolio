import { forwardRef } from 'react'
import Icon, { type IconName } from './Icon.tsx'
import Landscape from './Landscape.tsx'
import { AppLink } from './Launch.tsx'
import { projects } from '../data/projects.ts'
import { profile } from '../data/profile.ts'

const dock: [name: string, href: string, icon: IconName][] = [['Call', profile.tel, 'call'], ['WhatsApp', profile.whatsapp, 'chat'], ['Email', `mailto:${profile.email}`, 'mail'], ['Resume', profile.resume, 'down']]

/* The phone's home screen: every project as its real icon, on a Palakkad
   wallpaper, with contact in the dock. */
const Launcher = forwardRef<HTMLDivElement, { open: boolean; onOpen: () => void }>(function Launcher({ open, onOpen }, ref) {
  return (
    <div className="launcher" ref={ref} inert={!open} data-open={open}>
      <Landscape />
      <div className="launcher-in">
        <ul className="icons" aria-label="My projects">
          <li><button className="me-icon" onClick={onOpen}><i><Icon name="code" size={30} /></i>Jinesh</button></li>
          {projects.map(p => (
            <li key={p.slug}><AppLink project={p}><img src={p.icon} width="60" height="60" alt="" /><span>{p.label || p.name}</span></AppLink></li>
          ))}
        </ul>
        <ul className="dock" aria-label="Contact">
          {dock.map(([n, href, icon]) => (
            <li key={n}><a href={href} aria-label={n} className={`dock-${icon}`}><Icon name={icon} size={26} /></a></li>
          ))}
        </ul>
      </div>
    </div>
  )
})
export default Launcher
