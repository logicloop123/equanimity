import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Reveal } from '../components/ui'
import { courses, lessonKey, totalLessons } from '../content/courses'
import { useLocal } from '../lib/store'

export default function Learn() {
  const [done] = useLocal<string[]>('lessons-done', [])
  return (
    <>
      <PageHero stage="academy" eyebrow="Learn" title="Learning Paths" intro="Structured courses, from your first encounter with Stoicism to living it day by day." />
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-stone">You have completed <span className="text-gold">{done.length}</span> of {totalLessons} lessons. Progress is saved only in this browser.</p>
          <div className="mt-16 space-y-20">
            {courses.map((c) => {
              const n = c.lessons.filter((l) => done.includes(lessonKey(c.slug, l.slug))).length
              return (
                <Reveal key={c.slug}>
                  <div id={c.slug} className="grid scroll-mt-28 gap-8 border-t border-white/10 pt-10 md:grid-cols-[8rem_1fr]">
                    <span className="font-serif text-6xl text-gold/80">{c.number}</span>
                    <div>
                      <Link to={`/learn/${c.slug}`} className="group inline-flex items-center gap-4">
                        <h2 className="text-4xl text-ivory group-hover:text-gold">{c.title}</h2>
                        <ArrowRight className="h-5 w-5 text-stone group-hover:text-gold" />
                      </Link>
                      <p className="mt-3 max-w-2xl text-stone">{c.intro}</p>
                      <div className="mt-5 h-px w-full max-w-md bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={c.lessons.length} aria-valuenow={n} aria-label={`${c.title} progress`}>
                        <div className="h-px bg-gold transition-all" style={{ width: `${(n / c.lessons.length) * 100}%` }} />
                      </div>
                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-ash">{n} / {c.lessons.length} complete</p>
                      <ol className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                        {c.lessons.map((l, i) => {
                          const ok = done.includes(lessonKey(c.slug, l.slug))
                          return (
                            <li key={l.slug}>
                              <Link to={`/learn/${c.slug}/${l.slug}`} className="group flex gap-4 text-parchment hover:text-gold">
                                <span className="w-16 shrink-0 text-[0.68rem] uppercase leading-7 tracking-[0.2em] text-stone">{ok ? <Check className="mt-1.5 h-3.5 w-3.5 text-gold" aria-label="Completed" /> : `Lesson ${i + 1}`}</span>
                                {l.title}
                              </Link>
                            </li>
                          )
                        })}
                      </ol>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
