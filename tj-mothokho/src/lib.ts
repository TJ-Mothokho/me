const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatMonth(value: string): string {
  const [year, month] = value.split('-')
  const index = Number(month) - 1
  return MONTHS[index] ? `${MONTHS[index]} ${year}` : year
}

export function formatRange(start: string, end: string | null): string {
  return `${formatMonth(start)} \u2013 ${end ? formatMonth(end) : 'Present'}`
}

export function groupBy<T>(items: T[], key: (item: T) => string): [string, T[]][] {
  const groups = new Map<string, T[]>()
  for (const item of items) {
    const k = key(item)
    groups.set(k, [...(groups.get(k) ?? []), item])
  }
  return [...groups.entries()]
}
