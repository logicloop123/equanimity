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

export const moodTags = [
  'Calm', 'Peaceful', 'Grateful', 'Hopeful', 'Content', 'Joyful', 'Proud', 'Inspired', 'Determined', 'Relieved', 'Nostalgic', 'Reflective',
  'Tired', 'Restless', 'Confused', 'Lonely', 'Anxious', 'Overwhelmed', 'Sad', 'Frustrated', 'Angry', 'Guilty', 'Insecure', 'Disappointed',
] as const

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

const sortEntries = (list: Entry[]) => [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
const notify = (detail = 'quiet-page:entries') => window.dispatchEvent(new CustomEvent('equanimity:store', { detail }))

function loadPlain(): Entry[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Entry[]) : []
  } catch {
    return []
  }
}

/** Entries, newest first. While the journal is locked this returns nothing. */
export function loadEntries(): Entry[] {
  if (isProtected()) return unlocked ? sortEntries(unlocked) : []
  return sortEntries(loadPlain())
}

export function saveEntries(entries: Entry[]) {
  if (isProtected()) {
    if (!vaultKey) return // locked: never overwrite the encrypted journal
    unlocked = entries
    void writeVault(entries)
  } else {
    localStorage.setItem(KEY, JSON.stringify(entries))
  }
  notify()
}

/* ───────────── Passcode lock (optional) ─────────────
 * When switched on, entries are encrypted in this browser with AES-GCM (256-bit),
 * using a key derived from the passcode with PBKDF2 (SHA-256, 310,000 rounds).
 * The passcode itself is never stored, so it cannot be recovered if forgotten.
 * Decrypted pages are kept only in memory, and are forgotten on reload, on "Lock",
 * or after the tab has been in the background for 5 minutes.
 */
const VAULT = 'equanimity:quiet-page:vault'
interface Vault { v: 1; salt: string; iv: string; data: string }
let vaultKey: CryptoKey | null = null
let unlocked: Entry[] | null = null
let writing: Promise<void> = Promise.resolve()

function b64(b: ArrayBuffer | Uint8Array) {
  const bytes = b instanceof Uint8Array ? b : new Uint8Array(b)
  let s = ''
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(s)
}
function unb64(s: string): Uint8Array<ArrayBuffer> {
  const bin = atob(s)
  const out = new Uint8Array(new ArrayBuffer(bin.length))
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

export const isProtected = () => localStorage.getItem(VAULT) !== null
export const isLocked = () => isProtected() && !vaultKey

async function deriveKey(passcode: string, salt: Uint8Array<ArrayBuffer>) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(passcode), 'PBKDF2', false, ['deriveKey'])
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 310_000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
}

function readVault(): Vault | null {
  try { return JSON.parse(localStorage.getItem(VAULT) ?? 'null') } catch { return null }
}

function writeVault(entries: Entry[], key = vaultKey, salt?: string) {
  const write = writing.then(async () => {
    if (!key) return
    const iv = crypto.getRandomValues(new Uint8Array(12))
    const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(entries)))
    const vault: Vault = { v: 1, salt: salt ?? readVault()!.salt, iv: b64(iv), data: b64(data) }
    localStorage.setItem(VAULT, JSON.stringify(vault))
  })
  writing = write.catch(() => {}) // one failed write must never block later ones
  return write
}

async function openVault(passcode: string): Promise<{ key: CryptoKey; entries: Entry[] } | null> {
  const v = readVault()
  if (!v) return null
  try {
    const key = await deriveKey(passcode, unb64(v.salt))
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(v.iv) }, key, unb64(v.data))
    return { key, entries: JSON.parse(new TextDecoder().decode(plain)) }
  } catch {
    return null // wrong passcode
  }
}

/** Switch the lock on: encrypt every existing page, then remove the unencrypted copy. */
export async function enableLock(passcode: string) {
  const entries = loadPlain()
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const key = await deriveKey(passcode, salt)
  try {
    await writeVault(entries, key, b64(salt))
    // Prove the encrypted copy opens before removing the readable one.
    if (!(await openVault(passcode))) throw new Error('verify')
  } catch {
    localStorage.removeItem(VAULT)
    return false
  }
  vaultKey = key
  unlocked = entries
  localStorage.removeItem(KEY)
  notify('quiet-page:lock')
  return true
}

export async function unlock(passcode: string) {
  const r = await openVault(passcode)
  if (!r) return false
  vaultKey = r.key
  unlocked = r.entries
  notify('quiet-page:lock')
  return true
}

export function lockNow() {
  if (!isProtected()) return
  vaultKey = null
  unlocked = null
  notify('quiet-page:lock')
}

/** Switch the lock off (needs the passcode): pages are stored unencrypted again. */
export async function disableLock(passcode: string) {
  await writing // let any save in progress finish first
  const r = await openVault(passcode)
  if (!r) return false
  localStorage.setItem(KEY, JSON.stringify(r.entries))
  localStorage.removeItem(VAULT)
  vaultKey = null
  unlocked = null
  notify('quiet-page:lock')
  return true
}

export async function changePasscode(oldCode: string, newCode: string) {
  await writing
  const r = await openVault(oldCode)
  if (!r) return false
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const key = await deriveKey(newCode, salt)
  await writeVault(r.entries, key, b64(salt))
  vaultKey = key
  unlocked = r.entries
  notify('quiet-page:lock')
  return true
}

// Lock automatically after the tab has been in the background for 5 minutes.
if (typeof document !== 'undefined') {
  let hiddenAt = 0
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hiddenAt = Date.now()
    else if (hiddenAt && Date.now() - hiddenAt > 5 * 60_000) lockNow()
  })
  // Another tab changed the journal: pick up its pages, so neither tab overwrites the other.
  window.addEventListener('storage', async (e) => {
    if (e.key !== VAULT || !vaultKey) return
    const v = readVault()
    const key = vaultKey
    try {
      if (!v) throw new Error('lock removed')
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(v.iv) }, key, unb64(v.data))
      if (vaultKey === key) unlocked = JSON.parse(new TextDecoder().decode(plain))
    } catch {
      vaultKey = null // passcode changed or removed elsewhere
      unlocked = null
    }
    notify('quiet-page:lock')
  })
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

/** Erase every page — including an encrypted journal whose passcode was forgotten. */
export function clearAllEntries() {
  localStorage.removeItem(KEY)
  localStorage.removeItem(VAULT)
  vaultKey = null
  unlocked = null
  notify('quiet-page:lock')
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
