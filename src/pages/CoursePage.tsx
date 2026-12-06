import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Button, Reveal } from '../components/ui'
import { courseBySlug, lessonKey } from '../content/courses'
import { trackView, useLocal } from '../lib/store'
import NotFound from './NotFound'

export default function CoursePage() {
  const { course = '' } = useParams()
  const c = courseBySlug(course)
  const [done] = useLocal<string[]>('lessons-done', [])
  useEffect(() => { if (c) trackView(c.title, `/learn/${c.slug}`) }, [c])
  if (!c) return <NotFound />
  const next = c.lessons.find((l) => !done.includes(lessonKey(c.slug, l.slug))) ?? c.lessons[0]
  const n = c.lessons.length - c.lessons.filter((l) => !done.includes(lessonKey(c.slug, l.slug))).length

  return (
    <>
      <PageHero stage={c.stage} eyebrow={`Learning path ${c.number}`} title={c.title} intro={c.intro} />
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="eyebrow">Historical context</p>
            <p className="mt-4 text-lg text-parchment">{c.context}</p>
          </Reveal>
          <p className="mt-12 text-sm text-stone">{n} of {c.lessons.length} lessons complete</p>
          <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {c.lessons.map((l, i) => {
              const ok = done.includes(lessonKey(c.slug, l.slug))
              return (
                <li key={l.slug}>
                  <Link to={`/learn/${c.slug}/${l.slug}`} className="group flex items-center gap-6 py-5">
                    <span className="w-8 font-serif text-xl text-gold">{i + 1}</span>
                    <span className="flex-1 font-serif text-2xl text-ivory group-hover:text-gold">{l.title}</span>
                    {ok && <Check className="h-4 w-4 text-gold" aria-label="Completed" />}
                  </Link>
                </li>
              )
            })}
          </ol>
          <div className="mt-12 flex flex-wrap gap-4">
            <Button to={`/learn/${c.slug}/${next.slug}`}>{n === 0 ? 'Begin the path' : n === c.lessons.length ? 'Revisit lesson 1' : 'Continue'}</Button>
            <Button to="/learn" variant="ghost">All paths</Button>
          </div>
        </div>
      </section>
    </>
  )
}
