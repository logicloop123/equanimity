import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Lock, LockOpen } from 'lucide-react'
import { changePasscode, clearAllEntries, disableLock, enableLock, isLocked, isProtected, lockNow, unlock } from '../../lib/journal'
import { sfx } from '../../lib/sound'

/** Re-renders whenever the journal is locked, unlocked or its protection changes. */
export function useJournalLock() {
  const read = () => ({ protected: isProtected(), locked: isLocked() })
  const [state, setState] = useState(read)
  useEffect(() => {
    const on = () => setState(read())
    window.addEventListener('equanimity:store', on)
    window.addEventListener('storage', on)
    return () => { window.removeEventListener('equanimity:store', on); window.removeEventListener('storage', on) }
  }, [])
  return state
}

const field = 'w-full border-0 border-b border-white/20 bg-transparent py-3 text-center font-serif text-2xl tracking-[0.3em] text-ivory placeholder:tracking-normal placeholder:text-ash focus:border-gold focus:outline-none'
const solid = 'inline-flex items-center justify-center gap-2 bg-ivory px-7 py-3.5 text-[0.72rem] uppercase tracking-[0.28em] text-ink transition-colors hover:bg-gold disabled:opacity-40'
const ghost = 'inline-flex items-center gap-2 border border-ivory/30 px-5 py-3 text-[0.68rem] uppercase tracking-[0.24em] text-parchment transition-colors hover:border-gold hover:text-gold disabled:opacity-40'

/** Shown in place of The Quiet Page while it is locked. */
export function UnlockScreen() {
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [wrong, setWrong] = useState(false)
  const [forgot, setForgot] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!code) return
    setBusy(true)
    const ok = await unlock(code)
    setBusy(false)
    if (ok) sfx('open')
    else { setWrong(true); setCode(''); sfx('error') }
  }
  const erase = () => {
    if (!window.confirm('Erase every page of The Quiet Page in this browser? Without the passcode they cannot be recovered, and this cannot be undone.')) return
    clearAllEntries()
  }
  return (
    <section className="flex min-h-[100svh] items-center justify-center px-6 py-32">
      <div className="w-full max-w-sm text-center">
        <Lock className="mx-auto h-7 w-7 text-gold" strokeWidth={1} aria-hidden />
        <p className="eyebrow mt-6">Your journal is locked</p>
        <h1 className="mt-4 text-5xl text-ivory">The Quiet Page</h1>
        <form onSubmit={submit} className="mt-12">
          <label htmlFor="unlock-code" className="sr-only">Passcode</label>
          <input id="unlock-code" type="password" autoComplete="current-password" autoFocus value={code} onChange={(e) => { setCode(e.target.value); setWrong(false) }} placeholder="Passcode" className={field} />
          <p className="mt-3 h-5 text-sm text-bronze" aria-live="polite">{wrong ? 'That passcode did not open the journal.' : ''}</p>
          <button type="submit" disabled={busy || !code} className={`${solid} mt-6 w-full`}><LockOpen className="h-4 w-4" /> {busy ? 'Opening…' : 'Unlock'}</button>
        </form>
        <button type="button" onClick={() => setForgot((f) => !f)} className="link-draw mt-10 text-sm text-stone">Forgotten your passcode?</button>
        {forgot && (
          <div className="mt-6 text-left text-sm text-stone">
            <p>Your pages are encrypted with your passcode, and the passcode is never stored anywhere — not even by Equanimity. That is what keeps them private, but it also means they cannot be recovered without it.</p>
            <p className="mt-3">If you cannot remember it, you can erase the locked journal and start again.</p>
            <button type="button" onClick={erase} className="mt-4 text-bronze underline-offset-4 hover:underline">Erase the locked journal</button>
          </div>
        )}
      </div>
    </section>
  )
}

/** Settings panel: switch the passcode on or off, change it, or lock now. */
export function LockSettings() {
  const { protected: on, locked } = useJournalLock()
  const [mode, setMode] = useState<'idle' | 'enable' | 'change' | 'disable'>('idle')
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [c, setC] = useState('')
  const [agree, setAgree] = useState(false)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const reset = (m: typeof mode = 'idle') => { setMode(m); setA(''); setB(''); setC(''); setAgree(false); setMsg('') }
  const input = 'mt-1 block w-full border-0 border-b border-white/15 bg-transparent py-2 text-ivory focus:border-gold focus:outline-none'

  const run = async (e: FormEvent) => {
    e.preventDefault()
    setMsg('')
    if (mode === 'enable') {
      if (a.length < 4) return setMsg('Please use at least 4 characters.')
      if (a !== b) return setMsg('The two passcodes do not match.')
      if (!agree) return setMsg('Please confirm you understand the passcode cannot be recovered.')
      setBusy(true); const ok = await enableLock(a); setBusy(false)
      if (!ok) return setMsg('The passcode could not be added, so nothing was changed. Your browser storage may be full.')
      sfx('success'); reset(); setMsg('Your journal is now protected.')
    } else if (mode === 'change') {
      if (b.length < 4) return setMsg('Please use at least 4 characters.')
      if (b !== c) return setMsg('The new passcodes do not match.')
      setBusy(true); const ok = await changePasscode(a, b); setBusy(false)
      if (!ok) return setMsg('Your current passcode was not correct.')
      sfx('success'); reset(); setMsg('Passcode changed.')
    } else if (mode === 'disable') {
      setBusy(true); const ok = await disableLock(a); setBusy(false)
      if (!ok) return setMsg('That passcode was not correct.')
      reset(); setMsg('The passcode has been removed. Your pages are stored unencrypted in this browser again.')
    }
  }

  return (
    <div id="passcode" className="scroll-mt-28">
      <p className="eyebrow">Journal passcode</p>
      <p className="mt-4 text-parchment">
        {on ? (locked ? 'The Quiet Page is protected and currently locked.' : 'The Quiet Page is protected with a passcode and encrypted in this browser.')
          : 'Add a passcode so that anyone else using this device cannot open The Quiet Page. Your pages will be encrypted in this browser.'}
      </p>
      {mode === 'idle' && (
        <div className="mt-6 flex flex-wrap gap-3">
          {!on && <button type="button" className={ghost} onClick={() => reset('enable')}><Lock className="h-3.5 w-3.5" /> Add a passcode</button>}
          {on && !locked && <button type="button" className={ghost} onClick={() => { lockNow(); sfx('click') }}><Lock className="h-3.5 w-3.5" /> Lock now</button>}
          {on && locked && <Link to="/journal" className={ghost}><LockOpen className="h-3.5 w-3.5" /> Unlock in The Quiet Page</Link>}
          {on && <button type="button" className={ghost} onClick={() => reset('change')}>Change passcode</button>}
          {on && <button type="button" className={ghost} onClick={() => reset('disable')}>Remove passcode</button>}
        </div>
      )}
      {mode !== 'idle' && (
        <form onSubmit={run} className="mt-6 max-w-sm space-y-5">
          {mode === 'enable' && (
            <>
              <p className="border-l border-bronze/70 pl-4 text-sm text-stone">
                Important: the passcode is never stored and <strong className="text-parchment">cannot be recovered</strong>. If you forget it, your pages are lost.
                Consider exporting a copy of your journal first.
              </p>
              <label className="block text-sm text-stone">New passcode<input type="password" autoComplete="new-password" value={a} onChange={(e) => setA(e.target.value)} className={input} /></label>
              <label className="block text-sm text-stone">Type it again<input type="password" autoComplete="new-password" value={b} onChange={(e) => setB(e.target.value)} className={input} /></label>
              <label className="flex items-start gap-3 text-sm text-parchment"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-4 w-4 accent-[var(--color-gold)]" /> I understand that a forgotten passcode cannot be recovered.</label>
            </>
          )}
          {mode === 'change' && (
            <>
              <label className="block text-sm text-stone">Current passcode<input type="password" autoComplete="current-password" value={a} onChange={(e) => setA(e.target.value)} className={input} /></label>
              <label className="block text-sm text-stone">New passcode<input type="password" autoComplete="new-password" value={b} onChange={(e) => setB(e.target.value)} className={input} /></label>
              <label className="block text-sm text-stone">Type the new one again<input type="password" autoComplete="new-password" value={c} onChange={(e) => setC(e.target.value)} className={input} /></label>
            </>
          )}
          {mode === 'disable' && (
            <label className="block text-sm text-stone">Enter your passcode to remove it<input type="password" autoComplete="current-password" value={a} onChange={(e) => setA(e.target.value)} className={input} /></label>
          )}
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={busy} className={ghost}>{busy ? 'Working…' : mode === 'enable' ? 'Protect my journal' : mode === 'change' ? 'Change passcode' : 'Remove passcode'}</button>
            <button type="button" onClick={() => reset()} className="text-sm text-stone hover:text-ivory">Cancel</button>
          </div>
        </form>
      )}
      <p className="mt-4 min-h-5 text-sm text-gold" aria-live="polite">{msg}</p>
      <p className="mt-2 text-sm text-stone">When protected, the journal locks again whenever the page is reloaded, when you press “Lock”, or after the tab has been in the background for five minutes.</p>
    </div>
  )
}
