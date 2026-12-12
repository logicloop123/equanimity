import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Button, DraftNote, Reveal, Rule } from '../components/ui'
import { BookmarkButton, ListenButton, QuoteBlock } from '../components/ui/extras'
import { moodBySlug, moods } from '../content/moods'
import { exercises } from '../content/practice'
import { articleBySlug } from '../content/articles'
import type { StageName } from '../content/types'
import { moodTone } from '../lib/sound'
import { logActivity, trackView } from '../lib/store'
import NotFound from './NotFound'

const stageFor: Record<string, StageName> = {
  anxious: 'temple', angry: 'colosseum', lost: 'horizon', unmotivated: 'mountain', heartbroken: 'garden', lonely: 'horizon',
  overwhelmed: 'temple', fearful: 'colosseum', jealous: 'academy', disappointed: 'garden', confident: 'mountain', peaceful: 'temple',
  sad: 'garden', stressed: 'academy', guilty: 'temple', insecure: 'horizon', impatient: 'mountain', grateful: 'garden',
}

export default function MoodPage() {
  const { slug = '' } = useParams()
  const m = moodBySlug(slug)
  useEffect(() => {
    if (!m) return
    moodTone(m.slug)
    trackView(`Feeling ${m.name.toLowerCase()}`, `/mood/${m.slug}`)
    logActivity('mood', `Explored feeling ${m.name.toLowerCase()}`, `/mood/${m.slug}`)
  }, [m])
  if (!m) return <NotFound />
  const others = moods.filter((x) => x.slug !== m.slug)
  const ex = exercises.find((e) => e.slug === m.exercise)
  const related = m.related.map(articleBySlug).filter((a) => !!a)

  return (
    <>
      <PageHero stage={stageFor[m.slug] ?? 'garden'} eyebrow={`You are feeling ${m.name.toLowerCase()}`} title={m.heading} intro={<p className="font-serif text-2xl italic">{m.welcome}</p>} />
      <article className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          {m.draft && <div className="mb-10"><DraftNote /></div>}
          <div className="mb-10 flex flex-wrap gap-6">
            <BookmarkButton id={`mood:${m.slug}`} label={`Feeling ${m.name.toLowerCase()}`} />
            <ListenButton text={`${m.heading}. ${m.body.join(' ')}`} />
          </div>
          <Reveal className="space-y-5 text-xl leading-relaxed text-parchment">
            {m.body.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          {m.remember && (
            <Reveal className="mt-14 border-l border-gold/60 pl-6">
              <p className="eyebrow mb-4">Remember</p>
              {m.remember.map((r) => <p key={r} className="font-serif text-2xl italic text-ivory">{r}</p>)}
            </Reveal>
          )}

          <Reveal className="mt-16 bg-charcoal p-8 md:p-10">
            <p className="eyebrow">The Stoic principle · {m.principle.name}</p>
            <p className="mt-4 text-lg leading-relaxed text-parchment">{m.principle.text}</p>
          </Reveal>

          <Reveal className="mt-16">
            <p className="eyebrow">Practical advice</p>
            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {m.advice.map((a) => <li key={a} className="py-4 text-parchment">{a}</li>)}
            </ul>
          </Reveal>

          <div className="mt-20 space-y-12">
            <p className="eyebrow">From the ancient sources</p>
            {m.quotes.map((q) => <QuoteBlock key={q} id={q} size="sm" />)}
          </div>

          <Rule className="my-16" />

          {ex && (
            <Reveal>
              <p className="eyebrow">A guided exercise · {ex.title}</p>
              <p className="mt-3 text-stone">{ex.purpose}</p>
              <ol className="mt-6 space-y-3">
                {ex.steps.map((s, n) => <li key={s} className="flex gap-4 text-lg text-parchment"><span className="font-serif text-gold">{n + 1}.</span>{s}</li>)}
              </ol>
              {ex.closing && <p className="mt-6 font-serif text-lg italic text-stone">{ex.closing}</p>}
            </Reveal>
          )}

          <Reveal className="mt-16 grid gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow">A question to sit with</p>
              <p className="mt-4 font-serif text-2xl italic text-ivory">“{m.reflection}”</p>
            </div>
            <div>
              <p className="eyebrow">Today’s practice</p>
              <p className="mt-4 text-lg text-parchment">{m.practice}</p>
            </div>
          </Reveal>
          <Reveal className="mt-14 flex flex-wrap gap-4">
            <Button to={`/journal?prompt=${encodeURIComponent(m.reflection)}`}>Write about this</Button>
            <Button to="/journal" variant="ghost">Just write freely</Button>
          </Reveal>

          {related.length > 0 && (
            <Reveal className="mt-20">
              <p className="eyebrow mb-5">Further reading</p>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {related.map((a) => (
                  <li key={a!.slug}>
                    <Link to={`/library/${a!.slug}`} className="group flex items-center justify-between gap-4 py-5">
                      <span>
                        <span className="block font-serif text-2xl text-ivory group-hover:text-gold">{a!.title}</span>
                        <span className="text-sm text-stone">{a!.category} · {a!.minutes} min read</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-stone group-hover:text-gold" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <p className="mt-14 text-sm text-ash">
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
