import { useParams } from 'react-router-dom'
import { PageHero } from '../components/layout/Layout'
import { Button, InPreparation, Reveal } from '../components/ui'
import { philosophers } from '../content/philosophers'
import NotFound from './NotFound'

export default function PhilosopherPage() {
  const { slug } = useParams()
  const p = philosophers.find((x) => x.slug === slug)
  if (!p) return <NotFound />

  return (
    <>
      <PageHero stage={p.era === 'Roman Stoa' ? 'colosseum' : 'academy'} eyebrow={`${p.era}${p.dates ? ' · ' + p.dates : ''}`} title={p.name} intro={p.role} />
      <article className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          {p.ready ? (
            <>
              <Reveal className="space-y-5 text-xl leading-relaxed text-parchment">
                {p.summary.map((s) => <p key={s}>{s}</p>)}
              </Reveal>
              <Reveal className="mt-16">
                <p className="eyebrow">Central teachings</p>
                <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {p.teachings.map((t, i) => (
                    <li key={t} className="flex gap-5 py-4 text-parchment"><span className="w-6 font-serif text-gold">{i + 1}</span>{t}</li>
                  ))}
                </ol>
              </Reveal>
              {p.reading.length > 0 && (
                <Reveal className="mt-16">
                  <p className="eyebrow">Recommended reading</p>
                  <ul className="mt-4 space-y-1 font-serif text-2xl italic text-ivory">
                    {p.reading.map((r) => <li key={r}>{r}</li>)}
                  </ul>
                </Reveal>
              )}
              <div className="mt-16">
                <InPreparation phase={2}>Full biography, historical background, philosophical contributions, verified quotations with sources, and modern applications.</InPreparation>
              </div>
            </>
          ) : (
            <InPreparation phase={2}>
              This profile is being researched from reliable sources (such as the Stanford Encyclopedia of Philosophy) before anything is published.
              We would rather leave it empty than guess.
            </InPreparation>
          )}
          <div className="mt-16 text-center"><Button to="/discover#philosophers" variant="ghost">All philosophers</Button></div>
        </div>
      </article>
    </>
  )
}
