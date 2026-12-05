import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import type { StageName } from '../../content/types'
import {
  Amphora, ArchRuin, Branch, Brazier, Cloud, Colosseum, Column, Cypress, Ground, Hoplite, Mist, Moon,
  Mountains, Orator, Sage, SeatedSage, Steps, Strings, Temple, Tholos, Tree, tone,
} from './primitives'

type Layer = { depth: number; content: ReactNode }
type SceneDef = { moon: [number, number, number]; layers: Layer[] }

/* depth: 0 = sky (barely moves) … 1 = foreground (moves most) */
const scenes: Record<StageName, () => SceneDef> = {
  hero: () => ({
    moon: [1120, 250, 150],
    layers: [
      { depth: 0.1, content: <><Cloud x={880} y={230} s={1.3} /><Cloud x={1360} y={170} s={0.9} /><Cloud x={430} y={300} s={0.8} fill="#6a6760" /></> },
      { depth: 0.2, content: <Mountains peaks={[{ x: 180, h: 300, w: 320 }, { x: 560, h: 360, w: 300 }, { x: 860, h: 240, w: 260 }, { x: 1250, h: 330, w: 340 }, { x: 1560, h: 260, w: 260 }]} base={700} fill={tone.far} seed={4} /> },
      { depth: 0.25, content: <Mist y={560} h={160} opacity={0.7} /> },
      {
        depth: 0.4,
        content: (
          <g>
            <path d="M 760 760 L 820 640 L 880 560 L 930 532 L 1390 528 L 1430 560 L 1470 640 L 1540 760 Z" fill={tone.mid} />
            <Temple x={980} base={532} w={330} cols={8} fill={tone.mid} />
            <Temple x={1330} base={540} w={70} cols={4} fill={tone.mid} />
            <Cypress x={850} base={600} h={120} w={26} fill={tone.mid} />
            <Cypress x={880} base={590} h={90} w={20} fill={tone.mid} />
            <Cypress x={1460} base={640} h={130} w={26} fill={tone.mid} />
          </g>
        ),
      },
      { depth: 0.5, content: <Mist y={660} h={140} opacity={0.55} /> },
      { depth: 0.65, content: <Ground base={790} fill={tone.near} seed={8} amp={18} /> },
      {
        depth: 1,
        content: (
          <g>
            <Ground base={835} fill={tone.front} seed={12} amp={8} />
            <Column x={60} base={840} w={44} h={470} fill={tone.front} />
            <Column x={190} base={850} w={38} h={260} fill={tone.front} broken />
            <Amphora x={290} base={846} s={0.9} />
            <Steps x={1220} base={845} w={300} n={3} h={20} dir={-1} />
            <Sage x={1380} base={785} s={1.05} flip string />
            <Brazier x={1180} base={842} s={0.85} />
          </g>
        ),
      },
    ],
  }),

  academy: () => ({
    moon: [380, 230, 110],
    layers: [
      { depth: 0.1, content: <Cloud x={600} y={200} s={1} /> },
      { depth: 0.2, content: <Mountains peaks={[{ x: 300, h: 220, w: 360 }, { x: 900, h: 300, w: 380 }, { x: 1400, h: 240, w: 320 }]} base={650} fill={tone.far} seed={21} /> },
      { depth: 0.25, content: <Mist y={520} h={150} opacity={0.6} /> },
      {
        depth: 0.45,
        content: (
          <g>
            <Temple x={330} base={720} w={940} cols={16} fill={tone.mid} roof={0.04} />
            <Cypress x={250} base={720} h={180} w={34} fill={tone.mid} />
            <Cypress x={1360} base={720} h={210} w={36} fill={tone.mid} />
            <Tree x={1470} base={730} h={240} spread={200} fill={tone.mid} seed={5} />
          </g>
        ),
      },
      { depth: 0.6, content: <Ground base={760} fill={tone.near} seed={33} amp={6} /> },
      {
        depth: 1,
        content: (
          <g>
            <Ground base={820} fill={tone.front} seed={34} amp={5} />
            <Sage x={720} base={815} s={1} />
            <Sage x={880} base={818} s={0.85} flip />
            <Sage x={980} base={820} s={0.8} flip />
            <Branch x={1640} y={-20} flip seed={4} />
          </g>
        ),
      },
    ],
  }),

  /* After the user's reference: a philosopher seated beside a column, moon over misty ranges */
  mountain: () => ({
    moon: [1130, 340, 170],
    layers: [
      { depth: 0.15, content: <Mountains peaks={[{ x: 120, h: 260, w: 340 }, { x: 1080, h: 230, w: 300 }, { x: 1420, h: 330, w: 360 }]} base={640} fill={tone.far} seed={41} jitter={8} opacity={0.85} /> },
      { depth: 0.2, content: <Mist y={500} h={200} opacity={0.85} /> },
      { depth: 0.3, content: <Mountains peaks={[{ x: 700, h: 120, w: 300 }, { x: 1250, h: 260, w: 380 }, { x: 1580, h: 200, w: 260 }]} base={720} fill={tone.far2} seed={43} jitter={9} /> },
      { depth: 0.35, content: <Mist y={620} h={180} opacity={0.8} /> },
      { depth: 0.45, content: <Mountains peaks={[{ x: 1000, h: 110, w: 320 }, { x: 1480, h: 220, w: 330 }]} base={820} fill={tone.mid} seed={44} jitter={9} /> },
      { depth: 0.5, content: <Mist y={740} h={160} opacity={0.7} /> },
      {
        depth: 1,
        content: (
          <g>
            <path d="M -20 900 L -20 700 L 120 694 L 260 700 L 520 698 L 560 720 L 600 760 L 640 820 L 720 900 Z" fill={tone.front} />
            <Column x={110} base={700} w={58} h={420} fill={tone.front} />
            <rect x="300" y="676" width="150" height="26" fill={tone.front} />
            <SeatedSage x={360} base={676} s={1} />
            <Branch x={-40} y={20} seed={6} />
          </g>
        ),
      },
    ],
  }),

  colosseum: () => ({
    moon: [1120, 230, 130],
    layers: [
      { depth: 0.1, content: <><Cloud x={900} y={240} s={1.2} /><Cloud x={1380} y={180} s={0.8} /></> },
      { depth: 0.2, content: <Mountains peaks={[{ x: 200, h: 200, w: 340 }, { x: 1250, h: 230, w: 400 }]} base={620} fill={tone.far} seed={51} /> },
      { depth: 0.25, content: <g><path d="M 1150 640 L 1200 560 L 1440 552 L 1500 640 Z" fill={tone.far2} /><Temple x={1240} base={556} w={170} cols={7} fill={tone.far2} /></g> },
      { depth: 0.3, content: <Mist y={540} h={170} opacity={0.65} /> },
      {
        depth: 0.45,
        content: (
          <g>
            <Colosseum x={480} base={760} w={640} h={380} fill={tone.mid} />
            <Cypress x={1160} base={760} h={170} w={30} fill={tone.mid} />
            <Cypress x={1205} base={760} h={130} w={26} fill={tone.mid} />
            <Cypress x={430} base={760} h={150} w={28} fill={tone.mid} />
          </g>
        ),
      },
      { depth: 0.6, content: <Mist y={700} h={120} opacity={0.5} /> },
      {
        depth: 1,
        content: (
          <g>
            <Ground base={820} fill={tone.front} seed={55} amp={6} />
            <ArchRuin x={-40} base={830} w={260} h={460} fill={tone.front} />
            <Steps x={180} base={828} w={260} n={3} h={22} />
            <Hoplite x={300} base={762} s={1.05} />
            <Steps x={1300} base={828} w={240} n={3} h={22} dir={-1} />
            <Orator x={1440} base={762} s={1} />
            <Column x={1560} base={830} w={40} h={520} fill={tone.front} />
            <Branch x={-30} y={60} seed={9} />
          </g>
        ),
      },
    ],
  }),

  garden: () => ({
    moon: [800, 260, 120],
    layers: [
      { depth: 0.1, content: <Cloud x={1150} y={220} s={0.9} /> },
      { depth: 0.2, content: <Mountains peaks={[{ x: 400, h: 180, w: 420 }, { x: 1200, h: 220, w: 420 }]} base={640} fill={tone.far} seed={61} /> },
      { depth: 0.25, content: <Mist y={540} h={160} opacity={0.7} /> },
      {
        depth: 0.45,
        content: (
          <g>
            {[420, 520, 620, 980, 1080, 1180].map((x, i) => (
              <Cypress key={x} x={x} base={730} h={180 + (i % 3) * 30} w={30} fill={tone.mid} />
            ))}
            <Tholos cx={800} base={730} w={140} fill={tone.mid} />
          </g>
        ),
      },
      { depth: 0.6, content: <Ground base={770} fill={tone.near} seed={63} amp={5} /> },
      {
        depth: 1,
        content: (
          <g>
            <Ground base={830} fill={tone.front} seed={64} amp={4} />
            <Tree x={160} base={840} h={620} spread={420} fill={tone.front} seed={14} lean={0.35} />
            <Tree x={1470} base={840} h={560} spread={380} fill={tone.front} seed={19} lean={-0.3} />
            <g fill={tone.front}>
              <rect x="560" y="790" width="480" height="14" />
              {Array.from({ length: 13 }, (_, i) => <rect key={i} x={566 + i * 37} y="804" width="14" height="40" />)}
              <rect x="560" y="840" width="480" height="12" />
            </g>
          </g>
        ),
      },
    ],
  }),

  temple: () => ({
    moon: [800, 230, 140],
    layers: [
      { depth: 0.1, content: <><Cloud x={480} y={220} s={1} /><Cloud x={1150} y={180} s={1.1} /></> },
      { depth: 0.2, content: <Mountains peaks={[{ x: 250, h: 260, w: 380 }, { x: 1350, h: 280, w: 400 }]} base={660} fill={tone.far} seed={71} /> },
      { depth: 0.25, content: <Mist y={520} h={180} opacity={0.75} /> },
      {
        depth: 0.5,
        content: (
          <g>
            <Steps x={480} base={790} w={640} n={4} h={16} fill={tone.mid} />
            <Tholos cx={800} base={726} w={300} fill={tone.mid} />
            <Cypress x={430} base={790} h={220} w={36} fill={tone.mid} />
            <Cypress x={1170} base={790} h={240} w={38} fill={tone.mid} />
          </g>
        ),
      },
      { depth: 0.6, content: <Mist y={720} h={110} opacity={0.5} /> },
      {
        depth: 1,
        content: (
          <g>
            <Ground base={840} fill={tone.front} seed={74} amp={3} />
            <Column x={40} base={845} w={52} h={680} fill={tone.front} />
            <Column x={1508} base={845} w={52} h={680} fill={tone.front} />
            <Brazier x={300} base={845} s={1} />
            <Brazier x={1300} base={845} s={1} />
          </g>
        ),
      },
    ],
  }),

  horizon: () => ({
    moon: [820, 600, 150],
    layers: [
      { depth: 0.1, content: <><Cloud x={480} y={260} s={1.2} /><Cloud x={1220} y={320} s={1} /></> },
      { depth: 0.2, content: <Mountains peaks={[{ x: 120, h: 70, w: 200 }, { x: 1420, h: 90, w: 240 }]} base={600} fill={tone.far} seed={81} jitter={4} /> },
      {
        depth: 0.3,
        content: (
          <g>
            <rect x="-20" y="600" width="1640" height="300" fill="#4a4843" />
            {Array.from({ length: 9 }, (_, i) => (
              <rect key={i} x={820 - (60 - i * 4) * (1 + i * 0.35)} y={612 + i * 22} width={(120 - i * 8) * (1 + i * 0.35)} height="3" fill="#e5dfd2" opacity={0.55 - i * 0.05} />
            ))}
          </g>
        ),
      },
      {
        depth: 1,
        content: (
          <g>
            <path d="M -20 900 L -20 640 L 120 630 L 300 655 L 440 650 L 520 700 L 600 780 L 680 900 Z" fill={tone.front} />
            <Sage x={400} base={652} s={0.9} flip />
            <Cypress x={150} base={640} h={220} w={34} fill={tone.front} />
            <path d="M 1620 900 L 1620 700 L 1480 690 L 1380 740 L 1300 900 Z" fill={tone.front} />
            <Column x={1500} base={700} w={36} h={230} fill={tone.front} broken />
          </g>
        ),
      },
    ],
  }),
}

function ParallaxLayer({ depth, progress, still, children }: { depth: number; progress: MotionValue<number>; still: boolean; children: ReactNode }) {
  const range = still ? 0 : depth * 90
  const y = useTransform(progress, [0, 1], [-range, range])
  return <motion.g style={{ y }}>{children}</motion.g>
}

/**
 * A shadow-theatre stage. Fills its parent; place it inside a `relative` container.
 */
export function Stage({ name, curtains = false, className = '' }: { name: StageName; curtains?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const def = scenes[name]()
  const [mx, my, mr] = def.moon
  const moonY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-12, 30])

  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
        <defs>
          <radialGradient id={`sky-${name}`} cx={mx} cy={my} r="1150" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#dcd6ca" />
            <stop offset="0.35" stopColor="#aaa59b" />
            <stop offset="0.75" stopColor="#5d5a54" />
            <stop offset="1" stopColor="#2b2a27" />
          </radialGradient>
          <radialGradient id="moonGlow">
            <stop offset="0" stopColor="#f4efe4" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#f4efe4" stopOpacity="0.12" />
            <stop offset="1" stopColor="#f4efe4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d7d1c4" stopOpacity="0" />
            <stop offset="0.5" stopColor="#d7d1c4" stopOpacity="0.55" />
            <stop offset="1" stopColor="#d7d1c4" stopOpacity="0" />
          </linearGradient>
          <filter id="glow" x="-1" y="-1" width="3" height="3">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <rect width="1600" height="900" fill={`url(#sky-${name})`} />
        <motion.g style={{ y: moonY }}>
          <Moon cx={mx} cy={my} r={mr} />
        </motion.g>
        {def.layers.map((l, i) => (
          <ParallaxLayer key={i} depth={l.depth} progress={scrollYProgress} still={reduce}>
            {l.content}
          </ParallaxLayer>
        ))}
        {curtains && <Strings xs={[420, 470, 1330, 1380, 1480]} />}
      </svg>
      {curtains && <Curtains />}
    </div>
  )
}

/* ── Velvet stage curtains framing the scene ── */
export function Curtains() {
  const swags = 6
  let d = 'M 0 0 H 1600 V 46'
  for (let i = swags; i > 0; i--) {
    const x1 = (1600 / swags) * i
    const x0 = (1600 / swags) * (i - 1)
    d += ` Q ${(x0 + x1) / 2} 118 ${x0} 46`
  }
  d += ' Z'
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="fold" x1="0" x2="1" spreadMethod="repeat" gradientTransform="scale(0.08 1)">
          <stop offset="0" stopColor="#060606" />
          <stop offset="0.5" stopColor="#1d1c1a" />
          <stop offset="1" stopColor="#060606" />
        </linearGradient>
        <linearGradient id="valance" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050505" />
          <stop offset="1" stopColor="#1a1917" />
        </linearGradient>
      </defs>
      <path d="M 0 0 L 150 0 Q 120 300 70 470 Q 40 600 95 900 L 0 900 Z" fill="url(#fold)" />
      <path d="M 1600 0 L 1450 0 Q 1480 300 1530 470 Q 1560 600 1505 900 L 1600 900 Z" fill="url(#fold)" />
      <path d={d} fill="url(#valance)" />
      <rect x="0" y="0" width="1600" height="20" fill="#050505" />
    </svg>
  )
}
