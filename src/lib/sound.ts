/**
 * EQUANIMITY — central audio manager.
 *
 * - Everything is OFF by default. Audio starts only after the visitor switches it on
 *   (a click), which satisfies browser and mobile autoplay rules.
 * - All sounds are synthesised in the browser (no downloads). To use real recordings later,
 *   put files in /public/audio and list them in `soundFiles` below — they are loaded lazily,
 *   the first time each is needed.
 * - Only one ambient soundscape plays at a time; changes cross-fade smoothly.
 * - Effects are throttled so they never pile up or repeat rapidly.
 */
import { readLocal, writeLocal } from './store'

export type Effect =
  | 'click' | 'transition' | 'chime' | 'reveal' | 'quote' | 'open' | 'save' | 'success'
  | 'error' | 'modalOpen' | 'modalClose' | 'complete' | 'bell'
export type Ambient = 'none' | 'home' | 'library' | 'night' | 'temple' | 'garden'

export interface SoundSettings { effects: boolean; ambient: boolean; fxVolume: number; ambVolume: number }
const DEFAULTS: SoundSettings = { effects: false, ambient: false, fxVolume: 0.5, ambVolume: 0.35 }

/** Optional real recordings, e.g. { chime: 'audio/chime.mp3', home: 'audio/home-ambience.mp3' } (paths inside /public). */
export const soundFiles: Partial<Record<Effect | Ambient, string>> = {}

let ctx: AudioContext | null = null
let fxBus: GainNode, ambBus: GainNode, master: GainNode
let noiseBuf: AudioBuffer
let settings: SoundSettings = readLocal('sound', DEFAULTS)
let currentAmbient: Ambient = 'none'
let desiredAmbient: Ambient = 'none'
let ambNodes: { stop: (t: number) => void; gain: GainNode } | null = null
let duck = 1
const lastPlayed: Record<string, number> = {}
let lastAny = 0
const listeners = new Set<() => void>()
const fileCache = new Map<string, Promise<AudioBuffer | null>>()

export const getSettings = () => settings
export function subscribe(fn: () => void) { listeners.add(fn); return () => listeners.delete(fn) }

function ensure() {
  if (ctx) return ctx
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AC) return null
  ctx = new AC()
  master = ctx.createGain()
  master.connect(ctx.destination)
  fxBus = ctx.createGain()
  ambBus = ctx.createGain()
  fxBus.connect(master)
  ambBus.connect(master)
  fxBus.gain.value = settings.fxVolume * 0.6
  ambBus.gain.value = 0
  // 4 seconds of soft (pinkish) noise, looped for wind and textures
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
  const d = noiseBuf.getChannelData(0)
  let b0 = 0, b1 = 0, b2 = 0
  for (let i = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1
    b0 = 0.99765 * b0 + w * 0.099
    b1 = 0.963 * b1 + w * 0.2965
    b2 = 0.57 * b2 + w * 1.0527
    d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.11
  }
  // make the loop seamless: cross-fade the last 0.2s into the start
  const fade = Math.floor(ctx.sampleRate * 0.2)
  for (let i = 0; i < fade; i++) {
    const t = i / fade
    d[i] = d[i] * t + d[d.length - fade + i] * (1 - t)
  }
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return
    if (document.hidden) void ctx.suspend()
    else if (settings.effects || settings.ambient) void ctx.resume()
  })
  return ctx
}

export function updateSettings(patch: Partial<SoundSettings>) {
  settings = { ...settings, ...patch }
  writeLocal('sound', settings)
  if (settings.effects || settings.ambient) {
    const c = ensure()
    void c?.resume()
  }
  if (ctx) {
    const now = ctx.currentTime
    fxBus.gain.setTargetAtTime(settings.fxVolume * 0.6, now, 0.05)
    ambBus.gain.setTargetAtTime(settings.ambient ? settings.ambVolume * 0.5 * duck : 0, now, 0.6)
  }
  if (settings.ambient) setAmbient(desiredAmbient, true)
  else stopAmbient()
  listeners.forEach((l) => l())
}

/** Lower the ambience while reading or writing (0–1). */
export function setDuck(level: number) {
  duck = level
  if (ctx && settings.ambient) ambBus.gain.setTargetAtTime(settings.ambVolume * 0.5 * duck, ctx.currentTime, 1.2)
}

/* ───────────── Effects ───────────── */

function env(g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(peak, t + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay)
}

function tone(freq: number, t: number, peak: number, decay: number, type: OscillatorType = 'sine', attack = 0.008, dest: AudioNode = fxBus) {
  const o = ctx!.createOscillator()
  const g = ctx!.createGain()
  o.type = type
  o.frequency.value = freq
  o.connect(g)
  g.connect(dest)
  env(g, t, peak, attack, decay)
  o.start(t)
  o.stop(t + attack + decay + 0.05)
}

/** Bell-like: a few inharmonic partials with long, soft decay. */
function bell(freq: number, t: number, peak: number, decay = 1.6) {
  tone(freq, t, peak, decay)
  tone(freq * 2.756, t, peak * 0.22, decay * 0.55)
  tone(freq * 5.404, t, peak * 0.08, decay * 0.3)
}

function noiseBurst(t: number, dur: number, filter: BiquadFilterType, f0: number, f1: number, peak: number, q = 0.8) {
  const src = ctx!.createBufferSource()
  src.buffer = noiseBuf
  const f = ctx!.createBiquadFilter()
  f.type = filter
  f.Q.value = q
  f.frequency.setValueAtTime(f0, t)
  f.frequency.exponentialRampToValueAtTime(f1, t + dur)
  const g = ctx!.createGain()
  src.connect(f)
  f.connect(g)
  g.connect(fxBus)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(peak, t + dur * 0.35)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.start(t, Math.random() * 3)
  src.stop(t + dur + 0.05)
}

const moodChords: Record<string, number[]> = {
  anxious: [146.8, 220], angry: [110, 130.8], lost: [130.8, 196, 246.9], unmotivated: [110, 164.8, 220],
  heartbroken: [123.5, 146.8, 185], lonely: [196, 293.7], overwhelmed: [130.8, 196], fearful: [116.5, 174.6],
  jealous: [138.6, 207.7], disappointed: [123.5, 185, 220], confident: [130.8, 164.8, 196], peaceful: [174.6, 220, 261.6],
  sad: [110, 130.8, 164.8], stressed: [146.8, 220, 293.7],
  guilty: [123.5, 155.6, 185], insecure: [138.6, 185, 233.1], impatient: [146.8, 196, 246.9], grateful: [174.6, 220, 261.6, 349.2],
}

async function playFile(path: string, bus: GainNode) {
  if (!fileCache.has(path)) {
    fileCache.set(path, fetch(import.meta.env.BASE_URL + path)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
      .then((b) => ctx!.decodeAudioData(b))
      .catch(() => null))
  }
  const buf = await fileCache.get(path)
  if (!buf) return false
  const src = ctx!.createBufferSource()
  src.buffer = buf
  src.connect(bus)
  src.start()
  return true
}

/** Play an interface sound. Safe to call anywhere: does nothing when effects are off. */
export function sfx(name: Effect) {
  if (!settings.effects) return
  const c = ensure()
  if (!c || c.state !== 'running') { void c?.resume(); if (!c || c.state !== 'running') return }
  const nowMs = performance.now()
  if (nowMs - (lastPlayed[name] ?? 0) < 250 || nowMs - lastAny < 70) return
  lastPlayed[name] = nowMs
  lastAny = nowMs
  const file = soundFiles[name]
  if (file) { void playFile(file, fxBus); return }
  const t = c.currentTime + 0.01
  switch (name) {
    case 'click': // soft, muted stone/wood tap
      noiseBurst(t, 0.05, 'lowpass', 1400, 500, 0.35, 0.7)
      tone(190, t, 0.18, 0.07)
      break
    case 'transition': // airy whoosh
      noiseBurst(t, 0.55, 'bandpass', 380, 1500, 0.16, 0.9)
      break
    case 'modalOpen':
      noiseBurst(t, 0.4, 'bandpass', 500, 1700, 0.12, 1)
      tone(523.3, t + 0.05, 0.04, 0.5)
      break
    case 'modalClose':
      tone(392, t, 0.05, 0.35)
      tone(329.6, t + 0.08, 0.04, 0.45)
      break
    case 'chime':
    case 'reveal':
      bell(659.3, t, 0.12, 1.8)
      noiseBurst(t + 0.05, 1.2, 'highpass', 4000, 6000, 0.02, 0.5)
      break
    case 'quote': // parchment rustle + air
      noiseBurst(t, 0.22, 'bandpass', 2600, 1800, 0.07, 1.4)
      noiseBurst(t + 0.12, 0.3, 'bandpass', 2000, 3000, 0.05, 1.2)
      break
    case 'open': // a book opening: soft thump + page movement
      tone(120, t, 0.16, 0.18)
      noiseBurst(t + 0.05, 0.35, 'bandpass', 1800, 2600, 0.08, 1.2)
      break
    case 'save': // reassuring two-note chime
      bell(587.3, t, 0.08, 0.9)
      bell(880, t + 0.14, 0.07, 1.1)
      break
    case 'success':
      bell(784, t, 0.08, 1.2)
      break
    case 'error': // soft, low, muted
      tone(196, t, 0.12, 0.22, 'triangle', 0.02)
      tone(164.8, t + 0.1, 0.1, 0.28, 'triangle', 0.02)
      break
    case 'complete': // warm, restrained resolution
      ;[261.6, 329.6, 392, 523.3].forEach((f, i) => tone(f, t + i * 0.12, 0.06, 1.4, 'triangle', 0.03))
      break
    case 'bell':
      bell(392, t, 0.13, 2.6)
      break
  }
}

/** A soft, mood-specific pad when a feeling is chosen. */
export function moodTone(slug: string) {
  if (!settings.effects) return
  const c = ensure()
  if (!c) return
  const chord = moodChords[slug]
  if (!chord) return
  const t = c.currentTime + 0.02
  chord.forEach((f, i) => tone(f, t + i * 0.06, 0.05, 2.4, 'sine', 0.5))
}

/* ───────────── Ambience ───────────── */

function buildAmbient(kind: Ambient) {
  const c = ctx!
  const out = c.createGain()
  out.gain.value = 0
  out.connect(ambBus)
  const stops: ((t: number) => void)[] = []

  const wind = (center: number, q: number, level: number, rate: number) => {
    const src = c.createBufferSource()
    src.buffer = noiseBuf
    src.loop = true
    const f = c.createBiquadFilter()
    f.type = 'bandpass'
    f.frequency.value = center
    f.Q.value = q
    const g = c.createGain()
    g.gain.value = level
    const lfo = c.createOscillator()
    const lfoG = c.createGain()
    lfo.frequency.value = rate
    lfoG.gain.value = center * 0.35
    lfo.connect(lfoG)
    lfoG.connect(f.frequency)
    const lfo2 = c.createOscillator()
    const lfo2G = c.createGain()
    lfo2.frequency.value = rate * 0.63
    lfo2G.gain.value = level * 0.6
    lfo2.connect(lfo2G)
    lfo2G.connect(g.gain)
    src.connect(f)
    f.connect(g)
    g.connect(out)
    src.start(0, Math.random() * 3)
    lfo.start()
    lfo2.start()
    stops.push((t) => { src.stop(t); lfo.stop(t); lfo2.stop(t) })
  }
  const drone = (freqs: number[], level: number) => {
    const g = c.createGain()
    g.gain.value = level
    const lp = c.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 600
    g.connect(lp)
    lp.connect(out)
    freqs.forEach((f, i) => {
      const o = c.createOscillator()
      o.type = i % 2 ? 'triangle' : 'sine'
      o.frequency.value = f
      o.detune.value = (i - 1) * 4
      const og = c.createGain()
      og.gain.value = 1 / freqs.length
      const lfo = c.createOscillator()
      const lfoG = c.createGain()
      lfo.frequency.value = 0.05 + i * 0.03
      lfoG.gain.value = 0.35 / freqs.length
      lfo.connect(lfoG)
      lfoG.connect(og.gain)
      o.connect(og)
      og.connect(g)
      o.start()
      lfo.start()
      stops.push((t) => { o.stop(t); lfo.stop(t) })
    })
  }

  switch (kind) {
    case 'home':
      wind(500, 0.6, 0.5, 0.07); wind(1400, 1.2, 0.12, 0.11); drone([110, 164.8, 220], 0.05)
      break
    case 'library':
      wind(300, 0.5, 0.25, 0.05); wind(900, 2, 0.05, 0.09); drone([98, 146.8], 0.03)
      break
    case 'night':
      wind(260, 0.5, 0.45, 0.04); wind(700, 1, 0.08, 0.06); drone([73.4, 110], 0.04)
      break
    case 'temple':
      wind(400, 0.8, 0.2, 0.05); drone([87.3, 130.8, 174.6, 261.6], 0.07)
      break
    case 'garden':
      wind(650, 0.7, 0.35, 0.08); wind(2200, 2, 0.05, 0.13); drone([130.8, 196], 0.035)
      break
  }
  return { gain: out, stop: (t: number) => stops.forEach((s) => s(t)) }
}

export function setAmbient(kind: Ambient, force = false) {
  desiredAmbient = kind
  if (!settings.ambient || !ctx) return
  if (kind === currentAmbient && !force && ambNodes) return
  const c = ctx
  const now = c.currentTime
  if (ambNodes) {
    const old = ambNodes
    old.gain.gain.setTargetAtTime(0, now, 0.8)
    old.stop(now + 4)
    ambNodes = null
  }
  currentAmbient = kind
  if (kind === 'none') return
  ambNodes = buildAmbient(kind)
  ambNodes.gain.gain.setTargetAtTime(1, now + 0.3, 1.2)
  ambBus.gain.setTargetAtTime(settings.ambVolume * 0.5 * duck, now, 0.6)
}

function stopAmbient() {
  if (ambNodes && ctx) {
    const now = ctx.currentTime
    ambNodes.gain.gain.setTargetAtTime(0, now, 0.5)
    ambNodes.stop(now + 3)
    ambNodes = null
  }
  currentAmbient = 'none'
}

/** Which soundscape suits a page. */
export function ambientFor(path: string): Ambient {
  const hour = new Date().getHours()
  if (path.startsWith('/library') || path.startsWith('/learn') || path.startsWith('/discover')) return 'library'
  if (path.startsWith('/experiences/pause') || path.startsWith('/wisdom')) return 'temple'
  if (path.startsWith('/journal') || path.startsWith('/mood')) return 'garden'
  if (hour >= 21 || hour < 6) return 'night'
  return 'home'
}
