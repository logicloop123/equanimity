/**
 * Draws a quote card or wallpaper as a PNG image, entirely in the browser.
 * Style: shadow-theatre night sky, moon, layered mountains, ivory serif text.
 */
import { downloadFile } from './store'

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? line + ' ' + w : w
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = w
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

function ridge(ctx: CanvasRenderingContext2D, w: number, h: number, base: number, amp: number, color: string, seed: number) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(0, h)
  for (let x = 0; x <= w; x += w / 60) {
    const y = base - amp * (0.55 + 0.3 * Math.sin(x / (w / 5) + seed) + 0.15 * Math.sin(x / (w / 17) + seed * 2))
    ctx.lineTo(x, y)
  }
  ctx.lineTo(w, h)
  ctx.closePath()
  ctx.fill()
}

export async function makeCard(opts: { text: string; attribution: string; width: number; height: number; fileName: string }) {
  await document.fonts.ready
  const { width: w, height: h } = opts
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const s = Math.min(w, h) / 1080

  // sky
  const g = ctx.createRadialGradient(w * 0.7, h * 0.25, 0, w * 0.7, h * 0.25, Math.max(w, h) * 0.9)
  g.addColorStop(0, '#4a4843')
  g.addColorStop(0.45, '#1f1e1c')
  g.addColorStop(1, '#0b0b0c')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)

  // moon
  const mx = w * 0.72, my = h * 0.2, mr = 110 * s
  const glow = ctx.createRadialGradient(mx, my, mr * 0.8, mx, my, mr * 3)
  glow.addColorStop(0, 'rgba(236,230,217,0.25)')
  glow.addColorStop(1, 'rgba(236,230,217,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#e6e0d3'
  ctx.beginPath()
  ctx.arc(mx, my, mr, 0, Math.PI * 2)
  ctx.fill()

  // mountains
  ridge(ctx, w, h, h * 0.86, h * 0.22, '#2a2926', 1)
  ridge(ctx, w, h, h * 0.94, h * 0.14, '#161615', 3)

  // text
  const pad = w * 0.12
  ctx.fillStyle = '#ece6d9'
  ctx.textAlign = 'center'
  let size = Math.round(64 * s)
  ctx.font = `italic 500 ${size}px "Cormorant Garamond", Georgia, serif`
  let lines = wrap(ctx, '“' + opts.text + '”', w - pad * 2)
  while (lines.length * size * 1.3 > h * 0.45 && size > 24) {
    size -= 2
    ctx.font = `italic 500 ${size}px "Cormorant Garamond", Georgia, serif`
    lines = wrap(ctx, '“' + opts.text + '”', w - pad * 2)
  }
  const blockH = lines.length * size * 1.3
  let y = h * 0.52 - blockH / 2
  for (const l of lines) {
    ctx.fillText(l, w / 2, y)
    y += size * 1.3
  }
  ctx.fillStyle = '#b8975a'
  ctx.font = `500 ${Math.round(26 * s)}px "Inter Variable", Inter, sans-serif`
  ctx.fillText(opts.attribution.toUpperCase(), w / 2, y + 40 * s)
  ctx.fillStyle = 'rgba(236,230,217,0.55)'
  ctx.font = `400 ${Math.round(20 * s)}px "Inter Variable", Inter, sans-serif`
  ctx.fillText('E Q U A N I M I T Y', w / 2, h - 50 * s)

  const blob: Blob = await new Promise((res) => c.toBlob((b) => res(b!), 'image/png'))
  downloadFile(opts.fileName, blob)
}

export const cardSizes = {
  square: { label: 'Square card (1080 × 1080)', width: 1080, height: 1080 },
  story: { label: 'Phone wallpaper (1080 × 1920)', width: 1080, height: 1920 },
  desktop: { label: 'Desktop wallpaper (1920 × 1080)', width: 1920, height: 1080 },
}
