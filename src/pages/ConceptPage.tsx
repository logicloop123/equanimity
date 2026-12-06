import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageHero } from '../components/layout/Layout'
import { Button, Reveal, Rule } from '../components/ui'
import { BookmarkButton, ListenButton, QuoteBlock } from '../components/ui/extras'
import { conceptBySlug, concepts } from '../content/concepts'
import { trackView } from '../lib/store'
import NotFound from './NotFound'

const groupLabel = { discipline: 'The Three Disciplines', concept: 'Stoic Concepts', mind: 'The Human Mind' }

export default function ConceptPage() {
  const { slug = '' } = useParams()
  const c = conceptBySlug(slug)
  useEffect(() => { if (c) trackView(c.name, `/discover/concepts/${c.slug}`) }, [c])
  if (!c) return <NotFound />
  const siblings = concepts.filter((x) => x.group === c.group && x.slug !== c.slug)

  return (
    <>
      <PageHero stage={c.group === 'mind' ? 'temple' : c.group === 'discipline' ? 'academy' : 'mountain'} eyebrow={groupLabel[c.group]} title={c.name} intro={<p className="font-serif text-2xl italic">{c.greek ? `${c.greek} · ` : ''}{c.short}</p>} />
      <article className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 flex flex-wrap gap-6"><BookmarkButton id={`concept:${c.slug}`} label={c.name} /><ListenButton text={`${c.name}. ${c.body.join(' ')}`} /></div>
          <Reveal className="space-y-6 text-xl leading-relaxed text-parchment">{c.body.map((p) => <p key={p}>{p}</p>)}</Reveal>
          {c.caution && <p className="mt-10 border-l border-bronze/70 pl-5 text-stone">{c.caution}</p>}
          <Rule className="my-16" />
          <Reveal className="grid gap-12 md:grid-cols-2">
            <div><p className="eyebrow">An example</p><p className="mt-4 text-lg text-parchment">{c.example}</p></div>
            <div><p className="eyebrow">Practise it</p><p className="mt-4 text-lg text-parchment">{c.practice}</p>
              <Link to={`/journal?prompt=${encodeURIComponent(c.practice)}`} className="link-draw mt-5 inline-block text-sm text-gold">Reflect in The Quiet Page</Link></div>
          </Reveal>
          {c.quotes && c.quotes.length > 0 && (
            <div className="mt-16 space-y-12">
              <p className="eyebrow">From the ancient sources</p>
              {c.quotes.map((q) => <QuoteBlock key={q} id={q} size="sm" />)}
            </div>
          )}
          <div className="mt-20 border-t border-white/10 pt-10">
            <p className="eyebrow mb-5">More in {groupLabel[c.group]}</p>
            <div className="flex flex-wrap gap-3">
              {siblings.map((s) => <Link key={s.slug} to={`/discover/concepts/${s.slug}`} className="border border-white/10 px-4 py-2 font-serif text-lg text-stone transition-colors hover:border-gold hover:text-ivory">{s.name}</Link>)}
            </div>
          </div>
          <div className="mt-12 text-center"><Button to="/discover" variant="ghost">Back to Discover</Button></div>
        </div>
      </article>
    </>
  )
}
