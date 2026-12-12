import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { UnlockScreen, useJournalLock } from '../components/ui/lock'
import { Bold, ChevronLeft, ChevronRight, Download, Heading2, Italic, List, Lock, Maximize2, Minimize2, Plus, Quote, Search, Trash2, X } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Reveal, Rule } from '../components/ui'
import {
  composeBody, deleteEntry, escapeHtml, guided, isLocked, kindLabel, loadEntries, lockNow, moodTags, newEntry, sanitize, toMarkdown, upsertEntry, wordCount,
  type Entry, type EntryKind,
} from '../lib/journal'
import { journalPrompts } from '../content/practice'
import { sfx } from '../lib/sound'
import { downloadFile, logActivity } from '../lib/store'

const tabs: [EntryKind, string][] = [['free', 'Write freely'], ['morning', 'Morning'], ['evening', 'Evening review'], ['control', 'Dichotomy of Control']]
const dayKey = (iso: string) => iso.slice(0, 10)
const localDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export default function Journal() {
  const { locked } = useJournalLock()
  return locked ? <UnlockScreen /> : <JournalPage />
}

function JournalPage() {
  const { protected: isLockable } = useJournalLock()
  const [params, setParams] = useSearchParams()
  const prompt = params.get('prompt')
  const initialMode = (params.get('mode') as EntryKind) || 'free'
  const [entries, setEntries] = useState<Entry[]>(() => loadEntries())
  const [current, setCurrent] = useState<Entry>(() => newEntry(tabs.some(([k]) => k === initialMode) ? initialMode : 'free'))
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [focus, setFocus] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const latest = useRef(current)
  latest.current = current

  // Focus mode hides everything except the page you are writing on.
  useEffect(() => {
    document.body.classList.toggle('focus-mode', focus)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setFocus(false) }
    if (focus) window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('focus-mode') }
  }, [focus])

  // Save anything pending when leaving the page.
  useEffect(() => () => { window.clearTimeout(timer.current); persist(latest.current) }, [])

  function persist(e: Entry) {
    if (isLocked()) return
    const clean: Entry = { ...e, html: e.html ? sanitize(e.html) : undefined, body: composeBody(e) }
    const isNew = !loadEntries().some((x) => x.id === clean.id)
    upsertEntry(clean)
    if (isNew && clean.body.trim()) logActivity('journal', `Wrote in The Quiet Page (${kindLabel[clean.kind ?? 'free'].toLowerCase()})`, '/journal')
  }

  const edit = (patch: Partial<Entry>) => {
    // Build on the newest copy, so edits made in quick succession never undo each other.
    const next = { ...latest.current, ...patch, updatedAt: new Date().toISOString() }
    next.body = composeBody(next)
    latest.current = next
    setCurrent(next)
    setStatus('saving')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => { persist(next); setEntries(loadEntries()); setStatus('saved') }, 700)
  }

  const switchTo = (e: Entry) => {
    window.clearTimeout(timer.current)
    persist(latest.current)
    setCurrent(e)
    setEntries(loadEntries())
    setStatus('idle')
    document.getElementById('write')?.scrollIntoView({ behavior: 'smooth' })
  }

  const finish = () => {
    if (current.body.trim() || current.title.trim()) sfx('save')
    switchTo(newEntry(current.kind ?? 'free'))
  }

  const remove = (e: Entry) => {
    if (!window.confirm(`Delete “${e.title || 'Untitled'}”? This cannot be undone.`)) return
    deleteEntry(e.id)
    setEntries(loadEntries())
    if (current.id === e.id) setCurrent(newEntry(current.kind ?? 'free'))
  }

  const kind = current.kind ?? 'free'
  const created = new Date(current.createdAt)

  return (
    <>
      <div className="focus-hide">
        <PageHero stage="garden" eyebrow="Your journal" title="The Quiet Page" intro={<><p className="font-serif text-2xl italic">A space for your thoughts.</p><p className="mt-3">No rules. No expectations. Just write.</p></>} />
      </div>

      <section id="write" className={`scroll-mt-24 px-6 pb-24 lg:px-10 ${focus ? 'min-h-screen pt-16' : ''}`}>
        <div className="mx-auto max-w-3xl">
          <div className="focus-hide mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Kind of entry">
            {tabs.map(([k, label]) => (
              <button key={k} role="tab" type="button" aria-selected={kind === k} onClick={() => { if (kind !== k) switchTo(newEntry(k)) }}
                className={`border px-4 py-2 text-[0.68rem] uppercase tracking-[0.2em] transition-colors ${kind === k ? 'border-gold text-gold' : 'border-white/10 text-stone hover:text-ivory'}`}>
                {label}
              </button>
            ))}
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 text-xs tracking-[0.18em] text-stone">
            <span>{created.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()} · {created.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
            <span className="flex items-center gap-5">
              <span aria-live="polite" className="inline-flex items-center gap-2">
                <Lock className="h-3 w-3" />
                {status === 'saving' ? 'Saving…' : status === 'saved' ? 'Saved on this device' : 'Private · stays on this device'}
              </span>
              <button type="button" onClick={() => setFocus((f) => !f)} aria-pressed={focus} className="inline-flex items-center gap-2 hover:text-gold">
                {focus ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />} {focus ? 'Exit focus' : 'Focus'}
              </button>
              {isLockable
                ? <button type="button" onClick={() => { window.clearTimeout(timer.current); persist(latest.current); lockNow(); sfx('click') }} className="focus-hide inline-flex items-center gap-2 hover:text-gold"><Lock className="h-3.5 w-3.5" /> Lock</button>
                : <Link to="/settings#passcode" className="focus-hide hover:text-gold">Add a passcode</Link>}
            </span>
          </div>

          {prompt && kind === 'free' && (
            <div className="mb-8 flex items-start justify-between gap-4 border-l border-gold/60 pl-5">
              <p className="font-serif text-xl italic text-parchment"><span className="mr-2 font-sans text-[0.65rem] not-italic uppercase tracking-[0.22em] text-gold">Optional prompt</span>{prompt}</p>
              <button type="button" onClick={() => setParams({})} aria-label="Dismiss prompt" className="text-stone hover:text-gold"><X className="h-4 w-4" /></button>
            </div>
          )}

          <label htmlFor="entry-title" className="sr-only">Title (optional)</label>
          <input id="entry-title" value={current.title} onChange={(e) => edit({ title: e.target.value })} placeholder={kind === 'free' ? 'Untitled (optional)' : guidedTitle(kind)}
            className="w-full border-0 bg-transparent font-serif text-4xl text-ivory placeholder:text-ash focus:outline-none" />
          <Rule className="my-6" />

          {kind === 'free' && <FreeEditor key={current.id} entry={current} onChange={(html, body) => edit({ html, body })} />}
          {(kind === 'morning' || kind === 'evening') && <GuidedEditor key={current.id} kind={kind} entry={current} onChange={(answers) => edit({ answers })} />}
          {kind === 'control' && <ControlEditor key={current.id} entry={current} onChange={(columns) => edit({ columns })} />}

          <div className="focus-hide mt-8">
            <p className="mb-3 text-[0.68rem] uppercase tracking-[0.22em] text-stone">How do you feel? <span className="normal-case tracking-normal text-ash">(optional)</span></p>
            <div className="flex flex-wrap gap-2">
              {moodTags.map((m) => (
                <button key={m} type="button" aria-pressed={current.mood === m} onClick={() => edit({ mood: current.mood === m ? undefined : m })}
                  className={`border px-3 py-1 text-sm transition-colors ${current.mood === m ? 'border-gold text-gold' : 'border-white/10 text-stone hover:text-ivory'}`}>{m}</button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <span className="text-xs tracking-[0.18em] text-ash">{wordCount(current.body)} {wordCount(current.body) === 1 ? 'WORD' : 'WORDS'}</span>
            <button type="button" onClick={finish} className="inline-flex items-center gap-2 border border-ivory/30 px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.24em] text-parchment transition-colors hover:border-gold hover:text-gold">
              <Plus className="h-3.5 w-3.5" /> Save &amp; start a new page
            </button>
          </div>
        </div>
      </section>

      <div className="focus-hide">
        <Entries entries={entries} onOpen={(e) => { sfx('open'); switchTo(e) }} onRemove={remove} currentId={current.id} />
        <Summaries entries={entries} />
        <Prompts onPick={(p) => { if (kind !== 'free') switchTo(newEntry('free')); setParams({ prompt: p }); document.getElementById('write')?.scrollIntoView({ behavior: 'smooth' }) }} />
      </div>
    </>
  )
}

const guidedTitle = (k: EntryKind) => (k === 'control' ? 'What is troubling you?' : k === 'morning' ? 'Morning — title (optional)' : 'Evening — title (optional)')

/* ───────── Free writing with simple formatting ───────── */
function FreeEditor({ entry, onChange }: { entry: Entry; onChange: (html: string, body: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (ref.current) ref.current.innerHTML = entry.html ? sanitize(entry.html) : escapeHtml(entry.body)
    // only on mount: the editor owns its content afterwards
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const emit = () => { if (ref.current) onChange(ref.current.innerHTML, ref.current.innerText) }
  const cmd = (c: string, v?: string) => { ref.current?.focus(); document.execCommand(c, false, v); emit() }
  const tools: [typeof Bold, string, () => void][] = [
    [Bold, 'Bold', () => cmd('bold')],
    [Italic, 'Italic', () => cmd('italic')],
    [Heading2, 'Heading', () => cmd('formatBlock', 'h3')],
    [List, 'Bulleted list', () => cmd('insertUnorderedList')],
    [Quote, 'Quotation', () => cmd('formatBlock', 'blockquote')],
  ]
  return (
    <>
      <div className="focus-hide mb-4 flex gap-1" role="toolbar" aria-label="Formatting">
        {tools.map(([Icon, label, run]) => (
          <button key={label} type="button" onMouseDown={(e) => e.preventDefault()} onClick={run} aria-label={label} title={label} className="p-2 text-stone transition-colors hover:text-gold">
            <Icon className="h-4 w-4" strokeWidth={1.5} />
          </button>
        ))}
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => cmd('formatBlock', 'div')} className="px-2 text-xs text-stone hover:text-gold">Plain</button>
      </div>
      <div
        ref={ref}
        role="textbox"
        aria-multiline="true"
        aria-label="Your writing"
        contentEditable
        suppressContentEditableWarning
        data-placeholder="Begin anywhere…"
        onInput={emit}
        onPaste={(e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); emit() }}
        className="qp-editor min-h-[55vh] w-full font-serif text-xl leading-[1.9] text-parchment focus:outline-none"
      />
    </>
  )
}

/* ───────── Guided journals ───────── */
function GuidedEditor({ kind, entry, onChange }: { kind: 'morning' | 'evening'; entry: Entry; onChange: (a: string[]) => void }) {
  const g = guided[kind]
  const answers = entry.answers ?? g.prompts.map(() => '')
  return (
    <div>
      <p className="mb-10 text-stone">{g.intro}</p>
      <div className="space-y-10">
        {g.prompts.map((p, i) => (
          <label key={p} className="block">
            <span className="font-serif text-2xl italic text-ivory">{p}</span>
            <textarea value={answers[i] ?? ''} onChange={(e) => { const next = [...answers]; next[i] = e.target.value; onChange(next) }} rows={3}
              className="mt-3 w-full resize-y border-0 border-b border-white/10 bg-transparent font-serif text-xl leading-relaxed text-parchment focus:border-gold focus:outline-none" />
          </label>
        ))}
      </div>
    </div>
  )
}

function ControlEditor({ entry, onChange }: { entry: Entry; onChange: (c: NonNullable<Entry['columns']>) => void }) {
  const c = entry.columns ?? { within: '', outside: '', action: '' }
  const area = 'mt-3 min-h-[14rem] w-full resize-y border border-white/10 bg-transparent p-4 font-serif text-lg leading-relaxed text-parchment focus:border-gold focus:outline-none'
  return (
    <div>
      <p className="mb-8 text-stone">Write the situation as your title. Then sort it: what is yours to decide, and what is not?</p>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block"><span className="eyebrow">Within my control</span>
          <textarea value={c.within} onChange={(e) => onChange({ ...c, within: e.target.value })} placeholder="My effort, my choices, my response…" className={area} /></label>
        <label className="block"><span className="eyebrow text-stone">Outside my control</span>
          <textarea value={c.outside} onChange={(e) => onChange({ ...c, outside: e.target.value })} placeholder="Other people’s decisions, the outcome…" className={area} /></label>
      </div>
      <label className="mt-8 block"><span className="eyebrow">One constructive action</span>
        <input value={c.action} onChange={(e) => onChange({ ...c, action: e.target.value })} placeholder="The next step that is mine to take" className="mt-3 w-full border-0 border-b border-white/15 bg-transparent py-2 font-serif text-xl text-ivory focus:border-gold focus:outline-none" /></label>
    </div>
  )
}

/* ───────── Entries: timeline and calendar ───────── */
function Entries({ entries, onOpen, onRemove, currentId }: { entries: Entry[]; onOpen: (e: Entry) => void; onRemove: (e: Entry) => void; currentId: string }) {
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'timeline' | 'calendar'>('timeline')
  const [mood, setMood] = useState('all')
  const [kind, setKind] = useState<'all' | EntryKind>('all')
  const [day, setDay] = useState<string | null>(null)
  const [month, setMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1) })

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return entries.filter((e) =>
      (!q || (e.title + ' ' + e.body).toLowerCase().includes(q)) &&
      (mood === 'all' || e.mood === mood) &&
      (kind === 'all' || (e.kind ?? 'free') === kind) &&
      (!day || localDay(new Date(e.createdAt)) === day))
  }, [entries, query, mood, kind, day])

  const groups = useMemo(() => {
    const m = new Map<string, Entry[]>()
    for (const e of filtered) {
      const k = new Date(e.createdAt).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
      m.set(k, [...(m.get(k) ?? []), e])
    }
    return Array.from(m.entries())
  }, [filtered])

  const exportAs = (fmt: 'json' | 'md') => {
    const date = new Date().toISOString().slice(0, 10)
    if (fmt === 'json') downloadFile(`the-quiet-page-${date}.json`, JSON.stringify(entries, null, 2))
    else downloadFile(`the-quiet-page-${date}.md`, `# The Quiet Page\n\n${toMarkdown(entries)}`, 'text/markdown')
    sfx('success')
  }

  const sel = 'border-0 border-b border-white/15 bg-transparent py-2 text-sm text-ivory focus:border-gold focus:outline-none [&>option]:bg-charcoal'
  return (
    <section id="entries" className="scroll-mt-24 bg-charcoal px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Your entries</p>
              <h2 className="mt-3 text-4xl text-ivory">{entries.length} {entries.length === 1 ? 'page' : 'pages'} written</h2>
            </div>
            <div className="flex gap-2" role="group" aria-label="View">
              {(['timeline', 'calendar'] as const).map((v) => (
                <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`border px-4 py-2 text-[0.68rem] uppercase tracking-[0.2em] ${view === v ? 'border-gold text-gold' : 'border-white/10 text-stone hover:text-ivory'}`}>{v}</button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-[1fr_auto_auto]">
          <label className="relative block">
            <span className="sr-only">Search entries</span>
            <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search your pages" className="w-full border-0 border-b border-white/15 bg-transparent py-2 pl-7 text-sm text-ivory placeholder:text-ash focus:border-gold focus:outline-none" />
          </label>
          <label><span className="sr-only">Filter by feeling</span>
            <select value={mood} onChange={(e) => setMood(e.target.value)} className={sel}><option value="all">Any feeling</option>{moodTags.map((m) => <option key={m}>{m}</option>)}</select></label>
          <label><span className="sr-only">Filter by kind</span>
            <select value={kind} onChange={(e) => setKind(e.target.value as 'all' | EntryKind)} className={sel}><option value="all">All kinds</option>{tabs.map(([k]) => <option key={k} value={k}>{kindLabel[k]}</option>)}</select></label>
        </div>

        {view === 'calendar' && <Calendar entries={entries} month={month} setMonth={setMonth} day={day} setDay={setDay} />}
        {day && <p className="mt-6 text-sm text-stone">Showing {new Date(day + 'T12:00').toLocaleDateString('en-GB', { dateStyle: 'full' })} · <button type="button" onClick={() => setDay(null)} className="link-draw text-gold">show all</button></p>}

        {entries.length === 0 ? (
          <p className="mt-14 font-serif text-xl italic text-stone">Nothing here yet. Your first page is waiting above.</p>
        ) : filtered.length === 0 ? (
          <p className="mt-14 text-stone">No pages match.</p>
        ) : (
          <div className="mt-10 space-y-12">
            {groups.map(([label, list]) => (
              <div key={label}>
                <p className="eyebrow mb-3">{label}</p>
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {list.map((e) => (
                    <li key={e.id} className="group flex items-start gap-4 py-6">
                      <button type="button" onClick={() => onOpen(e)} className="flex-1 text-left">
                        <span className="block text-xs tracking-[0.18em] text-stone">
                          {new Date(e.createdAt).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).toUpperCase()} · {kindLabel[e.kind ?? 'free'].toUpperCase()}{e.mood ? ` · ${e.mood.toUpperCase()}` : ''}{e.id === currentId ? ' · OPEN' : ''}
                        </span>
                        <span className="mt-2 block font-serif text-2xl text-ivory transition-colors group-hover:text-gold">{e.title || 'Untitled'}</span>
                        <span className="mt-1 line-clamp-2 block whitespace-pre-line text-stone">{e.body}</span>
                      </button>
                      <button type="button" onClick={() => onRemove(e)} aria-label={`Delete ${e.title || 'untitled entry'}`} className="mt-6 text-ash transition-colors hover:text-gold">
                        <Trash2 className="h-4 w-4" strokeWidth={1.25} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {entries.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-stone">
            <span>Export your pages:</span>
            <button type="button" onClick={() => exportAs('md')} className="inline-flex items-center gap-2 text-parchment hover:text-gold"><Download className="h-3.5 w-3.5" /> Markdown</button>
            <button type="button" onClick={() => exportAs('json')} className="inline-flex items-center gap-2 text-parchment hover:text-gold"><Download className="h-3.5 w-3.5" /> JSON</button>
          </div>
        )}
      </div>
    </section>
  )
}

function Calendar({ entries, month, setMonth, day, setDay }: { entries: Entry[]; month: Date; setMonth: (d: Date) => void; day: string | null; setDay: (d: string | null) => void }) {
  const counts = useMemo(() => {
    const m = new Map<string, number>()
    for (const e of entries) { const k = localDay(new Date(e.createdAt)); m.set(k, (m.get(k) ?? 0) + 1) }
    return m
  }, [entries])
  const first = (month.getDay() + 6) % 7 // Monday first
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))]
  const today = localDay(new Date())
  return (
    <div className="mt-10 border border-white/10 p-6">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} aria-label="Previous month" className="text-stone hover:text-gold"><ChevronLeft className="h-5 w-5" /></button>
        <p className="font-serif text-2xl text-ivory">{month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
        <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month" className="text-stone hover:text-gold"><ChevronRight className="h-5 w-5" /></button>
      </div>
      <div className="mt-6 grid grid-cols-7 gap-1 text-center text-[0.65rem] uppercase tracking-[0.15em] text-ash">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d}>{d}</span>)}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />
          const k = localDay(d)
          const n = counts.get(k) ?? 0
          return (
            <button key={k} type="button" disabled={!n} onClick={() => setDay(day === k ? null : k)} aria-label={`${d.toLocaleDateString('en-GB', { dateStyle: 'long' })}: ${n} ${n === 1 ? 'entry' : 'entries'}`}
              className={`aspect-square text-sm transition-colors ${day === k ? 'bg-gold text-ink' : n ? 'bg-gold/15 text-ivory hover:bg-gold/30' : 'text-ash'} ${k === today ? 'ring-1 ring-gold/60' : ''}`}>
              {d.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ───────── Weekly and monthly summaries ───────── */
function Summaries({ entries }: { entries: Entry[] }) {
  if (entries.length === 0) return null
  const now = Date.now()
  const week = entries.filter((e) => now - new Date(e.createdAt).getTime() < 7 * 864e5)
  const d = new Date()
  const month = entries.filter((e) => { const c = new Date(e.createdAt); return c.getMonth() === d.getMonth() && c.getFullYear() === d.getFullYear() })
  const stats = (list: Entry[]) => {
    const moods = new Map<string, number>()
    list.forEach((e) => e.mood && moods.set(e.mood, (moods.get(e.mood) ?? 0) + 1))
    const top = [...moods.entries()].sort((a, b) => b[1] - a[1])[0]
    return {
      pages: list.length,
      words: list.reduce((n, e) => n + wordCount(e.body), 0),
      days: new Set(list.map((e) => dayKey(e.createdAt))).size,
      mood: top ? top[0] : '—',
    }
  }
  const blocks: [string, ReturnType<typeof stats>][] = [['The last seven days', stats(week)], [d.toLocaleDateString('en-GB', { month: 'long' }), stats(month)]]
  return (
    <section className="px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow">Looking back</p>
        <h2 className="mt-3 text-4xl text-ivory">Your writing, at a glance</h2>
        <p className="mt-3 text-sm text-ash">Calculated in your browser from your own pages. Nothing is analysed elsewhere.</p>
        <div className="mt-10 grid gap-px bg-white/5 md:grid-cols-2">
          {blocks.map(([label, s]) => (
            <div key={label} className="bg-ink p-8">
              <p className="font-serif text-2xl text-gold-soft">{label}</p>
              <dl className="mt-6 grid grid-cols-2 gap-6">
                {([['Pages', s.pages], ['Words', s.words], ['Days written', s.days], ['Most frequent feeling', s.mood]] as const).map(([k, v]) => (
                  <div key={k}><dt className="text-[0.65rem] uppercase tracking-[0.2em] text-stone">{k}</dt><dd className="mt-1 font-serif text-3xl text-ivory">{v}</dd></div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Prompts({ onPick }: { onPick: (p: string) => void }) {
  return (
    <section className="bg-charcoal px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="eyebrow">Guided reflection — always optional</p>
          <h2 className="mt-3 text-4xl text-ivory">When you would like a place to start</h2>
          <p className="mt-4 max-w-2xl text-stone">Choose a question and it will appear above your page as a gentle suggestion. You can ignore it, dismiss it, or write about something else entirely.</p>
        </Reveal>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {([['Self-awareness', journalPrompts.selfAwareness], ['Gratitude', journalPrompts.gratitude], ['Morning thoughts', journalPrompts.morning], ['Evening thoughts', journalPrompts.evening]] as const).map(([title, list]) => (
            <Reveal key={title}>
              <h3 className="font-serif text-2xl text-gold-soft">{title}</h3>
              <ul className="mt-4 space-y-2">
                {list.map((p) => <li key={p}><button type="button" onClick={() => onPick(p)} className="link-draw text-left text-parchment hover:text-ivory">{p}</button></li>)}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="mt-16 text-sm text-ash">Your pages are stored only in this browser. Clearing your browser data will erase them, so export a copy from time to time.</p>
      </div>
    </section>
  )
}
