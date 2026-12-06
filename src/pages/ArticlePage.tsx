import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { Button, Reveal, Rule } from '../components/ui'
import { BookmarkButton, ListenButton, QuoteBlock } from '../components/ui/extras'
import { articleBySlug } from '../content/articles'
import { logActivity, trackView } from '../lib/store'
import NotFound from './NotFound'

export default function ArticlePage() {
  const { slug = '' } = useParams()
  const a = articleBySlug(slug)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useEffect(() => {
    if (!a) return
    trackView(a.title, `/library/${a.slug}`)
    logActivity('read', `Read: ${a.title}`, `/library/${a.slug}`)
  }, [a])
  if (!a) return <NotFound />
  const related = a.related.map(articleBySlug).filter((x) => !!x)
  const fullText = `${a.title}. ${a.sections.map((s) => `${s.heading}. ${s.paragraphs.join(' ')}`).join(' ')}`

  return (
    <>
      <motion.div className="read-progress fixed inset-x-0 top-0 z-[80] h-0.5 bg-gold" style={{ scaleX }} aria-hidden />
      <PageHero stage="academy" eyebrow={`${a.category} · ${a.minutes} min read`} title={a.title} intro={a.summary} />
      <article className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 flex flex-wrap gap-6"><BookmarkButton id={`article:${a.slug}`} label={a.title} /><ListenButton text={fullText} /></div>
          {a.sections.map((s, i) => (
            <Reveal key={s.heading} className={i ? 'mt-16' : ''}>
              <h2 className="text-3xl text-ivory md:text-4xl">{s.heading}</h2>
              <div className="mt-6 space-y-5 text-xl leading-relaxed text-parchment">{s.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            </Reveal>
          ))}
          {a.quotes && a.quotes.length > 0 && (
            <div className="mt-20 space-y-12">
              <p className="eyebrow">Sources quoted</p>
              {a.quotes.map((q) => <QuoteBlock key={q} id={q} size="sm" />)}
            </div>
          )}
          <Rule className="my-16" />
          <Reveal>
            <p className="eyebrow">Key takeaways</p>
            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">{a.takeaways.map((t) => <li key={t} className="py-4 text-lg text-parchment">{t}</li>)}</ul>
          </Reveal>
          {related.length > 0 && (
            <div className="mt-16">
              <p className="eyebrow mb-4">Continue reading</p>
              {related.map((r) => (
                <Link key={r!.slug} to={`/library/${r!.slug}`} className="group flex items-center justify-between border-b border-white/10 py-5">
                  <span className="font-serif text-2xl text-ivory group-hover:text-gold">{r!.title}</span>
                  <ArrowRight className="h-4 w-4 text-stone group-hover:text-gold" />
                </Link>
              ))}
            </div>
          )}
          <p className="mt-14 text-sm text-ash">An original essay written for Equanimity. Quotations are from public-domain translations.</p>
          <div className="mt-10 text-center"><Button to="/library" variant="ghost">Back to the Library</Button></div>
        </div>
      </article>
    </>
  )
}
