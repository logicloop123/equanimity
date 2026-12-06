/**
 * Shadow-theatre cut-outs. Every shape here is original artwork drawn with SVG.
 * Scenes use a 1600 × 900 canvas; y grows downward; "base" = where a shape stands.
 */
import type { ReactNode } from 'react'

/* ── tones, from farthest to nearest ── */
export const tone = {
  far: '#8f8f8d',
  far2: '#787876',
  mid: '#5c5c5a',
  near: '#343433',
  front: '#0b0b0c',
  hole: '#bdbdbb', // the lit screen seen through arches
}

/* deterministic random, so scenes look the same on every visit */
export function rng(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

/* ── Mountains: ink-painting peaks with craggy edges ── */
export function mountainPath(
  peaks: { x: number; h: number; w: number }[],
  base: number,
  seed = 1,
  jitter = 7,
) {
  const r = rng(seed)
  let d = `M -20 900 L -20 ${base}`
  for (let x = -20; x <= 1620; x += 12) {
    let h = 0
    for (const p of peaks) {
      const t = 1 - Math.abs(x - p.x) / p.w
      if (t > 0) h = Math.max(h, p.h * Math.pow(t, 1.35))
    }
    const y = base - h + (h > 4 ? (r() - 0.5) * jitter * 2 : 0)
    d += ` L ${x} ${y.toFixed(1)}`
  }
  return d + ' L 1620 900 Z'
}

export function Mountains(props: { peaks: { x: number; h: number; w: number }[]; base: number; fill: string; seed?: number; jitter?: number; opacity?: number }) {
  return <path d={mountainPath(props.peaks, props.base, props.seed, props.jitter)} fill={props.fill} opacity={props.opacity ?? 1} />
}

/* ── Rolling ground / hill line ── */
export function Ground({ base, fill, seed = 3, amp = 14 }: { base: number; fill: string; seed?: number; amp?: number }) {
  const r = rng(seed)
  let d = `M -20 900 L -20 ${base}`
  const p1 = r() * 6, p2 = r() * 6
  for (let x = -20; x <= 1620; x += 20) {
    const y = base + Math.sin(x / 210 + p1) * amp + Math.sin(x / 77 + p2) * amp * 0.3
    d += ` L ${x} ${y.toFixed(1)}`
  }
  return <path d={d + ' L 1620 900 Z'} fill={fill} />
}

/* ── Moon with a soft halo ── */
export function Moon({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g className="animate-moon">
      <circle cx={cx} cy={cy} r={r * 2.6} fill="url(#moonGlow)" />
      <circle cx={cx} cy={cy} r={r} fill="#efefed" />
      <g fill="#c4c4c2" opacity="0.14">
        <ellipse cx={cx - r * 0.3} cy={cy - r * 0.2} rx={r * 0.22} ry={r * 0.16} />
        <ellipse cx={cx + r * 0.25} cy={cy + r * 0.3} rx={r * 0.15} ry={r * 0.12} />
        <ellipse cx={cx + r * 0.35} cy={cy - r * 0.35} rx={r * 0.09} ry={r * 0.07} />
      </g>
    </g>
  )
}

/* ── Stylised cloud with a classical curl ── */
export function Cloud({ x, y, s = 1, fill = '#5b5b59' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity="0.6">
      <path
        d="M -260 22 Q -200 12 -150 10 Q -120 -10 -80 -4 Q -60 -30 -20 -24 Q 10 -40 50 -28 Q 90 -36 110 -12 Q 170 -6 260 22 Z"
        fill={fill}
      />
      <path d="M -30 -4 a 18 11 0 1 1 22 7" fill="none" stroke="#d8d8d6" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
    </g>
  )
}

/* ── Mist band: a soft horizontal glow between layers ── */
export function Mist({ y, h = 120, opacity = 0.5 }: { y: number; h?: number; opacity?: number }) {
  return <rect x="-20" y={y} width="1640" height={h} fill="url(#mist)" opacity={opacity} />
}

/* ── Greek temple (peripteral front) ── */
export function Temple({
  x, base, w, cols = 8, fill, roof = 0.12, ruined = false,
}: { x: number; base: number; w: number; cols?: number; fill: string; roof?: number; ruined?: boolean }) {
  const step = w * 0.022
  const stepTop = base - step * 3
  const colH = w * 0.34
  const colTop = stepTop - colH
  const cw = w / (cols * 2.1)
  const gap = (w - cw * cols) / (cols - 1)
  const entH = w * 0.065
  const parts: ReactNode[] = []
  for (let i = 0; i < 3; i++) {
    const inset = (2 - i) * -step * 0.9
    parts.push(<rect key={'s' + i} x={x + inset - step} y={base - (i + 1) * step} width={w - inset * 2 + step * 2} height={step + 0.6} />)
  }
  for (let i = 0; i < cols; i++) {
    const cx = x + i * (cw + gap)
    const broken = ruined && (i === cols - 1 || i === cols - 3)
    const h = broken ? colH * (i === cols - 1 ? 0.45 : 0.7) : colH
    parts.push(<rect key={'c' + i} x={cx} y={stepTop - h} width={cw} height={h} />)
    if (!broken) parts.push(<rect key={'k' + i} x={cx - cw * 0.22} y={colTop} width={cw * 1.44} height={cw * 0.32} />)
  }
  const entW = ruined ? w * 0.72 : w * 1.02
  parts.push(<rect key="ent" x={x - w * 0.01} y={colTop - entH} width={entW} height={entH} />)
  if (!ruined) {
    parts.push(
      <polygon key="ped" points={`${x - w * 0.025},${colTop - entH} ${x + w / 2},${colTop - entH - w * roof} ${x + w * 1.025},${colTop - entH}`} />,
    )
  } else {
    parts.push(<polygon key="ped" points={`${x - w * 0.025},${colTop - entH} ${x + w * 0.3},${colTop - entH - w * roof * 0.75} ${x + w * 0.42},${colTop - entH - w * roof * 0.5} ${x + w * 0.46},${colTop - entH}`} />)
  }
  return (
    <g fill={fill}>
      <rect x={x + w * 0.08} y={colTop} width={w * 0.84} height={colH} opacity="0.45" />
      {parts}
    </g>
  )
}

/* ── Round temple (tholos) with a dome ── */
export function Tholos({ cx, base, w, fill }: { cx: number; base: number; w: number; fill: string }) {
  const step = w * 0.03
  const stepTop = base - step * 3
  const colH = w * 0.5
  const colTop = stepTop - colH
  const cols = 9
  const cw = w * 0.04
  const parts: ReactNode[] = []
  for (let i = 0; i < 3; i++) {
    const ww = w * (1.18 - i * 0.07)
    parts.push(<rect key={'s' + i} x={cx - ww / 2} y={base - (i + 1) * step} width={ww} height={step + 0.6} />)
  }
  for (let i = 0; i < cols; i++) {
    const u = i / (cols - 1)
    const px = cx - (w / 2) * Math.cos(Math.PI * u) - cw / 2
    const scale = 0.55 + 0.45 * Math.sin(Math.PI * u)
    parts.push(<rect key={'c' + i} x={px} y={colTop} width={cw * scale + 2} height={colH} />)
  }
  const entH = w * 0.08
  parts.push(<rect key="ent" x={cx - w * 0.54} y={colTop - entH} width={w * 1.08} height={entH} />)
  parts.push(<rect key="drum" x={cx - w * 0.42} y={colTop - entH - w * 0.1} width={w * 0.84} height={w * 0.1} />)
  const dTop = colTop - entH - w * 0.1
  parts.push(<path key="dome" d={`M ${cx - w * 0.42} ${dTop} Q ${cx - w * 0.4} ${dTop - w * 0.36} ${cx} ${dTop - w * 0.38} Q ${cx + w * 0.4} ${dTop - w * 0.36} ${cx + w * 0.42} ${dTop} Z`} />)
  parts.push(<rect key="lan" x={cx - w * 0.05} y={dTop - w * 0.46} width={w * 0.1} height={w * 0.1} />)
  parts.push(<path key="fin" d={`M ${cx - 3} ${dTop - w * 0.46} L ${cx} ${dTop - w * 0.56} L ${cx + 3} ${dTop - w * 0.46} Z`} />)
  return (
    <g fill={fill}>
      <rect x={cx - w * 0.36} y={colTop} width={w * 0.72} height={colH} opacity="0.5" />
      {parts}
    </g>
  )
}

/* ── Amphitheatre in ruins, arches lit from behind ── */
export function Colosseum({ x, base, w, h, fill }: { x: number; base: number; w: number; h: number; fill: string }) {
  // silhouette of the ruined top edge, as (fraction of width, fraction of height)
  const profile: [number, number][] = [
    [0, 0.86], [0.06, 0.96], [0.5, 1], [0.56, 0.93], [0.6, 0.95], [0.66, 0.74], [0.74, 0.72], [0.8, 0.52], [0.9, 0.5], [1, 0.42],
  ]
  const heightAt = (t: number) => {
    for (let i = 0; i < profile.length - 1; i++) {
      const [a, ha] = profile[i], [b, hb] = profile[i + 1]
      if (t >= a && t <= b) return ha + ((t - a) / (b - a)) * (hb - ha)
    }
    return 0.4
  }
  const outline = `M ${x} ${base} ` + profile.map(([t, f]) => `L ${x + t * w} ${base - f * h}`).join(' ') + ` L ${x + w} ${base} Z`
  const tiers = 3
  const tierH = (h * 0.82) / tiers
  const arches: ReactNode[] = []
  const n = 15
  for (let k = 0; k < tiers; k++) {
    const bottom = base - k * tierH - tierH * 0.12
    const top = bottom - tierH * 0.66
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n
      const t = 0.5 - 0.5 * Math.cos(Math.PI * u)
      const persp = 0.35 + 0.65 * Math.sin(Math.PI * u)
      const aw = (w / n) * 0.62 * persp
      const ax = x + t * w - aw / 2
      if (base - heightAt(t) * h > top - tierH * 0.12) continue // that part has fallen
      const rr = aw / 2
      arches.push(
        <path key={`${k}-${i}`} d={`M ${ax} ${bottom} L ${ax} ${top + rr} A ${rr} ${rr} 0 0 1 ${ax + aw} ${top + rr} L ${ax + aw} ${bottom} Z`} />,
      )
    }
  }
  return (
    <g>
      <path d={outline} fill={fill} />
      <g fill={tone.hole} opacity="0.55">{arches}</g>
      <g stroke={fill} strokeWidth="3" opacity="0.9">
        {Array.from({ length: tiers }, (_, k) => (
          <line key={k} x1={x} x2={x + w} y1={base - (k + 1) * tierH} y2={base - (k + 1) * tierH} />
        ))}
      </g>
    </g>
  )
}

/* ── Column (Ionic), optionally broken ── */
export function Column({ x, base, w, h, fill, broken = false }: { x: number; base: number; w: number; h: number; fill: string; broken?: boolean }) {
  const top = base - h
  return (
    <g fill={fill}>
      <rect x={x - w * 0.2} y={base - w * 0.3} width={w * 1.4} height={w * 0.3} />
      {broken ? (
        <polygon points={`${x},${base - w * 0.3} ${x},${top + w * 0.3} ${x + w * 0.3},${top} ${x + w * 0.55},${top + w * 0.5} ${x + w * 0.8},${top + w * 0.15} ${x + w},${top + w * 0.6} ${x + w},${base - w * 0.3}`} />
      ) : (
        <>
          <rect x={x} y={top + w * 0.35} width={w} height={h - w * 0.65} />
          <rect x={x - w * 0.35} y={top} width={w * 1.7} height={w * 0.38} />
          <circle cx={x - w * 0.3} cy={top + w * 0.36} r={w * 0.22} />
          <circle cx={x + w * 1.3} cy={top + w * 0.36} r={w * 0.22} />
          <rect x={x - w * 0.5} y={top - w * 0.4} width={w * 2} height={w * 0.42} />
        </>
      )}
    </g>
  )
}

/* ── Arch ruin (two piers + arch) ── */
export function ArchRuin({ x, base, w, h, fill }: { x: number; base: number; w: number; h: number; fill: string }) {
  const p = w * 0.22
  const r = (w - 2 * p) / 2
  return (
    <path
      fill={fill}
      d={`M ${x} ${base} L ${x} ${base - h} L ${x + w * 0.35} ${base - h - 8} L ${x + w * 0.6} ${base - h + 6} L ${x + w} ${base - h + 2} L ${x + w} ${base} L ${x + w - p} ${base} L ${x + w - p} ${base - h * 0.5} A ${r} ${r} 0 0 0 ${x + p} ${base - h * 0.5} L ${x + p} ${base} Z`}
    />
  )
}

/* ── Cypress ── */
export function Cypress({ x, base, h, w, fill }: { x: number; base: number; h: number; w: number; fill: string }) {
  return (
    <path
      fill={fill}
      d={`M ${x} ${base} C ${x - w * 0.62} ${base - h * 0.15} ${x - w * 0.55} ${base - h * 0.7} ${x} ${base - h} C ${x + w * 0.55} ${base - h * 0.7} ${x + w * 0.62} ${base - h * 0.15} ${x} ${base} Z`}
    />
  )
}

/* ── Olive / pine tree built from leafy clusters ── */
export function Tree({
  x, base, h, spread, fill, seed = 7, lean = 0.2,
}: { x: number; base: number; h: number; spread: number; fill: string; seed?: number; lean?: number }) {
  const r = rng(seed)
  const topX = x + spread * lean
  const topY = base - h * 0.62
  const leaves: ReactNode[] = []
  const clusters = 5
  for (let c = 0; c < clusters; c++) {
    const cx = topX + (c / (clusters - 1) - 0.5) * spread * 1.1 + (r() - 0.5) * 30
    const cy = topY - h * 0.18 - r() * h * 0.22 + Math.abs(c - 2) * h * 0.06
    for (let i = 0; i < 18; i++) {
      leaves.push(
        <ellipse key={`${c}-${i}`} cx={cx + (r() - 0.5) * spread * 0.32} cy={cy + (r() - 0.5) * h * 0.12} rx={8 + r() * 16} ry={5 + r() * 8} />,
      )
    }
  }
  const tw = h * 0.05
  return (
    <g fill={fill}>
      <path
        d={`M ${x - tw} ${base} C ${x - tw * 0.4} ${base - h * 0.3} ${x + spread * lean * 0.4 - tw} ${base - h * 0.45} ${topX - tw * 0.4} ${topY} L ${topX + tw * 0.4} ${topY} C ${x + spread * lean * 0.5 + tw} ${base - h * 0.4} ${x + tw * 0.6} ${base - h * 0.3} ${x + tw} ${base} Z`}
      />
      <path d={`M ${topX} ${topY} Q ${topX - spread * 0.25} ${topY - h * 0.05} ${topX - spread * 0.45} ${topY - h * 0.2}`} stroke={fill} strokeWidth={tw * 0.5} fill="none" />
      <path d={`M ${topX} ${topY} Q ${topX + spread * 0.25} ${topY - h * 0.08} ${topX + spread * 0.48} ${topY - h * 0.16}`} stroke={fill} strokeWidth={tw * 0.5} fill="none" />
      {leaves}
    </g>
  )
}

/* ── Olive branch reaching in from a corner ── */
export function Branch({ x, y, flip = false, fill = tone.front, seed = 11 }: { x: number; y: number; flip?: boolean; fill?: string; seed?: number }) {
  const r = rng(seed)
  const leaves: ReactNode[] = []
  for (let i = 0; i < 26; i++) {
    const t = i / 26
    const bx = t * 330
    const by = Math.sin(t * 2.6) * 50 + t * 70
    const ang = (i % 2 ? -1 : 1) * (35 + r() * 30)
    leaves.push(
      <ellipse key={i} cx={bx} cy={by + (i % 2 ? -10 : 10)} rx={20 - t * 7} ry={6.5 - t * 1.5} transform={`rotate(${ang} ${bx} ${by})`} />,
    )
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} fill={fill} className="animate-sway">
      <path d="M -40 -20 Q 120 30 200 90 Q 270 140 340 160" stroke={fill} strokeWidth="7" fill="none" strokeLinecap="round" />
      {leaves}
    </g>
  )
}

/* ── Figures (feet at 0,0; about 200 units tall) ── */
export function Sage({ x, base, s = 1, flip = false, fill = tone.front, string = false }: { x: number; base: number; s?: number; flip?: boolean; fill?: string; string?: boolean }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${flip ? -s : s} ${s})`} fill={fill}>
      {string && <line x1="0" y1="-185" x2="0" y2="-1100" stroke="#d8d8d6" strokeWidth={1 / s} opacity="0.3" />}
      <path d="M -30 0 L -24 -58 L -31 -118 Q -27 -148 -11 -156 L 11 -156 Q 26 -148 24 -120 L 30 -60 L 36 0 Z" />
      <path d="M -24 -146 Q -40 -110 -34 -64 L -22 -70 Q -26 -110 -12 -140 Z" />
      <circle cx="0" cy="-170" r="13" />
      <path d="M -6 -162 Q 2 -140 12 -160 Z" />
      <path d="M 14 -146 L 44 -112" stroke={fill} strokeWidth="10" strokeLinecap="round" />
      <line x1="46" y1="-205" x2="50" y2="0" stroke={fill} strokeWidth="4.5" />
    </g>
  )
}

/** A robed figure seated on a ledge, gazing out to the right (seat at 0,0). */
export function SeatedSage({ x, base, s = 1, fill = tone.front }: { x: number; base: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`} fill={fill}>
      <path d="M -28 0 L -26 -58 Q -28 -94 -11 -104 L 9 -104 Q 22 -96 20 -72 L 25 -42 L 64 -38 Q 74 -32 69 -18 L 74 36 L 56 38 L 52 -4 Z" />
      <path d="M -18 -98 Q -40 -62 -36 2 L -22 2 Q -28 -50 -8 -92 Z" />
      <circle cx="2" cy="-118" r="12" />
      <path d="M -10 -122 Q 2 -134 14 -122" stroke={fill} strokeWidth="3" fill="none" />
      <path d="M 12 -84 L 50 -44" stroke={fill} strokeWidth="9" strokeLinecap="round" />
    </g>
  )
}

export function Orator({ x, base, s = 1, fill = tone.front }: { x: number; base: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`} fill={fill}>
      <path d="M -30 0 L -24 -58 L -30 -118 Q -26 -148 -10 -156 L 12 -156 Q 26 -148 24 -120 L 32 -60 L 34 0 Z" />
      <path d="M 18 -150 Q 44 -120 38 -40 L 26 -50 Q 30 -110 12 -140 Z" />
      <circle cx="0" cy="-170" r="13" />
      <path d="M -14 -146 L -46 -178" stroke={fill} strokeWidth="10" strokeLinecap="round" />
      <path d="M -50 -182 l -8 -10 M -50 -182 l -12 -4 M -50 -182 l -4 -12" stroke={fill} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

export function Hoplite({ x, base, s = 1, fill = tone.front }: { x: number; base: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`} fill={fill}>
      <polygon points="-16,0 -6,0 -4,-60 -12,-60" />
      <polygon points="10,0 22,0 12,-60 4,-60" />
      <polygon points="-18,-56 18,-56 14,-104 -14,-104" />
      <polygon points="-16,-104 16,-104 15,-150 -15,-150" />
      <path d="M -12 -148 Q -56 -126 -78 -54 Q -56 -66 -40 -78 Q -30 -60 -24 -62 Q -30 -96 -14 -120 Z" />
      <circle cx="0" cy="-162" r="12" />
      <path d="M -13 -164 Q -2 -196 24 -176 Q 10 -186 -2 -176 Q -8 -170 -13 -164 Z" />
      <path d="M -10 -172 Q 6 -206 30 -188 L 26 -182 Q 6 -196 -6 -170 Z" />
      <path d="M 12 -144 L 30 -112" stroke={fill} strokeWidth="9" strokeLinecap="round" />
      <line x1="32" y1="-250" x2="35" y2="4" stroke={fill} strokeWidth="4" />
      <path d="M 28 -248 L 32 -280 L 36 -248 Z" />
    </g>
  )
}

/* ── Props ── */
export function Brazier({ x, base, s = 1, fill = tone.front }: { x: number; base: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <g fill={fill}>
        <rect x="-26" y="-12" width="52" height="12" />
        <rect x="-9" y="-92" width="18" height="80" />
        <path d="M -46 -112 L 46 -112 Q 38 -88 0 -86 Q -38 -88 -46 -112 Z" />
      </g>
      <path className="flame" d="M -16 -112 Q -22 -140 -4 -160 Q -6 -142 6 -136 Q 4 -156 14 -172 Q 26 -140 16 -112 Z" fill="#efefed" opacity="0.9" filter="url(#glow)" />
    </g>
  )
}

export function Amphora({ x, base, s = 1, fill = tone.front }: { x: number; base: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`} fill={fill}>
      <path d="M -10 0 L 10 0 L 14 -8 Q 40 -40 34 -80 Q 30 -100 14 -108 L 12 -122 L 18 -126 L -18 -126 L -12 -122 L -14 -108 Q -30 -100 -34 -80 Q -40 -40 -14 -8 Z" />
      <path d="M -12 -118 Q -36 -118 -30 -92" stroke={fill} strokeWidth="5" fill="none" />
      <path d="M 12 -118 Q 36 -118 30 -92" stroke={fill} strokeWidth="5" fill="none" />
    </g>
  )
}

export function Steps({ x, base, w, n = 4, h = 18, fill = tone.front, dir = 1 }: { x: number; base: number; w: number; n?: number; h?: number; fill?: string; dir?: 1 | -1 }) {
  return (
    <g fill={fill}>
      {Array.from({ length: n }, (_, i) => {
        const ww = w - i * (w / (n + 1))
        const xx = dir === 1 ? x : x + w - ww
        return <rect key={i} x={xx} y={base - (i + 1) * h} width={ww} height={h + 1} />
      })}
    </g>
  )
}

/* ── Puppet strings hanging from the flies ── */
export function Strings({ xs }: { xs: number[] }) {
  return (
    <g stroke="#d8d8d6" strokeWidth="1" opacity="0.18">
      {xs.map((x, i) => (
        <line key={i} x1={x} y1="0" x2={x + (i % 2 ? 4 : -3)} y2={420 + (i * 97) % 260} />
      ))}
    </g>
  )
}
