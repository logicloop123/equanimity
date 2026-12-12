import { Suspense, useEffect, useRef, type ReactNode } from 'react'
import { ambientFor, getSettings, setAmbient, setDuck, sfx, updateSettings } from '../../lib/sound'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { brand, nav } from '../../content/site'
import { Stage } from '../scenes/Stage'
import type { StageName } from '../../content/types'
import { Reveal } from '../ui'

/** Route-based ambience, a soft transition sound, and resuming audio after the first interaction. */
function SoundManager() {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    setAmbient(ambientFor(pathname))
    setDuck(/^\/(journal|library\/)/.test(pathname) ? 0.45 : 1)
    if (first.current) first.current = false
    else sfx('transition')
  }, [pathname])
  useEffect(() => {
    const wake = () => {
      const s = getSettings()
      if (s.effects || s.ambient) updateSettings({})
      window.removeEventListener('pointerdown', wake)
      window.removeEventListener('keydown', wake)
    }
    window.addEventListener('pointerdown', wake)
    window.addEventListener('keydown', wake)
    return () => { window.removeEventListener('pointerdown', wake); window.removeEventListener('keydown', wake) }
  }, [])
  return null
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // pages load lazily, so wait briefly for the target to appear
      let tries = 0
      const find = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) el.scrollIntoView({ behavior: 'smooth' })
        else if (tries++ < 20) id = window.setTimeout(find, 100)
      }
      let id = window.setTimeout(find, 0)
      return () => window.clearTimeout(id)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [pathname, hash])
  return null
}

export function Layout() {
  return (
    <div className="grain min-h-screen bg-ink">
      <ScrollManager />
      <SoundManager />
      <div className="focus-hide"><Navbar /></div>
      <main id="main">
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><span className="eyebrow animate-pulse">Equanimity</span></div>}>
          <Outlet />
        </Suspense>
      </main>
      <div className="focus-hide"><Footer /></div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink px-6 pb-12 pt-20 lg:px-10">
      <div className="mx-auto grid max-w-[1300px] gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl tracking-[0.42em] text-ivory">{brand.name}</p>
          <p className="mt-3 font-serif text-lg italic text-stone">{brand.tagline}</p>
          <p className="mt-8 max-w-md text-sm leading-relaxed text-ash">
            Equanimity is a place for philosophical learning and reflection. It is not a substitute for medical,
            psychological or crisis support. If you are struggling, please reach out to a qualified professional
            or a local support service.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-5">Explore</p>
          <ul className="space-y-2 text-sm">
            {nav.slice(1).map((n) => (
              <li key={n.to}><Link className="link-draw text-parchment hover:text-ivory" to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-5">On our sources</p>
          <p className="text-sm leading-relaxed text-ash">
            Ancient quotations are shown only with their source and public-domain translation. Lines marked
            <span className="text-parchment"> “An Equanimity reflection” </span>
            are original writing inspired by Stoic ideas, never attributed to an ancient author.
          </p>
          <p className="mt-6 flex gap-6 text-sm">
            <Link to="/settings" className="link-draw text-parchment">Profile &amp; settings</Link>
            <Link to="/privacy" className="link-draw text-parchment">Privacy</Link>
          </p>
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-[1300px] text-xs tracking-[0.2em] text-ash">© {new Date().getFullYear()} EQUANIMITY · ALL ILLUSTRATIONS ORIGINAL</p>
    </footer>
  )
}

/** The opening "stage" at the top of every inner page. */
export function PageHero({ stage, eyebrow, title, intro, children }: { stage: StageName; eyebrow: string; title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative flex min-h-[78vh] items-end overflow-hidden pb-20 pt-40">
      <Stage name={stage} curtains />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
      <div className="relative mx-auto w-full max-w-[1300px] px-6 lg:px-10">
        <Reveal>
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="max-w-4xl text-5xl text-ivory sm:text-6xl md:text-7xl">{title}</h1>
          {intro && <div className="mt-6 max-w-2xl text-lg text-parchment">{intro}</div>}
          {children}
        </Reveal>
      </div>
    </section>
  )
}
