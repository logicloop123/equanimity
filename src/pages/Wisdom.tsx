import { useState } from 'react'
import { Shuffle } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { InPreparation, ProvenanceTag, Reveal, Rule } from '../components/ui'
import { reflections } from '../content/wisdom'
import { glossary } from '../content/practice'
import { formatLongDate, pickForToday } from '../lib/daily'

export default function Wisdom() {
  const today = pickForToday(reflections)
  const word = pickForToday(glossary, 5)
  const [shown, setShown] = useState(today)

  const random = () => {
    let next = shown
    while (next.id === shown.id) next = reflections[Math.floor(Math.random() * reflections.length)]
    setShown(next)
  }

  return (
    <>
      <PageHero stage="temple" eyebrow="Daily Wisdom" title="A single thought for the day" intro={formatLongDate()} />
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal key={shown.id}>
            <p className="eyebrow">{shown.id === today.id ? 'Today' : 'Another reflection'}</p>
            <blockquote className="mt-10 font-serif text-3xl italic leading-snug text-ivory md:text-5xl">“{shown.text}”</blockquote>
            <div className="mt-8 flex justify-center"><ProvenanceTag kind={shown.provenance} /></div>
          </Reveal>
          <button type="button" onClick={random} className="mt-12 inline-flex items-center gap-3 border border-ivory/30 px-6 py-3 text-[0.68rem] uppercase tracking-[0.24em] text-parchment transition-colors hover:border-gold hover:text-gold">
            <Shuffle className="h-3.5 w-3.5" /> Show another
          </button>
          {shown.id !== today.id && (
            <button type="button" onClick={() => setShown(today)} className="link-draw ml-6 text-sm text-stone hover:text-ivory">Back to today</button>
          )}
        </div>
      </section>

      <section className="bg-charcoal px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Philosophical word of the day</p>
          <p className="mt-6 font-serif text-5xl italic text-gold-soft">{word.term}</p>
          <p className="mt-5 text-lg text-parchment">{word.definition}</p>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">The collection</p>
          <h2 className="mt-3 text-4xl text-ivory">Equanimity reflections</h2>
          <p className="mt-4 text-stone">
            These are original lines written for Equanimity, inspired by Stoic principles. They are not quotations from ancient philosophers,
            and are never presented as such.
          </p>
          <Rule className="my-10" />
          <ol className="space-y-6">
            {reflections.map((r) => (
              <li key={r.id} className="grid grid-cols-[2.5rem_1fr] gap-4">
                <span className="font-serif text-gold/80">{r.id}</span>
                <p className={`font-serif text-xl ${r.id === today.id ? 'text-ivory' : 'text-parchment'}`}>{r.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-16">
            <InPreparation phase={4}>
              Verified ancient quotations with sources and public-domain translations, a daily explanation and modern application, search,
              philosopher and topic filters, favourites, personal collections and downloadable quote cards.
            </InPreparation>
          </div>
        </div>
      </section>
    </>
  )
}
