import { Link } from 'react-router-dom'
import { PageHero } from '../components/layout/Layout'
import { Reveal } from '../components/ui'
import { moods } from '../content/moods'

export default function MoodIndex() {
  return (
    <>
      <PageHero stage="garden" eyebrow="My Mood" title="How are you feeling today?" intro="There is no wrong answer. Choose what is closest, and we will begin from there." />
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-[1100px] gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {moods.map((m, i) => (
            <Reveal key={m.slug} delay={(i % 3) * 0.06}>
              <Link to={`/mood/${m.slug}`} className="group block h-full bg-ink p-8 transition-colors duration-500 hover:bg-charcoal">
                <h2 className="text-3xl text-ivory transition-colors group-hover:text-gold">{m.name}</h2>
                <p className="mt-2 font-serif text-lg italic text-stone">{m.heading}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-14 max-w-xl text-center text-sm text-ash">
          Stoic philosophy can offer perspective. It is not a replacement for medical or psychological care. If you are in crisis,
          please contact local emergency services or a crisis line.
        </p>
      </section>
    </>
  )
}
