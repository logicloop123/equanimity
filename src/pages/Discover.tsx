import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { InPreparation, Reveal, SectionHeading } from '../components/ui'
import { aboutStoicism } from '../content/site'
import { virtues } from '../content/virtues'
import { philosophers } from '../content/philosophers'
import { glossary } from '../content/practice'

const eras = ['Early Stoa', 'Middle Stoa', 'Roman Stoa'] as const

export default function Discover() {
  return (
    <>
      <PageHero stage="mountain" eyebrow="Discover" title="Discover Stoicism" intro="An ancient school of philosophy, founded in Athens around 300 BCE — and still one of the most practical guides to living well." />

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Why practise Stoicism today?</p>
            <div className="mt-6 space-y-5 text-lg text-parchment">
              {aboutStoicism.why.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">More than a self-help method</p>
            <p className="mt-6 text-lg text-parchment">
              The ancient Stoics treated philosophy as one connected system of three disciplines: <em className="text-gold-soft">Ethics</em> (how
              should we live?), <em className="text-gold-soft">Logic</em> (how should we think?) and <em className="text-gold-soft">Physics</em> (how
              does the world work, and where do we stand in it?). Equanimity will explore all three, not only the practical techniques.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="virtues" className="scroll-mt-24 bg-charcoal px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading align="left" eyebrow="The Four Cardinal Virtues" title="Wisdom, Courage, Justice, Temperance" />
          <div className="mt-14 grid gap-px bg-white/5 md:grid-cols-2">
            {virtues.map((v) => (
              <Link key={v.slug} to={`/discover/virtues/${v.slug}`} className="group bg-charcoal p-10 transition-colors hover:bg-slate">
                <p className="font-serif italic text-gold">{v.greek}</p>
                <h3 className="mt-2 text-4xl text-ivory group-hover:text-gold">{v.name}</h3>
                <p className="mt-3 text-stone">{v.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="philosophers" className="scroll-mt-24 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading align="left" eyebrow="The Philosophers’ Library" title="The evolution of Stoicism" intro="Stoicism developed over five centuries, from the painted porch in Athens to the court of a Roman emperor." />
          <div className="mt-14 grid gap-12 lg:grid-cols-3">
            {eras.map((era) => (
              <Reveal key={era}>
                <p className="eyebrow">{era}</p>
                <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                  {philosophers.filter((p) => p.era === era).map((p) => (
                    <li key={p.slug}>
                      <Link to={`/discover/philosophers/${p.slug}`} className="group flex items-center justify-between py-4">
                        <span>
                          <span className="block font-serif text-2xl text-ivory group-hover:text-gold">{p.name}</span>
                          <span className="block text-sm text-stone">{p.ready ? p.dates : 'Profile in preparation'}</span>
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

      <section id="concepts" className="scroll-mt-24 bg-charcoal px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <SectionHeading align="left" eyebrow="The Stoic Concepts" title="A small dictionary of a large philosophy" />
          <dl className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {glossary.map((g) => (
              <Reveal key={g.term}>
                <dt className="font-serif text-2xl italic text-gold-soft">{g.term}</dt>
                <dd className="mt-2 text-parchment">{g.definition}</dd>
              </Reveal>
            ))}
          </dl>
          <div className="mt-16">
            <InPreparation phase={2}>
              Full pages for the Three Disciplines, the Stoic Concepts (Oikeiosis, Prosoche, Kathēkon, Preferred Indifferents…),
              the Human Mind (impressions, assent, passions, eupatheiai) and an illustrated historical timeline.
            </InPreparation>
          </div>
        </div>
      </section>
    </>
  )
}
