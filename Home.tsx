import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Check, ChevronDown, Compass, Feather, Lock } from 'lucide-react'
import { Stage } from '../components/scenes/Stage'
import { Button, Reveal, Rule, SectionHeading } from '../components/ui'
import { aboutStoicism, brand, closingMessage, stages } from '../content/site'
import { quotes } from '../content/quotes'
import { dailyQuestions } from '../content/questions'
import { moods } from '../content/moods'
import { virtues } from '../content/virtues'
import { featuredPhilosophers, philosopherName, philosophers } from '../content/philosophers'
import { courses } from '../content/practice'
import { formatLongDate, pickForToday, todayKey } from '../lib/daily'
import { sfx } from '../lib/sound'
import type { StageName } from '../content/types'
import { logActivity } from '../lib/store'

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <TodaysWisdom />
      <MoodPrompt />
      <Virtues />
      <Philosophers />
      <Challenge />
      <LearningPaths />
      <QuietPageIntro />
      <Growth />
      <Closing />
    </>
  )
}

/* 0 ─ Hero: a different scene greets you each time you open the site */
const heroScenes: StageName[] = ['hero', 'mountain', 'garden', 'temple', 'horizon', 'academy', 'colosseum']
function pickHeroScene(): StageName {
  const last = sessionStorage.getItem('equanimity:hero-scene') ?? localStorage.getItem('equanimity:hero-scene')
  const options = heroScenes.filter((s) => s !== last)
  const next = options[Math.floor(Math.random() * options.length)]
  localStorage.setItem('equanimity:hero-scene', next)
  sessionStorage.setItem('equanimity:hero-scene', next)
  return next
}
let sessionScene: StageName | null = null // keep the same scene while moving around within one visit

function Hero() {
  const [scene] = useState<StageName>(() => (sessionScene ??= pickHeroScene()))
  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div key={scene} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }}>
        <Stage name={scene} curtains />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/45 to-transparent max-md:bg-ink/55" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto flex h-full max-w-[1500px] items-center px-6 lg:px-16">
        <div className="max-w-2xl">
          <motion.p className="eyebrow mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1.2 }}>
            A philosophy of living · A practice of becoming
          </motion.p>
          <h1 className="whitespace-nowrap text-[2.1rem] tracking-[0.16em] text-ivory min-[400px]:text-[2.5rem] sm:text-6xl md:text-7xl lg:text-[5rem]" aria-label={brand.name}>
            {brand.name.split('').map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="inline-block"
                initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.5 + i * 0.07, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 1.2 }}>
            <p className="mt-6 font-serif text-2xl italic text-parchment md:text-3xl">{brand.tagline}</p>
            <p className="mt-8 max-w-md text-parchment/85">
              Over two thousand years ago, the Stoics taught that we cannot command the world — only the way we meet it.
              Equanimity is a quiet place to learn that art, to practise it, and to write your way towards it.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="#introduction">Begin Your Journey</Button>
              <Button to="/discover" variant="ghost">Explore Stoicism</Button>
            </div>
          </motion.div>
        </div>
      </div>

      <a href="#introduction" aria-label="Scroll to introduction" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone transition-colors hover:text-gold">
        <ChevronDown className="h-6 w-6 animate-bounce" strokeWidth={1} />
      </a>
    </section>
  )
}

/* 1 ─ Introduction */
function Introduction() {
  const pillars = [
    { icon: BookOpen, title: 'Learn', text: 'Understand Stoic philosophy, its history and the people who lived it.', to: '/learn' },
    { icon: Compass, title: 'Experience', text: 'Put principles into practice through exercises, scenarios and quiet rituals.', to: '/experiences' },
    { icon: Feather, title: 'Reflect', text: 'Understand yourself through The Quiet Page — your private journal.', to: '/journal' },
  ]
  return (
    <section id="introduction" className="scroll-mt-16 px-6 py-32 lg:px-10 lg:py-44">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <SectionHeading align="left" eyebrow="I · Introduction" title={<>What is <em className="text-gold-soft">Stoicism</em>?</>} />
            <Reveal delay={0.1} className="mt-10 space-y-6 text-lg leading-relaxed text-parchment">
              {aboutStoicism.what.map((p) => <p key={p}>{p}</p>)}
            </Reveal>
          </div>
          <Reveal delay={0.2} className="self-end">
            <p className="eyebrow mb-6 text-stone">Stoicism encourages us to</p>
            <ul className="divide-y divide-white/5 border-y border-white/5">
              {aboutStoicism.encourages.map((e, i) => (
                <li key={e} className="flex gap-5 py-3.5 text-parchment">
                  <span className="w-6 font-serif text-gold">{['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'][i]}</span>
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-l border-gold/60 pl-5 font-serif text-xl italic text-ivory">{aboutStoicism.notEmotionless}</p>
          </Reveal>
        </div>

        <div className="mt-32 grid border-t border-white/10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <Link to={p.to} className="group block h-full border-b border-white/10 py-12 md:border-b-0 md:border-r md:px-10 md:last:border-r-0 md:first:pl-0">
                <p.icon className="h-6 w-6 text-gold" strokeWidth={1} />
                <h3 className="mt-6 text-4xl text-ivory transition-colors group-hover:text-gold">{p.title}</h3>
                <p className="mt-4 text-stone">{p.text}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.24em] text-parchment">
                  Enter <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 2 ─ Today's Wisdom */
function TodaysWisdom() {
  const q = pickForToday(quotes)
  const question = pickForToday(dailyQuestions).q
  return (
    <section className="relative overflow-hidden bg-charcoal px-6 py-32 lg:py-44">
      <div className="pointer-events-none absolute inset-0 opacity-[0.16]">
        <Stage name="temple" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-charcoal/70 to-ink" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="eyebrow">II · Today’s Wisdom</p>
          <p className="mt-3 text-xs tracking-[0.2em] text-stone">{formatLongDate().toUpperCase()}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <blockquote className="mt-14 font-serif text-3xl italic leading-snug text-ivory sm:text-4xl md:text-5xl">
            “{q.text}”
          </blockquote>
          <p className="mt-8 text-sm text-stone">
            <Link to={`/discover/philosophers/${q.philosopher}`} className="link-draw text-gold-soft">{philosopherName(q.philosopher)}</Link>, <em>{q.work}</em> {q.ref}
            <span className="block text-xs text-ash">Translated by {q.translator} (public domain)</span>
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-parchment">{q.meaning}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <Rule className="mx-auto mt-16 max-w-xs" />
          <p className="eyebrow mt-12 text-stone">A question to carry today</p>
          <p className="mx-auto mt-4 max-w-2xl font-serif text-2xl text-parchment">{question}</p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button to="/wisdom" variant="ghost">More Daily Wisdom</Button>
            <Button to="/journal" variant="ghost">Answer in The Quiet Page</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* 3 ─ How are you feeling */
function MoodPrompt() {
  return (
    <section className="px-6 py-32 lg:px-10 lg:py-44">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="III · My Mood"
          title={<>How are you feeling <em className="text-gold-soft">today</em>?</>}
          intro="Choose whatever is closest. Each feeling opens its own reading, reflection and practice — written for that feeling alone."
        />
        <Reveal delay={0.15} className="mt-16 flex flex-wrap justify-center gap-3">
          {moods.map((m) => (
            <Link
              key={m.slug}
              to={`/mood/${m.slug}`}
              className="border border-white/15 px-6 py-3 font-serif text-xl text-parchment transition-all duration-500 hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 hover:text-ivory"
            >
              {m.name}
            </Link>
          ))}
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mx-auto mt-14 max-w-xl text-center text-sm text-ash">
            Philosophy can offer perspective, but it is not a substitute for professional support. If you are in
            distress, please contact a doctor, therapist or local helpline.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* 4 ─ Four Cardinal Virtues */
function Virtues() {
  return (
    <section className="px-6 pb-32 lg:px-10 lg:pb-44">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading eyebrow="IV · The Four Cardinal Virtues" title="Four ways of being good" intro="For the Stoics, virtue was the only true good. Everything else — wealth, reputation, comfort — matters far less than the character we bring to it." />
        <div className="mt-20 grid gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {virtues.map((v, i) => (
            <Reveal key={v.slug} delay={i * 0.1}>
              <Link to={`/discover/virtues/${v.slug}`} className="group relative block h-[30rem] overflow-hidden bg-ink">
                <div className="absolute inset-0 opacity-50 transition-all duration-1000 group-hover:scale-105 group-hover:opacity-80">
                  <Stage name={v.stage} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
                <div className="relative flex h-full flex-col justify-end p-8">
                  <p className="font-serif text-sm italic tracking-wide text-gold">{v.greek}</p>
                  <h3 className="mt-2 text-4xl text-ivory">{v.name}</h3>
                  <p className="mt-3 text-parchment/90">{v.subtitle}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.24em] text-stone transition-colors group-hover:text-gold">
                    Read <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 5 ─ Meet the philosophers */
function Philosophers() {
  const list = featuredPhilosophers.map((s) => philosophers.find((p) => p.slug === s)!)
  return (
    <section className="bg-charcoal px-6 py-32 lg:px-10 lg:py-44">
      <div className="mx-auto grid max-w-[1300px] gap-16 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading align="left" eyebrow="V · Meet the Philosophers" title="An emperor, a statesman, a former slave" />
          <Reveal delay={0.1}>
            <p className="mt-8 text-stone">
              Stoicism was lived by people in every station of life. Their lives are the best argument that its ideas can be practised, not merely admired.
            </p>
            <Button to="/discover#philosophers" variant="ghost" className="mt-10">The Philosophers’ Library</Button>
          </Reveal>
        </div>
        <ul className="border-t border-white/10">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <li className="border-b border-white/10">
                <Link to={`/discover/philosophers/${p.slug}`} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 transition-colors duration-500 hover:bg-white/[0.02]">
                  <span className="font-serif text-lg text-gold">{['I', 'II', 'III', 'IV', 'V'][i]}</span>
                  <span>
                    <span className="block font-serif text-3xl text-ivory transition-colors group-hover:text-gold md:text-4xl">{p.name}</span>
                    <span className="mt-1 block text-sm text-stone">{p.role} · {p.dates}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-stone transition-all duration-500 group-hover:translate-x-1 group-hover:text-gold" />
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 6 ─ Today's Stoic challenge */
function Challenge() {
  const v = pickForToday(virtues, 2)
  const key = `equanimity:challenge:${todayKey()}`
  const [state, setState] = useState<'none' | 'accepted' | 'done'>('none')
  useEffect(() => {
    const saved = localStorage.getItem(key)
    if (saved === 'accepted' || saved === 'done') setState(saved)
  }, [key])
  const update = (s: 'accepted' | 'done') => {
    localStorage.setItem(key, s)
    setState(s)
    sfx(s === 'done' ? 'complete' : 'click')
    if (s === 'done') logActivity('challenge', `Practised: ${v.name.toLowerCase()} challenge`, '/')
  }
  return (
    <section className="px-6 py-32 lg:px-10 lg:py-44">
      <div className="mx-auto max-w-4xl border border-gold/25 px-8 py-16 text-center sm:px-16">
        <Reveal>
          <p className="eyebrow">VI · Today’s Stoic Challenge</p>
          <p className="mt-3 font-serif text-lg italic text-stone">A practice of {v.name.toLowerCase()}</p>
          <p className="mx-auto mt-10 max-w-2xl font-serif text-3xl leading-snug text-ivory md:text-4xl">{v.practice}</p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4" aria-live="polite">
            {state === 'none' && (
              <button type="button" onClick={() => update('accepted')} className="bg-ivory px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.28em] text-ink transition-colors hover:bg-gold">
                I’ll take this on today
              </button>
            )}
            {state === 'accepted' && (
              <>
                <p className="text-sm text-stone">Accepted. Return this evening and mark it done.</p>
                <button type="button" onClick={() => update('done')} className="border border-gold px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.28em] text-gold transition-colors hover:bg-gold hover:text-ink">
                  Mark as practised
                </button>
              </>
            )}
            {state === 'done' && (
              <p className="inline-flex items-center gap-3 font-serif text-xl italic text-gold">
                <Check className="h-5 w-5" /> Practised today. Well done — quietly.
              </p>
            )}
          </div>
          <p className="mt-8 text-xs text-ash">Saved only in this browser. A new challenge appears each day.</p>
        </Reveal>
      </div>
    </section>
  )
}

/* 7 ─ Learning paths */
function LearningPaths() {
  return (
    <section className="bg-charcoal px-6 py-32 lg:px-10 lg:py-44">
      <div className="mx-auto max-w-[1300px]">
        <SectionHeading eyebrow="VII · Learning Paths" title="Walk the path at your own pace" intro="Structured courses that move from first principles to daily practice. Each has lessons, examples, exercises and reflection." />
        <div className="mt-20 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.1}>
              <Link to={`/learn/${c.slug}`} className="group flex h-full flex-col border-b border-r border-white/10 p-10 transition-colors duration-500 hover:bg-white/[0.025]">
                <span className="font-serif text-5xl text-gold/70 transition-colors group-hover:text-gold">{c.number}</span>
                <h3 className="mt-8 text-3xl text-ivory">{c.title}</h3>
                <p className="mt-3 text-sm text-stone">{c.lessons.length} lessons · begins with “{c.lessons[0].title}”</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-10 text-[0.68rem] uppercase tracking-[0.24em] text-parchment">
                  View path <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 8 ─ The Quiet Page */
function QuietPageIntro() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden px-6 py-32">
      <Stage name="garden" curtains />
      <div className="absolute inset-0 bg-ink/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow">VIII · Your Journal</p>
          <h2 className="mt-6 text-6xl text-ivory md:text-8xl">The Quiet Page</h2>
          <p className="mt-6 font-serif text-2xl italic text-parchment md:text-3xl">A space for your thoughts.</p>
          <p className="mt-10 text-lg text-parchment">
            No rules. No expectations. Just write.
            <br />
            <span className="text-stone">Write without expectations. Reflect without judgement.</span>
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button to="/journal">Start Writing</Button>
            <Button to="/journal#entries" variant="ghost">Explore My Entries</Button>
          </div>
          <p className="mt-10 inline-flex items-center gap-2 text-sm text-stone">
            <Lock className="h-3.5 w-3.5" /> Private by default. Your words never leave this device unless you choose to sync them.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* 9 ─ Personal growth: the six stages */
function Growth() {
  return (
    <section className="px-6 py-32 lg:px-10 lg:py-44">
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          eyebrow="IX · Personal Growth"
          title="Six stages of a practice"
          intro="Growth is not a straight line. It moves between learning, understanding, testing, reflecting, resting — and looking further. Each stage of Equanimity is a place you can return to."
        />
        <div className="mt-20 grid gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 0.1}>
              <Link to={s.to} className="group relative block aspect-[4/3] overflow-hidden bg-ink">
                <div className="absolute inset-0 opacity-70 transition-all duration-1000 group-hover:scale-[1.04] group-hover:opacity-100">
                  <Stage name={s.name} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="eyebrow">{s.meaning}</p>
                  <h3 className="mt-2 text-3xl text-ivory md:text-4xl">{s.title}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm text-parchment opacity-0 transition-all duration-700 group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:max-h-20 group-focus-visible:opacity-100">
                    {s.line}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 text-center">
          <Button to="/journey" variant="ghost">See My Journey</Button>
        </Reveal>
      </div>
    </section>
  )
}

/* 10 ─ Final message */
function Closing() {
  const c = closingMessage
  return (
    <section className="relative overflow-hidden px-6 pb-40 pt-40">
      <Stage name="horizon" />
      <div className="absolute inset-0 bg-ink/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/40 to-ink" />
      <div className="relative mx-auto max-w-2xl text-center font-serif">
        <Reveal><p className="eyebrow font-sans">X · A Final Word</p></Reveal>
        <Reveal delay={0.1}>
          <p className="mt-12 text-4xl text-ivory md:text-5xl">{c.opening[0]}</p>
          <p className="mt-6 text-xl text-parchment">{c.opening[1]}</p>
        </Reveal>
        <Reveal delay={0.1}><p className="mt-10 text-xl text-parchment">{c.middle}</p></Reveal>
        <Reveal delay={0.1}>
          <p className="mt-10 text-2xl italic text-ivory">{c.turn[0]}</p>
          <p className="text-2xl italic text-ivory">{c.turn[1]}</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-14 space-y-2">
          {c.virtues.map(([v, what]) => (
            <p key={v} className="text-2xl text-parchment">
              Let <Link to={`/discover/virtues/${v}`} className="link-draw text-gold">{v}</Link> guide {what}.
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1}><p className="mt-14 text-xl text-parchment">{c.last}</p></Reveal>
        <Reveal delay={0.2}>
          <Rule className="mx-auto mt-20 max-w-xs" />
          <p className="mt-12 text-3xl italic text-ivory">{brand.tagline}</p>
          <p className="mt-6 font-sans text-sm tracking-[0.5em] text-gold">{brand.name}</p>
        </Reveal>
      </div>
    </section>
  )
}
