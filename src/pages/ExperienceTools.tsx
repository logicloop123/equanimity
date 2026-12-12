import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Check, RotateCcw } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Button, Reveal, Rule } from '../components/ui'
import { Stage } from '../components/scenes/Stage'
import { QuoteBlock } from '../components/ui/extras'
import { controlItems, debates, mementoReflections, negativeVisualisation, pausePassages, pausePrompts, premeditatioQuestions, stoicTest, viewFromAbove } from '../content/experiences'
import { newEntry, upsertEntry } from '../lib/journal'
import { useJournalLock } from '../components/ui/lock'
import { scenarios } from '../content/practice'
import type { ControlItem } from '../content/types'
import { sfx } from '../lib/sound'
import { logActivity, useLocal } from '../lib/store'

const btn = 'inline-flex items-center gap-2 border border-ivory/30 px-6 py-3 text-[0.68rem] uppercase tracking-[0.24em] text-parchment transition-colors hover:border-gold hover:text-gold'
const solid = 'inline-flex items-center gap-2 bg-ivory px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.28em] text-ink transition-colors hover:bg-gold disabled:opacity-40'

function Shell({ stage, eyebrow, title, intro, children }: { stage: Parameters<typeof PageHero>[0]['stage']; eyebrow?: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <>
      <PageHero stage={stage} eyebrow={eyebrow ?? 'Experiences'} title={title} intro={intro} />
      <section className="px-6 py-20 lg:px-10"><div className="mx-auto max-w-3xl">{children}
        <div className="mt-20 border-t border-white/10 pt-8 text-center"><Button to="/experiences" variant="ghost">All experiences</Button></div>
      </div></section>
    </>
  )
}

const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

/* ───────── Dichotomy of Control ───────── */
const areas = ['All', 'Career', 'Education', 'Relationships', 'Failure', 'Expectations', 'Daily life'] as const
const answerLabel = { within: 'Within my control', partly: 'Partly', outside: 'Outside my control' }

export function ControlGame() {
  const [area, setArea] = useState<(typeof areas)[number]>('All')
  const [round, setRound] = useState(0)
  const deck = useMemo(() => shuffle(controlItems.filter((c) => area === 'All' || c.area === area)).slice(0, 10), [area, round])
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<ControlItem['answer'] | null>(null)
  const [score, setScore] = useState(0)
  const [best, setBest] = useLocal<number>('control-best', 0)
  useEffect(() => { setI(0); setPick(null); setScore(0) }, [deck])
  const item = deck[i]
  const finished = i >= deck.length

  const choose = (a: ControlItem['answer']) => {
    setPick(a)
    const ok = a === item.answer
    if (ok) setScore((s) => s + 1)
    sfx(ok ? 'success' : 'error')
  }
  const next = () => {
    setPick(null)
    if (i + 1 >= deck.length) {
      sfx('complete')
      logActivity('experience', `Dichotomy of Control: ${score} of ${deck.length}`, '/experiences/control')
      if (score > best) setBest(score)
    }
    setI(i + 1)
  }

  return (
    <Shell stage="academy" title="The Dichotomy of Control" intro="“Of things some are in our power, and others are not.” Sort each situation — and notice how many fall in between.">
      <QuoteBlock id="e-ench-1" size="sm" actions={false} />
      <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Area of life">
        {areas.map((a) => <button key={a} type="button" aria-pressed={area === a} onClick={() => setArea(a)} className={`border px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.2em] ${area === a ? 'border-gold text-gold' : 'border-white/10 text-stone hover:text-ivory'}`}>{a}</button>)}
      </div>
      {!finished ? (
        <div className="mt-12 border border-white/10 p-8 md:p-12">
          <p className="eyebrow">{item.area} · {i + 1} of {deck.length}</p>
          <p className="mt-6 font-serif text-3xl text-ivory md:text-4xl">{item.text}</p>
          <div className="mt-10 grid gap-2 sm:grid-cols-3">
            {(['within', 'partly', 'outside'] as const).map((a) => (
              <button key={a} type="button" disabled={!!pick} onClick={() => choose(a)}
                className={`border px-4 py-3 text-sm transition-colors ${!pick ? 'border-white/15 text-parchment hover:border-gold' : a === item.answer ? 'border-gold bg-gold/10 text-gold' : a === pick ? 'border-bronze text-stone line-through' : 'border-white/5 text-ash'}`}>
                {answerLabel[a]}
              </button>
            ))}
          </div>
          {pick && (
            <div className="mt-8" aria-live="polite">
              <p className="text-sm uppercase tracking-[0.2em] text-gold">{pick === item.answer ? 'Yes' : `Closer to: ${answerLabel[item.answer].toLowerCase()}`}</p>
              <p className="mt-2 text-lg text-parchment">{item.why}</p>
              <button type="button" onClick={next} className={`${solid} mt-8`}>{i + 1 < deck.length ? 'Next' : 'See result'}</button>
            </div>
          )}
          <p className="mt-8 text-xs text-ash">Score so far: {score}</p>
        </div>
      ) : (
        <div className="mt-12 border border-gold/30 p-10 text-center">
          <p className="font-serif text-5xl text-ivory">{score} / {deck.length}</p>
          <p className="mt-3 text-stone">Your best: {Math.max(best, score)} · saved in this browser</p>
          <p className="mx-auto mt-6 max-w-lg text-parchment">The point is not the score. It is the habit of asking, many times a day: “Is this mine to decide?”</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button type="button" className={btn} onClick={() => setRound((r) => r + 1)}><RotateCcw className="h-3.5 w-3.5" /> Another round</button>
            <Button to="/journal?mode=control" variant="ghost">Sort a real situation</Button>
          </div>
        </div>
      )}
    </Shell>
  )
}

/* ───────── The Pause ───────── */
export function ThePause() {
  const [running, setRunning] = useState(false)
  const [t, setT] = useState(0)
  const total = 60
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setT((x) => x + 1), 1000)
    return () => window.clearInterval(id)
  }, [running])
  useEffect(() => {
    if (running && t >= total) {
      setRunning(false)
      sfx('bell')
      logActivity('experience', 'Took a minute for The Pause', '/experiences/the-pause')
    }
  }, [t, running])
  const phase = t % 12
  const cue = phase < 5 ? 'Breathe in' : phase < 7 ? 'Hold' : 'Breathe out'
  const done = !running && t >= total

  return (
    <>
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-24">
        <div className="absolute inset-0 opacity-50"><Stage name="temple" /></div>
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative text-center">
          <p className="eyebrow">Experiences · The Pause</p>
          <h1 className="mt-4 text-5xl text-ivory md:text-6xl">One quiet minute</h1>
          <div className="relative mx-auto mt-14 flex h-64 w-64 items-center justify-center">
            <div className={`absolute inset-0 rounded-full border border-gold/50 bg-gold/10 ${running ? 'breathe' : 'scale-[0.7] opacity-60'}`} aria-hidden />
            <p className="relative font-serif text-3xl italic text-ivory" aria-live="polite">{running ? cue : done ? 'Well done' : 'Ready'}</p>
          </div>
          <p className="mx-auto mt-10 min-h-[3.5rem] max-w-md font-serif text-xl italic text-parchment">{running ? pausePassages[Math.floor(t / 12) % pausePassages.length] : 'Breathe in for five, hold for two, out for five. Sound is optional — use the speaker icon above.'}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {!running ? <button type="button" className={solid} onClick={() => { setT(0); setRunning(true); sfx('bell') }}>{done ? 'Again' : 'Begin'}</button>
              : <button type="button" className={btn} onClick={() => setRunning(false)}>Stop</button>}
          </div>
          {running && <p className="mt-6 text-xs text-ash">{total - t} seconds</p>}
        </div>
      </section>
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">Before you respond</p>
          <ol className="mt-6 space-y-4">
            {pausePrompts.map((p, n) => <li key={p} className="flex gap-4 font-serif text-2xl text-ivory"><span className="text-gold">{n + 1}.</span>{p}</li>)}
          </ol>
          <div className="mt-10 flex flex-wrap gap-4"><Button to={`/journal?prompt=${encodeURIComponent(pausePrompts[1])}`}>Write it down</Button><Button to="/experiences" variant="ghost">All experiences</Button></div>
        </div>
      </section>
    </>
  )
}

/* ───────── Memento Mori ───────── */
export function MementoMori() {
  const [birth, setBirth] = useLocal<string>('memento-birth', '')
  const [span, setSpan] = useLocal<number>('memento-span', 80)
  const [priorities, setPriorities] = useLocal<string[]>('memento-priorities', [])
  const [draft, setDraft] = useState('')
  const weeksLived = useMemo(() => {
    if (!birth) return 0
    const d = new Date(birth + 'T00:00')
    return isNaN(d.getTime()) ? 0 : Math.max(0, Math.floor((Date.now() - d.getTime()) / (7 * 864e5)))
  }, [birth])
  const total = span * 52
  const left = Math.max(0, total - weeksLived)

  return (
    <Shell stage="horizon" title="Memento Mori" intro="“Remember that you must die” — not to frighten, but to bring what matters into focus.">
      <QuoteBlock id="m-4-17" size="sm" actions={false} />
      <Rule className="my-14" />
      <p className="eyebrow">Your life in weeks</p>
      <p className="mt-3 text-stone">Optional. Your birth date stays only in this browser, and you can clear it at any time.</p>
      <div className="mt-6 flex flex-wrap items-end gap-6">
        <label className="text-sm text-stone">Date of birth
          <input type="date" value={birth} onChange={(e) => setBirth(e.target.value)} max={new Date().toISOString().slice(0, 10)} className="mt-1 block border-0 border-b border-white/15 bg-transparent py-2 text-ivory [color-scheme:dark] focus:border-gold focus:outline-none" /></label>
        <label className="text-sm text-stone">Years to picture
          <select value={span} onChange={(e) => setSpan(+e.target.value)} className="mt-1 block border-0 border-b border-white/15 bg-transparent py-2 text-ivory focus:border-gold focus:outline-none [&>option]:bg-charcoal">
            {[70, 80, 90, 100].map((n) => <option key={n} value={n}>{n}</option>)}
          </select></label>
        {birth && <button type="button" onClick={() => setBirth('')} className="link-draw text-sm text-stone">Clear</button>}
      </div>
      {weeksLived > 0 && (
        <>
          <p className="mt-10 font-serif text-2xl text-ivory">{weeksLived.toLocaleString()} weeks lived · {left.toLocaleString()} of {total.toLocaleString()} remaining</p>
          <p className="mt-2 text-sm text-ash">An illustration, not a prediction. No one knows how many weeks they have.</p>
          <div className="mt-8 grid gap-[2px]" style={{ gridTemplateColumns: 'repeat(52, minmax(0, 1fr))' }} aria-hidden>
            {Array.from({ length: total }, (_, n) => <span key={n} className={`aspect-square ${n < weeksLived ? 'bg-gold/70' : n === weeksLived ? 'bg-ivory' : 'bg-white/10'}`} />)}
          </div>
        </>
      )}
      <Rule className="my-14" />
      <p className="eyebrow">Reflections</p>
      <ul className="mt-6 space-y-4">
        {mementoReflections.map((r) => <li key={r}><Link to={`/journal?prompt=${encodeURIComponent(r)}`} className="font-serif text-2xl text-ivory hover:text-gold">{r}</Link></li>)}
      </ul>
      <Rule className="my-14" />
      <p className="eyebrow">What matters most</p>
      <p className="mt-3 text-stone">Write up to seven priorities you would not want to postpone.</p>
      <form className="mt-6 flex gap-3" onSubmit={(e) => { e.preventDefault(); const v = draft.trim(); if (v && priorities.length < 7) { setPriorities([...priorities, v]); setDraft(''); sfx('save') } }}>
        <label className="sr-only" htmlFor="prio">New priority</label>
        <input id="prio" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={120} placeholder="e.g. Call my parents every Sunday" className="flex-1 border-0 border-b border-white/15 bg-transparent py-2 text-ivory placeholder:text-ash focus:border-gold focus:outline-none" />
        <button type="submit" className={btn} disabled={priorities.length >= 7}>Add</button>
      </form>
      <ol className="mt-6 space-y-2">
        {priorities.map((p, n) => (
          <li key={p + n} className="flex items-center gap-4 border-b border-white/10 py-3 text-lg text-parchment">
            <span className="font-serif text-gold">{n + 1}.</span><span className="flex-1">{p}</span>
            <button type="button" onClick={() => setPriorities(priorities.filter((_, k) => k !== n))} className="text-xs text-ash hover:text-gold" aria-label={`Remove ${p}`}>Remove</button>
          </li>
        ))}
      </ol>
    </Shell>
  )
}

/* ───────── Negative Visualisation ───────── */
export function NegativeVisualisation() {
  const [step, setStep] = useState(0)
  const s = negativeVisualisation.steps
  const last = step === s.length - 1
  return (
    <Shell stage="garden" title="Negative Visualisation" intro="Briefly imagining the loss of something, so that we value it while it is here.">
      <p className="border-l border-bronze/70 pl-5 text-stone">{negativeVisualisation.caution}</p>
      <div className="mt-12 border border-white/10 p-8 md:p-12" aria-live="polite">
        <p className="eyebrow">Step {step + 1} of {s.length} · {s[step].title}</p>
        <p className="mt-6 font-serif text-3xl leading-snug text-ivory">{s[step].text}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          {step > 0 && <button type="button" className={btn} onClick={() => setStep(step - 1)}>Back</button>}
          {!last ? <button type="button" className={solid} onClick={() => { setStep(step + 1); sfx('reveal') }}>Continue</button>
            : <Button to={`/journal?prompt=${encodeURIComponent('What do I value that I have been taking for granted?')}`}>Write about it</Button>}
        </div>
      </div>
      <div className="mt-14"><QuoteBlock id="s-18-8" size="sm" actions={false} /></div>
    </Shell>
  )
}

/* ───────── Scenarios ───────── */
export function Scenarios() {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const done = Object.keys(answers).length
  const right = scenarios.filter((s) => answers[s.id] === s.preferred).length
  return (
    <Shell stage="colosseum" title="What Would a Stoic Do?" intro="Five everyday situations. Choose a response, then read why.">
      <div className="space-y-14">
        {scenarios.map((s, n) => {
          const chosen = answers[s.id]
          const answered = chosen !== undefined
          return (
            <fieldset key={s.id}>
              <legend className="w-full"><span className="eyebrow">Scenario {n + 1} · {s.title}</span><span className="mt-3 block font-serif text-2xl text-ivory">{s.situation}</span></legend>
              <div className="mt-6 space-y-2">
                {s.options.map((o, i) => (
                  <button key={o} type="button" disabled={answered} onClick={() => { setAnswers((a) => ({ ...a, [s.id]: i })); sfx(i === s.preferred ? 'success' : 'click') }}
                    className={`flex w-full items-center gap-4 border px-5 py-3.5 text-left text-parchment transition-all disabled:cursor-default ${!answered ? 'border-white/10 hover:border-gold/70' : i === s.preferred ? 'border-gold bg-gold/10 text-ivory' : i === chosen ? 'border-white/25 text-stone' : 'border-white/5 text-ash'}`}>
                    <span className="font-serif text-gold">{'ABCD'[i]}</span><span className="flex-1">{o}</span>{answered && i === s.preferred && <Check className="h-4 w-4 text-gold" />}
                  </button>
                ))}
              </div>
              {answered && <p className="mt-5 border-l border-gold/60 pl-5 text-parchment" aria-live="polite"><span className="mr-2 text-[0.68rem] uppercase tracking-[0.22em] text-gold">{chosen === s.preferred ? 'A Stoic choice' : 'Consider'}</span>{s.explanation}</p>}
            </fieldset>
          )
        })}
        {done === scenarios.length && (
          <div className="border border-gold/30 p-8 text-center">
            <p className="font-serif text-3xl text-ivory">{right} of {scenarios.length}</p>
            <p className="mt-2 text-stone">This is not a test of worth — only a mirror.</p>
            <button type="button" onClick={() => setAnswers({})} className="link-draw mt-6 text-sm text-gold">Begin again</button>
          </div>
        )}
      </div>
    </Shell>
  )
}

/* ───────── The Stoic Test ───────── */
interface TestRecord { best: number; attempts: number; last?: string }
export function StoicTestPage() {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [rec, setRec] = useLocal<TestRecord>('stoic-test', { best: 0, attempts: 0 })
  const finished = i >= stoicTest.length
  const q = stoicTest[i]
  const next = () => {
    setPick(null)
    if (i + 1 >= stoicTest.length) {
      setRec({ best: Math.max(rec.best, score), attempts: rec.attempts + 1, last: new Date().toISOString() })
      sfx('complete')
      logActivity('experience', `The Stoic Test: ${score} of ${stoicTest.length}`, '/experiences/stoic-test')
    }
    setI(i + 1)
  }
  return (
    <Shell stage="mountain" title="The Stoic Test" intro={`${stoicTest.length} questions on the ideas, people and practices of Stoicism.`}>
      <p className="text-sm text-stone">Best score: {rec.best} / {stoicTest.length} · Attempts: {rec.attempts}</p>
      <div className="mt-4 h-px bg-white/10"><div className="h-px bg-gold transition-all" style={{ width: `${(Math.min(i, stoicTest.length) / stoicTest.length) * 100}%` }} /></div>
      {!finished ? (
        <fieldset className="mt-12">
          <legend className="eyebrow">Question {i + 1} of {stoicTest.length}</legend>
          <p className="mt-4 font-serif text-3xl text-ivory">{q.q}</p>
          <div className="mt-8 grid gap-2">
            {q.options.map((o, n) => (
              <button key={o} type="button" disabled={pick !== null} onClick={() => { setPick(n); if (n === q.answer) setScore((s) => s + 1); sfx(n === q.answer ? 'success' : 'error') }}
                className={`border px-5 py-3 text-left transition-colors ${pick === null ? 'border-white/10 text-parchment hover:border-gold/60' : n === q.answer ? 'border-gold text-gold' : n === pick ? 'border-bronze text-stone line-through' : 'border-white/5 text-ash'}`}>{o}</button>
            ))}
          </div>
          {pick !== null && (
            <div className="mt-6" aria-live="polite">
              <p className="text-parchment">{q.why}</p>
              <button type="button" className={`${solid} mt-6`} onClick={next}>{i + 1 < stoicTest.length ? 'Next question' : 'See result'}</button>
            </div>
          )}
        </fieldset>
      ) : (
        <div className="mt-12 border border-gold/30 p-10 text-center">
          <p className="font-serif text-5xl text-ivory">{score} / {stoicTest.length}</p>
          <p className="mt-4 text-stone">{score >= 17 ? 'A thorough understanding.' : score >= 12 ? 'A good foundation. The Learning Paths will deepen it.' : 'A beginning. Every Stoic started here.'}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button type="button" className={btn} onClick={() => { setI(0); setScore(0) }}><RotateCcw className="h-3.5 w-3.5" /> Try again</button>
            <Button to="/learn" variant="ghost">Learning Paths</Button>
          </div>
        </div>
      )}
    </Shell>
  )
}

/* ───────── Debates ───────── */
type Opinion = { side: 'A' | 'B' | 'both'; note: string }
export function Debates() {
  const [ops, setOps] = useLocal<Record<string, Opinion>>('debates', {})
  return (
    <Shell stage="academy" title="Stoic Debates" intro="Philosophy began as conversation. Weigh both sides, then record where you stand — privately, in this browser.">
      <div className="space-y-24">
        {debates.map((d) => {
          const op = ops[d.slug]
          const set = (patch: Partial<Opinion>) => setOps({ ...ops, [d.slug]: { side: op?.side ?? 'both', note: op?.note ?? '', ...patch } })
          return (
            <Reveal key={d.slug}>
              <article id={d.slug} className="scroll-mt-28">
                <p className="eyebrow">Debate {d.number}</p>
                <h2 className="mt-3 text-4xl text-ivory">{d.question}</h2>
                <p className="mt-3 text-stone">{d.framing}</p>
                <div className="mt-8 grid gap-px bg-white/5 md:grid-cols-2">
                  {([['A', d.sideA], ['B', d.sideB]] as const).map(([k, s]) => (
                    <div key={k} className="bg-ink p-6">
                      <p className="font-serif text-2xl text-gold-soft">{s.title}</p>
                      <ul className="mt-4 space-y-3 text-parchment">{s.points.map((p) => <li key={p}>— {p}</li>)}</ul>
                    </div>
                  ))}
                </div>
                <p className="mt-6 border-l border-gold/60 pl-5 text-parchment"><span className="mr-2 text-[0.68rem] uppercase tracking-[0.22em] text-gold">What the Stoics thought</span>{d.ancient}</p>
                <div className="mt-8">
                  <p className="font-serif text-xl italic text-ivory">{d.ask}</p>
                  <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Your position">
                    {([['A', d.sideA.title], ['B', d.sideB.title], ['both', 'Somewhere between']] as const).map(([k, label]) => (
                      <button key={k} type="button" aria-pressed={op?.side === k} onClick={() => { set({ side: k }); sfx('click') }} className={`border px-4 py-2 text-sm ${op?.side === k ? 'border-gold text-gold' : 'border-white/10 text-stone hover:text-ivory'}`}>{label}</button>
                    ))}
                  </div>
                  <label className="mt-4 block"><span className="sr-only">Your thoughts</span>
                    <textarea value={op?.note ?? ''} onChange={(e) => set({ note: e.target.value })} rows={3} placeholder="Your thoughts (saved only in this browser)" className="w-full border border-white/10 bg-transparent p-4 text-parchment placeholder:text-ash focus:border-gold focus:outline-none" /></label>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Shell>
  )
}

/* ───────── The View From Above ───────── */
export function ViewFromAbove() {
  const [step, setStep] = useState(0)
  const s = viewFromAbove[step]
  const last = step === viewFromAbove.length - 1
  // how far we have risen: 0 = here, 1 = the cosmos; "Return" comes back down
  const height = last ? 0 : step / (viewFromAbove.length - 2)
  return (
    <>
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-24">
        <div className="absolute inset-0 transition-opacity duration-[2000ms]" style={{ opacity: 0.55 - height * 0.45 }}><Stage name="mountain" /></div>
        <div className="absolute inset-0 bg-ink/50" />
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          {Array.from({ length: 70 }, (_, n) => (
            <circle key={n} cx={`${(n * 37) % 100}%`} cy={`${(n * 61) % 100}%`} r={n % 5 === 0 ? 1.4 : 0.8} fill="var(--color-ivory)"
              style={{ opacity: height > 0.6 ? 0.25 + (n % 4) * 0.15 : 0, transition: 'opacity 2s' }} />
          ))}
        </svg>
        <div className="relative w-full max-w-2xl text-center">
          <p className="eyebrow">Experiences · The View From Above</p>
          <div className="relative mx-auto my-12 flex h-56 w-56 items-center justify-center" aria-hidden>
            {[1, 0.72, 0.48, 0.28].map((r, n) => (
              <span key={r} className="absolute rounded-full border border-gold/40 transition-all duration-[1800ms]"
                style={{ width: `${r * 100}%`, height: `${r * 100}%`, transform: `scale(${1 - height * 0.85 * (1 - n * 0.15)})`, opacity: 0.35 + n * 0.15 }} />
            ))}
            <span className="absolute h-2 w-2 rounded-full bg-ivory transition-all duration-[1800ms]" style={{ transform: `scale(${1 - height * 0.7})` }} />
          </div>
          <p className="font-serif text-xl italic text-gold-soft">{s.scale}</p>
          <p className="mx-auto mt-4 min-h-[7rem] max-w-xl font-serif text-2xl leading-snug text-ivory md:text-3xl" aria-live="polite">{s.text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {step > 0 && <button type="button" className={btn} onClick={() => setStep(step - 1)}>Back</button>}
            {!last ? <button type="button" className={solid} onClick={() => { setStep(step + 1); sfx('reveal') }}>{step === 0 ? 'Begin to rise' : 'Rise further'}</button>
              : <button type="button" className={btn} onClick={() => { setStep(0); logActivity('experience', 'Took the View From Above', '/experiences/view-from-above') }}>Again</button>}
          </div>
          <p className="mt-6 text-xs text-ash">Step {step + 1} of {viewFromAbove.length} · take your time with each one</p>
        </div>
      </section>
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <QuoteBlock id="m-4-33" size="sm" actions={false} />
          <p className="mt-10 text-stone">The aim is not to dismiss your problems, but to see them within a wider context. Marcus Aurelius returned to this kind of reflection again and again in his notebooks.</p>
          <div className="mt-10 flex flex-wrap gap-4"><Button to={`/journal?prompt=${encodeURIComponent('Seen from above, how does my problem look now?')}`}>Write about it</Button><Button to="/experiences" variant="ghost">All experiences</Button></div>
        </div>
      </section>
    </>
  )
}

/* ───────── Premeditatio Malorum ───────── */
type Plan = Record<(typeof premeditatioQuestions)[number]['id'], string>
const emptyPlan: Plan = { fear: '', likely: '', prevent: '', respond: '', within: '' }
export function Premeditatio() {
  const [plan, setPlan] = useLocal<Plan>('premeditatio-draft', emptyPlan)
  const [saved, setSaved] = useState(false)
  const { locked: journalLocked } = useJournalLock()
  const filled = Object.values(plan).some((v) => v.trim())
  const save = () => {
    const e = newEntry('free')
    e.title = `Premeditatio — ${plan.fear.trim().slice(0, 50) || 'a worry'}`
    e.body = premeditatioQuestions.filter((q) => plan[q.id].trim()).map((q) => `${q.q}\n${plan[q.id].trim()}`).join('\n\n')
    upsertEntry(e)
    setPlan(emptyPlan)
    setSaved(true)
    sfx('save')
    logActivity('experience', 'Planned calmly with Premeditatio Malorum', '/experiences/premeditatio')
  }
  return (
    <Shell stage="temple" title="Premeditatio Malorum" intro="The Stoics rehearsed difficulties in advance — not to dwell on them, but so they could not take them by surprise.">
      <QuoteBlock id="s-13-4" size="sm" actions={false} />
      <p className="mt-10 border-l border-bronze/70 pl-5 text-stone">Keep this brief and practical. If a fear feels overwhelming or keeps returning, please talk to someone you trust or a professional.</p>
      <div className="mt-12 space-y-10">
        {premeditatioQuestions.map((q, n) => (
          <label key={q.id} className="block">
            <span className="flex gap-4 font-serif text-2xl text-ivory"><span className="text-gold">{n + 1}.</span>{q.q}</span>
            <span className="mt-1 block pl-9 text-sm text-stone">{q.hint}</span>
            <textarea value={plan[q.id]} onChange={(e) => { setPlan({ ...plan, [q.id]: e.target.value }); setSaved(false) }} rows={2}
              className="mt-3 w-full resize-y border-0 border-b border-white/15 bg-transparent font-serif text-xl text-parchment focus:border-gold focus:outline-none" />
          </label>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-4" aria-live="polite">
        <button type="button" className={solid} disabled={!filled || journalLocked} onClick={save}>Save to The Quiet Page</button>
        {journalLocked && <p className="text-sm text-stone">Your journal is locked. <Link to="/journal" className="link-draw text-gold">Unlock it</Link> to save — your answers are kept here meanwhile.</p>}
        {filled && <button type="button" className={btn} onClick={() => setPlan(emptyPlan)}>Clear</button>}
        {saved && <p className="text-sm text-gold">Saved privately in <Link to="/journal#entries" className="link-draw">The Quiet Page</Link>.</p>}
      </div>
      <p className="mt-6 text-xs text-ash">Your answers are kept as a draft in this browser until you save or clear them.</p>
    </Shell>
  )
}
