import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FolderPlus, Search, Shuffle, X } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Button, ProvenanceTag, Reveal, Rule } from '../components/ui'
import { QuoteBlock } from '../components/ui/extras'
import { reflections } from '../content/wisdom'
import { glossary } from '../content/practice'
import { quotes, topicsList } from '../content/quotes'
import { philosopherName } from '../content/philosophers'
import { dailyQuestions } from '../content/questions'
import { formatLongDate, pickForToday } from '../lib/daily'
import { sfx } from '../lib/sound'
import { useLocal } from '../lib/store'

export default function Wisdom() {
  return (
    <>
      <PageHero stage="temple" eyebrow="Daily Wisdom" title="A single thought for the day" intro={formatLongDate()} />
      <TodaysQuote />
      <TodaysQuestion />
      <WordOfDay />
      <QuoteLibrary />
      <Reflections />
    </>
  )
}

function TodaysQuote() {
  const q = pickForToday(quotes)
  useEffect(() => { const t = setTimeout(() => sfx('quote'), 700); return () => clearTimeout(t) }, [])
  return (
    <section className="px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="eyebrow mb-10">Today’s quotation</p>
          <QuoteBlock id={q.id} size="lg" />
        </Reveal>
        <Reveal className="mt-16 grid gap-12 md:grid-cols-2">
          <div><p className="eyebrow">What it means</p><p className="mt-4 text-lg text-parchment">{q.meaning}</p></div>
          <div><p className="eyebrow">For life today</p><p className="mt-4 text-lg text-parchment">{q.today}</p></div>
        </Reveal>
        <Reveal className="mt-14 border border-gold/25 p-8">
          <p className="eyebrow">Today’s challenge · optional</p>
          <p className="mt-4 font-serif text-2xl text-ivory">{q.challenge}</p>
        </Reveal>
      </div>
    </section>
  )
}

function TodaysQuestion() {
  const d = pickForToday(dailyQuestions)
  const [open, setOpen] = useState(false)
  return (
    <section className="bg-charcoal px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Today’s question · {d.theme}</p>
        <p className="mt-8 font-serif text-3xl italic leading-snug text-ivory md:text-4xl">{d.q}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button type="button" onClick={() => { setOpen((o) => !o); sfx('reveal') }} aria-expanded={open} className="border border-ivory/30 px-6 py-3 text-[0.68rem] uppercase tracking-[0.24em] text-parchment transition-colors hover:border-gold hover:text-gold">
            {open ? 'Hide perspective' : 'Reveal a perspective'}
          </button>
          <Button to={`/journal?prompt=${encodeURIComponent(d.q)}`} variant="ghost">Answer in The Quiet Page</Button>
        </div>
        {open && (
          <div className="mx-auto mt-10 max-w-2xl">
            <p className="text-lg text-parchment">{d.perspective}</p>
            <div className="mt-5 flex justify-center"><ProvenanceTag kind="original_reflection" /></div>
          </div>
        )}
      </div>
    </section>
  )
}

function WordOfDay() {
  const word = pickForToday(glossary, 5)
  return (
    <section className="px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Philosophical word of the day</p>
        <p className="mt-6 font-serif text-5xl italic text-gold-soft">{word.term}</p>
        <p className="mt-5 text-lg text-parchment">{word.definition}</p>
      </div>
    </section>
  )
}

type Collections = Record<string, string[]>

function QuoteLibrary() {
  const [query, setQuery] = useState('')
  const [who, setWho] = useState('all')
  const [topic, setTopic] = useState('all')
  const [view, setView] = useState<'all' | 'favourites' | string>('all')
  const [favs] = useLocal<string[]>('favourites', [])
  const [cols, setCols] = useLocal<Collections>('collections', {})
  const [newName, setNewName] = useState('')
  const people = Array.from(new Set(quotes.map((q) => q.philosopher)))

  const list = useMemo(() => {
    const s = query.trim().toLowerCase()
    return quotes.filter((q) =>
      (who === 'all' || q.philosopher === who) &&
      (topic === 'all' || q.topics.includes(topic)) &&
      (view === 'all' || (view === 'favourites' ? favs.includes(q.id) : (cols[view] ?? []).includes(q.id))) &&
      (!s || (q.text + ' ' + q.meaning + ' ' + q.topics.join(' ')).toLowerCase().includes(s)))
  }, [query, who, topic, view, favs, cols])

  const createCol = () => {
    const n = newName.trim()
    if (!n || cols[n]) return
    setCols({ ...cols, [n]: [] })
    setNewName('')
    setView(n)
    sfx('success')
  }
  const removeCol = (n: string) => {
    if (!window.confirm(`Delete the collection “${n}”? The quotations themselves stay in the library.`)) return
    const next = { ...cols }; delete next[n]; setCols(next); setView('all')
  }
  const toggleIn = (n: string, id: string) => {
    const has = (cols[n] ?? []).includes(id)
    setCols({ ...cols, [n]: has ? cols[n].filter((x) => x !== id) : [...(cols[n] ?? []), id] })
    sfx(has ? 'click' : 'save')
  }

  const sel = 'border-0 border-b border-white/15 bg-transparent py-2 text-sm text-ivory focus:border-gold focus:outline-none [&>option]:bg-charcoal'
  const chip = (on: boolean) => `px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.2em] border transition-colors ${on ? 'border-gold text-gold' : 'border-white/10 text-stone hover:text-ivory'}`

  return (
    <section id="library" className="scroll-mt-24 bg-charcoal px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-[1100px]">
        <p className="eyebrow">The quotation library</p>
        <h2 className="mt-3 text-4xl text-ivory md:text-5xl">{quotes.length} verified quotations</h2>
        <p className="mt-4 max-w-2xl text-stone">Every line has been checked word for word against a public-domain translation, with its source. Shortened passages are marked with “…”.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_auto_auto]">
          <label className="relative block">
            <span className="sr-only">Search quotations</span>
            <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-stone" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by word or theme" className="w-full border-0 border-b border-white/15 bg-transparent py-2 pl-7 text-sm text-ivory placeholder:text-ash focus:border-gold focus:outline-none" />
          </label>
          <label><span className="sr-only">Philosopher</span>
            <select value={who} onChange={(e) => setWho(e.target.value)} className={sel}>
              <option value="all">All philosophers</option>
              {people.map((p) => <option key={p} value={p}>{philosopherName(p)}</option>)}
            </select>
          </label>
          <label><span className="sr-only">Topic</span>
            <select value={topic} onChange={(e) => setTopic(e.target.value)} className={sel}>
              <option value="all">All topics</option>
              {topicsList.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <button type="button" className={chip(view === 'all')} onClick={() => setView('all')}>All</button>
          <button type="button" className={chip(view === 'favourites')} onClick={() => setView('favourites')}>Favourites ({favs.length})</button>
          {Object.keys(cols).map((n) => (
            <span key={n} className="inline-flex items-center">
              <button type="button" className={chip(view === n)} onClick={() => setView(n)}>{n} ({cols[n].length})</button>
              {view === n && <button type="button" onClick={() => removeCol(n)} aria-label={`Delete collection ${n}`} className="ml-1 text-ash hover:text-gold"><X className="h-3.5 w-3.5" /></button>}
            </span>
          ))}
          <form onSubmit={(e) => { e.preventDefault(); createCol() }} className="ml-2 inline-flex items-center gap-2">
            <label className="sr-only" htmlFor="new-col">New collection name</label>
            <input id="new-col" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="New collection" maxLength={40} className="w-36 border-0 border-b border-white/15 bg-transparent py-1 text-sm text-ivory placeholder:text-ash focus:border-gold focus:outline-none" />
            <button type="submit" aria-label="Create collection" className="text-stone hover:text-gold"><FolderPlus className="h-4 w-4" /></button>
          </form>
        </div>

        <p className="mt-8 text-sm text-ash" aria-live="polite">{list.length} {list.length === 1 ? 'quotation' : 'quotations'}</p>
        {list.length === 0 && <p className="mt-6 font-serif text-xl italic text-stone">{view === 'all' ? 'Nothing matches those filters.' : 'This list is empty. Use “Favourite” or a collection button on any quotation to add it.'}</p>}
        <div className="mt-8 grid gap-14 md:grid-cols-2">
          {list.map((q) => (
            <div key={q.id}>
              <QuoteBlock id={q.id} size="sm" />
              {Object.keys(cols).length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2 pl-6">
                  {Object.keys(cols).map((n) => {
                    const on = cols[n].includes(q.id)
                    return <button key={n} type="button" aria-pressed={on} onClick={() => toggleIn(n, q.id)} className={`text-[0.62rem] uppercase tracking-[0.18em] ${on ? 'text-gold' : 'text-ash hover:text-stone'}`}>{on ? '✓ ' : '+ '}{n}</button>
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reflections() {
  const today = pickForToday(reflections)
  const [shown, setShown] = useState(today)
  const random = () => {
    let next = shown
    while (next.id === shown.id) next = reflections[Math.floor(Math.random() * reflections.length)]
    setShown(next)
    sfx('reveal')
  }
  return (
    <section className="px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">Equanimity reflections</p>
        <p className="mt-4 text-stone">
          Original lines written for Equanimity, inspired by Stoic principles. They are not quotations from ancient philosophers, and are never presented as such.
        </p>
        <div className="mt-12 text-center">
          <blockquote className="font-serif text-3xl italic leading-snug text-ivory md:text-4xl">“{shown.text}”</blockquote>
          <div className="mt-6 flex justify-center"><ProvenanceTag kind={shown.provenance} /></div>
          <button type="button" onClick={random} className="mt-10 inline-flex items-center gap-3 border border-ivory/30 px-6 py-3 text-[0.68rem] uppercase tracking-[0.24em] text-parchment transition-colors hover:border-gold hover:text-gold">
            <Shuffle className="h-3.5 w-3.5" /> Show another
          </button>
        </div>
        <Rule className="my-14" />
        <ol className="space-y-5">
          {reflections.map((r) => (
            <li key={r.id} className="grid grid-cols-[2.5rem_1fr] gap-4">
              <span className="font-serif text-gold/80">{r.id}</span>
              <p className="font-serif text-xl text-parchment">{r.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-14 text-sm text-stone">Want a quotation as a phone or desktop wallpaper? Use the <strong className="text-parchment">Card</strong> button beneath any quotation. Prefer to read the full texts? Visit the <Link to="/library#reading-room" className="link-draw text-gold">Reading Room</Link>.</p>
      </div>
    </section>
  )
}
