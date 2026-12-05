/**
 * Shapes of every kind of content on Equanimity.
 * In Phase 9 these become Supabase tables with the same fields.
 */

/** Where a piece of text comes from — shown to readers so nothing is misattributed. */
export type Provenance =
  | 'ancient_quote'        // a direct quotation, with work + translation
  | 'paraphrase'           // a modern paraphrase of an ancient idea
  | 'original_reflection'  // written for Equanimity; never attributed to a philosopher
  | 'needs_verification'   // not yet checked — do not present as fact

export type StageName = 'academy' | 'mountain' | 'colosseum' | 'garden' | 'temple' | 'horizon' | 'hero'

export interface Reflection {
  id: number
  text: string
  provenance: Provenance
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
}

export interface Philosopher {
  slug: string
  name: string
  dates: string
  role: string
  era: 'Early Stoa' | 'Middle Stoa' | 'Roman Stoa'
  summary: string[]
  teachings: string[]
  reading: string[]
  /** false = profile not yet written; shown as "in preparation" */
  ready: boolean
}

export interface Mood {
  slug: string
  name: string
  heading: string
  body: string[]
  remember?: string[]
  reflection: string
  practice: string
  /** true = drafted by Claude to fill a gap, awaiting your review */
  draft?: boolean
}

export interface Course {
  slug: string
  number: string
  title: string
  stage: StageName
  lessons: string[]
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
