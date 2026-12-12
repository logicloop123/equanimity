import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { canSpeak, defaultVoicePrefs, speak, stopSpeaking, voiceSample, voicesReady, type VoicePrefs } from '../lib/speech'
import { Download, Trash2 } from 'lucide-react'
import { PageHero } from '../components/layout/Layout'
import { applyTheme } from '../components/ui/extras'
import { LockSettings, useJournalLock } from '../components/ui/lock'
import { Link } from 'react-router-dom'
import { loadEntries, toMarkdown, clearAllEntries } from '../lib/journal'
import { getSettings, subscribe, updateSettings, sfx } from '../lib/sound'
import { clearAll, downloadFile, exportAll, useLocal } from '../lib/store'

const btn = 'inline-flex items-center gap-2 border border-ivory/30 px-5 py-3 text-[0.68rem] uppercase tracking-[0.24em] text-parchment transition-colors hover:border-gold hover:text-gold disabled:opacity-40'
const danger = 'inline-flex items-center gap-2 border border-white/10 px-5 py-3 text-[0.68rem] uppercase tracking-[0.24em] text-stone transition-colors hover:border-bronze hover:text-bronze disabled:opacity-40'

export default function Settings() {
  const [theme, setTheme] = useLocal<'dark' | 'light'>('theme', 'dark')
  const [activity] = useLocal<unknown[]>('activity', [])
  const s = useSyncExternalStore(subscribe, getSettings)
  const { locked } = useJournalLock()
  const count = useMemo(() => loadEntries().length, [activity, theme, locked]) // refresh after changes
  const date = new Date().toISOString().slice(0, 10)

  const clearJournal = () => {
    if (!window.confirm(`Permanently delete ${locked ? 'every' : `all ${count}`} page${count === 1 ? '' : 's'} of The Quiet Page from this browser${locked ? ', including the locked journal' : ''}? This cannot be undone.`)) return
    clearAllEntries()
    window.location.reload()
  }
  const clearEverything = () => {
    if (!window.confirm('Permanently delete ALL Equanimity data from this browser — journal pages, progress, favourites, bookmarks and settings? This cannot be undone.')) return
    clearAll()
    applyTheme('dark')
    window.location.reload()
  }

  return (
    <>
      <PageHero stage="temple" eyebrow="Profile & settings" title="Your space, your rules" />
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-3xl space-y-16">
          <div>
            <p className="eyebrow">Your account</p>
            <p className="mt-4 text-parchment">
              Equanimity does not require an account. Everything you write, save or complete is stored only in this browser on this device, and is never sent anywhere.
              Accounts and private cross-device sync are not available yet.
            </p>
          </div>

          <div>
            <p className="eyebrow">Appearance</p>
            <div className="mt-6 flex gap-2" role="group" aria-label="Theme">
              {(['dark', 'light'] as const).map((t) => (
                <button key={t} type="button" aria-pressed={theme === t} onClick={() => { setTheme(t); applyTheme(t); sfx('click') }} className={`border px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.2em] ${theme === t ? 'border-gold text-gold' : 'border-white/10 text-stone hover:text-ivory'}`}>{t === 'dark' ? 'Night' : 'Parchment'}</button>
              ))}
            </div>
            <p className="mt-4 text-sm text-stone">Equanimity also follows your device’s “reduce motion” setting.</p>
          </div>

          <div>
            <p className="eyebrow">Sound</p>
            <div className="mt-6 space-y-5">
              <label className="flex items-center justify-between gap-4 text-parchment">Interface sounds
                <input type="checkbox" className="h-4 w-4 accent-[var(--color-gold)]" checked={s.effects} onChange={(e) => { updateSettings({ effects: e.target.checked }); if (e.target.checked) setTimeout(() => sfx('chime'), 60) }} /></label>
              <label className="block text-sm text-stone">Interface volume
                <input type="range" min={0} max={1} step={0.05} value={s.fxVolume} disabled={!s.effects} onChange={(e) => updateSettings({ fxVolume: +e.target.value })} className="mt-2 w-full accent-[var(--color-gold)] disabled:opacity-30" /></label>
              <label className="flex items-center justify-between gap-4 text-parchment">Ambient soundscape
                <input type="checkbox" className="h-4 w-4 accent-[var(--color-gold)]" checked={s.ambient} onChange={(e) => updateSettings({ ambient: e.target.checked })} /></label>
              <label className="block text-sm text-stone">Ambient volume
                <input type="range" min={0} max={1} step={0.05} value={s.ambVolume} disabled={!s.ambient} onChange={(e) => updateSettings({ ambVolume: +e.target.value })} className="mt-2 w-full accent-[var(--color-gold)] disabled:opacity-30" /></label>
            </div>
            <p className="mt-4 text-sm text-stone">Sound is off by default and softens automatically while you read or write.</p>
          </div>

          <VoiceSettings />

          <LockSettings />

          <div>
            <p className="eyebrow">Your data on this device</p>
            <p className="mt-4 text-parchment">
              {locked ? 'The Quiet Page is locked — unlock it to export or count your pages.' : <>The Quiet Page holds <span className="text-ivory">{count}</span> {count === 1 ? 'page' : 'pages'}.</>} Clearing your browser’s site data will erase everything, so export a copy from time to time.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button type="button" className={btn} disabled={count === 0} onClick={() => downloadFile(`the-quiet-page-${date}.md`, `# The Quiet Page\n\n${toMarkdown(loadEntries())}`, 'text/markdown')}><Download className="h-3.5 w-3.5" /> Journal as Markdown</button>
              <button type="button" className={btn} onClick={() => downloadFile(`equanimity-data-${date}.json`, JSON.stringify(exportAll(), null, 2))}><Download className="h-3.5 w-3.5" /> All my data (JSON)</button>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <button type="button" className={danger} disabled={count === 0 && !locked} onClick={clearJournal}><Trash2 className="h-3.5 w-3.5" /> Delete all journal pages</button>
              <button type="button" className={danger} onClick={clearEverything}><Trash2 className="h-3.5 w-3.5" /> Delete all Equanimity data</button>
            </div>
          </div>

          <div>
            <p className="eyebrow">Privacy</p>
            <ul className="mt-4 space-y-2 text-parchment">
              <li>— No analytics, advertising or tracking.</li>
              <li>— Your journal is never sent to any server or AI service.</li>
              <li>— Equanimity has no database: no one, including the site’s owner, can read your pages.</li>
            </ul>
            <Link to="/privacy" className="link-draw mt-6 inline-block text-sm text-gold">Read the full privacy notice</Link>
          </div>
        </div>
      </section>
    </>
  )
}

function VoiceSettings() {
  const [prefs, setPrefs] = useLocal<VoicePrefs>('voice', defaultVoicePrefs)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [playing, setPlaying] = useState(false)
  useEffect(() => { voicesReady().then(setVoices); return () => stopSpeaking() }, [])
  if (!canSpeak()) return null
  const p = { ...defaultVoicePrefs, ...prefs }
  const preview = () => {
    if (playing) { stopSpeaking(); setPlaying(false); return }
    setPlaying(true)
    speak(voiceSample, () => setPlaying(false))
  }
  return (
    <div>
      <p className="eyebrow">Reading voice</p>
      <p className="mt-4 text-parchment">The voice used by every “Listen” button. It reads slowly, one sentence at a time, with gentle pauses.</p>
      <div className="mt-6 space-y-5">
        <label className="block text-sm text-stone">Voice
          <select value={p.voice} onChange={(e) => setPrefs({ ...p, voice: e.target.value })} className="mt-2 block w-full border-0 border-b border-white/15 bg-transparent py-2 text-ivory focus:border-gold focus:outline-none [&>option]:bg-charcoal">
            <option value="auto">Automatic — the most natural voice on this device</option>
            {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}
          </select></label>
        <label className="block text-sm text-stone">Speed
          <input type="range" min={0.7} max={1} step={0.05} value={p.rate} onChange={(e) => setPrefs({ ...p, rate: +e.target.value })} className="mt-2 w-full accent-[var(--color-gold)]" aria-valuetext={p.rate <= 0.8 ? 'Very slow' : p.rate <= 0.9 ? 'Calm' : 'Normal'} />
          <span className="mt-1 flex justify-between text-xs text-ash"><span>Slower</span><span>Normal</span></span></label>
        <button type="button" onClick={preview} className={btn}>{playing ? 'Stop' : 'Hear a sample'}</button>
      </div>
      <p className="mt-4 text-sm text-stone">Voices come from your device and browser. The most natural ones are the “Natural” voices in Microsoft Edge on Windows, and the “Enhanced” or “Premium” voices on iPhone and Mac (Settings → Accessibility → Spoken Content → Voices).</p>
    </div>
  )
}
