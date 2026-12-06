/**
 * Turns saved ids (bookmarks, favourites) into titles and links,
 * and builds the global search index.
 */
import { virtues } from '../content/virtues'
import { philosophers, philosopherName } from '../content/philosophers'
import { concepts } from '../content/concepts'
import { moods } from '../content/moods'
import { articles } from '../content/articles'
import { courses } from '../content/courses'
import { quotes } from '../content/quotes'
import { glossary } from '../content/practice'
import { experienceList } from '../content/experiences'

export interface Resolved { label: string; to: string; kind: string }

export function resolveBookmark(id: string): Resolved | null {
  const [kind, slug] = id.split(':')
  switch (kind) {
    case 'virtue': { const v = virtues.find((x) => x.slug === slug); return v ? { label: v.name, to: `/discover/virtues/${slug}`, kind: 'Virtue' } : null }
    case 'philosopher': { const p = philosophers.find((x) => x.slug === slug); return p ? { label: p.name, to: `/discover/philosophers/${slug}`, kind: 'Philosopher' } : null }
    case 'concept': { const c = concepts.find((x) => x.slug === slug); return c ? { label: c.name, to: `/discover/concepts/${slug}`, kind: 'Concept' } : null }
    case 'mood': { const m = moods.find((x) => x.slug === slug); return m ? { label: `Feeling ${m.name.toLowerCase()}`, to: `/mood/${slug}`, kind: 'Mood' } : null }
    case 'article': { const a = articles.find((x) => x.slug === slug); return a ? { label: a.title, to: `/library/${slug}`, kind: 'Article' } : null }
    default: return null
  }
}

export interface SearchItem { kind: string; title: string; text: string; to: string }

let index: SearchItem[] | null = null
export function searchIndex(): SearchItem[] {
  if (index) return index
  index = [
    ...quotes.map((q) => ({ kind: 'Quotation', title: `${philosopherName(q.philosopher)}, ${q.work} ${q.ref}`, text: `${q.text} ${q.meaning} ${q.topics.join(' ')}`, to: `/wisdom#library` })),
    ...philosophers.map((p) => ({ kind: 'Philosopher', title: p.name, text: `${p.role} ${p.summary.join(' ')}`, to: `/discover/philosophers/${p.slug}` })),
    ...virtues.map((v) => ({ kind: 'Virtue', title: v.name, text: `${v.subtitle} ${v.body.join(' ')}`, to: `/discover/virtues/${v.slug}` })),
    ...concepts.map((c) => ({ kind: 'Concept', title: c.name, text: `${c.greek ?? ''} ${c.short} ${c.body.join(' ')}`, to: `/discover/concepts/${c.slug}` })),
    ...moods.map((m) => ({ kind: 'Mood', title: `Feeling ${m.name.toLowerCase()}`, text: `${m.heading} ${m.body.join(' ')}`, to: `/mood/${m.slug}` })),
    ...articles.map((a) => ({ kind: 'Article', title: a.title, text: `${a.summary} ${a.sections.flatMap((s) => [s.heading, ...s.paragraphs]).join(' ')}`, to: `/library/${a.slug}` })),
    ...courses.flatMap((c) => [
      { kind: 'Learning path', title: c.title, text: `${c.intro} ${c.context}`, to: `/learn/${c.slug}` },
      ...c.lessons.map((l) => ({ kind: 'Lesson', title: l.title, text: `${c.title} ${l.body.join(' ')}`, to: `/learn/${c.slug}/${l.slug}` })),
    ]),
    ...glossary.map((g) => ({ kind: 'Glossary', title: g.term, text: g.definition, to: '/discover#glossary' })),
    ...experienceList.map((x) => ({ kind: 'Experience', title: x.title, text: x.line, to: `/experiences/${x.slug}` })),
  ]
  return index
}

export function search(q: string): SearchItem[] {
  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1)
  if (!terms.length) return []
  return searchIndex()
    .map((it) => {
      const title = it.title.toLowerCase()
      const text = it.text.toLowerCase()
      let score = 0
      for (const t of terms) {
        if (title.includes(t)) score += 5
        else if (text.includes(t)) score += 1
        else return { it, score: 0 }
      }
      return { it, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.it)
}
