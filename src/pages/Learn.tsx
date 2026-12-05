import { PageHero } from '../components/layout/Layout'
import { InPreparation, Reveal } from '../components/ui'
import { courses } from '../content/practice'

export default function Learn() {
  return (
    <>
      <PageHero stage="academy" eyebrow="Learn" title="Learning Paths" intro="Structured courses, from your first encounter with Stoicism to living it day by day." />
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <InPreparation phase={5}>
            Lessons, quizzes and saved progress open in Phase 5. Below is the full curriculum so you can see where each path leads.
          </InPreparation>
          <div className="mt-16 space-y-20">
            {courses.map((c) => (
              <Reveal key={c.slug}>
                <div id={c.slug} className="grid scroll-mt-28 gap-8 border-t border-white/10 pt-10 md:grid-cols-[8rem_1fr]">
                  <span className="font-serif text-6xl text-gold/80">{c.number}</span>
                  <div>
                    <h2 className="text-4xl text-ivory">{c.title}</h2>
                    <ol className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                      {c.lessons.map((l, i) => (
                        <li key={l} className="flex gap-4 text-parchment">
                          <span className="w-16 shrink-0 text-[0.68rem] uppercase tracking-[0.2em] leading-7 text-stone">Lesson {i + 1}</span>
                          {l}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
