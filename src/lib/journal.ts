/**
 * The Quiet Page — local storage.
 * Entries live ONLY in this browser on this device. Nothing here is ever sent over the network.
 */
export type EntryKind = 'free' | 'morning' | 'evening' | 'control'

export interface Entry {
  id: string
  title: string
  /** plain text — used for search, word counts and export */
  body: string
  /** formatted text (sanitised HTML) for free writing */
  html?: string
  kind?: EntryKind
  mood?: string
  /** answers for guided journals, in prompt order */
  answers?: string[]
  /** Dichotomy of Control journal */
  columns?: { within: string; outside: string; action: string }
  createdAt: string
  updatedAt: string
}

const KEY = 'equanimity:quiet-page:entries'

export const moodTags = ['Calm', 'Grateful', 'Hopeful', 'Content', 'Tired', 'Anxious', 'Sad', 'Frustrated', 'Restless', 'Proud'] as const

export const guided = {
  morning: {
    title: 'Morning Journal',
    intro: 'Prepare the mind before the day begins. Answer any, all or none.',
    prompts: ['What deserves my attention today?', 'What is within my control today?', 'What might challenge my patience?', 'How can I practise one virtue today?', 'What kind of person do I want to be today?'],
  },
  evening: {
    title: 'Evening Review',
    intro: 'Look back honestly and kindly. The aim is learning, not self-punishment.',
    prompts: ['What did I do well today?', 'Where did I act impulsively?', 'Did I treat people fairly?', 'What tested my patience?', 'What will I practise tomorrow?'],
  },
}

export function loadEntries(): Entry[] {
  try {
    const raw = localStorage.getItem(KEY)
    const list = raw ? (JSON.parse(raw) as Entry[]) : []
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  } catch {
    return []
  }
}

export function saveEntries(entries: Entry[]) {
  localStorage.setItem(KEY, JSON.stringify(entries))
  window.dispatchEvent(new CustomEvent('equanimity:store', { detail: 'quiet-page:entries' }))
}

export function newEntry(kind: EntryKind = 'free'): Entry {
  const now = new Date().toISOString()
  return { id: crypto.randomUUID(), title: '', body: '', kind, createdAt: now, updatedAt: now }
}

export function isEmpty(e: Entry) {
  return !e.title.trim() && !e.body.trim()
}

export function upsertEntry(entry: Entry) {
  const list = loadEntries().filter((e) => e.id !== entry.id)
  if (!isEmpty(entry)) list.push(entry)
  saveEntries(list)
}

export function deleteEntry(id: string) {
  saveEntries(loadEntries().filter((e) => e.id !== id))
}

export function clearAllEntries() {
  localStorage.removeItem(KEY)
}

export const kindLabel: Record<EntryKind, string> = { free: 'Free writing', morning: 'Morning', evening: 'Evening review', control: 'Dichotomy of Control' }

/** Build the plain-text body of a guided or control entry. */
export function composeBody(e: Entry): string {
  if (e.kind === 'control' && e.columns) {
    return [`Within my control:\n${e.columns.within}`, `Outside my control:\n${e.columns.outside}`, `One constructive action:\n${e.columns.action}`].filter((s) => s.split('\n')[1].trim()).join('\n\n')
  }
  if ((e.kind === 'morning' || e.kind === 'evening') && e.answers) {
    const prompts = guided[e.kind].prompts
    return prompts.map((p, i) => (e.answers?.[i]?.trim() ? `${p}\n${e.answers[i]}` : '')).filter(Boolean).join('\n\n')
  }
  return e.body
}

export function toMarkdown(list: Entry[]) {
  return list.map((e) => {
    const d = new Date(e.createdAt).toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short' })
    return `## ${e.title || 'Untitled'}\n\n*${d} · ${kindLabel[e.kind ?? 'free']}${e.mood ? ` · ${e.mood}` : ''}*\n\n${e.body}\n`
  }).join('\n---\n\n')
}

export function wordCount(text: string) {
  const t = text.trim()
  return t ? t.split(/\s+/).length : 0
}

/** Keep only simple formatting tags, and strip every attribute. */
const ALLOWED = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'H2', 'H3', 'P', 'DIV', 'BR', 'UL', 'OL', 'LI', 'BLOCKQUOTE'])
export function sanitize(html: string): string {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html')
  const root = doc.body.firstElementChild as HTMLElement
  const walk = (el: Element) => {
    for (const child of Array.from(el.children)) {
      if (!ALLOWED.has(child.tagName)) {
        if (['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED'].includes(child.tagName)) child.remove()
        else { walk(child); child.replaceWith(...Array.from(child.childNodes)) }
        continue
      }
      for (const a of Array.from(child.attributes)) child.removeAttribute(a.name)
      walk(child)
    }
  }
  walk(root)
  return root.innerHTML
}

export function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>')
}

export function countChallengesDone() {
  let n = 0
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith('equanimity:challenge:') && localStorage.getItem(k) === 'done') n++
  }
  return n
}
