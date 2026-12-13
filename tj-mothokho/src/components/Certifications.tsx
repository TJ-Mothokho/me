import { formatMonth } from '../lib'
import type { Certification } from '../types'

export function Certifications({ items }: { items: Certification[] }) {
  return (
    <ul className="entries">
      {items.map((c) => (
        <li key={c.id} className="entry">
          <div className="entry-head">
            <h3>{c.name}</h3>
            <span className="when">{formatMonth(c.issued)}</span>
          </div>
          <p className="org">
            {c.issuer}
            {c.expires ? ` \u00b7 Expires ${formatMonth(c.expires)}` : ''}
          </p>
          {c.credentialId && <p className="muted mono">Credential ID {c.credentialId}</p>}
          {c.url && (
            <p className="entry-links">
              <a href={c.url} target="_blank" rel="noreferrer">
                Verify credential
              </a>
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}
