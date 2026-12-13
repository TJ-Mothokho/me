import { groupBy } from '../lib'
import type { Skill } from '../types'

export function Skills({ items }: { items: Skill[] }) {
  return (
    <dl className="skills">
      {groupBy(items, (s) => s.category).map(([category, skills]) => (
        <div key={category} className="skill-group">
          <dt>{category}</dt>
          <dd>{skills.map((s) => s.name).join(', ')}</dd>
        </div>
      ))}
    </dl>
  )
}
