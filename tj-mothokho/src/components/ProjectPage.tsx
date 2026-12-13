import { formatRange } from '../lib'
import type { Block, Project } from '../types'
import { ProjectCard } from './Projects'
import { Tags } from './Tags'

function renderBlock(block: Block, index: number) {
  switch (block.type) {
    case 'heading':
      return <h2 key={index}>{block.text}</h2>
    case 'text':
      return <p key={index}>{block.text}</p>
    case 'list':
      return (
        <ul key={index} className="bullets">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'image':
      return (
        <figure key={index}>
          <img src={block.src} alt={block.alt} loading="lazy" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
  }
}

export function ProjectPage({ project, next }: { project: Project; next: Project | null }) {
  return (
    <article className="post">
      <a className="back" href="#projects">
        <span aria-hidden="true">&larr;</span> All projects
      </a>
      <h1>{project.name}</h1>
      <p className="post-summary">{project.summary}</p>
      {project.dates && <p className="when">{formatRange(project.dates.start, project.dates.end)}</p>}
      <Tags items={project.technologies} />
      {project.links.length > 0 && (
        <p className="post-links">
          {project.links.map((l) => (
            <a key={l.url} className="button" href={l.url} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </p>
      )}
      {project.details && <p className="muted">{project.details}</p>}
      {project.image && <img className="post-cover" src={project.image.src} alt={project.image.alt} />}
      <div className="post-body">{project.article.map(renderBlock)}</div>
      {next && (
        <aside className="more" aria-labelledby="more-title">
          <h2 id="more-title">More projects</h2>
          <ProjectCard project={next} />
          <a className="back" href="#projects">
            View all projects <span aria-hidden="true">&rarr;</span>
          </a>
        </aside>
      )}
    </article>
  )
}
