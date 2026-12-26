import { useEffect, useState, type ReactNode } from 'react'

const clock = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

/* A phone body on wide screens. On real phones the frame disappears and the
   content simply is the screen. */
export default function Device({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [time, setTime] = useState(clock)
  useEffect(() => {
    const t = setInterval(() => setTime(clock()), 15000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className={`device ${className}`}>
      <div className="glass">
        <div className="status" aria-hidden="true">
          <span>{time}</span>
          <i className="cam" />
          <svg width="66" height="14" viewBox="0 0 66 14" fill="currentColor">
            <path d="M0 10h3v4H0zM5 7h3v7H5zM10 4h3v10h-3zM15 0h3v14h-3z" />
            <path d="M31 14l-2.600-3.200a4.200 4.200 0 0 1 5.200 0zM26.300 8.300a7.500 7.500 0 0 1 9.400 0l1.700-2.100a10.200 10.200 0 0 0-12.800 0zM23.500 4.700a12 12 0 0 1 15 0L40 2.700a14.500 14.500 0 0 0-18 0z" />
            <rect x="44" y="1" width="19" height="12" rx="3.500" /><rect x="64" y="5" width="2" height="4" rx="1" />
          </svg>
        </div>
        {children}
      </div>
    </div>
  )
}
