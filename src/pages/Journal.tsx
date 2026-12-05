import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Lock, Plus, Search, Trash2, X } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { InPreparation, Reveal, Rule } from '../components/ui'
import { deleteEntry, loadEntries, newEntry, upsertEntry, type Entry } from '../lib/journal'
import { journalPrompts } from '../content/practice'

export default function Journal() {
  const [params, setParams] = useSearchParams()
  const prompt = params.get('prompt')
  const [entries, setEntries] = useState<Entry[]>([])
  const [current, setCurrent] = useState<Entry>(() => newEntry())
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [query, setQuery] = useState('')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => setEntries(loadEntries()), [])

  // Autosave, a moment after you stop typing
  const edit = (patch: Partial<Entry>) => {
    const next = { ...current, ...patch, updatedAt: new Date().toISOString() }
    setCurrent(next)
    setStatus('saving')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      upsertEntry(next)
      setEntries(loadEntries())
      setStatus('saved')
    }, 700)
  }

  const startNew = () => {
    window.clearTimeout(timer.current)
    upsertEntry(current)
    setCurrent(newEntry())
    setEntries(loadEntries())
    setStatus('idle')
    document.getElementById('write')?.scrollIntoView({ behavior: 'smooth' })
  }

  const open = (e: Entry) => {
    window.clearTimeout(timer.current)
    upsertEntry(current)
    setCurrent(e)
    setEntries(loadEntries())
    setStatus('idle')
    document.getElementById('write')?.scrollIntoView({ behavior: 'smooth' })
  }

  const remove = (e: Entry) => {
    if (!window.confirm(`Delete “${e.title || 'Untitled'}”? This cannot be undone.`)) return
    deleteEntry(e.id)
    setEntries(loadEntries())
    if (current.id === e.id) setCurrent(newEntry())
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? entries.filter((e) => (e.title + ' ' + e.body).toLowerCase().includes(q)) : entries
  }, [entries, query])

  const created = new Date(current.createdAt)
  const words = current.body.trim() ? current.body.trim().split(/\s+/).length : 0

  return (
    <>
      <PageHero stage="garden" eyebrow="Your journal" title="The Quiet Page" intro={<><p className="font-serif text-2xl italic">A space for your thoughts.</p><p className="mt-3">No rules. No expectations. Just write.</p></>} />

      <section id="write" className="scroll-mt-24 px-6 pb-24 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 text-xs tracking-[0.18em] text-stone">
            <span>{created.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()} · {created.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
            <span aria-live="polite" className="inline-flex items-center gap-2">
              <Lock className="h-3 w-3" />
              {status === 'saving' ? 'Saving…' : status === 'saved' ? 'Saved on this device' : 'Private · stays on this device'}
            </span>
          </div>

          {prompt && (
            <div className="mb-8 flex items-start justify-between gap-4 border-l border-gold/60 pl-5">
              <p className="font-serif text-xl italic text-parchment"><span className="mr-2 font-sans text-[0.65rem] not-italic uppercase tracking-[0.22em] text-gold">Optional prompt</span>{prompt}</p>
              <button type="button" onClick={() => setParams({})} aria-label="Dismiss prompt" className="text-stone hover:text-gold"><X className="h-4 w-4" /></button>
            </div>
          )}

          <label htmlFor="entry-title" className="sr-only">Title (optional)</label>
          <input
            id="entry-title"
            value={current.title}
            onChange={(e) => edit({ title: e.target.value })}
            placeholder="Untitled (optional)"
            className="w-full border-0 bg-transparent font-serif text-4xl text-ivory placeholder:text-ash focus:outline-none"
          />
          <Rule className="my-6" />
          <label htmlFor="entry-body" className="sr-only">Your writing</label>
          <textarea
            id="entry-body"
            value={current.body}
            onChange={(e) => edit({ body: e.target.value })}
            placeholder="Begin anywhere…"
            className="min-h-[55vh] w-full resize-y border-0 bg-transparent font-serif text-xl leading-[1.9] text-parchment placeholder:italic placeholder:text-ash focus:outline-none"
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <span className="text-xs tracking-[0.18em] text-ash">{words} {words === 1 ? 'WORD' : 'WORDS'}</span>
            <button type="button" onClick={startNew} className="inline-flex items-center gap-2 border border-ivory/30 px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.24em] text-parchment transition-colors hover:border-gold hover:text-gold">
              <Plus className="h-3.5 w-3.5" /> New entry
            </button>
          </div>
        </div>
      </section>

      <section id="entries" className="scroll-mt-24 bg-charcoal px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Your entries</p>
                <h2 className="mt-3 text-4xl text-ivory">{entries.length} {entries.length === 1 ? 'page' : 'pages'} written</h2>
              </div>
              <label className="relative block w-full sm:w-64">
                <span className="sr-only">Search entries</span>
                <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search your pages" className="w-full border-0 border-b border-white/15 bg-transparent py-2 pl-7 text-sm text-ivory placeholder:text-ash focus:border-gold focus:outline-none" />
              </label>
            </div>
          </Reveal>

          {entries.length === 0 ? (
            <p className="mt-14 font-serif text-xl italic text-stone">Nothing here yet. Your first page is waiting above.</p>
          ) : filtered.length === 0 ? (
            <p className="mt-14 text-stone">No pages match “{query}”.</p>
          ) : (
            <ul className="mt-12 divide-y divide-white/10 border-y border-white/10">
              {filtered.map((e) => (
                <li key={e.id} className="group flex items-start gap-4 py-6">
                  <button type="button" onClick={() => open(e)} className="flex-1 text-left">
                    <span className="block text-xs tracking-[0.18em] text-stone">{new Date(e.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()}</span>
                    <span className="mt-2 block font-serif text-2xl text-ivory transition-colors group-hover:text-gold">{e.title || 'Untitled'}</span>
                    <span className="mt-1 line-clamp-2 block text-stone">{e.body}</span>
                  </button>
                  <button type="button" onClick={() => remove(e)} aria-label={`Delete ${e.title || 'untitled entry'}`} className="mt-6 text-ash transition-colors hover:text-gold">
                    <Trash2 className="h-4 w-4" strokeWidth={1.25} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className="eyebrow">Guided reflection — always optional</p>
            <h2 className="mt-3 text-4xl text-ivory">When you would like a place to start</h2>
            <p className="mt-4 max-w-2xl text-stone">Choose a question and it will appear above your page as a gentle suggestion. You can ignore it, dismiss it, or write about something else entirely.</p>
          </Reveal>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {([['Morning reflection', journalPrompts.morning], ['Evening reflection', journalPrompts.evening], ['Self-awareness', journalPrompts.selfAwareness], ['Gratitude', journalPrompts.gratitude]] as const).map(([title, list]) => (
              <Reveal key={title}>
                <h3 className="font-serif text-2xl text-gold-soft">{title}</h3>
                <ul className="mt-4 space-y-2">
                  {list.map((p) => (
                    <li key={p}>
                      <button type="button" onClick={() => { setParams({ prompt: p }); document.getElementById('write')?.scrollIntoView({ behavior: 'smooth' }) }} className="link-draw text-left text-parchment hover:text-ivory">
                        {p}
                      </button>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <div className="mt-16">
            <InPreparation phase={6}>
              Rich-text formatting, calendar and timeline views, mood tags, the two-column Dichotomy of Control journal,
              weekly summaries and export. With an account (Phase 9) your pages can sync privately across devices.
            </InPreparation>
          </div>
        </div>
      </section>
    </>
  )
}
