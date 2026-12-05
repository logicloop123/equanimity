/**
 * The Quiet Page — local storage.
 * Until accounts arrive (Phase 9), entries live ONLY in this browser on this device.
 * Nothing here is ever sent over the network.
 */
export interface Entry {
  id: string
  title: string
  body: string
  createdAt: string
  updatedAt: string
}

const KEY = 'equanimity:quiet-page:entries'

export function loadEntries(): Entry[] {
  try {
    const raw = localStorage.getItem(KEY)
    const list = raw ? (JSON.parse(raw) as Entry[]) : []
    return list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  } catch {
    return []
  }
}

export function saveEntries(entries: Entry[]) {
  localStorage.setItem(KEY, JSON.stringify(entries))
}

export function newEntry(): Entry {
  const now = new Date().toISOString()
  return { id: crypto.randomUUID(), title: '', body: '', createdAt: now, updatedAt: now }
}

export function upsertEntry(entry: Entry) {
  const list = loadEntries().filter((e) => e.id !== entry.id)
  if (entry.title.trim() || entry.body.trim()) list.push(entry)
  saveEntries(list)
}

export function deleteEntry(id: string) {
  saveEntries(loadEntries().filter((e) => e.id !== id))
}

export function clearAllEntries() {
  localStorage.removeItem(KEY)
}

export function exportEntries() {
  const blob = new Blob([JSON.stringify(loadEntries(), null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `the-quiet-page-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function countChallengesDone() {
  let n = 0
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith('equanimity:challenge:') && localStorage.getItem(k) === 'done') n++
  }
  return n
}
