import { formatRange } from '../lib'
import { projectHref } from '../router'
import type { Project } from '../types'
import { Tags } from './Tags'

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <a className="card" href={projectHref(p.id)}>
      {p.image && <img className="card-image" src={p.image.src} alt={p.image.alt} loading="lazy" />}
      <span className="entry-head">
        <h3>{p.name}</h3>
        {p.dates && <span className="when">{formatRange(p.dates.start, p.dates.end)}</span>}
      </span>
      <span className="card-summary">{p.summary}</span>
      <Tags items={p.technologies} />
      <span className="card-more">
        Read the write-up <span aria-hidden="true">&rarr;</span>
      </span>
    </a>
  )
}

export function Projects({ items }: { items: Project[] }) {
  return (
    <ul className="entries">
      {items.map((p) => (
        <li key={p.id}>
          <ProjectCard project={p} />
        </li>
      ))}
    </ul>
  )
}
