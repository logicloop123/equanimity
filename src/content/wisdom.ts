import type { Reflection } from './types'

/**
 * Daily Wisdom — ORIGINAL reflections written for Equanimity, inspired by Stoic principles.
 * These are NOT quotations from ancient philosophers and must never be attributed to one.
 */
const lines = [
  'You cannot command every event, but you can examine every response.',
  'The opinion of another person does not have to become the measure of your worth.',
  'A difficult situation is an opportunity to practise the character you claim to possess.',
  'Do not allow an imagined future to steal the attention that belongs to the present.',
  'Discipline is the decision to act according to your principles even when convenience suggests otherwise.',
  'You may not choose every circumstance, but you remain responsible for the choices available to you.',
  'The past can teach you, but it cannot be changed by repeatedly revisiting it.',
  'Not every thought deserves your agreement, and not every emotion requires immediate action.',
  'A person who needs constant approval gives other people too much authority over their peace.',
  'The quality of your character matters more than the appearance of your success.',
  'Learn to distinguish between what you desire and what you genuinely need.',
  'You can acknowledge pain without allowing it to define your entire identity.',
  'Progress is often quiet. It is built through decisions that nobody else notices.',
  'Do not confuse being busy with living meaningfully.',
  'Every difficult conversation is an opportunity to practise honesty and restraint.',
  'Your responsibility is to act wisely, not to guarantee an outcome.',
  'Gratitude begins when you stop treating everything you have as something you are automatically owed.',
  'You cannot change yesterday, but you can change what yesterday teaches you.',
  'The ability to pause before reacting is a form of strength.',
  'A meaningful life is not measured only by what you accumulate, but also by the person you become.',
  'Accepting a situation does not mean approving of it. It means beginning with reality rather than fighting its existence.',
  'The pursuit of wisdom requires the humility to admit that you may be wrong.',
  'Do not sacrifice your principles for temporary approval.',
  'The next right action is often more useful than another hour of worrying.',
  'A calmer response does not always change the situation, but it can change what happens next.',
]

export const reflections: Reflection[] = lines.map((text, i) => ({
  id: i + 1,
  text,
  provenance: 'original_reflection',
}))
