import type { StageName } from './types'

export const brand = {
  name: 'EQUANIMITY',
  tagline: 'A quieter mind. A stronger self.',
  statement: 'The world is beyond your control. Yourself is not.',
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/discover', label: 'Discover' },
  { to: '/learn', label: 'Learn' },
  { to: '/mood', label: 'My Mood' },
  { to: '/wisdom', label: 'Daily Wisdom' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/journal', label: 'The Quiet Page' },
  { to: '/library', label: 'Library' },
  { to: '/journey', label: 'My Journey' },
]

export const aboutStoicism = {
  what: [
    'Stoicism is an ancient school of philosophy that originated in Athens around 300 BCE. Founded by Zeno of Citium, it developed into one of the most influential philosophical traditions of the ancient Greek and Roman worlds.',
    'But Stoicism is not simply about remaining calm, suppressing emotions or pretending that nothing hurts. It is a philosophy about learning to live wisely.',
    'It teaches us to distinguish between what we can control and what we cannot, to act with integrity, to understand our emotions and to approach life’s difficulties with reason and perspective.',
  ],
  encourages: [
    'Focus on what is within our control.',
    'Accept what lies beyond our control.',
    'Act with wisdom, courage, justice and moderation.',
    'Question our assumptions before reacting.',
    'Understand that circumstances are temporary.',
    'Treat other people with fairness and consideration.',
    'Live intentionally rather than react impulsively.',
  ],
  notEmotionless: 'Stoicism is not about becoming emotionless. It is about developing the wisdom to understand emotions without allowing every emotion to dictate our actions.',
  why: [
    'Modern life constantly demands our attention. We compare ourselves with others, worry about the future, regret the past, seek approval and become frustrated when circumstances do not follow our expectations.',
    'Instead of attempting to control everything around us, we learn to govern our own judgements, decisions and actions.',
    'It does not promise a life without difficulties. It offers a framework for meeting difficulties with greater clarity and character.',
  ],
}

export const stages: { name: StageName; title: string; meaning: string; to: string; line: string }[] = [
  { name: 'academy', title: 'The Academy', meaning: 'Knowledge', to: '/learn', line: 'Where every practice begins: with understanding.' },
  { name: 'mountain', title: 'The Mountain', meaning: 'Wisdom', to: '/discover', line: 'Higher ground, from which things are seen as they are.' },
  { name: 'colosseum', title: 'The Colosseum', meaning: 'Courage', to: '/experiences', line: 'The arena where principles meet difficulty.' },
  { name: 'garden', title: 'The Garden', meaning: 'Reflection', to: '/journal', line: 'A quiet place to write what you have not yet said.' },
  { name: 'temple', title: 'The Temple', meaning: 'Tranquillity', to: '/wisdom', line: 'Stillness, and a single thought for the day.' },
  { name: 'horizon', title: 'The Horizon', meaning: 'Growth', to: '/journey', line: 'The person you are becoming, one choice at a time.' },
]

export const closingMessage = {
  opening: ['You will not control every event.', 'Some people will misunderstand you. Some opportunities will disappear. Some plans will fail. Some days will feel heavier than others.'],
  middle: 'But you can continue to examine your thoughts, improve your decisions, act with integrity and learn from experience.',
  turn: ['You do not need to become perfect.', 'You need to become more conscious of the person you are becoming.'],
  virtues: [
    ['wisdom', 'your judgement'],
    ['courage', 'your actions'],
    ['justice', 'your relationships'],
    ['temperance', 'your desires'],
  ] as const,
  last: 'And when the world becomes difficult to understand, return to what you can do, what you can learn and what you can choose.',
}
