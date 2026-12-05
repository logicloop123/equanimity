/** Day number since a fixed date, in the visitor's local time — the same for everyone on a given day. */
export function dayIndex(date = new Date()) {
  const start = Date.UTC(2026, 0, 1)
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  return Math.floor((today - start) / 86_400_000)
}

/** Pick today's item from a list; rotates once a day. */
export function pickForToday<T>(items: T[], offset = 0, date = new Date()): T {
  const i = (((dayIndex(date) + offset) % items.length) + items.length) % items.length
  return items[i]
}

export function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function formatLongDate(date = new Date()) {
  return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}
