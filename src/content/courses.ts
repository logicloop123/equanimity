import type { Course, Lesson, QuizQuestion } from './types'

/**
 * LEARNING PATHS
 * Lesson text is original writing for Equanimity, summarising Stoic ideas in plain English.
 * Quotations are referenced by id from quotes.ts, so every quotation shown is verified.
 */
const L = (slug: string, title: string, body: string[], example: string, exercise: string, reflection: string, quiz: QuizQuestion[], quote?: string): Lesson =>
  ({ slug, title, body, example, exercise, reflection, quiz, quote })
const Q = (q: string, options: string[], answer: number, why: string): QuizQuestion => ({ q, options, answer, why })

export const courses: Course[] = [
  {
    slug: 'stoicism-for-beginners', number: 'I', title: 'Stoicism for Beginners', stage: 'academy',
    intro: 'Your first steps: what Stoicism is, where it came from, and the handful of ideas that make it so practical.',
    context: 'Stoicism began in Athens around 300 BCE and flourished for five centuries. What survives best are the writings of three Romans — Seneca, Epictetus and Marcus Aurelius — which is why this path leans on them.',
    lessons: [
      L('what-is-stoicism', 'What is Stoicism?', [
        'Stoicism is an ancient philosophy about how to live well. It teaches that a good life comes from good character — wisdom, courage, justice and self-control — rather than from wealth, status or comfort.',
        'It is practical. The Stoics wanted philosophy to change how a person behaves on an ordinary Tuesday, not only how they talk about life. Its central idea is simple to state and hard to practise: focus on what is within your power, and meet everything else with calm acceptance.',
      ], 'A delayed train makes you late. You cannot move the train, but you can decide how you use the waiting time and how you treat the person beside you.',
      'Write down three things that troubled you this week. Beside each, mark whether it was within your control.',
      'What would change if you judged your day by your character rather than your circumstances?',
      [Q('According to the Stoics, what is the foundation of a good life?', ['Wealth and security', 'Good character', 'Avoiding all difficulty', 'Other people’s approval'], 1, 'For the Stoics, virtue — good character — was the only true good. Everything else is secondary.')], 's-16-3'),
      L('origins', 'The Origins of Stoicism', [
        'The school was founded by Zeno of Citium, who taught in Athens at the Stoa Poikile — the Painted Porch. That porch gave the philosophy its name.',
        'Zeno’s successors, Cleanthes and above all Chrysippus, built Stoicism into a complete system of logic, physics and ethics. Later teachers carried it to Rome, where it became the philosophy of statesmen, teachers and even an emperor.',
      ], 'Like many traditions, Stoicism took its name from a place. To say someone was “of the Porch” was to say they were a Stoic.',
      'Read the Timeline on the Discover page and note one person you would like to learn more about.',
      'Why might a philosophy taught in a public colonnade, open to anyone, have felt different from one taught behind closed doors?',
      [Q('Where does the name “Stoicism” come from?', ['A Greek word for endurance', 'The Painted Porch (Stoa) in Athens', 'The founder’s family name', 'A Roman legal term'], 1, 'Zeno taught at the Stoa Poikile, the Painted Porch, in Athens.')]),
      L('three-roman-stoics', 'The Three Roman Stoics', [
        'Seneca was a statesman and writer who advised the emperor Nero. His letters to his friend Lucilius are warm, practical and full of advice about time, friendship and fear.',
        'Epictetus was born into slavery and later taught philosophy. His student Arrian recorded his lessons in the Discourses and the short handbook, the Enchiridion. Marcus Aurelius, emperor of Rome, wrote private notes to himself that we now call the Meditations.',
      ], 'Three very different lives — a courtier, a former slave and an emperor — arrived at remarkably similar conclusions about what matters.',
      'Visit the profile of one of the three in the Philosophers’ Library and read their “For life today” section.',
      'Which of the three lives feels closest to your own circumstances, and why?',
      [Q('Who wrote the Meditations?', ['Seneca', 'Epictetus', 'Marcus Aurelius', 'Zeno'], 2, 'The Meditations are Marcus Aurelius’ private notes, written in Greek while he was emperor.'),
       Q('How do we know Epictetus’ teachings?', ['He wrote many books', 'His student Arrian recorded them', 'They were carved on the Stoa', 'Marcus Aurelius summarised them'], 1, 'Epictetus wrote nothing himself; Arrian preserved his lessons.')], 'e-ench-1'),
      L('four-virtues', 'The Four Cardinal Virtues', [
        'The Stoics recognised four core virtues. Wisdom is knowing what is truly good and bad. Courage is acting rightly despite fear. Justice is treating others fairly and contributing to the common good. Temperance is moderation and self-control.',
        'They saw these as aspects of one excellent character rather than four separate skills. A courageous act without wisdom may be reckless; justice without temperance may become harsh.',
      ], 'Speaking up honestly in a meeting takes courage, but choosing the right words and moment takes wisdom, and doing it for the team’s good is justice.',
      'Choose one virtue to notice today. In the evening, write down one moment you practised it and one moment you missed it.',
      'Which of the four virtues comes most naturally to you — and which least?',
      [Q('Which is NOT one of the four cardinal virtues?', ['Wisdom', 'Courage', 'Ambition', 'Temperance'], 2, 'The four are wisdom, courage, justice and temperance.')], 'm-10-16'),
      L('dichotomy-of-control', 'Understanding the Dichotomy of Control', [
        'Epictetus begins his handbook by dividing things into two groups: those in our power and those not. Our judgements, intentions and actions are in our power. Our bodies, reputations, possessions and other people’s choices are not — at least not completely.',
        'The point is not to give up on the world. It is to place your effort where it can make a difference, and to stop measuring your peace by results you cannot guarantee.',
      ], 'You can prepare thoroughly for an interview. You cannot decide whether you are hired. Preparing well is your success; the decision belongs to someone else.',
      'Play the Dichotomy of Control game in Experiences.',
      'What outcome are you holding on to that is not fully yours to decide?',
      [Q('Which of these is fully within your control?', ['Whether others like you', 'Your response to criticism', 'The weather on your holiday', 'The result of a match'], 1, 'Your judgements and responses are yours; outcomes and other people’s opinions are not.')], 'e-ench-1'),
      L('everyday-life', 'Stoicism and Everyday Life', [
        'Stoicism is not reserved for crises. It is practised in traffic, in queues, in difficult conversations and in small temptations.',
        'Daily practices help: a morning intention, a pause before reacting, and an honest evening review. Small repetitions build character more reliably than occasional grand gestures.',
      ], 'When a message irritates you, waiting ten minutes before replying is a small act of Stoic practice.',
      'Try the Morning Journal in The Quiet Page tomorrow.',
      'Where in your ordinary day could a thirty-second pause make the biggest difference?',
      [Q('What best describes Stoic practice?', ['Occasional heroic acts', 'Small, repeated daily choices', 'Withdrawing from society', 'Memorising quotations'], 1, 'Character is formed by repeated choices.')], 's-1-2'),
      L('misunderstandings', 'Common Misunderstandings About Stoicism', [
        'Being “stoic” in modern English often means hiding feelings. Ancient Stoicism did not ask anyone to suppress emotion. It distinguished destructive passions, which come from mistaken judgements, from healthy feelings such as joy, care and caution.',
        'Nor is Stoicism passive. The Stoics were active in public life and believed we have duties to others. Accepting what we cannot change goes hand in hand with acting well on what we can.',
      ], 'A Stoic can grieve. What Stoicism questions is the belief that grief must overwhelm everything else forever.',
      'Read “The Human Mind” section of Discover.',
      'Which belief about Stoicism did you hold before beginning this path?',
      [Q('Did the ancient Stoics aim to eliminate all feeling?', ['Yes, all emotion was bad', 'No — they questioned destructive passions, not all feeling', 'Only for philosophers', 'Only negative emotions'], 1, 'They valued healthy feelings (eupatheiai) and examined passions based on false judgements.')]),
    ],
  },
  {
    slug: 'mastering-your-responses', number: 'II', title: 'Mastering Your Responses', stage: 'temple',
    intro: 'How the space between an event and your reaction can become the most important place in your life.',
    context: 'The Stoics developed a careful psychology: impressions arrive, we assent or refuse, and our feelings follow our judgements. This path turns that theory into practice.',
    lessons: [
      L('events-and-interpretations', 'Events and Interpretations', [
        'Epictetus noticed that people are disturbed less by events than by the opinions they form about them. The same rainstorm ruins one person’s day and delights a farmer.',
        'This does not mean nothing matters. It means our interpretation is a step we can examine — and sometimes change.',
      ], 'A friend does not reply to your message. “They are ignoring me” and “They are busy” are both interpretations. Only one is the event.',
      'Write down one recent upsetting event. Separate it into “what happened” and “what I told myself about it”.',
      'Which of your interpretations this week turned out to be wrong?',
      [Q('According to Epictetus, what mainly disturbs us?', ['Events themselves', 'Our opinions about events', 'Other people', 'Fate'], 1, '“Men are disturbed not by the things which happen, but by the opinions about the things.”')], 'e-ench-5'),
      L('first-impressions', 'Understanding First Impressions', [
        'The Stoics called the first appearance of something to the mind an impression. Impressions arrive automatically: a flash of fear, a sense of insult.',
        'What we do next is assent — agreeing that the impression is true. Training yourself to say “wait, let me look at you” to an impression is a core Stoic skill.',
      ], 'A sudden loud noise makes you jump. That is an impression. Deciding it is a threat, after a moment’s look, would be assent.',
      'Today, catch one strong impression and say silently: “This is an impression, not necessarily the truth.”',
      'Which kind of impression most often rushes you into a reaction?',
      [Q('In Stoic psychology, what is “assent”?', ['Agreeing that an impression is true', 'Ignoring all feelings', 'A type of prayer', 'Asking others for advice'], 0, 'Assent is the act of accepting an impression; it is where our responsibility begins.')], 'm-8-47'),
      L('creating-space', 'Creating Space Before Reacting', [
        'If feelings follow judgements, then slowing down the judgement gives us room to choose. A pause is not weakness; it is where freedom lives.',
        'Breathing, counting, walking away briefly, or simply naming what you feel can all create that space.',
      ], 'Before answering a sharp email, you stand up, make tea, and return. Your reply is clearer and kinder.',
      'Try The Pause in Experiences once today, even when nothing is wrong, so it is familiar when you need it.',
      'What signals in your body tell you a reaction is coming?',
      [Q('What is the main purpose of pausing before reacting?', ['To appear calm', 'To give judgement time to work', 'To avoid all conflict', 'To punish the other person'], 1, 'A pause lets you examine the impression before assenting to it.')]),
      L('managing-anger', 'Managing Anger', [
        'Seneca wrote a whole work on anger, which he considered among the most destructive passions. Anger rests on a judgement that we have been wronged and that revenge is deserved.',
        'The Stoic response is to question that judgement, to delay action, and to remember that the wrongdoer is often acting from ignorance. Marcus Aurelius suggests that the best revenge is not to become like the person who wronged us.',
      ], 'Someone cuts in front of you in traffic. Following them to “teach a lesson” makes you the dangerous driver.',
      'Next time you feel anger rising, delay any action by ten minutes.',
      'What do you usually gain from acting on anger? What do you lose?',
      [Q('What does Marcus Aurelius call the best revenge?', ['Making them apologise', 'Not becoming like the wrongdoer', 'Ignoring them forever', 'Telling others what they did'], 1, '“The best way of avenging thyself is not to become like the wrong doer.”')], 'm-6-6'),
      L('dealing-with-criticism', 'Dealing With Criticism', [
        'Criticism can be accurate, partly accurate or simply wrong. The Stoic approach is to examine it rather than either swallowing or rejecting it whole.',
        'If it is true, it is useful. If it is false, it is the critic’s mistake, not your injury. Epictetus adds that insult lies in our opinion about the words, not in the words themselves.',
      ], 'Told your report was disorganised, you ask, “Which part was hardest to follow?” — turning a sting into information.',
      'Recall the last criticism you received. Write one thing in it that might have been true.',
      'Whose criticism affects you most, and why?',
      [Q('What is the Stoic first step when criticised?', ['Defend yourself immediately', 'Examine whether it is true', 'Criticise them back', 'Accept it completely'], 1, 'Examination comes before acceptance or rejection.')], 'e-ench-20'),
      L('emotional-resilience', 'Practising Emotional Resilience', [
        'Resilience is not the absence of distress; it is the ability to recover and continue acting well. Stoic exercises — imagining difficulties in advance, reviewing the day, remembering impermanence — are training for this.',
        'Like physical fitness, it grows with regular, modest practice. Hardship then becomes, as Epictetus said, something that shows what we are.',
      ], 'An athlete trains in rain so the big race in rain does not break them.',
      'Choose one Stoic exercise and practise it daily for a week.',
      'What difficulty from your past made you stronger than you expected?',
      [Q('According to Epictetus, what do difficulties do?', ['Ruin character', 'Show what people are', 'Should be avoided at all cost', 'Have no meaning'], 1, '“It is circumstances (difficulties) which show what men are.”')], 'e-disc-1-24'),
    ],
  },
  {
    slug: 'the-art-of-discipline', number: 'III', title: 'The Art of Discipline', stage: 'mountain',
    intro: 'Steady progress over sudden bursts: desires, habits and the quiet strength of temperance.',
    context: 'Stoic discipline is not harshness. Seneca insisted that philosophy calls for plain living, not penance. The aim is freedom from being ruled by every impulse.',
    lessons: [
      L('understanding-discipline', 'Understanding Discipline', [
        'Discipline is the ability to act according to your values when your feelings point elsewhere. For the Stoics it is part of temperance and part of courage.',
        'It is less about willpower in dramatic moments and more about arranging your life so the right choice is easier.',
      ], 'Leaving your phone in another room while you work is discipline designed in advance.',
      'Identify one temptation and change one thing in your environment to make it harder.',
      'Where does a lack of discipline cost you most?',
      [Q('Stoic discipline is best described as…', ['Harsh self-punishment', 'Acting by values, not impulses', 'Never enjoying anything', 'Following strict rules from others'], 1, 'Discipline aligns action with values; it is not penance.')], 's-5-5'),
      L('motivation-vs-consistency', 'Motivation Versus Consistency', [
        'Motivation rises and falls. Consistency keeps going. The Stoics often compared growth to fruit ripening: it cannot be rushed.',
        'A small action repeated daily outlasts any burst of enthusiasm.',
      ], 'Ten minutes of reading every evening finishes more books than a weekend reading marathon once a year.',
      'Choose a habit so small you cannot fail, and do it for seven days.',
      'What would you start if you only needed to do it for five minutes?',
      [Q('Why does Epictetus mention the grape and the fig?', ['To praise farming', 'To show great things take time', 'As a diet tip', 'To describe Greece'], 1, '“Nothing great… is produced suddenly, since not even the grape or the fig is.”')], 'e-disc-1-15'),
      L('managing-desires', 'Managing Desires', [
        'Seneca observed that nature’s wants are few, while the demands of opinion are endless. Many desires come from comparison and advertising rather than genuine need.',
        'Examining a desire — where it came from, what it would really give you — loosens its grip.',
      ], 'Before buying something, wait a week. Often the desire passes on its own.',
      'List three things you want. For each, ask: is this nature’s want or opinion’s demand?',
      'Which desire, if satisfied, would truly change your life?',
      [Q('According to Seneca, which demands are boundless?', ['Nature’s', 'Opinion’s', 'The body’s', 'Friendship’s'], 1, '“Nature’s wants are slight; the demands of opinion are boundless.”')], 's-16-8'),
      L('building-habits', 'Building Habits', [
        'Marcus Aurelius wrote that the soul is dyed by its thoughts. What we repeatedly think and do becomes our character.',
        'Habits can be shaped deliberately: attach a new practice to an existing one, make it visible, and review it each evening.',
      ], 'After pouring your morning coffee, you write one line in The Quiet Page.',
      'Link one Stoic practice to something you already do every day.',
      'What habit has quietly been shaping you without your permission?',
      [Q('Marcus says the soul is “dyed” by what?', ['Its thoughts', 'Its possessions', 'Its friends', 'The weather'], 0, '“The soul is dyed by the thoughts.”')], 'm-5-16'),
      L('distractions', 'Dealing With Distractions', [
        'Seneca warned his friend that being everywhere means being nowhere. Scattered attention produces scattered results.',
        'Choosing fewer things — fewer books, fewer tabs, fewer commitments — allows deeper engagement with what matters.',
      ], 'Closing all but one browser tab while working on a task.',
      'For one hour today, do only one thing at a time.',
      'What deserves more of your undivided attention?',
      [Q('“Everywhere means nowhere” warns against…', ['Travel', 'Scattered attention', 'Ambition', 'Friendship'], 1, 'Seneca is warning against spreading attention too thinly.')], 's-2-2'),
      L('temperance', 'The Importance of Temperance', [
        'Temperance — sophrosyne — is moderation and self-command. It is not grim denial; it is enjoying things without being ruled by them.',
        'The Stoics sometimes practised voluntary discomfort, such as plain food for a few days, to prove that they could be content with less.',
      ], 'Choosing to walk instead of driving one day a week, just to remember you can.',
      'Try one small, voluntary discomfort this week.',
      'What would you like to need less?',
      [Q('Why did Seneca recommend becoming familiar with poverty?', ['To save money', 'So Fortune cannot catch us off guard', 'Because wealth is evil', 'To impress others'], 1, '“Let us become intimate with poverty, so that Fortune may not catch us off our guard.”')], 's-18-8'),
    ],
  },
  {
    slug: 'acceptance-and-impermanence', number: 'IV', title: 'Acceptance and Impermanence', stage: 'garden',
    intro: 'Change, expectation, loss — and the quiet appreciation that comes from remembering nothing lasts.',
    context: 'For the Stoics, the universe is constant change. Accepting this is not resignation; it frees us to value the present more fully.',
    lessons: [
      L('understanding-change', 'Understanding Change', [
        'Marcus Aurelius reminded himself constantly that everything is in flux. Seasons, cities, bodies and reputations all change.',
        'Resisting change wastes energy. Understanding it helps us adapt and act well within it.',
      ], 'A workplace reorganises. You can mourn the old structure or learn the new one.',
      'Write about one change you resisted that turned out well.',
      'What change are you resisting now?',
      [Q('“The universe is transformation” suggests that…', ['Nothing ever changes', 'Change is the nature of things', 'Only bad things change', 'We control change'], 1, 'Marcus saw change as the fundamental nature of the world.')], 'm-4-3'),
      L('expectations', 'The Nature of Expectations', [
        'Disappointment often measures the gap between what we expected and what happened. Epictetus advised wishing for things to happen as they do.',
        'This does not mean expecting nothing. It means holding expectations lightly, with a quiet “if nothing prevents it”.',
      ], 'Planning a picnic “if the weather allows” makes rain an inconvenience rather than a betrayal.',
      'Add “if nothing prevents it” to one plan today.',
      'Which expectation of yours causes the most frustration?',
      [Q('What did Epictetus advise about events?', ['Demand they go your way', 'Wish them to be as they are', 'Ignore them', 'Predict them precisely'], 1, '“Wish the things which happen to be as they are, and you will have a tranquil flow of life.”')], 'e-ench-8'),
      L('disappointment', 'Dealing With Disappointment', [
        'Disappointment is natural. Stoicism asks what part of the situation is still within your control, and what can be learned.',
        'Every situation, Epictetus said, has two handles: one by which it can be carried and one by which it cannot. Choosing the right handle is a skill.',
      ], 'Not getting a role, you ask for feedback and use it to prepare for the next opportunity.',
      'Find the “handle by which it may be borne” in one recent disappointment.',
      'What did your last disappointment reveal about what you value?',
      [Q('What are the “two handles” Epictetus describes?', ['Two ways of holding a cup', 'Two ways of taking hold of a situation', 'Two virtues', 'Two kinds of people'], 1, 'Every situation can be taken up in a way that helps or one that harms.')], 'e-ench-43'),
      L('understanding-loss', 'Understanding Loss', [
        'The Stoics did not deny grief. Seneca wrote moving letters of consolation. What they offered was perspective: what we love is on loan, not owned.',
        'Remembering this beforehand helps us cherish people now, and afterwards to be grateful for the time we had. If grief is overwhelming, please seek support from people around you or a professional.',
      ], 'Looking at old photographs with gratitude rather than only with pain.',
      'Write a few lines of gratitude for someone or something you have lost.',
      'What are you grateful to have had, even if it is gone?',
      [Q('How did the Stoics view grief?', ['Forbidden', 'Natural, but to be met with perspective', 'A sign of weakness', 'Irrelevant'], 1, 'They acknowledged grief and offered perspective and gratitude, not denial.')], 'm-4-33'),
      L('memento-mori', 'Memento Mori', [
        '“Remember that you must die” sounds bleak, but the Stoics used it to bring life into focus. Marcus wrote: do not act as if you will live ten thousand years.',
        'Reflecting on mortality helps us stop postponing what matters and let go of what does not.',
      ], 'Calling a friend today instead of “some day”.',
      'Try the Memento Mori experience and its life-in-weeks grid.',
      'What are you postponing that you would regret never doing?',
      [Q('What is the purpose of memento mori?', ['To create fear', 'To bring focus to how we live now', 'To prepare a will', 'To avoid risk'], 1, 'Remembering mortality clarifies what matters.')], 'm-4-17'),
      L('present', 'Appreciating the Present', [
        'Seneca told Lucilius that nothing is truly ours except time. The present moment is the only place where we can act.',
        'Appreciation grows when we notice ordinary things — health, a meal, a conversation — as gifts rather than entitlements.',
      ], 'Eating one meal without a screen, paying attention to it.',
      'Try Negative Visualisation with one ordinary thing in your life.',
      'What ordinary thing deserves more of your appreciation?',
      [Q('According to Seneca, what alone is truly ours?', ['Money', 'Reputation', 'Time', 'Health'], 2, '“Nothing, Lucilius, is ours, except time.”')], 's-1-3'),
    ],
  },
  {
    slug: 'courage-and-resilience', number: 'V', title: 'Courage and Resilience', stage: 'colosseum',
    intro: 'Facing uncertainty, failure and rejection — and acting on principle when it is hard.',
    context: 'Stoic courage is not fearlessness. It is the willingness to do what is right while afraid, grounded in a clear sense of what truly matters.',
    lessons: [
      L('understanding-courage', 'Understanding Courage', [
        'Courage, for the Stoics, includes endurance, confidence and moral firmness. It is shown in battles, but also in honest conversations and in standing by a principle.',
        'It rests on wisdom: knowing which dangers are real and which are only imagined.',
      ], 'Admitting a mistake to your team before anyone else discovers it.',
      'Do one small thing today that you have been avoiding out of fear.',
      'When did you last act courageously in an ordinary situation?',
      [Q('Stoic courage is best described as…', ['Having no fear', 'Acting rightly despite fear', 'Taking risks for excitement', 'Defeating enemies'], 1, 'Courage is right action in the presence of fear.')], 'e-disc-1-24'),
      L('uncertainty', 'Facing Uncertainty', [
        'Seneca observed that we suffer more often in imagination than in reality. Uncertainty invites the mind to fill the gap with worst cases.',
        'The Stoic practice of premeditatio malorum — calmly considering what could go wrong — turns vague dread into concrete plans.',
      ], 'Before a big presentation, listing what could go wrong and how you would respond.',
      'Write down your biggest current worry, then a calm plan for the worst realistic case.',
      'What fear has been larger in imagination than in reality?',
      [Q('Seneca said we suffer more often in…', ['Reality', 'Imagination', 'Public', 'Old age'], 1, '“We suffer more often in imagination than in reality.”')], 's-13-4'),
      L('failure', 'Accepting Failure', [
        'Failure is an outcome, and outcomes are not entirely within our control. What is within our control is the effort, the honesty of our review, and the next attempt.',
        'Epictetus warned that progress may require being thought foolish for a while.',
      ], 'An entrepreneur whose first venture fails writes down three lessons before beginning the next.',
      'Recall a failure and write what it taught you.',
      'What would you attempt if you were less afraid of looking foolish?',
      [Q('What part of a failure is within your control?', ['The result', 'Others’ opinions', 'Your effort and how you learn from it', 'Luck'], 2, 'Effort and response are yours; outcomes are not.')], 'e-ench-13'),
      L('rejection', 'Dealing With Rejection', [
        'Rejection stings because it seems to judge our worth. But another person’s decision is outside our control and is not a verdict on our character.',
        'Seneca noted that a friendship begun for gain ends for gain — some rejections spare us relationships that were never solid.',
      ], 'After a declined application, you remind yourself: their decision, my response.',
      'Write the story you told yourself after a rejection — then write a fairer one.',
      'Whose acceptance do you need less than you think?',
      [Q('A Stoic view of rejection is that it…', ['Defines your worth', 'Is another’s choice, not a verdict on your character', 'Should be avenged', 'Must be avoided at all costs'], 1, 'Other people’s choices are outside our control.')], 's-9-9'),
      L('principles', 'Acting According to Principles', [
        'Marcus Aurelius told himself to stop talking about what a good person should be, and be one. Principles matter only when they are acted on.',
        'Cato the Younger became a model of principle for later Stoics, even when it cost him greatly.',
      ], 'Refusing to share gossip even when everyone else does.',
      'Write your three most important principles. Notice one moment today where you lived one.',
      'Which principle have you compromised recently?',
      [Q('“No longer talk… but be such” encourages…', ['Silence', 'Action over talk', 'Debate', 'Writing'], 1, 'Marcus urges himself to live his values rather than discuss them.')], 'm-10-16'),
      L('inner-strength', 'Developing Inner Strength', [
        'Marcus wrote: look within; within is the fountain of good. Inner strength comes from knowing that your character, unlike your circumstances, cannot be taken from you without your consent.',
        'This is built slowly through practice, reflection and community.',
      ], 'Under pressure, quietly reminding yourself: “My choices are still mine.”',
      'Each evening this week, note one choice you made from strength rather than fear.',
      'Where does your sense of steadiness come from?',
      [Q('Where does Marcus locate the “fountain of good”?', ['In wealth', 'Within', 'In other people', 'In the gods'], 1, '“Look within. Within is the fountain of good.”')], 'm-7-59'),
    ],
  },
  {
    slug: 'living-with-purpose', number: 'VI', title: 'Living With Purpose', stage: 'horizon',
    intro: 'Values, meaning, duty and relationships — and using limited time intentionally.',
    context: 'The Stoics believed humans are social and rational by nature. A purposeful life uses reason to serve both our own character and the common good.',
    lessons: [
      L('values', 'Understanding Your Values', [
        'Seneca wrote that no one can arrange the details of life without first setting before themselves its chief purpose. Values are that compass.',
        'Without them, every wind feels wrong, because there is no harbour to make for.',
      ], 'Choosing a job with less pay but more meaning because you know what you value.',
      'Write down five values. Circle the two most important.',
      'Do your weekly actions reflect the values you circled?',
      [Q('Why does no wind seem “right” to some people, according to Seneca?', ['Bad luck', 'They do not know their harbour', 'Poor ships', 'Storms'], 1, '“When a man does not know what harbour he is making for, no wind is the right wind.”')], 's-71-3'),
      L('meaningful-life', 'What Makes a Life Meaningful?', [
        'For the Stoics, a meaningful life is a virtuous one — lived with wisdom, courage, justice and temperance, in service of others.',
        'Meaning is not found only in achievements but in the quality of how we meet each day.',
      ], 'A teacher who rarely gets public recognition but changes many lives.',
      'Write about a person whose life you consider meaningful. What made it so?',
      'What would make today meaningful, even if nothing remarkable happens?',
      [Q('For the Stoics, meaning comes mainly from…', ['Fame', 'Virtue and service', 'Pleasure', 'Possessions'], 1, 'Virtue lived in community was the heart of the good life.')], 's-28-4'),
      L('duty', 'Responsibility and Duty', [
        'The Stoics spoke of appropriate actions (kathekonta) — the duties that come with our roles as children, parents, friends, citizens and workers.',
        'Marcus reminded himself each morning that he was rising to do the work of a human being.',
      ], 'Visiting an elderly relative not because you must, but because it fits who you want to be.',
      'List your main roles. For each, write one duty you would like to fulfil better.',
      'Which of your roles receives the least of your attention?',
      [Q('What did Marcus remind himself when getting up unwillingly?', ['To rest more', 'He was rising to the work of a human being', 'To avoid others', 'To seek pleasure'], 1, '“I am rising to the work of a human being.”')], 'm-5-1'),
      L('relationships', 'Relationships and Justice', [
        'Marcus wrote that people exist for the sake of one another. Justice is how we live that out: fairness, honesty and kindness.',
        'Hierocles described widening circles of concern — self, family, community, humanity — and urged us to draw them inward.',
      ], 'Treating a stranger with the patience you would show a friend.',
      'Do one act of kindness today for someone outside your closest circle.',
      'Whom do you tend to leave outside your circle of concern?',
      [Q('According to Marcus, people exist…', ['For themselves', 'For the sake of one another', 'For the state', 'By accident'], 1, '“Men exist for the sake of one another.”')], 'm-8-59'),
      L('time', 'Using Time Wisely', [
        'Seneca’s first letter urges Lucilius to gather and save his time, which slips away unnoticed. Time cannot be repaid.',
        'Using time well is not frantic productivity; it is choosing deliberately.',
      ], 'Ending a meeting early when its purpose is fulfilled.',
      'Track how you spend one day in half-hour blocks.',
      'Where does your time go without your consent?',
      [Q('What does Seneca urge Lucilius to save?', ['Money', 'Time', 'Letters', 'Reputation'], 1, '“Gather and save your time.”')], 's-1-1'),
      L('intention', 'Living Intentionally', [
        'Seneca suggested treating each day as if it completed a life. Not out of fear, but so that nothing important is left undone.',
        'Intentional living joins all the earlier lessons: knowing what you control, acting on your values, and using your time well.',
      ], 'Ending each day with a short evening review in The Quiet Page.',
      'Write tomorrow’s intention before you sleep tonight.',
      'If today completed your life, what would you want it to have contained?',
      [Q('How did Seneca suggest regulating each day?', ['As a holiday', 'As if it completed our existence', 'As a test', 'By strict rules'], 1, '“Every day ought to be regulated as if it closed the series.”')], 's-12-8'),
    ],
  },
]

export const courseBySlug = (slug: string) => courses.find((c) => c.slug === slug)
export const totalLessons = courses.reduce((n, c) => n + c.lessons.length, 0)
export const lessonKey = (course: string, lesson: string) => `${course}/${lesson}`
