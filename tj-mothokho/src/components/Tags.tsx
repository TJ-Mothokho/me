export function Tags({ items }: { items: string[] }) {
  if (items.length === 0) return null
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
