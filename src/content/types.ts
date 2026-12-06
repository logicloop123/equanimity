/**
 * Shapes of every kind of content on Equanimity.
 * Later these can move into a database (e.g. Supabase) with the same fields.
 */

/** Where a piece of text comes from — shown to readers so nothing is misattributed. */
export type Provenance =
  | 'ancient_quote'        // a direct quotation, with work + public-domain translation
  | 'paraphrase'           // a modern paraphrase of an ancient idea
  | 'original_reflection'  // written for Equanimity; never attributed to a philosopher
  | 'needs_verification'   // not yet checked — do not present as fact

export type StageName = 'academy' | 'mountain' | 'colosseum' | 'garden' | 'temple' | 'horizon' | 'hero'

export interface Reflection {
  id: number
  text: string
  provenance: Provenance
}

export interface Quote {
  id: string
  text: string
  philosopher: string // philosopher slug
  work: string
  ref: string
  translator: string
  topics: string[]
  /** plain-English meaning */
  meaning: string
  /** how it applies today */
  today: string
  /** optional: a small practice for the day */
  challenge: string
  note?: string
}

export interface Virtue {
  slug: string
  name: string
  subtitle: string
  greek: string
  stage: StageName
  body: string[]
  inPractice: string[]
  reflection: string
  practice: string
  example: { title: string; text: string }
  quotes: string[]
  exercise: string[]
}

export interface Philosopher {
  slug: string
  name: string
  dates: string
  role: string
  era: 'Early Stoa' | 'Middle Stoa' | 'Roman Stoa'
  summary: string[]
  background: string[]
  teachings: string[]
  contributions: string[]
  works: string[]
  modern: string[]
  quotes: string[]
}

export interface Mood {
  slug: string
  name: string
  heading: string
  welcome: string
  body: string[]
  remember?: string[]
  principle: { name: string; text: string }
  advice: string[]
  reflection: string
  practice: string
  exercise: string // exercise slug
  quotes: string[]
  related: string[] // article slugs
  draft?: boolean
}

export interface Lesson {
  slug: string
  title: string
  body: string[]
  example: string
  quote?: string
  exercise: string
  reflection: string
  quiz: QuizQuestion[]
}

export interface Course {
  slug: string
  number: string
  title: string
  stage: StageName
  intro: string
  context: string
  lessons: Lesson[]
}

export interface QuizQuestion {
  q: string
  options: string[]
  answer: number
  why: string
}

export interface Exercise {
  slug: string
  number: string
  title: string
  purpose: string
  steps: string[]
  closing?: string
}

export interface GlossaryTerm {
  term: string
  definition: string
}

export interface Scenario {
  id: number
  title: string
  situation: string
  options: string[]
  preferred: number
  explanation: string
}

export interface Concept {
  slug: string
  name: string
  greek?: string
  group: 'concept' | 'mind' | 'discipline'
  short: string
  body: string[]
  example: string
  practice: string
  quotes?: string[]
  caution?: string
}

export interface Article {
  slug: string
  title: string
  category: string
  minutes: number
  summary: string
  sections: { heading: string; paragraphs: string[] }[]
  takeaways: string[]
  quotes?: string[]
  related: string[]
}

export interface Debate {
  slug: string
  number: string
  question: string
  framing: string
  sideA: { title: string; points: string[] }
  sideB: { title: string; points: string[] }
  ancient: string
  ask: string
}

export interface ControlItem {
  id: number
  area: 'Career' | 'Education' | 'Relationships' | 'Failure' | 'Expectations' | 'Daily life'
  text: string
  answer: 'within' | 'outside' | 'partly'
  why: string
}
