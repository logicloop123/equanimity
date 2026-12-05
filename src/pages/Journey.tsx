import { useEffect, useState } from 'react'
import { PageHero } from '../components/layout/Layout'
import { Button, InPreparation, Reveal } from '../components/ui'
import { countChallengesDone, loadEntries } from '../lib/journal'

const achievements = [
  ['First Steps', 'Begin your first learning path.'],
  ['The Observer', 'Complete a week of evening reviews.'],
  ['The Disciplined', 'Practise the daily challenge seven times.'],
  ['The Reader', 'Finish a work in the Reading Room.'],
  ['The Reflector', 'Write thirty pages in The Quiet Page.'],
]

export default function Journey() {
  const [pages, setPages] = useState(0)
  const [challenges, setChallenges] = useState(0)
  useEffect(() => {
    setPages(loadEntries().length)
    setChallenges(countChallengesDone())
  }, [])

  return (
    <>
      <PageHero stage="horizon" eyebrow="My Journey" title="The person you are becoming" intro="A quiet record of your practice — never a scoreboard." />
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1000px]">
          <p className="eyebrow">On this device</p>
          <div className="mt-6 grid gap-px bg-white/5 sm:grid-cols-2">
            <Reveal className="bg-ink p-10"><p className="font-serif text-6xl text-ivory">{pages}</p><p className="mt-2 text-stone">pages in The Quiet Page</p></Reveal>
            <Reveal className="bg-ink p-10" delay={0.1}><p className="font-serif text-6xl text-ivory">{challenges}</p><p className="mt-2 text-stone">daily challenges practised</p></Reveal>
          </div>
          <div className="mt-20">
            <p className="eyebrow">Achievements — subtle, and only for you</p>
            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {achievements.map(([name, how]) => (
                <li key={name} className="flex flex-wrap items-baseline justify-between gap-4 py-5">
                  <span className="font-serif text-2xl text-parchment">{name}</span>
                  <span className="text-sm text-stone">{how}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-16">
            <InPreparation phase={9}>
              With a free account you will see completed lessons, learning progress, favourite quotations, recently viewed content and activity
              history — saved privately and available on any device. An account is only ever needed for personal data.
            </InPreparation>
          </div>
          <div className="mt-12"><Button to="/journal" variant="ghost">Open The Quiet Page</Button></div>
        </div>
      </section>
    </>
  )
}
