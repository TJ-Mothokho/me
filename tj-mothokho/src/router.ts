import { useEffect, useState } from 'react'

const PREFIX = '#/projects/'

export function projectHref(id: string): string {
  return `${PREFIX}${id}`
}

/** Returns the open project's id, or null on the home page. Plain #section hashes stay on the home page. */
export function useProjectRoute(): string | null {
  const read = () => (window.location.hash.startsWith(PREFIX) ? decodeURIComponent(window.location.hash.slice(PREFIX.length)) : null)
  const [route, setRoute] = useState<string | null>(read)

  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
