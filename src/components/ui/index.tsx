import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Info } from 'lucide-react'
import type { Provenance } from '../../content/types'
import { sfx } from '../../lib/sound'

/** Fades content gently upward when it scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

type BtnProps = { to: string; children: ReactNode; variant?: 'solid' | 'ghost'; className?: string }

/** Classical, square-edged button. Internal links use the router; "#id" links scroll. */
export function Button({ to, children, variant = 'solid', className = '' }: BtnProps) {
  const base =
    'group inline-flex items-center justify-center gap-3 px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.28em] transition-all duration-500 ease-[var(--ease-stage)]'
  const styles =
    variant === 'solid'
      ? 'bg-ivory text-ink hover:bg-gold'
      : 'border border-ivory/40 text-ivory hover:border-gold hover:text-gold'
  const cls = `${base} ${styles} ${className}`
  if (to.startsWith('#')) {
    return <a href={to} className={cls} onClick={() => sfx('click')}>{children}</a>
  }
  return <Link to={to} className={cls} onClick={() => sfx('click')}>{children}</Link>
}

export function SectionHeading({ eyebrow, title, intro, align = 'center' }: { eyebrow: string; title: ReactNode; intro?: ReactNode; align?: 'center' | 'left' }) {
  const a = align === 'center' ? 'text-center mx-auto' : ''
  return (
    <Reveal className={`max-w-3xl ${a}`}>
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h2 className="text-4xl text-ivory sm:text-5xl md:text-6xl">{title}</h2>
      {intro && <div className="mt-6 text-stone">{intro}</div>}
    </Reveal>
  )
}

const provenanceLabel: Record<Provenance, string> = {
  ancient_quote: 'Ancient source',
  paraphrase: 'Modern paraphrase of an ancient idea',
  original_reflection: 'An Equanimity reflection — not an ancient quotation',
  needs_verification: 'Awaiting verification',
}

/** Small label telling the reader what kind of text they are reading. */
export function ProvenanceTag({ kind }: { kind: Provenance }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.22em] text-stone">
      <span className="h-px w-6 bg-gold/60" />
      {provenanceLabel[kind]}
    </span>
  )
}

/** Honest marker for things that arrive in a later phase. */
export function InPreparation({ phase, children }: { phase: number; children: ReactNode }) {
  return (
    <div className="flex gap-4 border-l border-gold/50 bg-white/[0.02] px-5 py-4 text-sm text-stone">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
      <div>
        <span className="mr-2 text-[0.68rem] uppercase tracking-[0.22em] text-gold">In preparation · Phase {phase}</span>
        {children}
      </div>
    </div>
  )
}

/** Marker for text Claude drafted to fill a gap in the content library. */
export function DraftNote() {
  return (
    <p className="text-[0.68rem] uppercase tracking-[0.22em] text-bronze">
      Draft content — written to fill a gap, awaiting editorial review
    </p>
  )
}

export function Rule({ className = '' }: { className?: string }) {
  return (
    <div className={`rule ${className}`} aria-hidden="true">
      <span className="block h-1.5 w-1.5 rotate-45 bg-gold" />
    </div>
  )
}
