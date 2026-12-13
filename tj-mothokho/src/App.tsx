import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Certifications } from './components/Certifications'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { ProjectPage } from './components/ProjectPage'
import { Projects } from './components/Projects'
import { Section } from './components/Section'
import { Skills } from './components/Skills'
import data from './data/portfolio.json'
import { useProjectRoute } from './router'
import type { Portfolio, SectionConfig } from './types'

const portfolio = data as Portfolio

const RENDERERS: Record<SectionConfig['id'], () => ReactNode> = {
  projects: () => <Projects items={portfolio.projects} />,
  experience: () => <Experience items={portfolio.experience} />,
  education: () => <Education items={portfolio.education} />,
  certifications: () => <Certifications items={portfolio.certifications} />,
  skills: () => <Skills items={portfolio.skills} />,
}

export default function App() {
  const sections = portfolio.sections.filter((s) => s.enabled)
  const email = portfolio.profile.links.find((l) => l.id === 'email')
  const projectId = useProjectRoute()
  const projectIndex = portfolio.projects.findIndex((p) => p.id === projectId)
  const project = projectIndex >= 0 ? portfolio.projects[projectIndex] : null
  const next = project && portfolio.projects.length > 1 ? portfolio.projects[(projectIndex + 1) % portfolio.projects.length] : null

  useEffect(() => {
    if (project) {
      window.scrollTo(0, 0)
      return
    }
    const id = window.location.hash.slice(1)
    if (id && !id.startsWith('/')) document.getElementById(id)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [project])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <nav className="nav" aria-label="Sections">
        <span className="nav-name">{portfolio.profile.name}</span>
        <ul>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      <main id="main">
        {project ? (
          <ProjectPage project={project} next={next} />
        ) : (
          <>
            <Hero profile={portfolio.profile} />
            {sections.map((s) => (
              <Section key={s.id} config={s}>
                {RENDERERS[s.id]()}
              </Section>
            ))}
          </>
        )}
      </main>
      <footer className="footer">
        <p>
          {portfolio.profile.location}
          {email && (
            <>
              {' \u00b7 '}
              <a href={email.url}>{email.url.replace('mailto:', '')}</a>
            </>
          )}
        </p>
      </footer>
    </>
  )
}
