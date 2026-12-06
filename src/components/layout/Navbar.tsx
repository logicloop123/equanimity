import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, UserRound, X } from 'lucide-react'
import { brand, nav } from '../../content/site'
import { SoundControl, ThemeToggle } from '../ui/extras'
import { sfx } from '../../lib/sound'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ivory focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          scrolled ? 'bg-ink/85 py-3 backdrop-blur-md' : 'bg-gradient-to-b from-ink/80 to-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 lg:px-10">
          <Link to="/" className="font-serif text-xl tracking-[0.42em] text-ivory transition-colors hover:text-gold" aria-label="Equanimity, home">
            {brand.name}
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {nav.slice(1).map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `link-draw pb-1 text-[0.68rem] uppercase tracking-[0.24em] transition-colors ${isActive ? 'text-gold' : 'text-parchment hover:text-ivory'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4 sm:gap-5">
            <Link to="/search" aria-label="Search" className="text-parchment transition-colors hover:text-gold">
              <Search className="h-5 w-5" strokeWidth={1.25} />
            </Link>
            <span className="hidden sm:inline-flex"><ThemeToggle /></span>
            <SoundControl />
            <Link to="/journey" aria-label="My Journey and profile" className="hidden text-parchment transition-colors hover:text-gold sm:inline">
              <UserRound className="h-5 w-5" strokeWidth={1.25} />
            </Link>
            <button
              type="button"
              onClick={() => { setOpen(true); sfx('modalOpen') }}
              className="text-parchment transition-colors hover:text-gold xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-6 w-6" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-ink"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-serif text-xl tracking-[0.42em] text-ivory">{brand.name}</span>
              <button type="button" onClick={() => { setOpen(false); sfx('modalClose') }} aria-label="Close menu" className="text-parchment hover:text-gold">
                <X className="h-6 w-6" strokeWidth={1.25} />
              </button>
            </div>
            <nav aria-label="Main" className="flex flex-1 flex-col justify-center px-8 sm:px-16">
              <ul className="space-y-3">
                {nav.map((item, i) => (
                  <motion.li key={item.to} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.04 }}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => `font-serif text-3xl transition-colors sm:text-4xl ${isActive ? 'text-gold' : 'text-ivory hover:text-gold'}`}
                    >
                      <span className="mr-4 align-middle font-sans text-[0.65rem] tracking-[0.2em] text-stone">{String(i + 1).padStart(2, '0')}</span>
                      {item.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center justify-between gap-6 px-8 pb-10 sm:px-16">
              <p className="font-serif text-lg italic text-stone">{brand.tagline}</p>
              <div className="flex items-center gap-5">
                <ThemeToggle />
                <Link to="/settings" aria-label="Settings" className="text-[0.68rem] uppercase tracking-[0.24em] text-parchment hover:text-gold">Settings</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
