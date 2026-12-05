import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Button, InPreparation, Reveal, Rule } from '../components/ui'
import { virtues } from '../content/virtues'
import NotFound from './NotFound'

export default function VirtuePage() {
  const { slug } = useParams()
  const i = virtues.findIndex((v) => v.slug === slug)
  if (i < 0) return <NotFound />
  const v = virtues[i]
  const prev = virtues[(i + virtues.length - 1) % virtues.length]
  const next = virtues[(i + 1) % virtues.length]

  return (
    <>
      <PageHero stage={v.stage} eyebrow={`Cardinal virtue · ${v.greek}`} title={v.name} intro={<p className="font-serif text-2xl italic">{v.subtitle}</p>} />
      <article className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <Reveal className="space-y-5 text-xl leading-relaxed text-parchment">
            {v.body.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal className="mt-16">
            <p className="eyebrow">{v.name} in everyday life</p>
            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {v.inPractice.map((p) => <li key={p} className="py-3.5 text-parchment">{p}</li>)}
            </ul>
          </Reveal>
          <Rule className="my-16" />
          <Reveal className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow">Reflection</p>
              <p className="mt-4 font-serif text-2xl italic text-ivory">“{v.reflection}”</p>
              <Link to={`/journal?prompt=${encodeURIComponent(v.reflection)}`} className="link-draw mt-6 inline-block text-sm text-gold">Reflect in The Quiet Page</Link>
            </div>
            <div>
              <p className="eyebrow">Daily practice</p>
              <p className="mt-4 text-lg text-parchment">{v.practice}</p>
            </div>
          </Reveal>
          <div className="mt-16">
            <InPreparation phase={2}>Verified ancient quotations on {v.name.toLowerCase()}, historical context, worked examples and an interactive exercise.</InPreparation>
          </div>
          <nav className="mt-20 flex justify-between gap-6 border-t border-white/10 pt-8" aria-label="Other virtues">
            <Link to={`/discover/virtues/${prev.slug}`} className="group inline-flex items-center gap-3 font-serif text-xl text-parchment hover:text-gold"><ArrowLeft className="h-4 w-4" />{prev.name}</Link>
            <Link to={`/discover/virtues/${next.slug}`} className="group inline-flex items-center gap-3 font-serif text-xl text-parchment hover:text-gold">{next.name}<ArrowRight className="h-4 w-4" /></Link>
          </nav>
          <div className="mt-12 text-center"><Button to="/discover" variant="ghost">Back to Discover</Button></div>
        </div>
      </article>
    </>
  )
}
