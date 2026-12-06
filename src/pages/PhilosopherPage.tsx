import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageHero } from '../components/layout/Layout'
import { Button, Reveal, Rule } from '../components/ui'
import { BookmarkButton, QuoteBlock } from '../components/ui/extras'
import { philosophers } from '../content/philosophers'
import { trackView } from '../lib/store'
import NotFound from './NotFound'

export default function PhilosopherPage() {
  const { slug } = useParams()
  const i = philosophers.findIndex((x) => x.slug === slug)
  const p = philosophers[i]
  useEffect(() => { if (p) trackView(p.name, `/discover/philosophers/${p.slug}`) }, [p])
  if (!p) return <NotFound />
  const prev = philosophers[i - 1]
  const next = philosophers[i + 1]

  const Section = ({ title, items, ordered }: { title: string; items: string[]; ordered?: boolean }) =>
    items.length ? (
      <Reveal className="mt-16">
        <p className="eyebrow">{title}</p>
        <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {items.map((t, n) => <li key={t} className="flex gap-5 py-4 text-parchment">{ordered && <span className="w-6 font-serif text-gold">{n + 1}</span>}{t}</li>)}
        </ol>
      </Reveal>
    ) : null

  return (
    <>
      <PageHero stage={p.era === 'Roman Stoa' ? 'colosseum' : p.era === 'Middle Stoa' ? 'mountain' : 'academy'} eyebrow={`${p.era} · ${p.dates}`} title={p.name} intro={p.role} />
      <article className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10"><BookmarkButton id={`philosopher:${p.slug}`} label={p.name} /></div>
          <Reveal className="space-y-5 text-xl leading-relaxed text-parchment">{p.summary.map((s) => <p key={s}>{s}</p>)}</Reveal>
          <Reveal className="mt-16">
            <p className="eyebrow">Life and historical background</p>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-parchment">{p.background.map((s) => <p key={s}>{s}</p>)}</div>
          </Reveal>
          <Section title="Central teachings" items={p.teachings} ordered />
          <Section title="Philosophical contributions" items={p.contributions} />
          {p.works.length > 0 && (
            <Reveal className="mt-16">
              <p className="eyebrow">Important works</p>
              <ul className="mt-4 space-y-1 font-serif text-2xl italic text-ivory">{p.works.map((r) => <li key={r}>{r}</li>)}</ul>
            </Reveal>
          )}
          {p.quotes.length > 0 && (
            <div className="mt-20 space-y-12">
              <p className="eyebrow">Selected quotations</p>
              {p.quotes.map((q) => <QuoteBlock key={q} id={q} size="sm" />)}
            </div>
          )}
          {p.quotes.length === 0 && (
            <p className="mt-16 text-sm text-ash">
              Few or none of {p.name}’s own words survive in reliable form, so Equanimity shows no quotations rather than risk misattribution.
            </p>
          )}
          <Rule className="my-16" />
          <Reveal>
            <p className="eyebrow">For life today</p>
            <div className="mt-4 space-y-4 text-lg text-parchment">{p.modern.map((m) => <p key={m}>{m}</p>)}</div>
          </Reveal>
          <nav className="mt-20 flex justify-between gap-6 border-t border-white/10 pt-8" aria-label="Other philosophers">
            {prev ? <Link to={`/discover/philosophers/${prev.slug}`} className="font-serif text-xl text-parchment hover:text-gold">← {prev.name}</Link> : <span />}
            {next ? <Link to={`/discover/philosophers/${next.slug}`} className="font-serif text-xl text-parchment hover:text-gold">{next.name} →</Link> : <span />}
          </nav>
          <div className="mt-12 text-center"><Button to="/discover#philosophers" variant="ghost">All philosophers</Button></div>
        </div>
      </article>
    </>
  )
}
