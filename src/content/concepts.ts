import type { Concept } from './types'

export const concepts: Concept[] = [
  /* ── The three disciplines ── */
  {
    slug: 'ethics', name: 'Ethics', group: 'discipline', short: 'How should we live?',
    body: [
      'Stoic ethics asks what makes a human life good. The Stoic answer is striking: virtue — wisdom, courage, justice and temperance — is the only true good. Health, wealth and reputation are "indifferent": they can be reasonably preferred, but they do not make us good or bad.',
      'The goal is eudaimonia, flourishing, which the Stoics described as "living in agreement with nature" — living as a rational and social being should. This includes our duties to family, community and humanity, and "appropriate actions" (kathēkonta) suited to our roles.',
    ],
    example: 'Two people lose their jobs. One treats it as the end of their worth; the other treats it as a hardship that leaves their character intact. Stoic ethics explains the difference.',
    practice: 'Ask today: is what I am chasing a virtue, or an "indifferent"?',
    quotes: ['m-10-16'],
  },
  {
    slug: 'logic', name: 'Logic', group: 'discipline', short: 'How should we think?',
    body: [
      'For the Stoics, logic included far more than formal arguments. It covered how we receive "impressions" from the world, how we give or withhold assent to them, and how to tell true from false.',
      'Chrysippus built a sophisticated logic of propositions. But the practical heart of Stoic logic is simple: do not accept every first impression. Test it. Ask whether it is accurate before you believe it — and before you act.',
    ],
    example: 'A message reads "We need to talk." The impression says "I am in trouble". Logic asks: what do I actually know?',
    practice: 'Catch one impression today and say: "You are only an impression, not necessarily the truth."',
    quotes: ['e-ench-5'],
  },
  {
    slug: 'physics', name: 'Physics', group: 'discipline', short: 'How does the world work, and where do we stand in it?',
    body: [
      'Stoic physics was the study of nature as a whole. The Stoics believed the cosmos is a single, living, ordered whole, pervaded by reason — the logos — which they also called God, Zeus or Nature.',
      'Everything happens through a chain of causes (fate). This was not meant to make us passive: our choices are part of that chain. Understanding our place in the whole helps us accept what we cannot change and act well in what we can.',
    ],
    example: 'Seeing a personal loss as part of the natural pattern of change does not erase grief, but it can soften the sense that the universe has singled us out.',
    practice: 'Spend a few minutes looking at the sky tonight. Notice that you are part of something vast and ordered.',
    quotes: ['m-4-3'],
    caution: 'Many modern Stoics reinterpret the theology of Stoic physics in secular terms. Equanimity presents the ancient view as history, and leaves your own beliefs to you.',
  },

  /* ── Stoic concepts ── */
  {
    slug: 'eudaimonia', name: 'Eudaimonia', greek: 'εὐδαιμονία', group: 'concept', short: 'Human flourishing; living well.',
    body: [
      'Eudaimonia is often translated as "happiness", but it means something deeper: a life that is going well as a whole. For the Stoics it was the goal of life.',
      'They argued that flourishing depends on virtue alone. A virtuous person can flourish even in poverty or illness; a vicious person cannot flourish even in luxury.',
    ],
    example: 'A nurse working long shifts may have little comfort but a deeply flourishing life — full of purpose, care and courage.',
    practice: 'Ask: "Am I chasing pleasure today, or a life that is going well?"',
  },
  {
    slug: 'logos', name: 'Logos', greek: 'λόγος', group: 'concept', short: 'Reason; the rational principle of the cosmos.',
    body: [
      'Logos means word, reason, or rational account. In Stoic physics it is the rational principle that orders the whole universe.',
      'Human beings share in this reason. Living by reason is therefore living in agreement with nature — and with the deepest part of ourselves.',
    ],
    example: 'When you calm down and think something through, the Stoics would say you are using the logos within you.',
    practice: 'Before a decision today, take one minute to reason it through rather than react.',
  },
  {
    slug: 'apatheia', name: 'Apatheia', greek: 'ἀπάθεια', group: 'concept', short: 'Freedom from irrational passions — not emotional numbness.',
    body: [
      'Apatheia does not mean apathy. It means freedom from pathē — passions that arise from mistaken judgements, such as rage, panic or greed.',
      'The Stoic sage still feels: they experience the "good feelings" (eupatheiai) of joy, wish and caution. What they lack is the turbulence of emotions built on false beliefs.',
    ],
    example: 'Grieving a loss is human. Believing "I can never be happy again" is a judgement that can be examined.',
    practice: 'Notice one strong emotion today and ask which belief is feeding it.',
    caution: 'Stoicism is not about suppressing emotions. If feelings become overwhelming, please seek support from people you trust or a professional.',
  },
  {
    slug: 'oikeiosis', name: 'Oikeiosis', greek: 'οἰκείωσις', group: 'concept', short: 'Making things "one’s own" — from self-care to care for all humanity.',
    body: [
      'Oikeiosis describes how living beings are naturally attached to themselves and to what preserves them. In humans, the Stoics argued, this attachment grows: from ourselves to family, to community, to all rational beings.',
      'Hierocles pictured it as concentric circles, and urged us to draw the outer circles inwards.',
    ],
    example: 'Treating a stranger with the patience you would show a cousin is oikeiosis in action.',
    practice: 'Treat one person in an "outer circle" today as if they were closer to you.',
  },
  {
    slug: 'prohairesis', name: 'Prohairesis', greek: 'προαίρεσις', group: 'concept', short: 'Epictetus’ word for our faculty of choice.',
    body: [
      'For Epictetus, prohairesis is the faculty of choice — our capacity to judge, will and decide. It is the one thing that is entirely our own.',
      'Others can imprison the body or take possessions, but they cannot force our judgement. This is the root of Stoic freedom.',
    ],
    example: 'You cannot control whether you are criticised. You can choose how you judge that criticism.',
    practice: 'When something happens today, say: "This is not mine. My response is."',
    quotes: ['e-ench-1'],
  },
  {
    slug: 'prosoche', name: 'Prosoche', greek: 'προσοχή', group: 'concept', short: 'Continuous attention to one’s thoughts and actions.',
    body: [
      'Prosoche means attention — a steady watchfulness over what we think, feel and do. Epictetus urged students never to relax this attention.',
      'It is less about effortful vigilance than about staying present, so that we notice impressions before they turn into reactions.',
    ],
    example: 'Noticing irritation rising before you snap at someone — and pausing.',
    practice: 'Set three reminders today. Each time, ask: "What am I doing, and why?"',
  },
  {
    slug: 'kathekon', name: 'Kathēkon', greek: 'καθῆκον', group: 'concept', short: 'Appropriate or fitting actions.',
    body: [
      'Kathēkonta are "appropriate actions" — what is fitting for someone in their nature and roles: caring for one’s health, honouring parents, serving one’s community.',
      'Panaetius developed this idea, and Cicero’s On Duties made it famous. When done from virtue, appropriate actions become perfectly right actions.',
    ],
    example: 'Visiting an ageing parent is fitting for a son or daughter; doing it with genuine care makes it virtuous.',
    practice: 'List your roles. Choose one fitting action for one of them today.',
  },
  {
    slug: 'premeditatio-malorum', name: 'Premeditatio Malorum', group: 'concept', short: 'Anticipating possible difficulties in advance.',
    body: [
      'Seneca recommended rehearsing possible hardships — loss, failure, illness — so that they do not catch us unprepared.',
      'The aim is not worry, but readiness: to reduce shock, plan sensibly, and appreciate what we have now.',
    ],
    example: 'Before a presentation, imagine the projector failing — and decide calmly what you would do.',
    practice: 'Think of one thing that could go wrong tomorrow. Plan one sensible response.',
    quotes: ['s-18-8'],
    caution: 'If imagining difficulties increases anxiety rather than calm, stop. This exercise is meant to steady you.',
  },
  {
    slug: 'amor-fati', name: 'Amor Fati', group: 'concept', short: '"Love of fate" — a modern phrase for embracing what happens.',
    body: [
      'Amor fati is a Latin phrase made famous by the 19th-century philosopher Friedrich Nietzsche. It is not an ancient Stoic technical term.',
      'Yet it echoes genuine Stoic teaching: Epictetus advised wishing that things happen as they do happen, and Marcus Aurelius wrote often of welcoming what nature brings.',
    ],
    example: 'Instead of resenting a cancelled plan, finding something worthwhile in the evening that has opened up.',
    practice: 'For one event today, ask: how can I make good use of exactly this?',
    quotes: ['e-ench-8'],
  },
  {
    slug: 'memento-mori', name: 'Memento Mori', group: 'concept', short: '"Remember that you must die."',
    body: [
      'Memento mori is a Latin phrase from a later tradition, but the practice runs throughout Stoic writing. Marcus Aurelius and Seneca return again and again to the shortness of life.',
      'The point is not gloom. Remembering mortality clarifies priorities, deepens gratitude and cuts through procrastination.',
    ],
    example: 'Choosing to call a grandparent tonight instead of "sometime soon".',
    practice: 'Visit the Memento Mori experience and reflect on what deserves more of your time.',
    quotes: ['m-4-17', 's-12-8'],
  },
  {
    slug: 'cosmopolitanism', name: 'Cosmopolitanism', group: 'concept', short: 'Every human being is a fellow citizen of the world.',
    body: [
      'The word comes from kosmopolitēs, "citizen of the cosmos". The Stoics taught that all rational beings belong to one shared moral community.',
      'Marcus Aurelius wrote of himself as a citizen of Rome, but also of the world. Our obligations do not stop at borders.',
    ],
    example: 'Treating a person from another country with the same fairness you expect for yourself.',
    practice: 'Learn one thing today about a life very different from yours.',
    quotes: ['m-8-59'],
  },
  {
    slug: 'preferred-indifferents', name: 'Preferred Indifferents', group: 'concept', short: 'Things like health and wealth — reasonably preferred, but not moral goods.',
    body: [
      'The Stoics divided things into good (virtue), bad (vice) and indifferent (everything else). Among indifferents, some are "preferred" — health, wealth, friends — and some "dispreferred" — illness, poverty.',
      'It is natural and reasonable to pursue preferred indifferents. The mistake is to treat them as what makes us good, or to sacrifice virtue for them.',
    ],
    example: 'Seeking a promotion is fine. Lying to get it is not, because honesty is a good and the promotion is an indifferent.',
    practice: 'Name something you want. Ask: what would I refuse to give up to get it?',
  },

  /* ── The human mind ── */
  {
    slug: 'stoic-psychology', name: 'Stoic Psychology', group: 'mind', short: 'How the Stoics understood the human mind.',
    body: [
      'The Stoics called the commanding part of the mind the hēgemonikon. It receives impressions, judges them, and directs action.',
      'Because our emotions and actions pass through this rational faculty, they are — at least in part — up to us. That is why examining our judgements can change how we feel.',
    ],
    example: 'Two people receive the same criticism. One is crushed, one is curious. The difference lies in how each mind judges it.',
    practice: 'Today, notice the gap between an event and your interpretation of it.',
  },
  {
    slug: 'impressions', name: 'First Impressions', greek: 'phantasia', group: 'mind', short: 'How initial reactions arise.',
    body: [
      'An impression (phantasia) is the way something first appears to us: "this is dangerous", "this is insulting", "this is desirable".',
      'Impressions arrive automatically. We do not choose them. What we can choose is whether to accept them as true.',
    ],
    example: 'Someone does not greet you. The impression says "they are ignoring me". It may be false — they may simply not have seen you.',
    practice: 'Next time you feel a sudden reaction, name the impression in words.',
  },
  {
    slug: 'assent', name: 'Assent', greek: 'synkatathesis', group: 'mind', short: 'Why accepting an impression matters.',
    body: [
      'Assent is the act of agreeing to an impression — accepting "this is bad" or "I must have this" as true.',
      'For the Stoics, assent is where our freedom lies. We can pause, examine, and withhold assent from impressions that are hasty or false.',
    ],
    example: 'Feeling the urge to send an angry reply, and choosing not to agree that the situation demands it.',
    practice: 'When a strong impression arrives today, pause and tell yourself: wait — let me see what this really is.',
  },
  {
    slug: 'passions', name: 'Passions', greek: 'pathē', group: 'mind', short: 'Understanding destructive emotional responses.',
    body: [
      'The Stoics identified four basic passions: distress, fear, pleasure (in the sense of irrational elation) and appetite (irrational craving). Each involves a mistaken judgement about what is good or bad.',
      'Because passions rest on judgements, they can be loosened by examining those judgements.',
    ],
    example: 'Envy rests on the belief that another’s success is bad for me. Question the belief, and envy weakens.',
    practice: 'Pick one strong feeling this week and write the belief beneath it.',
  },
  {
    slug: 'first-movements', name: 'First Movements', group: 'mind', short: 'The involuntary jolt before an emotion.',
    body: [
      'Seneca, in On Anger, describes "first movements": the involuntary jolt, flush or shiver we feel before we have judged anything.',
      'These are not yet passions, and they are not our fault. The passion begins only when we assent — when we agree that real harm has been done.',
    ],
    example: 'Your heart jumps when a car swerves. That is a first movement. Raging at the driver for an hour is a passion.',
    practice: 'Notice a first movement today, and let it pass without adding a story.',
  },
  {
    slug: 'eupatheiai', name: 'Eupatheiai', greek: 'εὐπάθειαι', group: 'mind', short: 'Healthy, rational emotional states.',
    body: [
      'The Stoics did not want people to feel nothing. They described three "good feelings": joy (instead of irrational pleasure), wish (instead of craving) and caution (instead of fear).',
      'These arise from correct judgements about what is truly good — virtue — and are part of a flourishing life.',
    ],
    example: 'The calm joy of having acted honestly, even when it cost you something.',
    practice: 'Notice one moment of rational joy today — joy in doing right.',
  },
  {
    slug: 'anger', name: 'Anger', group: 'mind', short: 'Understanding and managing anger.',
    body: [
      'Seneca wrote a whole treatise on anger. He saw it as a temporary madness that harms the angry person most.',
      'Stoic remedies include delay, recognising that others act from their own (often mistaken) judgements, and remembering how often we ourselves have erred.',
    ],
    example: 'Waiting until tomorrow to reply to an irritating email — and finding the reply is calmer and wiser.',
    practice: 'When angry today, delay your response by at least ten minutes.',
    quotes: ['m-6-6', 'e-ench-20'],
  },
  {
    slug: 'fear', name: 'Fear', group: 'mind', short: 'Examining the judgements behind fear.',
    body: [
      'Fear, for the Stoics, is the expectation that something bad is coming. Often the "bad" thing is an indifferent — loss of money, status, comfort — rather than a true evil.',
      'Seneca observed that we suffer more in imagination than in reality.',
    ],
    example: 'Dreading a difficult conversation for a week, which then takes ten minutes.',
    practice: 'Write your fear down. Then write what is actually happening right now.',
    quotes: ['s-13-4'],
  },
  {
    slug: 'desire', name: 'Desire', group: 'mind', short: 'Understanding excessive attachment.',
    body: [
      'Desire becomes a passion when we treat an external thing as essential to our good: "I cannot be happy without this".',
      'Stoicism does not forbid wanting things. It warns against making our peace dependent on getting them.',
    ],
    example: 'Wanting a particular job is fine. Believing "my life is worthless without it" is the passion.',
    practice: 'Name something you crave. Finish the sentence: "Even without it, I can still…"',
    quotes: ['s-16-8'],
  },
  {
    slug: 'joy', name: 'Joy', group: 'mind', short: 'The Stoic understanding of rational joy.',
    body: [
      'Stoic joy (chara) is not excitement. It is a steady gladness in what is genuinely good: acting well, understanding, being a good friend.',
      'Because it rests on virtue, which is up to us, this joy is more stable than pleasures that depend on luck.',
    ],
    example: 'The quiet satisfaction of keeping a promise that was inconvenient to keep.',
    practice: 'Before sleep, recall one moment today when you acted well.',
  },
]

export const conceptBySlug = (slug: string) => concepts.find((c) => c.slug === slug)
