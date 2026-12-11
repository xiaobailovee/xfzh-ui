// Static prerender for the docs site.
//
/* global document */
// The callbacks passed to page.waitForFunction/page.evaluate run inside the
// browser, so `document` is available there even though this file is Node.
//
// The docs app is a plain client-rendered SPA, so every route ships an empty
// <div id="app"></div>. Crawlers that do not run JavaScript (most AI agents and
// several search engines) therefore see nothing. This script boots the built
// dist/ on a local server, drives a real browser over every route, and rewrites
// each route's index.html with the rendered markup. The SPA still hydrates on
// load, so behaviour is unchanged for humans.
import { createServer } from 'node:http'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const here = dirname(fileURLToPath(import.meta.url))
const dist = resolve(here, '../dist')
const port = 4179

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.map': 'application/json; charset=utf-8',
}

function serve() {
  const index = join(dist, 'index.html')
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', `http://127.0.0.1:${port}`)
      const requested = decodeURIComponent(url.pathname)
      let file = join(dist, requested)
      if (!file.startsWith(dist)) {
        res.writeHead(403).end('forbidden')
        return
      }
      if (existsSync(file) && extname(file)) {
        res.writeHead(200, {
          'Content-Type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream',
        })
        res.end(await readFile(file))
        return
      }
      // Anything without an extension is a client route: hand back the SPA shell.
      res.writeHead(200, { 'Content-Type': MIME['.html'] })
      res.end(await readFile(index))
    } catch (error) {
      res.writeHead(500).end(String(error))
    }
  })
  return new Promise((ok) => server.listen(port, '127.0.0.1', () => ok(server)))
}

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean)
  const found = candidates.find((p) => existsSync(p))
  if (!found) {
    throw new Error('No Chrome or Edge found. Install one, or set CHROME_PATH to the executable.')
  }
  return found
}

// Routes are read from the source files rather than the compiled app, because
// this script runs in plain Node where .ts imports are not resolvable.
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

async function main() {
  if (!existsSync(join(dist, 'index.html'))) {
    throw new Error('dist/index.html is missing — run vite build first.')
  }

  const browser = await puppeteer.launch({
    executablePath: chromePath(),
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  })

  const server = await serve()
  const list = await routes()
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 900 })

  const shell = await readFile(join(dist, 'index.html'), 'utf8')
  let done = 0

  for (const path of list) {
    // `load` is enough: the waitForFunction below is the real readiness gate, and
    // networkidle0 turns flaky when a route keeps a long-lived request open.
    await page.goto(`http://127.0.0.1:${port}${path}`, { waitUntil: 'load', timeout: 60000 })
    // Wait for the router view to actually mount inside #app.
    await page.waitForFunction(
      () => {
        const app = document.getElementById('app')
        return Boolean(app && app.children.length > 0)
      },
      { timeout: 15000 },
    )
    // Let async content (demos, TOC) settle.
    await new Promise((r) => setTimeout(r, 250))

    const rendered = await page.evaluate(() => ({
      app: document.getElementById('app')?.innerHTML ?? '',
      title: document.title,
      description:
        document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
    }))

    const html = inject(shell, { ...rendered, path })
    const target = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, html, 'utf8')
    done += 1
    process.stdout.write(`\r[prerender] ${done}/${list.length} ${path}            `)
  }

  await page.close()
  await browser.close()
  server.close()
  console.log(`\n[prerender] wrote ${done} routes`)
}

// Replace the empty mount point with real markup, and rewrite the head so each
// route carries its own title, description and canonical URL.
function inject(shell, { app, title, description, path }) {
  let out = shell.replace('<div id="app"></div>', `<div id="app">${app}</div>`)

  if (title) {
    out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
  }
  if (description) {
    // The tag is written across several lines in index.html, so match loosely.
    out = out.replace(
      /<meta\s+name="description"[\s\S]*?\/?>/,
      `<meta name="description" content="${escapeAttr(description)}">`,
    )
  }
  const url = `https://ui.xfzh.top${path === '/' ? '/' : path}`
  out = out.replace(/<link\s+rel="canonical"[\s\S]*?\/?>/, `<link rel="canonical" href="${url}">`)
  return out
}

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

main().catch((error) => {
  console.error('\n[prerender] failed:', error.message)
  process.exit(1)
})
