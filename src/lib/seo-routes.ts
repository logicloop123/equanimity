/**
 * Every public page, with its title and description — used at build time to create
 * a real HTML file per page (so search engines see a proper page, not a "404"),
 * plus sitemap.xml. Private pages (journal, journey, settings) are excluded from the sitemap.
 */
import { virtues } from '../content/virtues'
import { philosophers } from '../content/philosophers'
import { concepts } from '../content/concepts'
import { moods } from '../content/moods'
import { articles } from '../content/articles'
import { courses } from '../content/courses'
import { experienceList } from '../content/experiences'

export interface SeoRoute { path: string; title: string; description: string; index?: boolean }

const T = (s: string) => `${s} — EQUANIMITY`
const clip = (s: string, n = 155) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s)

export const seoRoutes: SeoRoute[] = [
  { path: '/', title: 'EQUANIMITY — A quieter mind. A stronger self.', description: 'A quiet sanctuary for Stoic philosophy: learn from Marcus Aurelius, Seneca and Epictetus, practise their exercises, and write freely in a private journal.' },
  { path: '/discover', title: T('Discover Stoicism'), description: 'What Stoicism is, the four virtues, key concepts, the human mind, the philosophers and a timeline — explained in plain English.' },
  { path: '/learn', title: T('Learning Paths'), description: 'Six free Stoicism courses with 37 short lessons, everyday examples, exercises and quizzes.' },
  { path: '/mood', title: T('How are you feeling?'), description: 'Choose a feeling and find a Stoic perspective, practical advice, verified quotations and a gentle exercise.' },
  { path: '/wisdom', title: T('Daily Wisdom'), description: 'A verified Stoic quotation every day with its meaning and a small challenge, plus a searchable library of quotations with sources.' },
  { path: '/experiences', title: T('Experiences'), description: 'Interactive Stoic practices: the Dichotomy of Control game, The Pause, Memento Mori, the View From Above and more.' },
  { path: '/library', title: T('The Stoic Library'), description: 'Essays on Stoic ideas and reading guides to the Meditations, Seneca’s Letters, the Discourses and the Enchiridion.' },
  { path: '/journal', title: T('The Quiet Page'), description: 'A private journal that stays on your device. No rules, no expectations — just write.', index: false },
  { path: '/journey', title: T('My Journey'), description: 'Your private record of practice.', index: false },
  { path: '/settings', title: T('Profile & Settings'), description: 'Theme, sound, reading voice, journal passcode and your data.', index: false },
  { path: '/search', title: T('Search'), description: 'Search quotations, philosophers, ideas, lessons and articles.', index: false },
  { path: '/privacy', title: T('Privacy'), description: 'Your journal never leaves your device. A plain-English privacy notice for Equanimity.' },
  ...virtues.map((v) => ({ path: `/discover/virtues/${v.slug}`, title: T(`${v.name} — a Stoic virtue`), description: clip(`${v.subtitle} ${v.body[0]}`) })),
  ...philosophers.map((p) => ({ path: `/discover/philosophers/${p.slug}`, title: T(p.name), description: clip(`${p.role}, ${p.dates}. ${p.summary[0]}`) })),
  ...concepts.map((c) => ({ path: `/discover/concepts/${c.slug}`, title: T(c.greek ? `${c.name} (${c.greek})` : c.name), description: clip(`${c.short}. ${c.body[0]}`) })),
  ...moods.map((m) => ({ path: `/mood/${m.slug}`, title: T(`Feeling ${m.name.toLowerCase()}? A Stoic perspective`), description: clip(`${m.heading} ${m.welcome}`) })),
  ...articles.map((a) => ({ path: `/library/${a.slug}`, title: T(a.title), description: clip(a.summary) })),
  ...courses.flatMap((c) => [
    { path: `/learn/${c.slug}`, title: T(c.title), description: clip(c.intro) },
    ...c.lessons.map((l) => ({ path: `/learn/${c.slug}/${l.slug}`, title: T(`${l.title} · ${c.title}`), description: clip(l.body[0]) })),
  ]),
  ...experienceList.map((x) => ({ path: `/experiences/${x.slug}`, title: T(x.title), description: clip(x.line) })),
]
