import { formatRange } from '../lib'
import type { Education as EducationItem } from '../types'

export function Education({ items }: { items: EducationItem[] }) {
  return (
    <ul className="entries">
      {items.map((e) => (
        <li key={e.id} className="entry">
          <div className="entry-head">
            <h3>{e.qualification}</h3>
            <span className="when">{formatRange(e.start, e.end)}</span>
          </div>
          <p className="org">{[e.institution, e.field].filter(Boolean).join(' \u00b7 ')}</p>
          {(e.grade || e.distinctions?.length) && (
            <p>{[e.grade, ...(e.distinctions ?? [])].filter(Boolean).join(', ')}</p>
          )}
          {e.awards && e.awards.length > 0 && (
            <ul className="bullets">
              {e.awards.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          )}
          {e.notes && <p className="muted">{e.notes}</p>}
        </li>
      ))}
    </ul>
  )
}
