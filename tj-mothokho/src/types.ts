export type FigureName = 'hub' | 'branches' | 'stack' | 'padlock'

export interface Link {
  label: string
  url: string
}

export interface Profile {
  name: string
  headline: string
  location: string
  status: string
  summary: string[]
  image: { src: string; alt: string }
  links: (Link & { id: string })[]
}

export interface SectionConfig {
  id: 'projects' | 'experience' | 'education' | 'certifications' | 'skills'
  title: string
  figure: FigureName | null
  enabled: boolean
}

export type Block =
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; src: string; alt: string; caption?: string }

export interface Project {
  id: string
  name: string
  summary: string
  details?: string
  image: { src: string; alt: string } | null
  article: Block[]
  technologies: string[]
  dates: { start: string; end: string | null } | null
  links: Link[]
}

export interface Experience {
  id: string
  role: string
  organisation: string
  type: string
  location?: string
  start: string
  end: string | null
  summary?: string
  highlights: string[]
  technologies: string[]
  links?: Link[]
}

export interface Education {
  id: string
  institution: string
  qualification: string
  field?: string
  start: string
  end: string | null
  grade?: string
  distinctions?: string[]
  awards?: string[]
  notes?: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  issued: string
  expires: string | null
  credentialId?: string
  url?: string
}

export interface Skill {
  id: string
  name: string
  category: string
}

export interface Portfolio {
  meta: { schemaVersion: number; source: string; dateFormat: string }
  profile: Profile
  sections: SectionConfig[]
  projects: Project[]
  experience: Experience[]
  education: Education[]
  certifications: Certification[]
  skills: Skill[]
}
