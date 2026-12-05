import { useEffect, useState } from 'react'
import { Download, Trash2 } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { InPreparation } from '../components/ui'
import { clearAllEntries, exportEntries, loadEntries } from '../lib/journal'

export default function Settings() {
  const [count, setCount] = useState(0)
  useEffect(() => setCount(loadEntries().length), [])

  const clear = () => {
    if (!window.confirm(`Permanently delete all ${count} pages of The Quiet Page from this browser? This cannot be undone.`)) return
    clearAllEntries()
    setCount(0)
  }

  return (
    <>
      <PageHero stage="temple" eyebrow="Profile & settings" title="Your space, your rules" />
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl space-y-16">
          <InPreparation phase={9}>
            Sign in, profile, privacy controls and cross-device sync arrive with accounts. Until then, nothing you write leaves this browser.
          </InPreparation>

          <div>
            <p className="eyebrow">Your data on this device</p>
            <p className="mt-4 text-parchment">The Quiet Page currently holds <span className="text-ivory">{count}</span> {count === 1 ? 'page' : 'pages'} in this browser’s private storage.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button type="button" onClick={exportEntries} disabled={count === 0} className="inline-flex items-center gap-2 border border-ivory/30 px-5 py-3 text-[0.68rem] uppercase tracking-[0.24em] text-parchment transition-colors hover:border-gold hover:text-gold disabled:opacity-40">
                <Download className="h-3.5 w-3.5" /> Export my pages
              </button>
              <button type="button" onClick={clear} disabled={count === 0} className="inline-flex items-center gap-2 border border-white/10 px-5 py-3 text-[0.68rem] uppercase tracking-[0.24em] text-stone transition-colors hover:border-bronze hover:text-bronze disabled:opacity-40">
                <Trash2 className="h-3.5 w-3.5" /> Delete all pages
              </button>
            </div>
          </div>

          <div>
            <p className="eyebrow">Motion</p>
            <p className="mt-4 text-parchment">
              Equanimity follows your device’s “reduce motion” setting: when it is on, parallax and drifting scenery stand still.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
