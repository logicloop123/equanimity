import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Reveal, SectionHeading } from '../components/ui'
import { Stage } from '../components/scenes/Stage'
import { exercises } from '../content/practice'
import { experienceList } from '../content/experiences'

export default function Experiences() {
  return (
    <>
      <PageHero stage="colosseum" eyebrow="Experiences" title="Philosophy, practised" intro="The Stoics believed philosophy is proven in conduct, not conversation. These are places to practise." />

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-[1300px] gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {experienceList.map((x, i) => (
            <Reveal key={x.slug} delay={(i % 3) * 0.08}>
              <Link to={`/experiences/${x.slug}`} className="group relative block aspect-[4/3] overflow-hidden bg-ink">
                <div className="absolute inset-0 opacity-55 transition-all duration-1000 group-hover:scale-[1.04] group-hover:opacity-90"><Stage name={x.stage} /></div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <h2 className="text-3xl text-ivory group-hover:text-gold">{x.title}</h2>
                  <p className="mt-2 text-sm text-parchment">{x.line}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.24em] text-stone group-hover:text-gold">Begin <ArrowRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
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
                  {e.steps.map((s, i) => <li key={s} className="flex gap-4 text-parchment"><span className="text-stone">{i + 1}.</span>{s}</li>)}
                </ol>
                {e.closing && <p className="mt-5 pl-10 font-serif italic text-stone">{e.closing}</p>}
                <Link to={`/journal?prompt=${encodeURIComponent(e.steps[0])}`} className="link-draw ml-10 mt-5 inline-block text-sm text-gold">Write it in The Quiet Page</Link>
              </details>
            ))}
          </div>
          <p className="mt-12 text-sm text-ash">These exercises support reflection. They are not a substitute for professional mental healthcare.</p>
        </div>
      </section>
    </>
  )
}
