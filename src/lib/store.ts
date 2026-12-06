/**
 * Personal data saved in this browser only (localStorage).
 * Nothing here is sent anywhere. Keys all start with "equanimity:".
 */
import { useCallback, useEffect, useState } from 'react'

const EVT = 'equanimity:store'

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem('equanimity:' + key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

export function writeLocal<T>(key: string, value: T) {
  localStorage.setItem('equanimity:' + key, JSON.stringify(value))
  window.dispatchEvent(new CustomEvent(EVT, { detail: key }))
}

/** React state that is saved in the browser and kept in sync across components and tabs. */
export function useLocal<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readLocal(key, fallback))
  useEffect(() => {
    const sync = (e: Event) => {
      const k = e instanceof CustomEvent ? e.detail : (e as StorageEvent).key?.replace('equanimity:', '')
      if (!k || k === key) setValue(readLocal(key, fallback))
    }
    window.addEventListener(EVT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVT, sync)
      window.removeEventListener('storage', sync)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === 'function' ? (next as (p: T) => T)(readLocal(key, fallback)) : next
      writeLocal(key, v)
      setValue(v)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )
  return [value, set] as const
}

/* ── Activity log (powers My Journey and achievements) ── */
export interface Activity { type: string; label: string; to?: string; at: string }

export function logActivity(type: string, label: string, to?: string) {
  const list = readLocal<Activity[]>('activity', [])
  list.unshift({ type, label, to, at: new Date().toISOString() })
  writeLocal('activity', list.slice(0, 300))
}

/** Remember recently viewed pages (no duplicates, newest first). */
export function trackView(label: string, to: string) {
  const list = readLocal<{ label: string; to: string; at: string }[]>('recent', []).filter((r) => r.to !== to)
  list.unshift({ label, to, at: new Date().toISOString() })
  writeLocal('recent', list.slice(0, 12))
}

export function toggleInList(key: string, id: string) {
  const list = readLocal<string[]>(key, [])
  const next = list.includes(id) ? list.filter((x) => x !== id) : [id, ...list]
  writeLocal(key, next)
  return next.includes(id)
}

/** Everything Equanimity has stored in this browser, as one object (for export). */
export function exportAll() {
  const out: Record<string, unknown> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith('equanimity:')) out[k] = localStorage.getItem(k)
  }
  return out
}

export function clearAll() {
  const keys: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith('equanimity:')) keys.push(k)
  }
  keys.forEach((k) => localStorage.removeItem(k))
  window.dispatchEvent(new CustomEvent(EVT, { detail: undefined }))
}

export function downloadFile(name: string, content: string | Blob, type = 'application/json') {
  const blob = typeof content === 'string' ? new Blob([content], { type }) : content
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
