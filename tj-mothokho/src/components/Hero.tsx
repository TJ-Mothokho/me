import type { Profile } from '../types'

export function Hero({ profile }: { profile: Profile }) {
  return (
    <header className="hero">
      <div className="hero-text">
        <h1>{profile.name}</h1>
        <p className="headline">{profile.headline}</p>
        <div className="summary">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="status">{profile.status}</p>
        <ul className="links">
          {profile.links.map((l) => (
            <li key={l.id}>
              <a href={l.url} target={l.url.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="portrait">
        <img src={profile.image.src} alt={profile.image.alt} width="400" height="500" />
      </div>
    </header>
  )
}
