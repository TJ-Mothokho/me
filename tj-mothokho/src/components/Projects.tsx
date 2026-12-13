import { formatRange } from '../lib'
import type { Project } from '../types'
import { Tags } from './Tags'

export function Projects({ items }: { items: Project[] }) {
  return (
    <ul className="entries">
      {items.map((p) => (
        <li key={p.id} className="entry">
          <div className="entry-head">
            <h3>{p.name}</h3>
            {p.dates && <span className="when">{formatRange(p.dates.start, p.dates.end)}</span>}
          </div>
          <p>{p.summary}</p>
          {p.details && <p className="muted">{p.details}</p>}
          <Tags items={p.technologies} />
          {p.links.length > 0 && (
            <p className="entry-links">
              {p.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              ))}
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}
