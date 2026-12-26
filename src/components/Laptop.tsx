import type { ReactNode } from 'react'

/* A laptop for the websites, the way the phone is for the apps. */
export default function Laptop({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="laptop">
      <div className="lid">
        <div className="lap-screen">
          <div className="lap-bar" aria-hidden="true"><i /><i /><i /><span>{title}</span></div>
          <div className="lap-page">{children}</div>
        </div>
      </div>
      <div className="lap-base" aria-hidden="true" />
    </div>
  )
}
