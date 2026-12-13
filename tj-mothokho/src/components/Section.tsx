import type { ReactNode } from 'react'
import type { SectionConfig } from '../types'
import { Figure } from './Figure'

export function Section({ config, children }: { config: SectionConfig; children: ReactNode }) {
  return (
    <section id={config.id} aria-labelledby={`${config.id}-title`} className="section">
      <div className="section-side">
        <h2 id={`${config.id}-title`}>{config.title}</h2>
        {config.figure && <Figure name={config.figure} />}
      </div>
      <div className="section-body">{children}</div>
    </section>
  )
}
