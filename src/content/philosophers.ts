import type { Philosopher } from './types'

/**
 * Philosophers' Library. Historical details follow standard reference works
 * (Stanford Encyclopedia of Philosophy, Internet Encyclopedia of Philosophy). Ancient dates are approximate.
 * Ancient anecdotes (e.g. from Diogenes Laertius) are labelled as reports, not established fact.
 */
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
    background: [
      'Zeno came from Citium, a city on Cyprus. According to the later biographer Diogenes Laertius, he arrived in Athens as a merchant after a shipwreck, and wandered into a bookshop where he discovered philosophy.',
      'He studied with Crates the Cynic and other teachers before beginning to teach on his own around 300 BCE. He taught in the Stoa Poikile — the "Painted Porch", a public colonnade in the Athenian marketplace. His followers were first called Zenonians, and later "Stoics", after the porch.',
    ],
    teachings: [
      'Virtue is central to a good life.',
      'Human beings should live according to reason.',
      'Character matters more than external possessions.',
      'Philosophy should guide everyday behaviour.',
    ],
    contributions: [
      'Founded the Stoic school and its central idea that virtue alone is truly good.',
      'Set out the division of philosophy into logic, physics and ethics that later Stoics developed.',
      'Described the goal of life as "living in agreement" — with oneself, with reason and with nature.',
    ],
    works: ['Republic (lost; known only through later reports)', 'Other works known only by title'],
    modern: [
      'Zeno reminds us that philosophy can begin anywhere — even after a disaster. A setback can redirect a life towards something more meaningful.',
    ],
    quotes: [],
  },
  {
    slug: 'cleanthes',
    name: 'Cleanthes',
    dates: 'c. 330 – 230 BCE',
    role: 'Second head of the Stoic school',
    era: 'Early Stoa',
    summary: [
      'Cleanthes of Assos succeeded Zeno as head of the school around 262 BCE and led it for over thirty years.',
      'He is remembered for his perseverance and for the Hymn to Zeus, the longest early Stoic text to survive.',
    ],
    background: [
      'Ancient reports describe Cleanthes as a former boxer who was poor when he came to Athens. Diogenes Laertius says he drew water in gardens at night so that he could study philosophy by day.',
      'He was considered slow to learn, but famously persistent. His steadiness held the school together between its founder and its great systematiser, Chrysippus.',
    ],
    teachings: [
      'The universe is ordered by a rational principle, which he praised as Zeus.',
      'To live well is to live in agreement with that rational order.',
      'Hard work and endurance build character.',
    ],
    contributions: [
      'Preserved and continued Zeno’s school.',
      'Developed Stoic physics and theology, emphasising the divine reason running through the cosmos.',
      'His Hymn to Zeus is a rare surviving early Stoic text.',
    ],
    works: ['Hymn to Zeus (survives)', 'Many other works, known only by title or fragments'],
    modern: [
      'Cleanthes shows that philosophy is not only for the quick or the privileged. Persistence matters more than brilliance.',
    ],
    quotes: [],
  },
  {
    slug: 'chrysippus',
    name: 'Chrysippus',
    dates: 'c. 279 – 206 BCE',
    role: 'Systematiser of Stoic philosophy',
    era: 'Early Stoa',
    summary: [
      'Chrysippus of Soli became the third head of the school and turned Stoicism into a complete philosophical system.',
      'Diogenes Laertius reports a saying from antiquity: "If there had been no Chrysippus, there would have been no Stoa."',
    ],
    background: [
      'Born in Soli in Cilicia, Chrysippus studied under Cleanthes in Athens. He was known as a formidable debater who defended Stoicism against the sceptical Academy.',
      'He was extraordinarily productive: ancient sources credit him with more than 700 works, almost all of which are now lost.',
    ],
    teachings: [
      'Emotions (passions) are mistaken judgements, and can therefore be examined and corrected.',
      'Fate and personal responsibility can coexist: our choices are part of the causal chain.',
      'Logic is essential for thinking clearly and living well.',
    ],
    contributions: [
      'Developed a sophisticated logic of propositions, centuries ahead of its time.',
      'Gave Stoic ethics, physics and theory of emotions their classic form.',
      'Defended human responsibility within a world governed by fate (the "cylinder" analogy).',
    ],
    works: ['Over 700 works, now lost; known through fragments and later reports'],
    modern: [
      'Chrysippus’ view that emotions involve judgements anticipates modern cognitive psychology: change the belief, and the feeling can change.',
    ],
    quotes: [],
  },
  {
    slug: 'panaetius',
    name: 'Panaetius',
    dates: 'c. 185 – 109 BCE',
    role: 'Shaper of Middle Stoicism',
    era: 'Middle Stoa',
    summary: [
      'Panaetius of Rhodes made Stoicism more practical and brought it into the Roman world.',
      'He led the school in Athens from 129 BCE.',
    ],
    background: [
      'Panaetius spent time in Rome among the circle of the general and statesman Scipio Aemilianus, where Stoicism found an audience among Roman leaders.',
      'He focused less on the perfect sage and more on people making progress — ordinary people trying to act well in their roles.',
    ],
    teachings: [
      'Ethics should guide people who are still making progress, not only ideal sages.',
      'Each of us has different roles and natural abilities, and acting well means acting appropriately to them.',
      'Duty and appropriate action are central to public and private life.',
    ],
    contributions: [
      'His work On Appropriate Actions became the main source for Cicero’s influential treatise On Duties (De Officiis).',
      'Adapted Stoicism for Roman public life.',
    ],
    works: ['On Appropriate Actions (lost; known through Cicero)'],
    modern: [
      'Panaetius speaks to anyone balancing several roles — employee, parent, friend, citizen. What does each role ask of you?',
    ],
    quotes: [],
  },
  {
    slug: 'posidonius',
    name: 'Posidonius',
    dates: 'c. 135 – 51 BCE',
    role: 'Philosopher across many disciplines',
    era: 'Middle Stoa',
    summary: [
      'Posidonius of Apamea was a polymath who wrote on philosophy, history, geography, astronomy and the tides.',
      'He ran a celebrated school on the island of Rhodes.',
    ],
    background: [
      'A student of Panaetius, Posidonius settled in Rhodes. Famous Romans visited him there: Cicero studied with him, and Pompey is reported to have called on him.',
      'He wrote a continuation of the historian Polybius and studied natural phenomena first-hand.',
    ],
    teachings: [
      'The whole cosmos is interconnected — a "sympathy" binds all its parts.',
      'Emotions involve irrational forces in the soul, not only mistaken judgements (here he disagreed with Chrysippus).',
      'Philosophy should embrace every field of knowledge.',
    ],
    contributions: [
      'Expanded Stoic thought into natural science and history.',
      'Offered an influential alternative account of the emotions.',
    ],
    works: ['Histories and many treatises (lost; known through fragments)'],
    modern: [
      'Posidonius is a reminder that curiosity about the world — science, history, nature — belongs to a philosophical life.',
    ],
    quotes: [],
  },
  {
    slug: 'cato',
    name: 'Cato the Younger',
    dates: '95 – 46 BCE',
    role: 'Roman statesman of Stoic conviction',
    era: 'Roman Stoa',
    summary: [
      'Marcus Porcius Cato was a Roman senator famous for his integrity and his opposition to Julius Caesar.',
      'Later Stoics, especially Seneca, held him up as a living example of Stoic character.',
    ],
    background: [
      'Cato studied with Stoic teachers and was known for his austere life and incorruptibility in office.',
      'During the civil war he sided against Caesar. After the defeat of his side at Thapsus, he died at Utica in 46 BCE rather than accept Caesar’s pardon.',
    ],
    teachings: [
      'Integrity in public life matters more than personal advantage.',
      'Principles should not be abandoned under pressure.',
      'Simple living strengthens independence.',
    ],
    contributions: [
      'Became the great Roman example of Stoic virtue in action, invoked by Seneca and many later writers.',
    ],
    works: ['No philosophical works; known through Plutarch’s Life of Cato and other writers'],
    modern: [
      'Cato raises hard questions about principle and compromise in public life — when to bend, and when to stand firm.',
    ],
    quotes: [],
  },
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
    background: [
      'Lucius Annaeus Seneca was born in Corduba (modern Córdoba, Spain) and educated in Rome. He became a successful writer and senator.',
      'Exiled to Corsica by the emperor Claudius (41–49 CE), he was recalled to tutor the young Nero and later served as one of his chief advisers. He became very wealthy — a tension his critics noted, then and now.',
      'After withdrawing from public life, he wrote his most famous works. In 65 CE, accused of involvement in a conspiracy, he was ordered by Nero to take his own life.',
    ],
    teachings: [
      'Time is among our most valuable resources.',
      'Wealth does not automatically create happiness.',
      'Difficulties can reveal the quality of our character.',
      'We should examine our own behaviour regularly.',
      'Anticipating difficulties can help us prepare rationally.',
      'Live according to principles rather than appearances.',
    ],
    contributions: [
      'Wrote the most personal and readable body of Stoic writing to survive.',
      'Gave classic accounts of anger, grief, time and tranquillity.',
      'Described the evening self-examination that many still practise.',
    ],
    works: ['Letters from a Stoic (Moral Letters to Lucilius)', 'On the Shortness of Life', 'On Anger', 'On the Tranquillity of Mind', 'Natural Questions', 'Tragedies'],
    modern: [
      'In an age of endless distraction, Seneca’s warnings about wasted time feel written for us.',
      'His honesty about his own failings shows that philosophy is practice, not perfection.',
    ],
    quotes: ['s-1-3', 's-13-4', 's-16-8', 's-28-1', 's-9-6', 's-71-3'],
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
    background: [
      'A Roman of the equestrian class, Musonius was exiled more than once under emperors suspicious of philosophers, including a period on the barren island of Gyaros under Nero.',
      'He was the teacher of Epictetus. His lectures were recorded by students and survive in summaries and fragments.',
    ],
    teachings: [
      'Philosophy should influence daily conduct.',
      'Discipline requires consistent practice.',
      'Simplicity can reduce unnecessary desires.',
      'Moral development requires effort.',
      'Education should improve character.',
    ],
    contributions: [
      'Argued that women, as well as men, should study philosophy — unusual in his time.',
      'Gave practical guidance on food, clothing, family life and training the body and mind.',
      'Shaped Epictetus, and through him much of later Stoicism.',
    ],
    works: ['Lectures (surviving in summaries recorded by a student)', 'Fragments'],
    modern: [
      'Musonius’ focus on daily habits — what we eat, how we dress, how we train — makes him surprisingly modern.',
    ],
    quotes: [],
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
    background: [
      'Epictetus was born in Hierapolis in Phrygia (modern Turkey) and lived as a slave in Rome in the household of Epaphroditus, a freedman of Nero. He studied with Musonius Rufus and was later freed.',
      'When the emperor Domitian banished philosophers from Rome (around 93 CE), Epictetus moved to Nicopolis in Greece and founded a school that attracted students from across the empire.',
      'He wrote nothing himself. His student Arrian recorded his teaching in the Discourses and summarised it in the Enchiridion ("Handbook").',
    ],
    teachings: [
      'Our judgements influence our emotional responses.',
      'Distinguish what is within your control from what is not.',
      'Freedom begins with governing your own choices.',
      'Do not make your peace dependent on other people’s behaviour.',
      'Practise philosophy through actions rather than words.',
    ],
    contributions: [
      'Gave the clearest statement of the dichotomy of control.',
      'Developed the idea of prohairesis — the faculty of choice — as the core of who we are.',
      'His Enchiridion became one of the most widely read philosophical handbooks in history.',
    ],
    works: ['Discourses (recorded by Arrian; four books survive)', 'Enchiridion (Handbook)'],
    modern: [
      'His teaching that "men are disturbed not by things, but by opinions about things" was cited by the psychologist Albert Ellis and influenced modern cognitive therapies.',
      'A man who began life enslaved taught that inner freedom cannot be taken away.',
    ],
    quotes: ['e-ench-1', 'e-ench-5', 'e-ench-8', 'e-ench-20', 'e-ench-43', 'e-disc-1-24'],
  },
  {
    slug: 'hierocles',
    name: 'Hierocles',
    dates: '2nd century CE',
    role: 'Stoic ethicist of social relationships',
    era: 'Roman Stoa',
    summary: [
      'Hierocles is best known for an image of concentric circles describing our relationships with others.',
      'His work illuminates the Stoic idea of oikeiosis — how concern for ourselves can extend outward to all humanity.',
    ],
    background: [
      'Little is known of his life. Part of his Elements of Ethics survives on a papyrus published in 1906, and other passages were preserved by the anthologist Stobaeus.',
    ],
    teachings: [
      'Each of us stands at the centre of circles: self, family, relatives, fellow citizens, and finally all humanity.',
      'The ethical task is to "draw the circles together" — to treat those in the outer circles more like those in the inner ones.',
      'Duties to family, community and humanity are part of living according to nature.',
    ],
    contributions: [
      'Gave one of the clearest pictures of Stoic social ethics and cosmopolitanism.',
    ],
    works: ['Elements of Ethics (partially surviving)', 'Fragments on duties, preserved by Stobaeus'],
    modern: [
      'The circles offer a simple daily exercise: treat a stranger a little more like a friend, and a colleague a little more like family.',
    ],
    quotes: [],
  },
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
    background: [
      'Marcus was adopted into the imperial family and became emperor in 161 CE. His reign was troubled by a devastating plague and long wars on the Danube frontier.',
      'He studied Stoicism from youth; in the Meditations he thanks his teacher Junius Rusticus for introducing him to the discourses of Epictetus.',
      'The Meditations were written in Greek as private notes to himself — likely in part during military campaigns — and were never intended for publication.',
    ],
    teachings: [
      'Focus on your own thoughts and actions.',
      'Do not allow external events to determine your character.',
      'Recognise the temporary nature of life.',
      'Fulfil your responsibilities.',
      'Treat other people with patience.',
      'Do not waste time complaining about circumstances you cannot change.',
    ],
    contributions: [
      'Left the most intimate record of a person practising Stoicism under enormous pressure.',
      'Showed how Stoic ideas — impermanence, the view from above, duty to others — work as daily exercises.',
    ],
    works: ['Meditations'],
    modern: [
      'Marcus shows that power and wealth do not remove inner struggle. The most powerful man in the world still had to remind himself to be patient.',
    ],
    quotes: ['m-2-1', 'm-4-7', 'm-4-17', 'm-5-16', 'm-6-6', 'm-8-47', 'm-10-16'],
  },
]

/** The five featured on the homepage, in the order a newcomer meets them. */
export const featuredPhilosophers = ['marcus-aurelius', 'seneca', 'epictetus', 'zeno', 'musonius-rufus']

export const philosopherName = (slug: string) => philosophers.find((p) => p.slug === slug)?.name ?? slug

export const timeline: { year: string; event: string; era: string }[] = [
  { year: 'c. 300 BCE', event: 'Zeno begins teaching at the Stoa Poikile, the Painted Porch in Athens.', era: 'Early Stoa' },
  { year: 'c. 262 BCE', event: 'Cleanthes succeeds Zeno as head of the school.', era: 'Early Stoa' },
  { year: 'c. 230 BCE', event: 'Chrysippus becomes head and systematises Stoic philosophy.', era: 'Early Stoa' },
  { year: '155 BCE', event: 'The Stoic Diogenes of Babylon visits Rome as part of an Athenian embassy of philosophers.', era: 'Middle Stoa' },
  { year: '129 BCE', event: 'Panaetius becomes head of the school; Stoicism takes root among Rome’s elite.', era: 'Middle Stoa' },
  { year: 'c. 100 BCE', event: 'Posidonius teaches on Rhodes; Cicero later studies with him.', era: 'Middle Stoa' },
  { year: '46 BCE', event: 'Cato the Younger dies at Utica, becoming a symbol of Stoic integrity.', era: 'Roman Stoa' },
  { year: '44 BCE', event: 'Cicero writes On Duties, drawing on Panaetius.', era: 'Roman Stoa' },
  { year: '41–49 CE', event: 'Seneca is exiled to Corsica.', era: 'Roman Stoa' },
  { year: 'c. 62–65 CE', event: 'Seneca writes his Moral Letters to Lucilius.', era: 'Roman Stoa' },
  { year: 'c. 93 CE', event: 'Domitian banishes philosophers; Epictetus opens his school at Nicopolis.', era: 'Roman Stoa' },
  { year: 'Early 2nd c. CE', event: 'Arrian records the Discourses of Epictetus.', era: 'Roman Stoa' },
  { year: '161 CE', event: 'Marcus Aurelius becomes emperor.', era: 'Roman Stoa' },
  { year: 'c. 170–180 CE', event: 'Marcus writes the private notes we call the Meditations.', era: 'Roman Stoa' },
  { year: '1584', event: 'Justus Lipsius publishes On Constancy, launching a Renaissance revival of Stoicism.', era: 'Later influence' },
  { year: '20th century', event: 'Stoic ideas influence cognitive approaches to psychotherapy.', era: 'Later influence' },
]
