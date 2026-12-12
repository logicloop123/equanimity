import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/layout/Layout'
import { Rule } from '../components/ui'

const updated = '6 December 2026'

const sections: { h: string; p: ReactNode[] }[] = [
  {
    h: 'The short version',
    p: [
      'Everything you write, save or complete on Equanimity stays in your own browser, on your own device. Equanimity has no accounts, no database and no server that receives your information. No one — including the people who run this site — can read your journal.',
    ],
  },
  {
    h: 'Your journal (The Quiet Page)',
    p: [
      'Your pages are saved in your browser’s local storage on this device only. They are never uploaded, synced, shared, analysed or sent to any AI service.',
      'You can add an optional passcode in Settings. When you do, your pages are encrypted in your browser (AES-256-GCM, with a key derived from your passcode). The passcode itself is never stored anywhere, so it cannot be recovered if you forget it.',
      'Your weekly and monthly summaries are calculated in your browser from your own pages.',
    ],
  },
  {
    h: 'Other things saved on your device',
    p: [
      'Lesson progress, favourite quotations, collections, bookmarks, recently viewed pages, your activity history, debate opinions, Memento Mori details, theme, sound and voice settings. All of these stay in your browser and can be exported or deleted at any time from Settings.',
    ],
  },
  {
    h: 'What Equanimity does not do',
    p: [
      'No analytics or visitor tracking. No advertising. No cookies for tracking. No selling or sharing of data. Fonts are served with the site itself rather than from third-party font services.',
    ],
  },
  {
    h: 'Hosting',
    p: [
      'The website is hosted on GitHub Pages. Like most web hosts, GitHub may record basic technical information about requests — such as IP addresses — for security and reliability. This is covered by GitHub’s own privacy statement. GitHub never receives anything you write on Equanimity.',
    ],
  },
  {
    h: '“Listen” and reading voices',
    p: [
      'Read-aloud uses the voices built into your device and browser. Equanimity sends nothing itself. Some browsers’ higher-quality voices (for example certain “Natural” or online voices) may process text with the browser maker’s service. Read-aloud is only offered on public pages such as articles and lessons — never on your journal.',
    ],
  },
  {
    h: 'Shared and public devices',
    p: [
      'Anyone using the same browser on the same device could open your journal unless you add a passcode. On a shared computer, consider using a passcode, and remember that private or incognito windows erase everything when closed.',
    ],
  },
  {
    h: 'Keeping and deleting your data',
    p: [
      <>Clearing your browser’s data for this site will permanently erase your journal and progress. You can export a copy, or delete everything, from <Link to="/settings" className="link-draw text-gold">Settings</Link>.</>,
    ],
  },
  {
    h: 'Wellbeing',
    p: [
      'Equanimity is a place for philosophical learning and reflection. It is not a substitute for medical, psychological or crisis support. If you are struggling, please contact a qualified professional or a local support service.',
    ],
  },
  {
    h: 'Changes',
    p: [
      'If this notice changes — for example, if optional accounts with private sync are introduced — it will be updated here before anything changes, and such features will always be optional.',
    ],
  },
]

export default function Privacy() {
  return (
    <>
      <PageHero stage="temple" eyebrow="Privacy" title="Your pages are yours alone" intro={`A plain-English privacy notice. Last updated ${updated}.`} />
      <article className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          {sections.map((s, i) => (
            <section key={s.h} className={i ? 'mt-14' : ''}>
              <h2 className="text-3xl text-ivory">{s.h}</h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-parchment">{s.p.map((t, n) => <p key={n}>{t}</p>)}</div>
            </section>
          ))}
          <Rule className="my-16" />
          <p className="text-sm text-stone">Questions about privacy? Use the contact details on the project’s GitHub page.</p>
        </div>
      </article>
    </>
  )
}
