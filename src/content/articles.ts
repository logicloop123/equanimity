import type { Article } from './types'

/**
 * LIBRARY ARTICLES — original essays written for Equanimity.
 * Quotations are referenced by id from quotes.ts (verified). Historical claims are kept to well-established facts.
 */
export const articles: Article[] = [
  {
    slug: 'stoicism-for-beginners', title: 'Stoicism for Beginners', category: 'Foundations', minutes: 6,
    summary: 'A short, plain-English map of what Stoicism is, where it came from and how people practise it.',
    sections: [
      { heading: 'A philosophy for living', paragraphs: [
        'Stoicism is a school of philosophy founded in Athens around 300 BCE by Zeno of Citium. For about five centuries it was one of the most influential ways of thinking in the Greek and Roman world.',
        'Unlike philosophies that remain in the lecture hall, Stoicism was meant to be lived. Its central question is practical: how should a person live, given that so much of life is beyond their control?',
      ] },
      { heading: 'The core ideas', paragraphs: [
        'Virtue — wisdom, courage, justice and temperance — is the only true good. Things like wealth, health and reputation are “indifferent”: some are preferable, but none make a person good or bad.',
        'Some things are within our power — our judgements, intentions and actions — and others are not. Peace comes from caring for the first and meeting the second with acceptance.',
        'Feelings follow judgements. By examining how we interpret events, we can change how we experience them.',
      ] },
      { heading: 'Where to begin', paragraphs: [
        'Start small: a morning intention, a pause before reacting, an honest evening review. The Learning Paths on Equanimity follow this order, and the Reading Room introduces the ancient texts themselves.',
      ] },
    ],
    takeaways: ['Stoicism is practical philosophy about living well.', 'Virtue is the only true good; externals are secondary.', 'Focus on what is in your power.'],
    quotes: ['e-ench-1', 'm-10-16'], related: ['is-everything-beyond-your-control', 'living-according-to-nature'],
  },
  {
    slug: 'is-everything-beyond-your-control', title: 'Is Everything Beyond Your Control?', category: 'Stoic Concepts', minutes: 7,
    summary: 'The dichotomy of control is often misread as resignation. It is closer to a map of where your effort belongs.',
    sections: [
      { heading: 'The famous opening', paragraphs: [
        'Epictetus begins his handbook by saying that some things are in our power and others are not. In our power are opinion, impulse, desire and aversion — in short, our own acts. Not in our power are body, property, reputation and office.',
        'Read quickly, this can sound bleak, as if almost nothing were up to us. Read slowly, it is liberating: the things that matter most for a good life — our choices and character — are precisely those that are ours.',
      ] },
      { heading: 'The large middle ground', paragraphs: [
        'Most real situations are mixed. You influence your health, your career and your relationships, but you do not fully control them. Modern writers sometimes speak of a “trichotomy” for this reason.',
        'The Stoic move is to separate your contribution from the outcome. Aim at the target with full effort, then accept where the arrow lands. Your success is the quality of the aim.',
      ] },
      { heading: 'Not an excuse', paragraphs: [
        '“It is out of my control” can become a way of avoiding responsibility. The Stoics would not accept that. Justice and courage require action. The dichotomy tells us where to act, not whether to.',
      ] },
    ],
    takeaways: ['Your judgements and actions are yours.', 'Most situations are partly within your influence.', 'Focus on your contribution, not the outcome.'],
    quotes: ['e-ench-1', 'e-ench-8'], related: ['stoicism-for-beginners', 'why-discipline-beats-motivation'],
  },
  {
    slug: 'being-right-or-being-good', title: 'Being Right or Being Good?', category: 'Life & Relationships', minutes: 6,
    summary: 'In arguments, the need to win often costs more than it gains. A Stoic look at conflict and anger.',
    sections: [
      { heading: 'The hidden cost of winning', paragraphs: [
        'Many conflicts continue long after the facts are settled, because what is really at stake is pride. Winning the argument and acting well are not always the same thing.',
        'Marcus Aurelius reminded himself that the best revenge is not to become like the person who wronged him. That standard shifts the question from “Who is right?” to “Who do I want to be here?”',
      ] },
      { heading: 'Anger as a judgement', paragraphs: [
        'The Stoics saw anger as resting on a judgement: that we have been wronged and that the wrongdoer deserves to suffer. Examining that judgement — and delaying action — often lets the heat pass.',
        'This does not mean tolerating injustice. It means responding to it with clarity rather than heat.',
      ] },
      { heading: 'In practice', paragraphs: [
        'Before replying in an argument, ask: Is my aim to understand, to solve, or to win? If the answer is to win, pause.',
      ] },
    ],
    takeaways: ['Being right and acting well can differ.', 'Anger rests on judgements that can be examined.', 'Respond to wrongs with clarity, not revenge.'],
    quotes: ['m-6-6', 'e-ench-20'], related: ['stop-seeking-universal-approval', 'stoic-approach-to-love'],
  },
  {
    slug: 'can-a-stoic-be-ambitious', title: 'Can a Stoic Be Ambitious?', category: 'Personal Development', minutes: 7,
    summary: 'If outcomes are not in our control, is ambition a mistake? Not necessarily — it depends on what you are ambitious for.',
    sections: [
      { heading: 'Active lives', paragraphs: [
        'The best-known Stoics were not hermits. Seneca was a senator and adviser, Marcus Aurelius ran an empire, and Cato was a leading statesman. Stoicism expected people to take part in public life.',
      ] },
      { heading: 'Ambition redirected', paragraphs: [
        'Stoicism moves ambition from results to effort and character. You can aim high — to build, to serve, to excel — while measuring yourself by how well you acted rather than by applause or rewards.',
        'Seneca observed that without a chosen harbour, no wind is the right wind. Ambition, rightly understood, is knowing your harbour.',
      ] },
      { heading: 'The warning', paragraphs: [
        'Fame, money and status are preferred indifferents. Pursued as if they were the good itself, they produce anxiety and endless comparison.',
      ] },
    ],
    takeaways: ['Stoics led active, ambitious lives.', 'Measure ambition by effort and character.', 'Do not mistake status for the good.'],
    quotes: ['s-71-3', 'e-disc-1-15'], related: ['why-discipline-beats-motivation', 'why-wealth-does-not-make-you-happy'],
  },
  {
    slug: 'living-according-to-nature', title: 'Living According to Nature', category: 'The Three Disciplines', minutes: 8,
    summary: 'The Stoic motto sounds like a call to go back to the woods. It actually means living as a reasoning, social being.',
    sections: [
      { heading: 'What “nature” meant', paragraphs: [
        'For the Stoics, nature was the rational order of the universe — what they called logos. Human nature, in particular, is to be rational and social.',
        'To live according to nature, then, is to use reason well and to live as a member of a community — not to reject civilisation.',
      ] },
      { heading: 'Physics, logic, ethics', paragraphs: [
        'This is why Stoicism had three parts. Physics studied how the world works, logic how to think clearly, and ethics how to live. Understanding the first two supports the third.',
      ] },
      { heading: 'Plain living', paragraphs: [
        'Seneca stressed that living according to nature calls for plain living, not penance. It is about wanting what we need, not making ourselves miserable.',
      ] },
    ],
    takeaways: ['“Nature” means rational and social human nature.', 'Physics and logic support ethics.', 'Simplicity, not hardship, is the aim.'],
    quotes: ['s-5-5', 's-16-8'], related: ['stoicism-for-beginners', 'why-wealth-does-not-make-you-happy'],
  },
  {
    slug: 'why-discipline-beats-motivation', title: 'Why Discipline Beats Motivation', category: 'The Stoic Practice', minutes: 6,
    summary: 'Motivation comes and goes. Steady practice is what changes a life — an old Stoic insight with a very modern ring.',
    sections: [
      { heading: 'The fig and the grape', paragraphs: [
        'Epictetus said nothing great is produced suddenly, not even a grape or a fig. Character ripens slowly through repeated action.',
        'Waiting to feel motivated places our progress at the mercy of mood. Acting on schedule, whatever the mood, makes progress likelier.',
      ] },
      { heading: 'The soul takes the colour of its thoughts', paragraphs: [
        'Marcus Aurelius noted that the mind is dyed by its habitual thoughts. Small daily practices — a morning intention, an evening review — shape who we become.',
      ] },
      { heading: 'Begin small', paragraphs: [
        'Choose one practice and make it too small to skip. Consistency first; intensity later.',
      ] },
    ],
    takeaways: ['Character grows slowly.', 'Do not wait for motivation.', 'Start with practices too small to skip.'],
    quotes: ['e-disc-1-15', 'm-5-16'], related: ['the-evening-review', 'can-a-stoic-be-ambitious'],
  },
  {
    slug: 'stoic-approach-to-love', title: 'The Stoic Approach to Love', category: 'Life & Relationships', minutes: 7,
    summary: 'Do the Stoics ask us to love less, to protect ourselves from loss? No — they ask us to love wisely.',
    sections: [
      { heading: 'Love without possession', paragraphs: [
        'The Stoics reminded themselves that the people they loved were mortal and not their property. This was not coldness; it was a way to love without the fear and jealousy that come from trying to possess.',
      ] },
      { heading: 'If you would be loved', paragraphs: [
        'Seneca quotes the philosopher Hecato: if you would be loved, love. Affection is something we give, not something we can command in return.',
        'Marcus wrote that we exist for one another. Relationships are not a distraction from philosophy; they are where it is practised.',
      ] },
      { heading: 'Heartbreak', paragraphs: [
        'When love ends, the Stoic view offers gratitude for what was shared and attention to how we behave now. If grief or heartbreak is overwhelming, reaching out to friends or a professional is wise, not weak.',
      ] },
    ],
    takeaways: ['Love without trying to possess.', 'Give love rather than demanding it.', 'Relationships are where philosophy is practised.'],
    quotes: ['s-9-6', 'm-8-59'], related: ['alone-or-independent', 'being-right-or-being-good'],
  },
  {
    slug: 'alone-or-independent', title: 'Alone, or Independent?', category: 'Life & Relationships', minutes: 6,
    summary: 'Loneliness and self-sufficiency are not the same. The Stoics prized inner independence — and friendship.',
    sections: [
      { heading: 'Inner citadel', paragraphs: [
        'Marcus urged himself to look within, where the fountain of good lies. Inner steadiness does not depend on company or applause.',
      ] },
      { heading: 'Friendship still matters', paragraphs: [
        'Seneca wrote often about friendship, warning that a friendship begun because it pays will also end because it pays. True friendship is chosen for its own sake.',
        'Independence is not isolation. Hierocles described circles of concern reaching out from the self to all humanity.',
      ] },
      { heading: 'When loneliness hurts', paragraphs: [
        'Loneliness is real and painful. Small acts of contact — a message, a walk, a class — matter. If it persists, please talk to someone you trust or a professional.',
      ] },
    ],
    takeaways: ['Steadiness can come from within.', 'Choose friendships for their own sake.', 'Independence is not isolation.'],
    quotes: ['m-7-59', 's-9-9'], related: ['stoic-approach-to-love', 'stop-seeking-universal-approval'],
  },
  {
    slug: 'why-wealth-does-not-make-you-happy', title: 'Why Wealth Does Not Make You Happy', category: 'Stoicism in Modern Life', minutes: 7,
    summary: 'Seneca was rich, and still argued that riches are not the good. What did he mean?',
    sections: [
      { heading: 'A preferred indifferent', paragraphs: [
        'The Stoics classed wealth as a preferred indifferent: reasonable to prefer, but unable to make a person good. A virtuous person may be rich or poor.',
      ] },
      { heading: 'Nature and opinion', paragraphs: [
        'Seneca wrote that nature’s wants are slight while the demands of opinion are boundless. Comparison keeps moving the goalposts; enough is never enough.',
        'He also recommended occasional voluntary simplicity, so that Fortune could not catch us off guard.',
      ] },
      { heading: 'Using wealth well', paragraphs: [
        'Money can do good — supporting family, helping others, buying time. The Stoic question is whether we own our wealth or it owns us.',
      ] },
    ],
    takeaways: ['Wealth is preferred but not good in itself.', 'Opinion’s demands are endless.', 'Own your wealth; do not be owned by it.'],
    quotes: ['s-16-8', 's-18-8'], related: ['living-according-to-nature', 'can-a-stoic-be-ambitious'],
  },
  {
    slug: 'stop-seeking-universal-approval', title: 'Stop Seeking Universal Approval', category: 'Personal Development', minutes: 6,
    summary: 'No one is liked by everyone. Epictetus suggests that accepting this is the price of real progress.',
    sections: [
      { heading: 'Opinions are not ours', paragraphs: [
        'Other people’s opinions are outside our control. Building our self-worth upon them is building on sand.',
        'Epictetus advised that whoever wants to improve must be content to be thought foolish about externals for a while.',
      ] },
      { heading: 'Criticism versus approval', paragraphs: [
        'This does not mean ignoring feedback. Useful criticism deserves examination. The trap is needing approval to feel secure.',
      ] },
      { heading: 'A practice', paragraphs: [
        'Notice one decision this week that you made to be liked. Ask what you would have chosen if no one were watching.',
      ] },
    ],
    takeaways: ['Approval is outside your control.', 'Examine criticism; do not depend on praise.', 'Progress may look foolish at first.'],
    quotes: ['e-ench-13', 'e-ench-20'], related: ['being-right-or-being-good', 'alone-or-independent'],
  },
  {
    slug: 'the-evening-review', title: 'The Evening Review', category: 'The Stoic Practice', minutes: 5,
    summary: 'A few honest minutes at the end of the day — one of the simplest and most enduring Stoic practices.',
    sections: [
      { heading: 'An ancient habit', paragraphs: [
        'Seneca described examining his day each night once the lamp was out: what he had done well, where he had gone wrong, and how he might improve. He credited the philosopher Sextius with the practice.',
      ] },
      { heading: 'How to do it', paragraphs: [
        'Ask: What did I do well? Where did I act impulsively? Did I treat people fairly? What will I practise tomorrow? The Evening Review in The Quiet Page offers these questions.',
        'The tone matters. The aim is honest learning, not self-punishment.',
      ] },
    ],
    takeaways: ['Review the day honestly and kindly.', 'Look for one lesson, not a verdict.', 'Set one intention for tomorrow.'],
    quotes: ['s-12-8', 'm-5-16'], related: ['why-discipline-beats-motivation', 'stoicism-for-beginners'],
  },
  {
    slug: 'stoicism-and-modern-psychology', title: 'Stoicism and Modern Psychology', category: 'Stoicism in Modern Life', minutes: 6,
    summary: 'Founders of cognitive therapy acknowledged a debt to the Stoics. What is the connection — and what are the limits?',
    sections: [
      { heading: 'A shared insight', paragraphs: [
        'Albert Ellis, who developed Rational Emotive Behaviour Therapy, and Aaron Beck, a founder of Cognitive Therapy, both cited Epictetus’ idea that people are disturbed not by things but by their opinions about things.',
        'Modern cognitive approaches share the Stoic emphasis on noticing and questioning automatic interpretations.',
      ] },
      { heading: 'Important limits', paragraphs: [
        'Stoicism is a philosophy, not a clinical treatment. It is not a substitute for professional mental healthcare, and it should not be used to dismiss real suffering.',
        'If you are struggling, a doctor, therapist or local helpline can offer support that a website cannot.',
      ] },
    ],
    takeaways: ['Cognitive therapies drew on Stoic insights.', 'Interpretations shape feelings.', 'Philosophy is not a replacement for care.'],
    quotes: ['e-ench-5', 'm-8-47'], related: ['is-everything-beyond-your-control', 'being-right-or-being-good'],
  },
]

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug)

export interface Book {
  slug: string
  title: string
  author: string
  when: string
  about: string
  translation: string
  source: { label: string; url: string }
  begin: string
  themes: string[]
  passages: string[]
}

export const books: Book[] = [
  {
    slug: 'meditations', title: 'Meditations', author: 'Marcus Aurelius', when: 'Written c. 170–180 CE, in Greek',
    about: 'Private notes the emperor wrote to himself, never intended for publication — many probably during long military campaigns. Twelve short books of self-examination on duty, mortality, other people and the discipline of one’s own mind.',
    translation: 'George Long (1862)', source: { label: 'Read Long’s translation at MIT Internet Classics Archive', url: 'http://classics.mit.edu/Antoninus/meditations.html' },
    begin: 'Book 1 is a list of thanks to the people who shaped him — lovely, but slow. Many readers begin with Book 2, which opens with his famous morning reminder, and read a few entries at a time.',
    themes: ['Duty and the work of a human being', 'Impermanence and mortality', 'Patience with others', 'The power of judgement'],
    passages: ['m-2-1', 'm-4-3', 'm-8-47'],
  },
  {
    slug: 'letters', title: 'Moral Letters to Lucilius', author: 'Seneca', when: 'Written c. 63–65 CE, in Latin',
    about: '124 letters to a younger friend, written in the last years of Seneca’s life. Warm, practical and personal — on time, friendship, wealth, grief, fear and the daily work of becoming better.',
    translation: 'Richard M. Gummere (1917–1925)', source: { label: 'Read Gummere’s translation on Wikisource', url: 'https://en.wikisource.org/wiki/Moral_letters_to_Lucilius' },
    begin: 'Start with Letter 1, on time, and read in order. Each letter is short and stands on its own.',
    themes: ['Using time well', 'Friendship', 'Fear and anticipation', 'Wealth and simplicity'],
    passages: ['s-1-3', 's-13-4', 's-28-1'],
  },
  {
    slug: 'discourses', title: 'Discourses', author: 'Epictetus, recorded by Arrian', when: 'Early 2nd century CE, in Greek',
    about: 'The teachings of Epictetus as written down by his student Arrian. Four books survive. Lively, direct and often confrontational, they return again and again to what is “up to us” and what is not.',
    translation: 'George Long (1877)', source: { label: 'Read Long’s translation on Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/10661' },
    begin: 'Book 1 introduces the central ideas. Do not worry about reading straight through; dip into chapters whose titles catch your eye.',
    themes: ['What is in our power', 'Freedom', 'Training through difficulty', 'The role of the philosopher'],
    passages: ['e-disc-1-15', 'e-disc-1-24'],
  },
  {
    slug: 'enchiridion', title: 'Enchiridion', author: 'Epictetus, compiled by Arrian', when: 'Early 2nd century CE, in Greek',
    about: 'The “handbook”: a short summary of Epictetus’ teaching, designed to be kept close at hand. It opens with the distinction between what depends on us and what does not.',
    translation: 'George Long (1877)', source: { label: 'Read Long’s translation on Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/10661' },
    begin: 'It is short enough to read in an hour. Read it once quickly, then return to one section a day.',
    themes: ['The dichotomy of control', 'Judgements and impressions', 'Roles and duties', 'Humility in progress'],
    passages: ['e-ench-1', 'e-ench-5', 'e-ench-43'],
  },
  {
    slug: 'shortness-of-life', title: 'On the Shortness of Life', author: 'Seneca', when: 'Mid-1st century CE, in Latin',
    about: 'An essay addressed to Paulinus arguing that life is not short — we make it short by wasting it. A classic meditation on attention, busyness and how we spend our time.',
    translation: 'Aubrey Stewart (1900)', source: { label: 'Find Seneca’s works on Wikisource', url: 'https://en.wikisource.org/wiki/Author:Lucius_Annaeus_Seneca' },
    begin: 'A single essay of around twenty short chapters — read it in one or two sittings.',
    themes: ['Time as our true possession', 'Busyness and distraction', 'Living now rather than later'],
    passages: ['s-1-1', 's-1-2'],
  },
]
