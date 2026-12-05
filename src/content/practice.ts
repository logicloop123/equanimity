import type { Course, Exercise, GlossaryTerm, Scenario } from './types'

export const courses: Course[] = [
  {
    slug: 'stoicism-for-beginners', number: 'I', title: 'Stoicism for Beginners', stage: 'academy',
    lessons: ['What is Stoicism?', 'The Origins of Stoicism', 'The Three Roman Stoics', 'The Four Cardinal Virtues', 'Understanding the Dichotomy of Control', 'Stoicism and Everyday Life', 'Common Misunderstandings About Stoicism'],
  },
  {
    slug: 'mastering-your-responses', number: 'II', title: 'Mastering Your Responses', stage: 'temple',
    lessons: ['Events and Interpretations', 'Understanding First Impressions', 'Creating Space Before Reacting', 'Managing Anger', 'Dealing With Criticism', 'Practising Emotional Resilience'],
  },
  {
    slug: 'the-art-of-discipline', number: 'III', title: 'The Art of Discipline', stage: 'mountain',
    lessons: ['Understanding Discipline', 'Motivation Versus Consistency', 'Managing Desires', 'Building Habits', 'Dealing With Distractions', 'The Importance of Temperance'],
  },
  {
    slug: 'acceptance-and-impermanence', number: 'IV', title: 'Acceptance and Impermanence', stage: 'garden',
    lessons: ['Understanding Change', 'The Nature of Expectations', 'Dealing With Disappointment', 'Understanding Loss', 'Memento Mori', 'Appreciating the Present'],
  },
  {
    slug: 'courage-and-resilience', number: 'V', title: 'Courage and Resilience', stage: 'colosseum',
    lessons: ['Understanding Courage', 'Facing Uncertainty', 'Accepting Failure', 'Dealing With Rejection', 'Acting According to Principles', 'Developing Inner Strength'],
  },
  {
    slug: 'living-with-purpose', number: 'VI', title: 'Living With Purpose', stage: 'horizon',
    lessons: ['Understanding Your Values', 'What Makes a Life Meaningful?', 'Responsibility and Duty', 'Relationships and Justice', 'Using Time Wisely', 'Living Intentionally'],
  },
]

export const exercises: Exercise[] = [
  {
    slug: 'control-circle', number: '01', title: 'The Control Circle',
    purpose: 'Distinguish personal responsibility from external circumstances.',
    steps: [
      'Think of a situation currently troubling you.',
      'Within my control: my effort, my decisions, my preparation, my attitude, my response.',
      'Outside my control: other people’s decisions, unexpected events, the past, other people’s opinions, the final outcome.',
      'Complete the exercise by identifying one constructive action.',
    ],
  },
  {
    slug: 'the-pause', number: '02', title: 'The Pause',
    purpose: 'Develop a deliberate response instead of an impulsive reaction.',
    steps: [
      'Stop for a moment.',
      'Notice what you are feeling.',
      'Identify the event that triggered the reaction.',
      'Separate what happened from your interpretation.',
      'Consider the consequences of different responses.',
      'Choose the response that best reflects your principles.',
    ],
  },
  {
    slug: 'evening-review', number: '03', title: 'Evening Review',
    purpose: 'Examine your behaviour and identify opportunities for improvement.',
    steps: [
      'What did I do well today?',
      'Where did I act impulsively?',
      'Did I treat people fairly?',
      'Did I spend my time meaningfully?',
      'What could I have handled better?',
      'What will I practise tomorrow?',
    ],
    closing: 'The objective is honest reflection, not self-punishment.',
  },
  {
    slug: 'negative-visualisation', number: '04', title: 'Negative Visualisation',
    purpose: 'Develop appreciation and perspective.',
    steps: [
      'Think about something valuable in your life.',
      'Imagine, briefly and without dwelling on distress, what your daily routine might look like without it.',
      'Then return your attention to the present.',
      'Ask: Why is this important to me? Have I been taking it for granted? How can I appreciate it more intentionally?',
    ],
  },
  {
    slug: 'memento-mori', number: '05', title: 'Memento Mori',
    purpose: 'Remember that time is limited and encourage intentional living.',
    steps: [
      'If I became more conscious of how limited time is, what would I change?',
      'What am I postponing unnecessarily?',
      'Which relationships deserve more attention?',
      'What do I want my actions to represent?',
      'What deserves less of my energy?',
    ],
  },
  {
    slug: 'view-from-above', number: '06', title: 'The View From Above',
    purpose: 'Gain perspective by looking beyond immediate frustrations.',
    steps: [
      'Imagine your immediate surroundings.',
      'Widen to your neighbourhood, then your city, then your country.',
      'Widen again to the Earth, and then the vastness of the universe.',
      'Return to your original problem and ask: does this perspective change how I understand the situation?',
    ],
    closing: 'The objective is not to dismiss personal problems, but to see them within a wider context.',
  },
]

export const journalPrompts = {
  morning: ['What deserves my attention today?', 'What is within my control?', 'What might challenge my patience?', 'How can I practise courage today?', 'What kind of person do I want to be today?'],
  evening: ['What am I proud of today?', 'What tested my patience?', 'Where did I act against my principles?', 'What did I learn about myself?', 'What can I do differently tomorrow?'],
  selfAwareness: ['What situations repeatedly disturb my peace?', 'Which assumptions influence my decisions?', 'What do I seek approval for?', 'What am I avoiding?', 'What values do I want my actions to reflect?'],
  gratitude: ['What ordinary part of my life deserves more appreciation?', 'Who has positively influenced my life?', 'What opportunity am I grateful to have?', 'What have I learned from a difficult experience?', 'What would I miss if I stopped noticing it?'],
}

export const glossary: GlossaryTerm[] = [
  { term: 'Equanimity', definition: 'Mental calmness and composure, particularly in difficult situations.' },
  { term: 'Ataraxia', definition: 'A state of tranquillity or freedom from disturbance, particularly associated with Epicurean and Pyrrhonian traditions.' },
  { term: 'Eudaimonia', definition: 'Human flourishing, or living well.' },
  { term: 'Arete', definition: 'Excellence or virtue.' },
  { term: 'Apatheia', definition: 'In Stoic philosophy, freedom from destructive passions arising from mistaken judgements. It does not mean emotional numbness.' },
  { term: 'Memento Mori', definition: 'A Latin expression meaning “remember that you must die”.' },
  { term: 'Premeditatio Malorum', definition: 'The practice of contemplating possible difficulties in advance.' },
  { term: 'Oikeiosis', definition: 'A Stoic concept concerning natural attachment, self-preservation and the development of social concern.' },
  { term: 'Prohairesis', definition: 'Epictetus’ term for the faculty of choice, or moral purpose.' },
  { term: 'Logos', definition: 'Reason or rational principle; a central concept in Stoic philosophy.' },
]

export const scenarios: Scenario[] = [
  {
    id: 1, title: 'The Criticism', situation: 'Someone criticises your work in front of others.',
    options: ['Immediately defend yourself.', 'Consider whether the criticism contains something useful.', 'Insult the person in return.', 'Allow the criticism to determine your self-worth.'],
    preferred: 1, explanation: 'Criticism can be examined without automatically accepting or rejecting it. Consider the facts and respond appropriately.',
  },
  {
    id: 2, title: 'The Delay', situation: 'You have been waiting for an important opportunity, but it keeps getting postponed.',
    options: ['Give up immediately.', 'Spend the entire day complaining.', 'Continue preparing while accepting that the timing is not fully within your control.', 'Blame everyone around you.'],
    preferred: 2, explanation: 'You can control preparation and effort, but not every external decision or timeline.',
  },
  {
    id: 3, title: 'The Comparison', situation: 'A friend achieves something you have been working towards.',
    options: ['Resent their success.', 'Assume you have failed.', 'Appreciate their achievement and continue working towards your own goals.', 'Give up.'],
    preferred: 2, explanation: 'Another person’s progress does not reduce your opportunity to develop.',
  },
  {
    id: 4, title: 'The Mistake', situation: 'You make an avoidable mistake.',
    options: ['Hide it.', 'Blame somebody else.', 'Acknowledge it, understand what caused it and correct what you can.', 'Spend days criticising yourself.'],
    preferred: 2, explanation: 'Responsibility and learning are more useful than denial or unnecessary self-punishment.',
  },
  {
    id: 5, title: 'The Unfair Situation', situation: 'Someone treats you unfairly.',
    options: ['Seek revenge immediately.', 'Pretend nothing happened.', 'Understand the situation, protect your legitimate interests and respond with fairness.', 'Treat everyone else badly.'],
    preferred: 2, explanation: 'Stoic justice does not require passive acceptance of wrongdoing. It requires thoughtful and principled action.',
  },
]
