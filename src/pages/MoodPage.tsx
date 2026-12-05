import { Link, useParams } from 'react-router-dom'
import { PageHero } from '../components/layout/Layout'
import { Button, DraftNote, InPreparation, Reveal, Rule } from '../components/ui'
import { moodBySlug, moods } from '../content/moods'
import type { StageName } from '../content/types'
import NotFound from './NotFound'

const stageFor: Record<string, StageName> = {
  anxious: 'temple', angry: 'colosseum', lost: 'horizon', unmotivated: 'mountain', heartbroken: 'garden', lonely: 'horizon',
  overwhelmed: 'temple', fearful: 'colosseum', jealous: 'academy', disappointed: 'garden', confident: 'mountain', peaceful: 'temple',
  sad: 'garden', stressed: 'academy',
}

export default function MoodPage() {
  const { slug = '' } = useParams()
  const m = moodBySlug(slug)
  if (!m) return <NotFound />
  const others = moods.filter((x) => x.slug !== m.slug)

  return (
    <>
      <PageHero stage={stageFor[m.slug] ?? 'garden'} eyebrow={`You are feeling ${m.name.toLowerCase()}`} title={m.heading} />
      <article className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          {m.draft && <div className="mb-10"><DraftNote /></div>}
          <Reveal className="space-y-5 text-xl leading-relaxed text-parchment">
            {m.body.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          {m.remember && (
            <Reveal className="mt-14 border-l border-gold/60 pl-6">
              <p className="eyebrow mb-4">Remember</p>
              {m.remember.map((r) => <p key={r} className="font-serif text-2xl italic text-ivory">{r}</p>)}
            </Reveal>
          )}
          <Rule className="my-16" />
          <Reveal className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow">A question to sit with</p>
              <p className="mt-4 font-serif text-2xl italic text-ivory">“{m.reflection}”</p>
            </div>
            <div>
              <p className="eyebrow">Today’s practice</p>
              <p className="mt-4 text-lg text-parchment">{m.practice}</p>
            </div>
          </Reveal>
          <Reveal className="mt-16 flex flex-wrap gap-4">
            <Button to={`/journal?prompt=${encodeURIComponent(m.reflection)}`}>Write about this</Button>
            <Button to="/journal" variant="ghost">Just write freely</Button>
          </Reveal>
          <div className="mt-16">
            <InPreparation phase={3}>Verified quotations, a longer reading, an explanation of the underlying Stoic principle, a guided exercise and related articles for this feeling.</InPreparation>
          </div>
          <p className="mt-10 text-sm text-ash">
            If this feeling is overwhelming or lasting, please speak to someone you trust or a qualified professional. Philosophy is a companion, not a cure.
          </p>
        </div>
      </article>
      <section className="border-t border-white/5 px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <p className="eyebrow mb-6 text-center">Feeling something else?</p>
          <div className="flex flex-wrap justify-center gap-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/mood/${o.slug}`} className="border border-white/10 px-4 py-2 font-serif text-lg text-stone transition-colors hover:border-gold hover:text-ivory">{o.name}</Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
