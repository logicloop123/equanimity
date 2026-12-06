import type { Quote } from './types'

/**
 * VERIFIED ANCIENT QUOTATIONS
 * Every text below was checked word-for-word against a public-domain translation:
 *  - Marcus Aurelius, Meditations — tr. George Long (1862), via classics.mit.edu
 *  - Epictetus, Enchiridion & Discourses — tr. George Long (1877), via Project Gutenberg #10661
 *  - Seneca, Moral Letters to Lucilius — tr. Richard M. Gummere (1917–25), via Wikisource
 * Section numbers for the Meditations follow the conventional numbering (Long's online text is unnumbered).
 * "…" marks where a longer sentence has been shortened.
 */
const L = 'George Long'
const G = 'Richard M. Gummere'

export const quotes: Quote[] = [
  // ── Marcus Aurelius ──
  {
    id: 'm-2-1', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '2.1', translator: L, topics: ['others', 'patience', 'morning'],
    text: 'Begin the morning by saying to thyself, I shall meet with the busy-body, the ungrateful, arrogant, deceitful, envious, unsocial.',
    meaning: 'Expect that some people will be difficult today. Marcus says this not to be cynical, but so that difficult people do not take you by surprise.',
    today: 'Before a busy day of meetings, messages or family obligations, decide in advance how you want to respond when someone is rude or careless.',
    challenge: 'This morning, name one person who might test your patience — and decide now how you will treat them well.',
  },
  {
    id: 'm-4-3', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '4.3', translator: L, topics: ['judgement', 'change'],
    text: 'The universe is transformation: life is opinion.',
    meaning: 'Everything is changing, and much of how life feels to us depends on the judgements we make about it.',
    today: 'When a situation feels overwhelming, notice how much of the weight comes from the story you are telling about it.',
    challenge: 'Catch one moment today where your opinion about an event made it feel worse than the event itself.',
  },
  {
    id: 'm-4-7', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '4.7', translator: L, topics: ['judgement', 'anger'],
    text: 'Take away thy opinion, and then there is taken away the complaint, "I have been harmed." Take away the complaint, "I have been harmed," and the harm is taken away.',
    meaning: 'Much of the hurt we feel comes from the judgement "I have been harmed". Examine that judgement and the sense of injury often shrinks.',
    today: 'A colleague ignores your idea. Is your character actually harmed — or only your pride?',
    challenge: 'When you feel slighted today, ask: what exactly has been harmed?',
  },
  {
    id: 'm-4-17', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '4.17', translator: L, topics: ['mortality', 'time', 'character'],
    text: 'Do not act as if thou wert going to live ten thousand years. Death hangs over thee. While thou livest, while it is in thy power, be good.',
    meaning: 'Life is limited. Do not postpone becoming the person you want to be.',
    today: 'The apology, the call, the honest conversation you keep postponing — this is a reminder that "later" is not guaranteed.',
    challenge: 'Do one good thing today that you have been putting off.',
  },
  {
    id: 'm-4-33', philosopher: 'marcus-aurelius', work: 'Meditations', ref: 'Book 4', translator: L, topics: ['impermanence', 'reputation'],
    text: 'For all things soon pass away and become a mere tale, and complete oblivion soon buries them.',
    meaning: 'Fame, embarrassment and status are all temporary. Most of what we worry about will be forgotten.',
    today: 'An awkward mistake at work feels enormous today. In a year, almost no one will remember it.',
    challenge: 'Think of something that embarrassed you years ago. Notice how small it has become.',
  },
  {
    id: 'm-5-1', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '5.1', translator: L, topics: ['discipline', 'purpose', 'morning'],
    text: 'In the morning when thou risest unwillingly, let this thought be present — I am rising to the work of a human being.',
    meaning: 'Even an emperor struggled to get out of bed. He reminded himself that he had meaningful work to do.',
    today: 'On a morning without motivation, remember what your work is for — not how you feel about it.',
    challenge: 'Tomorrow morning, before checking your phone, name the "work of a human being" waiting for you.',
    note: 'The online source prints a typing error ("In he morning"); corrected here.',
  },
  {
    id: 'm-5-16', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '5.16', translator: L, topics: ['judgement', 'character', 'habit'],
    text: 'Such as are thy habitual thoughts, such also will be the character of thy mind; for the soul is dyed by the thoughts.',
    meaning: 'What you repeatedly think about slowly shapes who you become.',
    today: 'Hours of comparison on social media colour the mind just as surely as hours of reading or reflection.',
    challenge: 'Notice the thought you return to most today. Is it one you want to be "dyed" by?',
  },
  {
    id: 'm-6-6', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '6.6', translator: L, topics: ['anger', 'justice', 'others'],
    text: 'The best way of avenging thyself is not to become like the wrong doer.',
    meaning: 'When someone behaves badly, the real victory is refusing to behave badly in return.',
    today: 'A rude online comment, an unfair remark — answering in the same tone makes you the same as them.',
    challenge: 'If someone treats you poorly today, respond in the way you would want to be remembered for.',
  },
  {
    id: 'm-7-59', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '7.59', translator: L, topics: ['self-knowledge', 'peace'],
    text: 'Look within. Within is the fountain of good, and it will ever bubble up, if thou wilt ever dig.',
    meaning: 'The source of a good life is inside you — in your character and choices — but it takes ongoing effort to reach.',
    today: 'Instead of looking for peace in the next purchase or achievement, spend time with your own thoughts.',
    challenge: 'Spend ten quiet minutes in The Quiet Page today, without a prompt.',
  },
  {
    id: 'm-8-47', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '8.47', translator: L, topics: ['judgement', 'control', 'anxiety'],
    text: 'If thou art pained by any external thing, it is not this thing that disturbs thee, but thy own judgement about it. And it is in thy power to wipe out this judgement now.',
    meaning: 'Our distress comes largely from how we interpret events — and that interpretation is something we can change.',
    today: 'A delayed reply from a friend becomes "they are angry with me" only because of the judgement we add.',
    challenge: 'Write down one thing that upset you today. Then write the judgement you added to it.',
  },
  {
    id: 'm-8-59', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '8.59', translator: L, topics: ['others', 'justice', 'patience'],
    text: 'Men exist for the sake of one another. Teach them then or bear with them.',
    meaning: 'We live together. When someone is wrong, either help them see better, or be patient with them.',
    today: 'With a difficult family member or teammate: can you teach? If not, can you tolerate?',
    challenge: 'Choose one person you find difficult. Decide today whether to teach or to bear.',
  },
  {
    id: 'm-10-16', philosopher: 'marcus-aurelius', work: 'Meditations', ref: '10.16', translator: L, topics: ['practice', 'character'],
    text: 'No longer talk at all about the kind of man that a good man ought to be, but be such.',
    meaning: 'Stop theorising about goodness. Act.',
    today: 'Reading about Stoicism is easy. Practising patience in traffic is the real philosophy.',
    challenge: 'Act on one principle today without telling anyone about it.',
  },

  // ── Epictetus ──
  {
    id: 'e-ench-1', philosopher: 'epictetus', work: 'Enchiridion', ref: 'I', translator: L, topics: ['control'],
    text: 'Of things some are in our power, and others are not.',
    meaning: 'The foundation of Stoic practice: separate what depends on you (your judgements, intentions, choices) from what does not.',
    today: 'You control your preparation for an interview; you do not control the decision.',
    challenge: 'For one worry today, write two columns: "in my power" and "not in my power".',
  },
  {
    id: 'e-ench-5', philosopher: 'epictetus', work: 'Enchiridion', ref: 'V', translator: L, topics: ['judgement', 'anxiety'],
    text: 'Men are disturbed not by the things which happen, but by the opinions about the things…',
    meaning: 'Events themselves rarely disturb us — our beliefs about them do.',
    today: 'This idea later influenced modern cognitive therapies, which examine the thoughts behind our emotions.',
    challenge: 'When you feel disturbed today, ask: what opinion am I holding about this?',
  },
  {
    id: 'e-ench-8', philosopher: 'epictetus', work: 'Enchiridion', ref: 'VIII', translator: L, topics: ['acceptance', 'expectations'],
    text: 'Seek not that the things which happen should happen as you wish; but wish the things which happen to be as they are, and you will have a tranquil flow of life.',
    meaning: 'Much frustration comes from demanding that reality match our wishes. Accepting what happens brings calm.',
    today: 'The train is late, the weather is wrong. Fighting reality changes nothing but your peace.',
    challenge: 'Accept one small inconvenience today without complaint.',
  },
  {
    id: 'e-ench-13', philosopher: 'epictetus', work: 'Enchiridion', ref: 'XIII', translator: L, topics: ['reputation', 'progress'],
    text: 'If you would improve, submit to be considered without sense and foolish with respect to externals.',
    meaning: 'Growing in character sometimes means others will think you odd — for not chasing what they chase.',
    today: 'Choosing not to drink, not to gossip, or not to buy the latest thing may look strange. That is fine.',
    challenge: 'Do one right thing today even if it looks unusual to others.',
  },
  {
    id: 'e-ench-20', philosopher: 'epictetus', work: 'Enchiridion', ref: 'XX', translator: L, topics: ['anger', 'judgement', 'criticism'],
    text: 'Remember that it is not he who reviles you or strikes you, who insults you, but it is your opinion about these things as being insulting.',
    meaning: 'An insult only wounds if we accept the judgement that we have been insulted.',
    today: 'A harsh comment online cannot reach your character unless you let it.',
    challenge: 'When irritated today, remind yourself: it is my opinion that irritates me.',
  },
  {
    id: 'e-ench-33', philosopher: 'epictetus', work: 'Enchiridion', ref: 'XXXIII', translator: L, topics: ['discipline', 'speech'],
    text: '…let silence be the general rule, or let only what is necessary be said, and in few words.',
    meaning: 'Speak less, and only when it is useful.',
    today: 'In meetings, group chats and arguments, fewer words often carry more weight.',
    challenge: 'Today, say only what is necessary in one conversation.',
  },
  {
    id: 'e-ench-43', philosopher: 'epictetus', work: 'Enchiridion', ref: 'XLIII', translator: L, topics: ['judgement', 'relationships'],
    text: 'Everything has two handles, the one by which it may be borne, the other by which it may not.',
    meaning: 'Every situation can be approached in a way that helps you bear it, or a way that makes it unbearable. You choose which handle to pick up.',
    today: 'A sibling wrongs you. You can hold "they wronged me" — or "they are my sibling, raised with me".',
    challenge: 'For one frustration today, look for the handle by which it can be carried.',
  },
  {
    id: 'e-ench-46', philosopher: 'epictetus', work: 'Enchiridion', ref: 'XLVI', translator: L, topics: ['practice', 'humility'],
    text: 'On no occasion call yourself a philosopher, and do not speak much among the uninstructed about theorems…',
    meaning: 'Do not show off your philosophy. Live it instead.',
    today: 'Quoting Stoics online is easy. Being calm with your family is philosophy.',
    challenge: 'Practise a Stoic principle today without mentioning Stoicism.',
  },
  {
    id: 'e-ench-50', philosopher: 'epictetus', work: 'Enchiridion', ref: 'L', translator: L, topics: ['procrastination', 'progress'],
    text: 'How long will you then still defer thinking yourself worthy of the best things…',
    meaning: 'Stop waiting for the "right time" to become who you want to be.',
    today: 'The course, the habit, the change you keep scheduling for next month.',
    challenge: 'Begin one thing today that you have been deferring.',
  },
  {
    id: 'e-disc-1-15', philosopher: 'epictetus', work: 'Discourses', ref: '1.15', translator: L, topics: ['patience', 'progress', 'discipline'],
    text: 'Nothing great, said Epictetus, is produced suddenly, since not even the grape or the fig is.',
    meaning: 'Real growth takes time, like fruit ripening.',
    today: 'A new habit, a skill, a healed relationship — none of these arrive overnight.',
    challenge: 'Show up for one slow, important practice today, without expecting results yet.',
  },
  {
    id: 'e-disc-1-24', philosopher: 'epictetus', work: 'Discourses', ref: '1.24', translator: L, topics: ['adversity', 'courage'],
    text: 'It is circumstances (difficulties) which show what men are.',
    meaning: 'Hard times reveal character.',
    today: 'A setback at work is also a test of how you behave under pressure.',
    challenge: 'Treat today’s hardest moment as a test of character, not a punishment.',
  },

  // ── Seneca ──
  {
    id: 's-1-1', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 1.1', translator: G, topics: ['time'],
    text: 'Continue to act thus, my dear Lucilius — set yourself free for your own sake; gather and save your time, which till lately has been forced from you, or filched away, or has merely slipped from your hands.',
    meaning: 'Treat your time as something precious. Notice where it is taken, stolen, or simply lost.',
    today: 'Notifications, endless scrolling and meetings without purpose quietly "filch" our hours.',
    challenge: 'Track where one hour of your day actually went.',
  },
  {
    id: 's-1-2', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 1.2', translator: G, topics: ['time', 'procrastination'],
    text: "Lay hold of to-day's task, and you will not need to depend so much upon to-morrow's.",
    meaning: 'Do today’s work today. It frees tomorrow.',
    today: 'The task you postpone grows heavier with every day it waits.',
    challenge: 'Finish one small task today that you were planning to leave for tomorrow.',
  },
  {
    id: 's-1-3', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 1.3', translator: G, topics: ['time', 'mortality'],
    text: 'Nothing, Lucilius, is ours, except time.',
    meaning: 'Possessions, status and even health can be taken from us. Our time is the one thing truly ours to use — and it is fleeting.',
    today: 'We guard our money carefully and give our time away freely. Seneca suggests the opposite.',
    challenge: 'Say no to one thing today that would waste your time.',
  },
  {
    id: 's-2-2', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 2.2', translator: G, topics: ['focus', 'reading'],
    text: 'Everywhere means nowhere.',
    meaning: 'Spreading yourself across everything means going deep into nothing.',
    today: 'Reading ten articles at once, joining every group, starting every project — depth needs focus.',
    challenge: 'Choose one book or task today and give it your full attention.',
  },
  {
    id: 's-5-5', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 5.5', translator: G, topics: ['simplicity', 'temperance'],
    text: 'Philosophy calls for plain living, but not for penance.',
    meaning: 'Stoicism asks for simplicity, not self-punishment.',
    today: 'Minimalism as a competition misses the point. Live simply, and kindly — including towards yourself.',
    challenge: 'Enjoy one simple pleasure today without excess and without guilt.',
  },
  {
    id: 's-7-8', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 7.8', translator: G, topics: ['learning', 'others'],
    text: 'The process is mutual; for men learn while they teach.',
    meaning: 'Teaching someone else deepens your own understanding.',
    today: 'Explaining an idea to a friend often shows you what you have not yet understood.',
    challenge: 'Explain one idea you have learned here to someone else.',
  },
  {
    id: 's-9-6', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 9.6', translator: G, topics: ['friendship', 'love'],
    text: 'If you would be loved, love.',
    meaning: 'Love is something we give first, not something we wait to receive.',
    today: 'Instead of waiting for others to reach out, be the one who does.',
    challenge: 'Send a genuine message of care to someone today.',
    note: 'Seneca is quoting the Stoic philosopher Hecato here.',
  },
  {
    id: 's-9-9', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 9.9', translator: G, topics: ['friendship'],
    text: 'He who begins to be your friend because it pays will also cease because it pays.',
    meaning: 'Friendships built on usefulness end when the usefulness ends.',
    today: 'Networking is not friendship. Notice which relationships would survive if neither of you needed anything.',
    challenge: 'Spend time today with someone simply because you value them.',
  },
  {
    id: 's-12-8', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 12.8', translator: G, topics: ['time', 'mortality'],
    text: '…every day ought to be regulated as if it closed the series, as if it rounded out and completed our existence.',
    meaning: 'Live each day as though it were a complete life in itself — with nothing important left undone.',
    today: 'Would you be at peace if today were the last page of your story?',
    challenge: 'Before bed, ask: if today completed my life, what would I wish I had done?',
  },
  {
    id: 's-13-4', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 13.4', translator: G, topics: ['anxiety', 'fear'],
    text: 'There are more things, Lucilius, likely to frighten us than there are to crush us; we suffer more often in imagination than in reality.',
    meaning: 'Most of our suffering happens in our imagination, before — and often instead of — the event itself.',
    today: 'The dreaded conversation, the medical result, the exam: the fear is often worse than the reality.',
    challenge: 'Write down a current fear, then what is actually happening right now.',
  },
  {
    id: 's-16-3', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 16.3', translator: G, topics: ['practice'],
    text: 'It is a matter, not of words, but of facts.',
    meaning: 'Philosophy is proven by how you live, not how you talk.',
    today: 'Your values are visible in your calendar and your bank statement, not your bio.',
    challenge: 'Make one action today match a value you claim to hold.',
  },
  {
    id: 's-16-8', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 16.8', translator: G, topics: ['simplicity', 'desire', 'wealth'],
    text: "Nature's wants are slight; the demands of opinion are boundless.",
    meaning: 'Our real needs are few. What we "need" because of status and comparison never ends.',
    today: 'Most purchases are driven by what others will think, not by what we need.',
    challenge: 'Before buying anything today, ask: nature’s want, or opinion’s demand?',
  },
  {
    id: 's-18-8', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 18.8', translator: G, topics: ['adversity', 'discomfort', 'fear'],
    text: 'Let us become intimate with poverty, so that Fortune may not catch us off our guard.',
    meaning: 'Practising simplicity now prepares us for loss later, and makes us less afraid of it.',
    today: 'A day without comforts shows you how little you really need.',
    challenge: 'Go without one comfort today (a coffee, a taxi, a screen) and notice that you are fine.',
  },
  {
    id: 's-28-1', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 28.1', translator: G, topics: ['self-knowledge', 'change'],
    text: 'You need a change of soul rather than a change of climate.',
    meaning: 'Travelling or changing your surroundings will not fix what is inside you.',
    today: 'A new job, city or relationship will not cure restlessness that comes from within.',
    challenge: 'Before changing something outside yourself, ask what needs to change inside.',
  },
  {
    id: 's-28-4', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 28.4', translator: G, topics: ['character', 'self-knowledge'],
    text: 'The person you are matters more than the place to which you go.',
    meaning: 'Character travels with you everywhere.',
    today: 'Holidays are good — but you bring your habits of mind with you.',
    challenge: 'Notice one habit of mind that follows you wherever you are.',
  },
  {
    id: 's-71-2', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 71.2', translator: G, topics: ['purpose', 'decision-making'],
    text: '…no man can set in order the details unless he has already set before himself the chief purpose of his life.',
    meaning: 'Small decisions become easier once you know what your life is for.',
    today: 'Endless choices about jobs, purchases and plans feel easier when measured against one clear purpose.',
    challenge: 'Write one sentence describing what you want your life to stand for.',
  },
  {
    id: 's-71-3', philosopher: 'seneca', work: 'Moral Letters to Lucilius', ref: 'Letter 71.3', translator: G, topics: ['purpose', 'lost'],
    text: 'When a man does not know what harbour he is making for, no wind is the right wind.',
    meaning: 'Without a direction, no opportunity seems right.',
    today: 'Feeling stuck between options is often a sign that the destination is unclear.',
    challenge: 'Name one "harbour" — a value or aim — that today’s choices can sail towards.',
  },
]

export const quoteById = (id: string) => quotes.find((q) => q.id === id)

export const topicsList = Array.from(new Set(quotes.flatMap((q) => q.topics))).sort()
