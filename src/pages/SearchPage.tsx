import { useEffect, useMemo, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { search } from '../lib/resolve'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => input.current?.focus(), [])
  const results = useMemo(() => search(q), [q])
  const groups = useMemo(() => {
    const m = new Map<string, typeof results>()
    results.forEach((r) => m.set(r.kind, [...(m.get(r.kind) ?? []), r]))
    return Array.from(m.entries())
  }, [results])

  return (
    <>
      <PageHero stage="academy" eyebrow="Search" title="Search Equanimity" intro="Quotations, philosophers, ideas, lessons, articles and practices. Your journal is searched separately, inside The Quiet Page." />
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <label className="relative block">
              <span className="sr-only">Search</span>
              <Search className="absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-stone" />
              <input ref={input} type="search" value={q} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} placeholder="Try “anger”, “time” or “Seneca”"
                className="w-full border-0 border-b border-white/20 bg-transparent py-4 pl-9 font-serif text-2xl text-ivory placeholder:text-ash focus:border-gold focus:outline-none" />
            </label>
          </form>
          <p className="mt-6 text-sm text-ash" aria-live="polite">{q.trim().length > 1 ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Type at least two letters.'}</p>
          <div className="mt-10 space-y-14">
            {groups.map(([kind, list]) => (
              <div key={kind}>
                <p className="eyebrow mb-4">{kind}</p>
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {list.slice(0, 12).map((r) => (
                    <li key={r.kind + r.title + r.to}>
                      <Link to={r.to} className="group block py-4">
                        <span className="block font-serif text-xl text-ivory group-hover:text-gold">{r.title}</span>
                        <span className="line-clamp-2 text-sm text-stone">{r.text}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
