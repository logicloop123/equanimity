/**
 * Runs after `vite build --mode pages`.
 * GitHub Pages only knows about real files, so without this every page except the
 * home page is answered with "404 Not Found" (search engines then ignore it).
 * Here we write a copy of index.html for every page — each with its own title,
 * description and link-preview tags — plus sitemap.xml and robots.txt.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const SITE = 'https://logicloop123.github.io/equanimity'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Load the page list (TypeScript) through Vite.
const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { seoRoutes } = await vite.ssrLoadModule('/src/lib/seo-routes.ts')
await vite.close()

const template = await readFile(join(dist, 'index.html'), 'utf8')

function page(r) {
  const url = SITE + (r.path === '/' ? '/' : r.path)
  const tags = [
    `<link rel="canonical" href="${url}" />`,
    r.index === false ? '<meta name="robots" content="noindex" />' : '',
    '<meta property="og:site_name" content="Equanimity" />',
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og-image.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${SITE}/og-image.png" />`,
  ].filter(Boolean).join('\n    ')
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(r.description)}" />`)
    .replace('</head>', `    ${tags}\n  </head>`)
}

for (const r of seoRoutes) {
  const file = r.path === '/' ? join(dist, 'index.html') : join(dist, ...r.path.split('/').filter(Boolean), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(r))
}

const today = new Date().toISOString().slice(0, 10)
const urls = seoRoutes.filter((r) => r.index !== false)
await writeFile(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((r) => `  <url><loc>${SITE}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

console.log(`prerender: wrote ${seoRoutes.length} pages, sitemap.xml (${urls.length} URLs) and robots.txt`)
