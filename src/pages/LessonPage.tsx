import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Reveal, Rule } from '../components/ui'
import { ListenButton, QuoteBlock } from '../components/ui/extras'
import { courseBySlug, lessonKey } from '../content/courses'
import type { QuizQuestion } from '../content/types'
import { sfx } from '../lib/sound'
import { logActivity, trackView, useLocal } from '../lib/store'
import NotFound from './NotFound'

export default function LessonPage() {
  const { course = '', lesson = '' } = useParams()
  const c = courseBySlug(course)
  const i = c ? c.lessons.findIndex((l) => l.slug === lesson) : -1
  const l = c?.lessons[i]
  const [done, setDone] = useLocal<string[]>('lessons-done', [])
  useEffect(() => { if (c && l) trackView(l.title, `/learn/${c.slug}/${l.slug}`) }, [c, l])
  if (!c || !l) return <NotFound />
  const key = lessonKey(c.slug, l.slug)
  const complete = done.includes(key)
  const prev = c.lessons[i - 1]
  const next = c.lessons[i + 1]

  const markDone = () => {
    if (complete) { setDone(done.filter((d) => d !== key)); return }
    setDone([key, ...done])
    sfx('complete')
    logActivity('lesson', `Completed lesson: ${l.title}`, `/learn/${c.slug}/${l.slug}`)
  }

  return (
    <>
      <PageHero stage={c.stage} eyebrow={`${c.title} · Lesson ${i + 1} of ${c.lessons.length}`} title={l.title} />
      <article className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 flex flex-wrap gap-6"><ListenButton text={`${l.title}. ${l.body.join(' ')}`} /></div>
          <Reveal className="space-y-6 text-xl leading-relaxed text-parchment">{l.body.map((p) => <p key={p}>{p}</p>)}</Reveal>
          <Reveal className="mt-14 bg-charcoal p-8 md:p-10">
            <p className="eyebrow">An everyday example</p>
            <p className="mt-4 text-lg text-parchment">{l.example}</p>
          </Reveal>
          {l.quote && <div className="mt-16"><QuoteBlock id={l.quote} size="sm" /></div>}
          <Rule className="my-16" />
          <Reveal className="grid gap-12 md:grid-cols-2">
            <div><p className="eyebrow">Exercise</p><p className="mt-4 text-lg text-parchment">{l.exercise}</p></div>
            <div>
              <p className="eyebrow">Reflection</p>
              <p className="mt-4 font-serif text-2xl italic text-ivory">“{l.reflection}”</p>
              <Link to={`/journal?prompt=${encodeURIComponent(l.reflection)}`} className="link-draw mt-5 inline-block text-sm text-gold">Reflect in The Quiet Page</Link>
            </div>
          </Reveal>
          <div className="mt-20">
            <p className="eyebrow">Check your understanding</p>
            <div className="mt-8 space-y-12">{l.quiz.map((q, n) => <Quiz key={l.slug + n} q={q} />)}</div>
          </div>
          <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-white/10 pt-10">
            <button type="button" onClick={markDone} aria-pressed={complete} className={`inline-flex items-center gap-3 px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.28em] transition-colors ${complete ? 'border border-gold text-gold' : 'bg-ivory text-ink hover:bg-gold'}`}>
              {complete ? <><Check className="h-4 w-4" /> Completed</> : 'Mark lesson complete'}
            </button>
            {complete && next && <Link to={`/learn/${c.slug}/${next.slug}`} className="link-draw text-sm text-gold">Next: {next.title}</Link>}
          </div>
          <nav className="mt-16 flex justify-between gap-6 border-t border-white/10 pt-8" aria-label="Lessons">
            {prev ? <Link to={`/learn/${c.slug}/${prev.slug}`} className="inline-flex items-center gap-3 font-serif text-lg text-parchment hover:text-gold"><ArrowLeft className="h-4 w-4" />{prev.title}</Link> : <Link to={`/learn/${c.slug}`} className="font-serif text-lg text-parchment hover:text-gold">← Course overview</Link>}
            {next ? <Link to={`/learn/${c.slug}/${next.slug}`} className="inline-flex items-center gap-3 text-right font-serif text-lg text-parchment hover:text-gold">{next.title}<ArrowRight className="h-4 w-4" /></Link> : <Link to="/learn" className="font-serif text-lg text-parchment hover:text-gold">All paths →</Link>}
          </nav>
        </div>
      </article>
    </>
  )
}

export function Quiz({ q }: { q: QuizQuestion }) {
  const [pick, setPick] = useState<number | null>(null)
  const answered = pick !== null
  return (
    <fieldset>
      <legend className="font-serif text-2xl text-ivory">{q.q}</legend>
      <div className="mt-5 grid gap-2">
        {q.options.map((o, n) => {
          const state = !answered ? '' : n === q.answer ? 'border-gold text-gold' : n === pick ? 'border-bronze text-stone line-through' : 'opacity-50'
          return (
            <button key={o} type="button" disabled={answered} onClick={() => { setPick(n); sfx(n === q.answer ? 'success' : 'error') }} className={`border border-white/10 px-5 py-3 text-left text-parchment transition-colors enabled:hover:border-gold/60 ${state}`}>
              {o}
            </button>
          )
        })}
      </div>
      {answered && (
        <div className="mt-4" aria-live="polite">
          <p className="text-sm uppercase tracking-[0.2em] text-gold">{pick === q.answer ? 'Correct' : 'Not quite'}</p>
          <p className="mt-2 text-parchment">{q.why}</p>
          <button type="button" onClick={() => setPick(null)} className="link-draw mt-3 text-xs text-stone">Try again</button>
        </div>
      )}
    </fieldset>
  )
}
