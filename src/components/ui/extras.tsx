import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, BookmarkCheck, Download, Heart, Moon, Pause, Sun, Volume2, VolumeX, X } from 'lucide-react'
import { getSettings, sfx, subscribe, updateSettings } from '../../lib/sound'
import { canSpeak, speak, stopSpeaking } from '../../lib/speech'
import { logActivity, toggleInList, useLocal } from '../../lib/store'
import { cardSizes, makeCard } from '../../lib/card'
import { quoteById } from '../../content/quotes'
import { philosopherName } from '../../content/philosophers'
import type { Quote } from '../../content/types'

/* ───────────── Sound settings ───────────── */
export function SoundControl() {
  const s = useSyncExternalStore(subscribe, getSettings)
  const [open, setOpen] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const on = s.effects || s.ambient

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    const onDown = (e: MouseEvent) => { if (!panel.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onDown)
    panel.current?.querySelector<HTMLElement>('input')?.focus()
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('mousedown', onDown) }
  }, [open])

  return (
    <div className="relative">
      <button ref={btn} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="sound-panel" aria-label="Sound settings" className="text-parchment transition-colors hover:text-gold">
        {on ? <Volume2 className="h-5 w-5" strokeWidth={1.25} /> : <VolumeX className="h-5 w-5" strokeWidth={1.25} />}
      </button>
      {open && (
        <div ref={panel} id="sound-panel" role="dialog" aria-label="Sound settings" className="absolute right-0 top-10 z-[90] w-72 border border-white/10 bg-charcoal p-6 text-sm shadow-2xl">
          <p className="eyebrow mb-5">Sound</p>
          <label className="flex items-center justify-between gap-4 py-2 text-parchment">
            Interface sounds
            <input type="checkbox" className="h-4 w-4 accent-[var(--color-gold)]" checked={s.effects} onChange={(e) => { updateSettings({ effects: e.target.checked }); if (e.target.checked) setTimeout(() => sfx('chime'), 60) }} />
          </label>
          <label className="block py-2 text-stone">
            <span className="sr-only">Interface sound volume</span>
            <input type="range" min={0} max={1} step={0.05} value={s.fxVolume} disabled={!s.effects} onChange={(e) => updateSettings({ fxVolume: +e.target.value })} className="w-full accent-[var(--color-gold)] disabled:opacity-30" aria-label="Interface sound volume" />
          </label>
          <label className="mt-3 flex items-center justify-between gap-4 py-2 text-parchment">
            Ambient soundscape
            <input type="checkbox" className="h-4 w-4 accent-[var(--color-gold)]" checked={s.ambient} onChange={(e) => updateSettings({ ambient: e.target.checked })} />
          </label>
          <label className="block py-2">
            <span className="sr-only">Ambient volume</span>
            <input type="range" min={0} max={1} step={0.05} value={s.ambVolume} disabled={!s.ambient} onChange={(e) => updateSettings({ ambVolume: +e.target.value })} className="w-full accent-[var(--color-gold)] disabled:opacity-30" aria-label="Ambient volume" />
          </label>
          <p className="mt-4 text-xs leading-relaxed text-ash">Off by default. Ambience softens while you read or write. Your choice is remembered on this device.</p>
        </div>
      )}
    </div>
  )
}

/* ───────────── Theme ───────────── */
export function applyTheme(t: string) {
  document.documentElement.dataset.theme = t
}
export function ThemeToggle() {
  const [theme, setTheme] = useLocal<'dark' | 'light'>('theme', 'dark')
  useEffect(() => applyTheme(theme), [theme])
  return (
    <button type="button" onClick={() => { setTheme(theme === 'dark' ? 'light' : 'dark'); sfx('click') }} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} className="text-parchment transition-colors hover:text-gold">
      {theme === 'dark' ? <Sun className="h-5 w-5" strokeWidth={1.25} /> : <Moon className="h-5 w-5" strokeWidth={1.25} />}
    </button>
  )
}

/* ───────────── Small action buttons ───────────── */
const actionCls = 'inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.2em] text-stone transition-colors hover:text-gold'

export function FavouriteButton({ id, label = 'Favourite' }: { id: string; label?: string }) {
  const [favs] = useLocal<string[]>('favourites', [])
  const on = favs.includes(id)
  return (
    <button type="button" className={actionCls} aria-pressed={on} onClick={() => { const added = toggleInList('favourites', id); sfx(added ? 'success' : 'click'); if (added) logActivity('favourite', 'Saved a quotation') }}>
      <Heart className={`h-3.5 w-3.5 ${on ? 'fill-gold text-gold' : ''}`} /> {on ? 'Saved' : label}
    </button>
  )
}

export function BookmarkButton({ id, label }: { id: string; label: string }) {
  const [marks] = useLocal<string[]>('bookmarks', [])
  const on = marks.includes(id)
  return (
    <button type="button" className={actionCls} aria-pressed={on} onClick={() => { const added = toggleInList('bookmarks', id); sfx(added ? 'success' : 'click'); if (added) logActivity('bookmark', `Bookmarked ${label}`) }}>
      {on ? <BookmarkCheck className="h-3.5 w-3.5 text-gold" /> : <Bookmark className="h-3.5 w-3.5" />} {on ? 'Bookmarked' : 'Bookmark'}
    </button>
  )
}

export function ListenButton({ text }: { text: string }) {
  const [playing, setPlaying] = useState(false)
  useEffect(() => () => stopSpeaking(), [])
  if (!canSpeak()) return null
  return (
    <button type="button" className={actionCls} onClick={() => { if (playing) { stopSpeaking(); setPlaying(false) } else { setPlaying(true); speak(text, () => setPlaying(false)) } }} aria-pressed={playing}>
      {playing ? <Pause className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />} {playing ? 'Stop' : 'Listen'}
    </button>
  )
}

export function CardButton({ text, attribution, name }: { text: string; attribution: string; name: string }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  return (
    <span className="relative inline-block">
      <button type="button" className={actionCls} onClick={() => { setOpen((o) => !o); sfx(open ? 'modalClose' : 'modalOpen') }} aria-expanded={open}>
        <Download className="h-3.5 w-3.5" /> Card
      </button>
      {open && (
        <span className="absolute left-0 top-7 z-30 block w-64 border border-white/10 bg-charcoal p-3 shadow-2xl" role="menu">
          {Object.entries(cardSizes).map(([k, v]) => (
            <button key={k} role="menuitem" type="button" disabled={busy} className="block w-full px-3 py-2 text-left text-sm text-parchment hover:bg-white/5 hover:text-gold disabled:opacity-40"
              onClick={async () => { setBusy(true); await makeCard({ text, attribution, width: v.width, height: v.height, fileName: `equanimity-${name}-${k}.png` }); setBusy(false); setOpen(false); sfx('success') }}>
              {v.label}
            </button>
          ))}
          <button type="button" onClick={() => setOpen(false)} className="absolute right-2 top-2 text-ash hover:text-gold" aria-label="Close"><X className="h-3 w-3" /></button>
        </span>
      )}
    </span>
  )
}

/* ───────────── Quotation block ───────────── */
export function attributionOf(q: Quote) {
  return `${philosopherName(q.philosopher)}, ${q.work} ${q.ref}`
}

export function QuoteBlock({ id, size = 'md', actions = true }: { id: string; size?: 'sm' | 'md' | 'lg'; actions?: boolean }) {
  const q = quoteById(id)
  if (!q) return null
  const text = size === 'lg' ? 'text-3xl md:text-5xl' : size === 'md' ? 'text-2xl md:text-3xl' : 'text-xl'
  return (
    <figure className="border-l border-gold/50 pl-6">
      <blockquote className={`font-serif italic leading-snug text-ivory ${text}`}>“{q.text}”</blockquote>
      <figcaption className="mt-4 text-sm text-stone">
        <Link to={`/discover/philosophers/${q.philosopher}`} className="link-draw text-gold-soft">{philosopherName(q.philosopher)}</Link>
        <span>, <em>{q.work}</em> {q.ref}</span>
        <span className="block text-xs text-ash">Translated by {q.translator} (public domain){q.note ? ` · ${q.note}` : ''}</span>
      </figcaption>
      {actions && (
        <div className="mt-4 flex flex-wrap gap-5">
          <FavouriteButton id={q.id} />
          <ListenButton text={`${q.text} — ${philosopherName(q.philosopher)}`} />
          <CardButton text={q.text} attribution={attributionOf(q)} name={q.id} />
        </div>
      )}
    </figure>
  )
}
