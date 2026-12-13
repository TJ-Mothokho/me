import { formatRange } from '../lib'
import type { Experience as ExperienceItem } from '../types'
import { Tags } from './Tags'

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <ul className="entries">
      {items.map((e) => (
        <li key={e.id} className="entry">
          <div className="entry-head">
            <h3>{e.role}</h3>
            <span className="when">{formatRange(e.start, e.end)}</span>
          </div>
          <p className="org">
            {[e.organisation, e.type, e.location].filter(Boolean).join(' \u00b7 ')}
          </p>
          {e.summary && <p>{e.summary}</p>}
          {e.highlights.length > 0 && (
            <ul className="bullets">
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
          <Tags items={e.technologies} />
          {e.links && e.links.length > 0 && (
            <p className="entry-links">
              {e.links.map((l) => (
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
