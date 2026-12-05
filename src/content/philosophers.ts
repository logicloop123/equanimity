import type { Philosopher } from './types'

/** Ordered chronologically. Profiles with ready:false are researched and written in Phase 2. */
export const philosophers: Philosopher[] = [
  {
    slug: 'zeno',
    name: 'Zeno of Citium',
    dates: 'c. 334 – 262 BCE',
    role: 'Founder of Stoicism',
    era: 'Early Stoa',
    summary: [
      'Zeno established the philosophical school in Athens that became known as Stoicism.',
      'His teachings emphasised living in agreement with nature and reason.',
    ],
    teachings: [
      'Virtue is central to a good life.',
      'Human beings should live according to reason.',
      'Character matters more than external possessions.',
      'Philosophy should guide everyday behaviour.',
    ],
    reading: [],
    ready: true,
  },
  { slug: 'cleanthes', name: 'Cleanthes', dates: '', role: 'Second head of the Stoic school', era: 'Early Stoa', summary: [], teachings: [], reading: [], ready: false },
  { slug: 'chrysippus', name: 'Chrysippus', dates: '', role: 'Systematiser of Stoic philosophy', era: 'Early Stoa', summary: [], teachings: [], reading: [], ready: false },
  { slug: 'panaetius', name: 'Panaetius', dates: '', role: 'Shaper of Middle Stoicism', era: 'Middle Stoa', summary: [], teachings: [], reading: [], ready: false },
  { slug: 'posidonius', name: 'Posidonius', dates: '', role: 'Philosopher across many disciplines', era: 'Middle Stoa', summary: [], teachings: [], reading: [], ready: false },
  { slug: 'cato', name: 'Cato the Younger', dates: '', role: 'Roman statesman of Stoic conviction', era: 'Roman Stoa', summary: [], teachings: [], reading: [], ready: false },
  {
    slug: 'seneca',
    name: 'Seneca',
    dates: 'c. 4 BCE – 65 CE',
    role: 'Roman philosopher, statesman and dramatist',
    era: 'Roman Stoa',
    summary: [
      'Seneca explored the relationship between wisdom, wealth, time, adversity and human behaviour.',
      'His writings emphasise that a meaningful life depends less on the amount of time available and more on how that time is used.',
    ],
    teachings: [
      'Time is among our most valuable resources.',
      'Wealth does not automatically create happiness.',
      'Difficulties can reveal the quality of our character.',
      'We should examine our own behaviour regularly.',
      'Anticipating difficulties can help us prepare rationally.',
      'Live according to principles rather than appearances.',
    ],
    reading: ['Letters from a Stoic', 'On the Shortness of Life', 'On Anger'],
    ready: true,
  },
  {
    slug: 'musonius-rufus',
    name: 'Musonius Rufus',
    dates: 'c. 30 – 100 CE',
    role: 'Roman Stoic philosopher and teacher',
    era: 'Roman Stoa',
    summary: [
      'Musonius believed that philosophy should be practised rather than merely discussed.',
      'His teachings emphasised discipline, practical wisdom, simplicity and moral responsibility.',
    ],
    teachings: [
      'Philosophy should influence daily conduct.',
      'Discipline requires consistent practice.',
      'Simplicity can reduce unnecessary desires.',
      'Moral development requires effort.',
      'Education should improve character.',
    ],
    reading: [],
    ready: true,
  },
  {
    slug: 'epictetus',
    name: 'Epictetus',
    dates: 'c. 50 – 135 CE',
    role: 'Greek Stoic philosopher',
    era: 'Roman Stoa',
    summary: [
      'Born into slavery, Epictetus later became one of the most influential teachers of Stoicism.',
      'His teachings focus heavily on personal responsibility, judgement, freedom and the distinction between what belongs to us and what does not.',
    ],
    teachings: [
      'Our judgements influence our emotional responses.',
      'Distinguish what is within your control from what is not.',
      'Freedom begins with governing your own choices.',
      'Do not make your peace dependent on other people’s behaviour.',
      'Practise philosophy through actions rather than words.',
    ],
    reading: ['Discourses', 'Enchiridion'],
    ready: true,
  },
  { slug: 'hierocles', name: 'Hierocles', dates: '', role: 'Stoic ethicist of social relationships', era: 'Roman Stoa', summary: [], teachings: [], reading: [], ready: false },
  {
    slug: 'marcus-aurelius',
    name: 'Marcus Aurelius',
    dates: '121 – 180 CE',
    role: 'Roman Emperor and Stoic philosopher',
    era: 'Roman Stoa',
    summary: [
      'Marcus Aurelius is remembered for combining the responsibilities of leadership with the practice of philosophical self-examination.',
      'His personal writings, later collected as Meditations, contain reflections on duty, mortality, discipline, human behaviour and the importance of governing one’s own mind.',
    ],
    teachings: [
      'Focus on your own thoughts and actions.',
      'Do not allow external events to determine your character.',
      'Recognise the temporary nature of life.',
      'Fulfil your responsibilities.',
      'Treat other people with patience.',
      'Do not waste time complaining about circumstances you cannot change.',
    ],
    reading: ['Meditations'],
    ready: true,
  },
]

/** The five featured on the homepage, in the order a newcomer meets them. */
export const featuredPhilosophers = ['marcus-aurelius', 'seneca', 'epictetus', 'zeno', 'musonius-rufus']
