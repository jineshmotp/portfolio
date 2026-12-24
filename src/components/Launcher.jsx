import { forwardRef } from 'react'
import Icon from './Icon.jsx'
import Landscape from './Landscape.jsx'
import { AppLink } from './Launch.jsx'
import { projects } from '../data/projects.js'
import { profile } from '../data/profile.js'

/* The phone's home screen: every project as its real icon, on a Palakkad
   wallpaper, with contact in the dock. */
const Launcher = forwardRef(function Launcher({ open, onOpen }, ref) {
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
          {[['Call', profile.tel, 'call'], ['WhatsApp', profile.whatsapp, 'chat'], ['Email', `mailto:${profile.email}`, 'mail'], ['Resume', profile.resume, 'down']].map(([n, href, icon]) => (
            <li key={n}><a href={href} aria-label={n} className={`dock-${icon}`}><Icon name={icon} size={26} /></a></li>
          ))}
        </ul>
      </div>
    </div>
  )
})
export default Launcher
