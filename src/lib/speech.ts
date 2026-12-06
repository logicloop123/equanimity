/**
 * "Listen": reads text aloud with the device's own voices.
 * Free and private (runs on the device; Equanimity sends nothing anywhere).
 *
 * To sound calm and human rather than robotic, it:
 *  - picks the most natural voice the device offers (neural / "Natural" / enhanced voices first),
 *  - speaks slowly and slightly lower,
 *  - reads one sentence at a time with gentle pauses between sentences and paragraphs.
 */
import { readLocal, writeLocal } from './store'

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window

export interface VoicePrefs { voice: string; rate: number }
export const defaultVoicePrefs: VoicePrefs = { voice: 'auto', rate: 0.85 }
export const getVoicePrefs = () => ({ ...defaultVoicePrefs, ...readLocal<Partial<VoicePrefs>>('voice', {}) })
export const setVoicePrefs = (p: Partial<VoicePrefs>) => writeLocal('voice', { ...getVoicePrefs(), ...p })

/* ── Choosing the most natural voice ── */
const GOOD = /natural|neural|online|premium|enhanced|siri/i
const NICE_NAMES = /sonia|libby|ryan|thomas|maisie|aria|jenny|guy|ava|emma|andrew|brian|serena|daniel|kate|arthur|martha|google uk english|google us english/i
const ROBOTIC = /espeak|compact|zira|david|hazel|george|mark|susan|james|linda|richard|catherine|heera|ravi/i

function score(v: SpeechSynthesisVoice) {
  let s = 0
  if (!/^en/i.test(v.lang)) return -100
  if (GOOD.test(v.name)) s += 50
  if (NICE_NAMES.test(v.name)) s += 25
  if (/en-GB/i.test(v.lang)) s += 8
  else if (/en-(US|AU|IE|CA|NZ)/i.test(v.lang)) s += 4
  if (ROBOTIC.test(v.name) && !GOOD.test(v.name)) s -= 30
  if (!v.localService) s += 5 // cloud voices in Edge/Chrome tend to be the most natural
  return s
}

export function englishVoices(): SpeechSynthesisVoice[] {
  if (!canSpeak()) return []
  return window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)).sort((a, b) => score(b) - score(a))
}

/** Voices often load a moment after the page; wait briefly for them. */
export function voicesReady(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!canSpeak()) return resolve([])
    const now = englishVoices()
    if (now.length) return resolve(now)
    const done = () => { window.speechSynthesis.removeEventListener('voiceschanged', done); resolve(englishVoices()) }
    window.speechSynthesis.addEventListener('voiceschanged', done)
    setTimeout(done, 1200)
  })
}

function chooseVoice(list: SpeechSynthesisVoice[]) {
  const { voice } = getVoicePrefs()
  return (voice !== 'auto' && list.find((v) => v.voiceURI === voice)) || list[0]
}

/* ── Calm pacing: one sentence at a time ── */
function toChunks(text: string): { text: string; pause: number }[] {
  const out: { text: string; pause: number }[] = []
  text.split(/\n{2,}|(?<=[.!?:”"])\s+(?=[A-Z“"‘])/).forEach((part) => {
    const t = part.trim()
    if (!t) return
    // long sentences are split again at semicolons and dashes, so the voice can breathe
    const pieces = t.length > 220 ? t.split(/(?<=[;—])\s+/) : [t]
    pieces.forEach((p, i) => out.push({ text: p, pause: i < pieces.length - 1 ? 250 : /[:—]$/.test(p) ? 350 : 600 }))
  })
  return out
}

let session = 0
let timer: number | undefined
let ending: (() => void) | undefined

export async function speak(text: string, onEnd?: () => void) {
  if (!canSpeak()) return
  stopSpeaking()
  const id = ++session
  ending = onEnd
  const list = await voicesReady()
  if (id !== session) return
  const voice = chooseVoice(list)
  const { rate } = getVoicePrefs()
  const chunks = toChunks(text)

  const next = (i: number) => {
    if (id !== session) return
    if (i >= chunks.length) { ending = undefined; onEnd?.(); return }
    const u = new SpeechSynthesisUtterance(chunks[i].text)
    if (voice) { u.voice = voice; u.lang = voice.lang }
    u.rate = rate
    u.pitch = 0.94
    u.volume = 0.95
    u.onend = () => { timer = window.setTimeout(() => next(i + 1), chunks[i].pause) }
    u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled' && id === session) { ending = undefined; onEnd?.() } }
    window.speechSynthesis.speak(u)
  }
  next(0)
}

export function stopSpeaking() {
  session++
  window.clearTimeout(timer)
  const e = ending
  ending = undefined
  e?.() // let the previous "Listen" button show it has stopped
  if (canSpeak()) window.speechSynthesis.cancel()
}

/** An original line used to preview voices — not a quotation. */
export const voiceSample =
  'Take a slow breath. Whatever today has asked of you, you do not have to carry all of it at once. Begin with what is in front of you — that is enough.'
