import type { ControlItem, Debate, QuizQuestion, StageName } from './types'

export const experienceList: { slug: string; title: string; line: string; stage: StageName }[] = [
  { slug: 'control', title: 'The Dichotomy of Control', line: 'Fifty everyday situations. Within your control, outside it — or partly?', stage: 'academy' },
  { slug: 'the-pause', title: 'The Pause', line: 'A minute of guided breathing before you respond.', stage: 'temple' },
  { slug: 'memento-mori', title: 'Memento Mori', line: 'Your life in weeks — and what you would like to do with them.', stage: 'horizon' },
  { slug: 'negative-visualisation', title: 'Negative Visualisation', line: 'A gentle guide to appreciating what you already have.', stage: 'garden' },
  { slug: 'scenarios', title: 'What Would a Stoic Do?', line: 'Five everyday dilemmas, and why one response is wiser.', stage: 'colosseum' },
  { slug: 'stoic-test', title: 'The Stoic Test', line: 'Twenty questions on ideas, people and practice.', stage: 'mountain' },
  { slug: 'debates', title: 'Stoic Debates', line: 'Five open questions. Weigh both sides, then decide for yourself.', stage: 'academy' },
  { slug: 'view-from-above', title: 'The View From Above', line: 'Rise slowly above your worries — and see them in proportion.', stage: 'mountain' },
  { slug: 'premeditatio', title: 'Premeditatio Malorum', line: 'Name a fear, plan calmly for it, and find what is still yours.', stage: 'temple' },
]

/** The View From Above — original guided text, inspired by a practice found in Marcus Aurelius. */
export const viewFromAbove = [
  { scale: 'Here', text: 'Bring to mind what is troubling you. Let it be as large as it feels. Now notice where you are: the room, the chair, the light around you.' },
  { scale: 'Your street', text: 'Rise a little. See the roof above you, the street outside, people in their homes — each carrying their own day, their own worries.' },
  { scale: 'Your city', text: 'Rise further. Roads become threads; buildings become a pattern. Thousands of lives are unfolding at once, and yours is one of them.' },
  { scale: 'Your country', text: 'Higher still. Rivers, mountains, coastlines. Weather moving slowly across the land. Morning in one place, evening in another.' },
  { scale: 'The Earth', text: 'Now the whole Earth turns quietly beneath you — oceans, clouds, the thin glow of the atmosphere. Every human story ever told happened here.' },
  { scale: 'The cosmos', text: 'Rise into the dark. The Earth is a small bright point among countless others. Time stretches back and forward far beyond any single life.' },
  { scale: 'Return', text: 'Now come slowly back — through the sky, the country, the city, the street — to your room and your breath. Look again at what troubled you. Is it the same size?' },
]

/** Premeditatio Malorum — a calm planning sheet (original questions). */
export const premeditatioQuestions = [
  { id: 'fear', q: 'What am I worried might happen?', hint: 'Name it plainly, in one or two sentences.' },
  { id: 'likely', q: 'How likely is it, honestly?', hint: 'Not how it feels — how likely it actually is.' },
  { id: 'prevent', q: 'What could I do now to make it less likely?', hint: 'Small, practical steps.' },
  { id: 'respond', q: 'If it did happen, how would I respond?', hint: 'The first few things you would do.' },
  { id: 'within', q: 'Even then, what would still be within my control?', hint: 'Your choices, your character, the people who would help.' },
] as const

/**
 * Content for the interactive experiences. All original writing for Equanimity.
 */

const C = (id: number, area: ControlItem['area'], text: string, answer: ControlItem['answer'], why: string): ControlItem => ({ id, area, text, answer, why })

export const controlItems: ControlItem[] = [
  // Career
  C(1, 'Career', 'Whether you get the promotion', 'outside', 'The decision belongs to others. Your preparation and work are yours.'),
  C(2, 'Career', 'How carefully you prepare for an interview', 'within', 'Preparation is your own effort and choice.'),
  C(3, 'Career', 'Your manager’s mood on Monday morning', 'outside', 'Other people’s moods are theirs, though you can choose how you respond.'),
  C(4, 'Career', 'Whether you reply to an email politely', 'within', 'Your words and tone are your own.'),
  C(5, 'Career', 'The success of a project you lead', 'partly', 'You influence it through effort and leadership, but markets, colleagues and luck also play a role.'),
  C(6, 'Career', 'Whether your company is restructured', 'outside', 'Large organisational decisions are usually beyond your control.'),
  C(7, 'Career', 'Learning a new skill for your field', 'within', 'You decide whether to practise and study.'),
  C(8, 'Career', 'Your reputation at work', 'partly', 'Your conduct shapes it; others’ perceptions and gossip are outside your control.'),
  C(9, 'Career', 'Being on time for a meeting', 'partly', 'Leaving early is yours; traffic and train delays are not.'),
  // Education
  C(10, 'Education', 'The questions that appear on an exam', 'outside', 'The examiner decides. How well you study is yours.'),
  C(11, 'Education', 'How many hours you revise', 'within', 'Your time and effort are your own choices.'),
  C(12, 'Education', 'Your final grade', 'partly', 'Effort influences it strongly, but marking, questions and circumstances also matter.'),
  C(13, 'Education', 'Asking for help when you are stuck', 'within', 'Choosing to ask is entirely yours.'),
  C(14, 'Education', 'Whether a teacher likes you', 'outside', 'Their feelings are theirs. Your respect and effort are yours.'),
  C(15, 'Education', 'Being accepted by a university', 'outside', 'Admissions decisions belong to others; your application is yours.'),
  C(16, 'Education', 'Reading the assigned chapter', 'within', 'This is your own action.'),
  C(17, 'Education', 'Feeling nervous before an exam', 'partly', 'The first jolt of nerves is involuntary, but what you tell yourself about it is within your power.'),
  // Relationships
  C(18, 'Relationships', 'Whether a friend forgives you', 'outside', 'Forgiveness is their choice. Your apology is yours.'),
  C(19, 'Relationships', 'Offering a sincere apology', 'within', 'Your honesty and words are yours.'),
  C(20, 'Relationships', 'How others speak about you', 'outside', 'Other people’s words belong to them.'),
  C(21, 'Relationships', 'Listening fully when someone speaks', 'within', 'Attention is something you can choose to give.'),
  C(22, 'Relationships', 'Whether someone returns your feelings', 'outside', 'Another person’s heart is not yours to command.'),
  C(23, 'Relationships', 'The quality of a friendship', 'partly', 'You contribute your share; the other person contributes theirs.'),
  C(24, 'Relationships', 'Keeping a promise you made', 'within', 'Keeping your word is your own act.'),
  C(25, 'Relationships', 'A family member’s political opinions', 'outside', 'Their beliefs are theirs, though you may share your view respectfully.'),
  C(26, 'Relationships', 'Setting a healthy boundary', 'within', 'Deciding what you will and will not accept is yours.'),
  // Failure
  C(27, 'Failure', 'A mistake you made yesterday', 'outside', 'The past is fixed. What you learn from it is not.'),
  C(28, 'Failure', 'What you learn from a mistake', 'within', 'Reflection and learning are your own work.'),
  C(29, 'Failure', 'Whether others noticed your failure', 'outside', 'Their attention is theirs.'),
  C(30, 'Failure', 'Trying again after a setback', 'within', 'The decision to continue is yours.'),
  C(31, 'Failure', 'Whether your business succeeds', 'partly', 'Your decisions matter greatly, but customers and the economy do too.'),
  C(32, 'Failure', 'Being honest about what went wrong', 'within', 'Honesty is a choice.'),
  C(33, 'Failure', 'How harshly you speak to yourself afterwards', 'within', 'Your inner voice can be trained to be fair rather than cruel.'),
  // Expectations
  C(34, 'Expectations', 'The weather on your holiday', 'outside', 'Weather belongs to nature.'),
  C(35, 'Expectations', 'Packing for possible rain', 'within', 'Preparing for possibilities is your choice.'),
  C(36, 'Expectations', 'Whether a plan works out exactly as imagined', 'outside', 'Plans meet a world with its own course.'),
  C(37, 'Expectations', 'How tightly you hold your expectations', 'within', 'You can hold hopes firmly or lightly.'),
  C(38, 'Expectations', 'Whether a gift is appreciated', 'outside', 'The response belongs to the receiver. The generosity is yours.'),
  C(39, 'Expectations', 'The outcome of a match you are playing', 'partly', 'Your play is yours; opponents, referees and luck are not.'),
  C(40, 'Expectations', 'How others meet your standards', 'outside', 'Others act by their own lights.'),
  C(41, 'Expectations', 'Adding “if nothing prevents it” to your plans', 'within', 'This mental habit is entirely yours.'),
  // Daily life
  C(42, 'Daily life', 'Traffic on the way home', 'outside', 'Traffic is beyond your control; your patience is not.'),
  C(43, 'Daily life', 'Getting enough sleep', 'partly', 'Your bedtime is yours, but noise, stress and health also affect sleep.'),
  C(44, 'Daily life', 'What you eat for lunch', 'within', 'Usually a choice you can make.'),
  C(45, 'Daily life', 'Your phone screen time', 'within', 'How you use your device is your choice, even if it feels hard.'),
  C(46, 'Daily life', 'A delivery arriving late', 'outside', 'The courier’s schedule is not yours.'),
  C(47, 'Daily life', 'Your health', 'partly', 'Habits help greatly; genetics, accidents and illness are not fully in your hands.'),
  C(48, 'Daily life', 'Whether strangers are polite to you', 'outside', 'Their behaviour belongs to them.'),
  C(49, 'Daily life', 'Whether you are polite to strangers', 'within', 'Your courtesy is your own.'),
  C(50, 'Daily life', 'The first flash of irritation when someone is rude', 'partly', 'The Stoics thought first reactions arrive involuntarily; what you do with them is up to you.'),
]

export const stoicTest: QuizQuestion[] = [
  { q: 'Who founded the Stoic school?', options: ['Socrates', 'Zeno of Citium', 'Epicurus', 'Marcus Aurelius'], answer: 1, why: 'Zeno of Citium began teaching in Athens around 300 BCE.' },
  { q: 'What does “Stoa” refer to?', options: ['A Roman law', 'A porch or colonnade', 'A virtue', 'A book'], answer: 1, why: 'Zeno taught at the Stoa Poikile, the Painted Porch.' },
  { q: 'Which philosopher was born into slavery?', options: ['Seneca', 'Epictetus', 'Chrysippus', 'Cato'], answer: 1, why: 'Epictetus was born a slave and later freed.' },
  { q: 'Who wrote letters to his friend Lucilius?', options: ['Seneca', 'Marcus Aurelius', 'Zeno', 'Musonius Rufus'], answer: 0, why: 'Seneca’s Moral Letters to Lucilius are among the best-known Stoic writings.' },
  { q: 'For the Stoics, what is the only true good?', options: ['Pleasure', 'Virtue', 'Wealth', 'Health'], answer: 1, why: 'Virtue — good character — was the only true good.' },
  { q: 'Which is NOT a cardinal virtue?', options: ['Justice', 'Courage', 'Humility', 'Temperance'], answer: 2, why: 'The four are wisdom, courage, justice and temperance.' },
  { q: 'What does the dichotomy of control distinguish?', options: ['Good and evil', 'What is in our power and what is not', 'Mind and body', 'Rich and poor'], answer: 1, why: 'Epictetus opens his handbook with this division.' },
  { q: 'Health and wealth, for the Stoics, are…', options: ['Evils', 'The highest goods', 'Preferred indifferents', 'Irrelevant to life'], answer: 2, why: 'They may be preferred, but they do not make a person good or bad.' },
  { q: 'What is “apatheia”?', options: ['Not caring about anything', 'Freedom from destructive passions', 'Laziness', 'Sadness'], answer: 1, why: 'It is freedom from passions based on false judgements, not emotional numbness.' },
  { q: '“Memento mori” means…', options: ['Love your fate', 'Remember that you must die', 'Seize the day', 'Know yourself'], answer: 1, why: 'A reminder of mortality used to bring focus to life.' },
  { q: 'Premeditatio malorum is…', options: ['Planning revenge', 'Considering difficulties in advance', 'A breathing exercise', 'A legal term'], answer: 1, why: 'Calmly anticipating hardships so they do not take us by surprise.' },
  { q: 'Marcus Aurelius wrote the Meditations as…', options: ['A public textbook', 'Private notes to himself', 'Letters to the Senate', 'A play'], answer: 1, why: 'They were personal reflections, not intended for publication.' },
  { q: 'Which Stoic described circles of concern drawn inward?', options: ['Hierocles', 'Seneca', 'Cleanthes', 'Panaetius'], answer: 0, why: 'Hierocles described concentric circles from self to all humanity.' },
  { q: 'In Stoic psychology, what comes first?', options: ['Assent', 'An impression', 'Action', 'Passion'], answer: 1, why: 'An impression appears; we then assent to it or not.' },
  { q: 'The Stoics thought emotions were…', options: ['To be suppressed entirely', 'Shaped by our judgements', 'Random', 'Always good'], answer: 1, why: 'Feelings follow beliefs, which can be examined.' },
  { q: 'Which part of Stoic philosophy concerns how to live?', options: ['Logic', 'Physics', 'Ethics', 'Rhetoric'], answer: 2, why: 'Ethics is the “fruit” of the Stoic field.' },
  { q: '“Amor fati” as a phrase comes from…', options: ['Epictetus', 'Marcus Aurelius', 'Friedrich Nietzsche', 'Zeno'], answer: 2, why: 'The Latin phrase is Nietzsche’s, though the attitude echoes Stoic acceptance.' },
  { q: 'Who became the third head of the Stoic school and systematised it?', options: ['Chrysippus', 'Cato', 'Seneca', 'Posidonius'], answer: 0, why: 'Chrysippus wrote hundreds of works and shaped Stoic doctrine.' },
  { q: 'A Stoic response to an insult is to…', options: ['Retaliate', 'Examine whether it is true and whether you are harmed', 'Hide', 'Agree with it'], answer: 1, why: 'Epictetus taught that insult lies in our opinion about it.' },
  { q: 'Is Stoicism a substitute for professional mental healthcare?', options: ['Yes', 'No'], answer: 1, why: 'Philosophy can offer perspective, but it is not a substitute for professional support.' },
]

export const debates: Debate[] = [
  {
    slug: 'ambition', number: 'I', question: 'Can a Stoic be ambitious?',
    framing: 'If outcomes are outside our control, should we still chase big goals?',
    sideA: { title: 'Yes', points: ['Effort, preparation and excellence are within our control, and ambition can direct them.', 'Many Stoics held high office and worked hard in public life.', 'Ambition for good ends can serve others.'] },
    sideB: { title: 'Be careful', points: ['Ambition easily ties our happiness to results we cannot guarantee.', 'Fame and status are preferred indifferents, not goods.', 'Chasing more can crowd out the present.'] },
    ancient: 'The Stoics generally encouraged active lives of duty, while warning against attaching our peace to external success.',
    ask: 'What would ambition look like if it were measured by effort and character rather than results?',
  },
  {
    slug: 'emotion', number: 'II', question: 'Should we try to feel less?',
    framing: 'Is calm the absence of feeling, or something else?',
    sideA: { title: 'Feel less', points: ['Strong passions often lead to regret.', 'Many emotions are based on judgements that do not survive examination.', 'Calm allows clearer action.'] },
    sideB: { title: 'Feel wisely', points: ['The Stoics valued healthy feelings such as joy and care.', 'Suppressing feeling is not the same as understanding it.', 'Emotions can carry information worth listening to.'] },
    ancient: 'The Stoics aimed at freedom from destructive passions, not from all feeling, and described good feelings (eupatheiai).',
    ask: 'Which feeling would you like to understand rather than remove?',
  },
  {
    slug: 'injustice', number: 'III', question: 'Does accepting what we cannot control make us passive about injustice?',
    framing: 'Acceptance can sound like resignation. Is it?',
    sideA: { title: 'A risk', points: ['“It is outside my control” can become an excuse.', 'Social change requires effort against the odds.', 'Too much acceptance may tolerate wrongdoing.'] },
    sideB: { title: 'Not at all', points: ['Justice is one of the four cardinal virtues.', 'Our actions and voices are within our control.', 'Acceptance of the present is where effective action begins.'] },
    ancient: 'Stoics like Cato and Musonius Rufus acted on principle in public life; justice required action, not withdrawal.',
    ask: 'Where could you act more justly within what is yours to do?',
  },
  {
    slug: 'wealth', number: 'IV', question: 'Is it wrong for a Stoic to be wealthy?',
    framing: 'Seneca was extremely rich. Was he a hypocrite?',
    sideA: { title: 'Wealth is fine', points: ['Wealth is a preferred indifferent; it can be used well.', 'It allows generosity and support for others.', 'What matters is the character of the owner.'] },
    sideB: { title: 'Wealth is a danger', points: ['Riches can enslave through fear of loss.', 'They invite comparison and endless wanting.', 'Seneca himself was criticised for his fortune.'] },
    ancient: 'Seneca argued that a wise person may own wealth but must not be owned by it, and practised voluntary simplicity.',
    ask: 'What do you own that, in some way, owns you?',
  },
  {
    slug: 'approval', number: 'V', question: 'Should we care what others think of us?',
    framing: 'Reputation is outside our control — but we live among people.',
    sideA: { title: 'Care less', points: ['Opinions are not in our power.', 'Seeking approval can distort our choices.', 'Epictetus accepted being thought foolish in order to improve.'] },
    sideB: { title: 'Care rightly', points: ['Feedback can reveal our mistakes.', 'We have duties to others and trust matters.', 'Indifference to others can become arrogance.'] },
    ancient: 'Stoics separated useful criticism, worth examining, from approval-seeking, which makes us depend on others.',
    ask: 'Whose opinion would you be wise to listen to more, and whose less?',
  },
]

export const negativeVisualisation = {
  steps: [
    { title: 'Settle', text: 'Sit comfortably. Take three slow breaths. This exercise is brief and gentle — you can stop at any moment.' },
    { title: 'Choose', text: 'Think of something or someone you value: a person, your health, your home, a skill, an ordinary comfort.' },
    { title: 'Imagine briefly', text: 'For a few moments only, imagine a day without it. Notice what changes. Do not dwell or catastrophise.' },
    { title: 'Return', text: 'Now return to the present. It is still here. Notice how it feels to have it.' },
    { title: 'Appreciate', text: 'Ask: Why does this matter to me? Have I been taking it for granted? How could I appreciate it more intentionally today?' },
  ],
  caution: 'If this exercise brings up distress — especially around grief, illness or loss — stop, and consider talking with someone you trust or a professional.',
}

export const pausePassages = [
  'Notice your breath without changing it. It has been with you all day.',
  'You do not need to solve anything in the next minute.',
  'Feel the weight of your body supported by what is beneath you.',
  'Thoughts will come. Let them pass like clouds over a mountain.',
  'What is within your control right now? Only this breath, and the next.',
]

export const pausePrompts = ['What am I feeling right now?', 'What happened, and what am I telling myself about it?', 'What response would I be proud of later?']

export const mementoReflections = [
  'If I became more conscious of how limited time is, what would I change?',
  'What am I postponing unnecessarily?',
  'Which relationships deserve more attention?',
  'What do I want my actions to represent?',
  'What deserves less of my energy?',
]
