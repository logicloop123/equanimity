import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { InPreparation, Reveal, SectionHeading } from '../components/ui'
import { exercises, scenarios } from '../content/practice'

export default function Experiences() {
  return (
    <>
      <PageHero stage="colosseum" eyebrow="Experiences" title="Philosophy, practised" intro="The Stoics believed philosophy is proven in conduct, not conversation. These are places to practise." />

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading align="left" eyebrow="A first round" title="What would a Stoic do?" intro="Five everyday situations. Choose a response, then read why." />
          <ScenarioRound />
        </div>
      </section>

      <section className="bg-charcoal px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading align="left" eyebrow="Stoic exercises" title="Six classical practices" />
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {exercises.map((e) => (
              <details key={e.slug} className="group py-6">
                <summary className="flex cursor-pointer list-none items-baseline gap-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-gold">{e.number}</span>
                  <span className="flex-1">
                    <span className="block font-serif text-2xl text-ivory group-hover:text-gold">{e.title}</span>
                    <span className="block text-sm text-stone">{e.purpose}</span>
                  </span>
                  <ChevronDown className="h-4 w-4 text-stone transition-transform group-open:rotate-180" />
                </summary>
                <ol className="mt-6 space-y-3 pl-10">
                  {e.steps.map((s, i) => (
                    <li key={s} className="flex gap-4 text-parchment"><span className="text-stone">{i + 1}.</span>{s}</li>
                  ))}
                </ol>
                {e.closing && <p className="mt-5 pl-10 font-serif italic text-stone">{e.closing}</p>}
              </details>
            ))}
          </div>
          <div className="mt-16">
            <InPreparation phase={7}>
              The full Dichotomy of Control experience (50+ scenarios across career, study, relationships and daily life), Memento Mori,
              Negative Visualisation, The Pause with guided breathing, The Stoic Test and Stoic Debates.
            </InPreparation>
          </div>
        </div>
      </section>
    </>
  )
}

function ScenarioRound() {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const done = Object.keys(answers).length
  const right = scenarios.filter((s) => answers[s.id] === s.preferred).length

  return (
    <div className="mt-12 space-y-14">
      {scenarios.map((s, n) => {
        const chosen = answers[s.id]
        const answered = chosen !== undefined
        return (
          <Reveal key={s.id}>
            <fieldset>
              <legend className="w-full">
                <span className="eyebrow">Scenario {n + 1} · {s.title}</span>
                <span className="mt-3 block font-serif text-2xl text-ivory">{s.situation}</span>
              </legend>
              <div className="mt-6 space-y-2">
                {s.options.map((o, i) => {
                  const isPreferred = i === s.preferred
                  const style = !answered
                    ? 'border-white/10 hover:border-gold/70 hover:bg-white/[0.02]'
                    : isPreferred
                      ? 'border-gold bg-gold/10 text-ivory'
                      : i === chosen
                        ? 'border-white/25 text-stone'
                        : 'border-white/5 text-ash'
                  return (
                    <button
                      key={o}
                      type="button"
                      disabled={answered}
                      onClick={() => setAnswers((a) => ({ ...a, [s.id]: i }))}
                      className={`flex w-full items-center gap-4 border px-5 py-3.5 text-left text-parchment transition-all duration-300 disabled:cursor-default ${style}`}
                    >
                      <span className="font-serif text-gold">{'ABCD'[i]}</span>
                      <span className="flex-1">{o}</span>
                      {answered && isPreferred && <Check className="h-4 w-4 text-gold" />}
                    </button>
                  )
                })}
              </div>
              {answered && (
                <p className="mt-5 border-l border-gold/60 pl-5 text-parchment" aria-live="polite">
                  <span className="mr-2 text-[0.68rem] uppercase tracking-[0.22em] text-gold">{chosen === s.preferred ? 'A Stoic choice' : 'Consider'}</span>
                  {s.explanation}
                </p>
              )}
            </fieldset>
          </Reveal>
        )
      })}
      {done === scenarios.length && (
        <div className="border border-gold/30 p-8 text-center">
          <p className="font-serif text-3xl text-ivory">{right} of {scenarios.length}</p>
          <p className="mt-2 text-stone">This is not a test of worth — only a mirror. Each answer is a small rehearsal for the real moment.</p>
          <button type="button" onClick={() => setAnswers({})} className="link-draw mt-6 text-sm text-gold">Begin again</button>
        </div>
      )}
    </div>
  )
}
