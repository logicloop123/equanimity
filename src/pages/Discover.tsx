import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Reveal, SectionHeading } from '../components/ui'
import { aboutStoicism } from '../content/site'
import { virtues } from '../content/virtues'
import { philosophers, timeline } from '../content/philosophers'
import { concepts } from '../content/concepts'
import { glossary } from '../content/practice'

const eras = [
  ['Early Stoa', 'Athens, c. 300–130 BCE. The founders build the system.'],
  ['Middle Stoa', 'c. 130–50 BCE. Stoicism becomes practical and reaches Rome.'],
  ['Roman Stoa', '1st–2nd century CE. The writings that survive and speak to us today.'],
] as const

export default function Discover() {
  const disciplines = concepts.filter((c) => c.group === 'discipline')
  const core = concepts.filter((c) => c.group === 'concept')
  const mind = concepts.filter((c) => c.group === 'mind')

  return (
    <>
      <PageHero stage="mountain" eyebrow="Discover" title="Discover Stoicism" intro="An ancient school of philosophy, founded in Athens around 300 BCE — and still one of the most practical guides to living well." />

      <nav aria-label="On this page" className="sticky top-[60px] z-30 border-y border-white/5 bg-ink/90 backdrop-blur">
        <ul className="mx-auto flex max-w-[1200px] gap-6 overflow-x-auto px-6 py-3 text-[0.68rem] uppercase tracking-[0.22em] text-stone lg:px-10">
          {[['foundations', 'Foundations'], ['disciplines', 'Three Disciplines'], ['virtues', 'Virtues'], ['concepts', 'Concepts'], ['mind', 'The Human Mind'], ['philosophers', 'Philosophers'], ['timeline', 'Timeline'], ['glossary', 'Glossary']].map(([id, label]) => (
            <li key={id} className="shrink-0"><a href={`#${id}`} className="link-draw hover:text-gold">{label}</a></li>
          ))}
        </ul>
      </nav>

      <section id="foundations" className="scroll-mt-32 px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">What is Stoicism?</p>
            <div className="mt-6 space-y-5 text-lg text-parchment">{aboutStoicism.what.map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Why practise it today?</p>
            <div className="mt-6 space-y-5 text-lg text-parchment">{aboutStoicism.why.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="mt-10 border-l border-gold/60 pl-5">
              <p className="eyebrow mb-3">A common misunderstanding</p>
              <p className="font-serif text-xl italic text-ivory">{aboutStoicism.notEmotionless}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="disciplines" className="scroll-mt-32 bg-charcoal px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading align="left" eyebrow="The Three Disciplines" title="Ethics, Logic, Physics" intro="The ancient Stoics compared philosophy to a fertile field: logic is the protecting wall, physics the soil and trees, and ethics the fruit. Stoicism is not only a set of techniques — it is a whole way of understanding life." />
          <div className="mt-14 grid gap-px bg-white/5 md:grid-cols-3">
            {disciplines.map((d) => (
              <Link key={d.slug} to={`/discover/concepts/${d.slug}`} className="group bg-charcoal p-10 transition-colors hover:bg-slate">
                <h3 className="text-4xl text-ivory group-hover:text-gold">{d.name}</h3>
                <p className="mt-3 font-serif text-xl italic text-stone">{d.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="virtues" className="scroll-mt-32 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading align="left" eyebrow="The Four Cardinal Virtues" title="Wisdom, Courage, Justice, Temperance" />
          <div className="mt-14 grid gap-px bg-white/5 md:grid-cols-2">
            {virtues.map((v) => (
              <Link key={v.slug} to={`/discover/virtues/${v.slug}`} className="group bg-ink p-10 transition-colors hover:bg-charcoal">
                <p className="font-serif italic text-gold">{v.greek}</p>
                <h3 className="mt-2 text-4xl text-ivory group-hover:text-gold">{v.name}</h3>
                <p className="mt-3 text-stone">{v.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConceptGrid id="concepts" eyebrow="The Stoic Concepts" title="The ideas that make Stoicism unique" items={core} dark />
      <ConceptGrid id="mind" eyebrow="The Human Mind" title="Impressions, assent and the emotions" intro="Stoicism is often misunderstood as a philosophy of suppressing emotion. In fact the Stoics developed a careful psychology of how feelings arise — and how judgement shapes them." items={mind} />

      <section id="philosophers" className="scroll-mt-32 bg-charcoal px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading align="left" eyebrow="The Philosophers’ Library" title="The evolution of Stoicism" />
          <div className="mt-14 grid gap-12 lg:grid-cols-3">
            {eras.map(([era, desc]) => (
              <Reveal key={era}>
                <p className="eyebrow">{era}</p>
                <p className="mt-2 text-sm text-stone">{desc}</p>
                <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                  {philosophers.filter((p) => p.era === era).map((p) => (
                    <li key={p.slug}>
                      <Link to={`/discover/philosophers/${p.slug}`} className="group flex items-center justify-between py-4">
                        <span>
                          <span className="block font-serif text-2xl text-ivory group-hover:text-gold">{p.name}</span>
                          <span className="block text-sm text-stone">{p.dates}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 text-stone group-hover:text-gold" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="scroll-mt-32 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[900px]">
          <SectionHeading align="left" eyebrow="Timeline" title="Five centuries in the Painted Porch — and beyond" intro="Ancient dates are approximate." />
          <ol className="relative mt-14 border-l border-gold/30">
            {timeline.map((t) => (
              <Reveal key={t.year + t.event}>
                <li className="relative mb-10 pl-10">
                  <span className="absolute -left-[5px] top-2 block h-2.5 w-2.5 rotate-45 bg-gold" aria-hidden />
                  <p className="font-serif text-2xl text-gold-soft">{t.year}</p>
                  <p className="mt-1 text-parchment">{t.event}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ash">{t.era}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="glossary" className="scroll-mt-32 bg-charcoal px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading align="left" eyebrow="Glossary" title="A small dictionary" />
          <dl className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {glossary.map((g) => (
              <div key={g.term}>
                <dt className="font-serif text-2xl italic text-gold-soft">{g.term}</dt>
                <dd className="mt-2 text-parchment">{g.definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}

function ConceptGrid({ id, eyebrow, title, intro, items, dark }: { id: string; eyebrow: string; title: string; intro?: string; items: typeof concepts; dark?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-32 px-6 py-24 lg:px-10 ${dark ? 'bg-charcoal' : ''}`}>
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading align="left" eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-14 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <Link key={c.slug} to={`/discover/concepts/${c.slug}`} className="group border-b border-r border-white/10 p-8 transition-colors hover:bg-white/[0.025]">
              <h3 className="font-serif text-2xl text-ivory group-hover:text-gold">{c.name}</h3>
              {c.greek && <p className="text-sm italic text-ash">{c.greek}</p>}
              <p className="mt-3 text-sm text-stone">{c.short}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
