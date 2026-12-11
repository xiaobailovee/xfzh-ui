// Emits robots.txt and sitemap.xml so crawlers can discover every route and
// understand that the site is open to indexing.
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const out = resolve(here, '../dist')
const SITE = 'https://ui.xfzh.top'

async function routes() {
  const paths = new Set(['/'])
  const routerSrc = await readFile(resolve(here, '../src/router.ts'), 'utf8')
  for (const m of routerSrc.matchAll(/path:\s*'([^']*)'/g)) {
    const p = m[1]
    // Skip dynamic records such as /components/:name — real ones come from the catalog.
    if (!p || p.includes(':')) continue
    paths.add(p.startsWith('/') ? p : `/${p}`)
  }
  const catalogSrc = await readFile(resolve(here, '../src/catalog.ts'), 'utf8')
  for (const m of catalogSrc.matchAll(/item\('([^']+)'/g)) {
    paths.add(`/components/${m[1]}`)
  }
  return [...paths].sort()
}

const list = await routes()
const today = new Date().toISOString().slice(0, 10)

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list
  .map(
    (p) => `  <url>
    <loc>${SITE}${p === '/' ? '/' : p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${p === '/' ? '1.0' : p.startsWith('/components/') ? '0.6' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`

await writeFile(resolve(out, 'sitemap.xml'), sitemap, 'utf8')
await writeFile(resolve(out, 'robots.txt'), robots, 'utf8')
console.log(`[meta] robots.txt + sitemap.xml (${list.length} urls)`)
