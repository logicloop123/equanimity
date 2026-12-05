import { PageHero } from '../components/layout/Layout'
import { InPreparation, Reveal, SectionHeading } from '../components/ui'

const books = [
  {
    title: 'Meditations',
    author: 'Marcus Aurelius',
    when: 'Written c. 170–180 CE, in Greek',
    about: 'Private notes the emperor wrote to himself, never intended for publication — many probably during long military campaigns. Twelve short books of self-examination on duty, mortality, other people and the discipline of one’s own mind.',
    translation: 'George Long (1862)',
  },
  {
    title: 'Letters from a Stoic',
    author: 'Seneca',
    when: 'Written c. 63–65 CE, in Latin',
    about: 'The Moral Letters to Lucilius: 124 letters to a younger friend, written in the last years of Seneca’s life. Warm, practical and personal — on time, friendship, wealth, grief, fear and the daily work of becoming better.',
    translation: 'Richard M. Gummere (1917–1925)',
  },
  {
    title: 'Discourses',
    author: 'Epictetus, recorded by Arrian',
    when: 'Early 2nd century CE, in Greek',
    about: 'The teachings of Epictetus as written down by his student Arrian. Four books survive. Lively, direct and often confrontational, they return again and again to what is “up to us” and what is not.',
    translation: 'George Long (1877) · Elizabeth Carter (1758)',
  },
  {
    title: 'Enchiridion',
    author: 'Epictetus, compiled by Arrian',
    when: 'Early 2nd century CE, in Greek',
    about: 'The “handbook”: a short summary of Epictetus’ teaching, designed to be kept close at hand. It opens with the distinction between what depends on us and what does not.',
    translation: 'George Long (1877) · Elizabeth Carter (1758)',
  },
  {
    title: 'On the Shortness of Life',
    author: 'Seneca',
    when: 'Mid-1st century CE, in Latin',
    about: 'An essay addressed to Paulinus arguing that life is not short — we make it short by wasting it. A classic meditation on attention, busyness and how we spend our time.',
    translation: 'Aubrey Stewart (1900)',
  },
]

const categories = [
  'Foundations', 'The Three Disciplines', 'The Four Virtues', 'Stoic Concepts', 'The Human Mind', 'The Philosophers',
  'Life & Relationships', 'Personal Development', 'Stoicism in Modern Life', 'The Stoic Practice', 'Stoic Debates', 'The Reading Room',
]

export default function Library() {
  return (
    <>
      <PageHero stage="academy" eyebrow="Library" title="The Stoic Library" intro="Long-form reading for the patient: articles, debates, and the ancient texts themselves." />

      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <SectionHeading align="left" eyebrow="The Reading Room" title="The classical texts" intro="Only public-domain translations will be reproduced here. Modern translations are recommended, never copied." />
          <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {books.map((b) => (
              <Reveal key={b.title}>
                <article className="grid gap-6 py-10 md:grid-cols-[1fr_1.6fr]">
                  <div>
                    <h3 className="font-serif text-3xl italic text-ivory">{b.title}</h3>
                    <p className="mt-2 text-gold">{b.author}</p>
                    <p className="mt-1 text-sm text-stone">{b.when}</p>
                  </div>
                  <div>
                    <p className="text-parchment">{b.about}</p>
                    <p className="mt-4 text-xs uppercase tracking-[0.2em] text-ash">Public-domain translation · {b.translation}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <SectionHeading align="left" eyebrow="Articles" title="Twelve rooms of the library" />
          <ol className="mt-12 grid gap-x-12 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => (
              <li key={c} className="flex gap-4 border-b border-white/10 pb-4 font-serif text-xl text-parchment">
                <span className="w-8 text-gold/80">{i + 1}</span>{c}
              </li>
            ))}
          </ol>
          <div className="mt-14">
            <InPreparation phase={8}>Detailed articles with historical context, examples, references, key takeaways and reading guides for each classical text.</InPreparation>
          </div>
        </div>
      </section>
    </>
  )
}
