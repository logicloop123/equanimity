import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Award, Lock } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Button, Reveal } from '../components/ui'
import { QuoteBlock } from '../components/ui/extras'
import { courses, lessonKey, totalLessons } from '../content/courses'
import { countChallengesDone, loadEntries } from '../lib/journal'
import { resolveBookmark } from '../lib/resolve'
import { useLocal, type Activity } from '../lib/store'

export default function Journey() {
  const [done] = useLocal<string[]>('lessons-done', [])
  const [favs] = useLocal<string[]>('favourites', [])
  const [marks] = useLocal<string[]>('bookmarks', [])
  const [recent] = useLocal<{ label: string; to: string; at: string }[]>('recent', [])
  const [activity] = useLocal<Activity[]>('activity', [])
  const [test] = useLocal<{ best: number; attempts: number }>('stoic-test', { best: 0, attempts: 0 })
  // re-read journal each time activity changes
  const entries = useMemo(() => loadEntries(), [activity])
  const challenges = useMemo(() => countChallengesDone(), [activity])
  const evenings = entries.filter((e) => e.kind === 'evening').length
  const articlesRead = new Set(activity.filter((a) => a.type === 'read').map((a) => a.label)).size

  const achievements = [
    { name: 'First Steps', how: 'Complete your first lesson.', got: done.length >= 1, progress: `${Math.min(done.length, 1)} / 1` },
    { name: 'The Observer', how: 'Write seven evening reviews.', got: evenings >= 7, progress: `${Math.min(evenings, 7)} / 7` },
    { name: 'The Disciplined', how: 'Practise the daily challenge seven times.', got: challenges >= 7, progress: `${Math.min(challenges, 7)} / 7` },
    { name: 'The Reader', how: 'Read five articles in the Library.', got: articlesRead >= 5, progress: `${Math.min(articlesRead, 5)} / 5` },
    { name: 'The Reflector', how: 'Write thirty pages in The Quiet Page.', got: entries.length >= 30, progress: `${Math.min(entries.length, 30)} / 30` },
  ]

  const stats: [string | number, string][] = [
    [`${done.length} / ${totalLessons}`, 'lessons completed'],
    [entries.length, 'pages in The Quiet Page'],
    [challenges, 'daily challenges practised'],
    [favs.length, 'favourite quotations'],
  ]

  return (
    <>
      <PageHero stage="horizon" eyebrow="My Journey" title="The person you are becoming" intro="A quiet record of your practice — never a scoreboard." />
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <p className="inline-flex items-center gap-2 text-sm text-stone"><Lock className="h-3.5 w-3.5" /> Everything here is calculated from data saved in this browser only.</p>
          <div className="mt-8 grid gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(([n, label], i) => (
              <Reveal key={label} delay={i * 0.06} className="bg-ink p-8"><p className="font-serif text-5xl text-ivory">{n}</p><p className="mt-2 text-stone">{label}</p></Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-16 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Learning progress</p>
              <ul className="mt-6 space-y-5">
                {courses.map((c) => {
                  const n = c.lessons.filter((l) => done.includes(lessonKey(c.slug, l.slug))).length
                  return (
                    <li key={c.slug}>
                      <Link to={`/learn/${c.slug}`} className="flex justify-between gap-4 text-parchment hover:text-gold"><span className="font-serif text-xl">{c.number}. {c.title}</span><span className="text-sm text-stone">{n}/{c.lessons.length}</span></Link>
                      <div className="mt-2 h-px bg-white/10"><div className="h-px bg-gold" style={{ width: `${(n / c.lessons.length) * 100}%` }} /></div>
                    </li>
                  )
                })}
              </ul>
              {test.attempts > 0 && <p className="mt-8 text-sm text-stone">The Stoic Test — best score {test.best} / 20 over {test.attempts} {test.attempts === 1 ? 'attempt' : 'attempts'}.</p>}
            </div>
            <div>
              <p className="eyebrow">Achievements — subtle, and only for you</p>
              <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {achievements.map((a) => (
                  <li key={a.name} className="flex items-center gap-4 py-4">
                    <Award className={`h-5 w-5 shrink-0 ${a.got ? 'text-gold' : 'text-ash'}`} strokeWidth={1.25} aria-hidden />
                    <span className="flex-1"><span className={`block font-serif text-xl ${a.got ? 'text-ivory' : 'text-parchment'}`}>{a.name}</span><span className="text-sm text-stone">{a.how}</span></span>
                    <span className={`text-xs uppercase tracking-[0.18em] ${a.got ? 'text-gold' : 'text-ash'}`}>{a.got ? 'Earned' : a.progress}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20 grid gap-16 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Recently viewed</p>
              {recent.length === 0 ? <p className="mt-6 text-stone">Nothing yet.</p> : (
                <ul className="mt-6 space-y-2">{recent.slice(0, 8).map((r) => <li key={r.to}><Link to={r.to} className="link-draw text-parchment hover:text-ivory">{r.label}</Link></li>)}</ul>
              )}
            </div>
            <div>
              <p className="eyebrow">Bookmarks</p>
              {marks.length === 0 ? <p className="mt-6 text-stone">Use “Bookmark” on any virtue, philosopher, concept, mood or article.</p> : (
                <ul className="mt-6 space-y-2">
                  {marks.map((id) => { const r = resolveBookmark(id); return r ? <li key={id}><Link to={r.to} className="link-draw text-parchment hover:text-ivory">{r.label}</Link> <span className="text-xs text-ash">· {r.kind}</span></li> : null })}
                </ul>
              )}
            </div>
          </div>

          {favs.length > 0 && (
            <div className="mt-20">
              <p className="eyebrow">Favourite quotations</p>
              <div className="mt-8 grid gap-12 md:grid-cols-2">{favs.slice(0, 6).map((id) => <QuoteBlock key={id} id={id} size="sm" />)}</div>
              {favs.length > 6 && <Link to="/wisdom#library" className="link-draw mt-8 inline-block text-sm text-gold">See all {favs.length} in the quotation library</Link>}
            </div>
          )}

          <div className="mt-20">
            <p className="eyebrow">Activity</p>
            {activity.length === 0 ? <p className="mt-6 text-stone">Your activity will appear here as you learn, write and practise.</p> : (
              <ol className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {activity.slice(0, 20).map((a, i) => (
                  <li key={a.at + i} className="flex flex-wrap justify-between gap-4 py-3">
                    {a.to ? <Link to={a.to} className="text-parchment hover:text-gold">{a.label}</Link> : <span className="text-parchment">{a.label}</span>}
                    <time className="text-sm text-ash" dateTime={a.at}>{new Date(a.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</time>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div className="mt-14 flex flex-wrap gap-4"><Button to="/journal">Open The Quiet Page</Button><Button to="/settings" variant="ghost">Settings &amp; your data</Button></div>
        </div>
      </section>
    </>
  )
}
