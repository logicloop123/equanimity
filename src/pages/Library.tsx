import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Reveal, SectionHeading } from '../components/ui'
import { QuoteBlock } from '../components/ui/extras'
import { articles, books } from '../content/articles'
import { useLocal } from '../lib/store'

export default function Library() {
  const cats = useMemo(() => ['All', ...Array.from(new Set(articles.map((a) => a.category)))], [])
  const [cat, setCat] = useState('All')
  const [marks] = useLocal<string[]>('bookmarks', [])
  const list = articles.filter((a) => cat === 'All' || a.category === cat)

  return (
    <>
      <PageHero stage="academy" eyebrow="Library" title="The Stoic Library" intro="Long-form reading for the patient: essays, and the ancient texts themselves." />

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <SectionHeading align="left" eyebrow="Articles" title="Essays for the slow reader" intro="Original essays written for Equanimity. Every quotation is verified against a public-domain translation." />
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Category">
            {cats.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`border px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.2em] ${cat === c ? 'border-gold text-gold' : 'border-white/10 text-stone hover:text-ivory'}`}>{c}</button>)}
          </div>
          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {list.map((a) => (
              <li key={a.slug}>
                <Link to={`/library/${a.slug}`} className="group grid gap-2 py-8 md:grid-cols-[12rem_1fr_auto] md:items-baseline md:gap-8">
                  <span className="text-xs uppercase tracking-[0.2em] text-stone">{a.category} · {a.minutes} min{marks.includes(`article:${a.slug}`) ? ' · saved' : ''}</span>
                  <span>
                    <span className="block font-serif text-3xl text-ivory group-hover:text-gold">{a.title}</span>
                    <span className="mt-2 block text-stone">{a.summary}</span>
                  </span>
                  <ArrowRight className="hidden h-4 w-4 text-stone group-hover:text-gold md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="reading-room" className="scroll-mt-24 bg-charcoal px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <SectionHeading align="left" eyebrow="The Reading Room" title="The classical texts" intro="Reading guides for the five essential books, with links to free public-domain translations. Modern translations are recommended, never copied." />
          <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {books.map((b) => (
              <Reveal key={b.slug}>
                <details className="group py-10">
                  <summary className="grid cursor-pointer list-none gap-6 md:grid-cols-[1fr_1.6fr] [&::-webkit-details-marker]:hidden">
                    <div>
                      <h3 className="font-serif text-3xl italic text-ivory group-hover:text-gold">{b.title}</h3>
                      <p className="mt-2 text-gold">{b.author}</p>
                      <p className="mt-1 text-sm text-stone">{b.when}</p>
                    </div>
                    <div>
                      <p className="text-parchment">{b.about}</p>
                      <p className="mt-4 text-xs uppercase tracking-[0.2em] text-ash">Public-domain translation · {b.translation}</p>
                      <p className="mt-4 text-[0.68rem] uppercase tracking-[0.24em] text-gold group-open:hidden">Open reading guide +</p>
                    </div>
                  </summary>
                  <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.6fr]">
                    <div>
                      <p className="eyebrow">Themes</p>
                      <ul className="mt-4 space-y-2 text-parchment">{b.themes.map((t) => <li key={t}>— {t}</li>)}</ul>
                      <a href={b.source.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm text-gold hover:text-ivory">
                        {b.source.label} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <div>
                      <p className="eyebrow">Where to begin</p>
                      <p className="mt-4 text-parchment">{b.begin}</p>
                      <p className="eyebrow mt-10">A few passages</p>
                      <div className="mt-6 space-y-8">{b.passages.map((p) => <QuoteBlock key={p} id={p} size="sm" />)}</div>
                    </div>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
