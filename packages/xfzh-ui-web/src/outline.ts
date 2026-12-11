import { ref } from 'vue'

export interface DocTocItem {
  id: string
  title: string
  level: 2 | 3
}

/**
 * Bumped by pages whose section list changes without a route change, such as a
 * changelog that swaps tab panels. DocToc watches this to re-collect headings.
 */
export const docTocVersion = ref(0)

export function refreshDocToc() {
  docTocVersion.value += 1
}

export function tocId(raw: string) {
  return `toc-${raw
    .trim()
    .replace(/[^\w\u4e00-\u9fff]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')}`
}

function headingText(el: HTMLElement) {
  return (el.textContent ?? '').replace(/\s+/g, ' ').trim()
}

function uniqueId(base: string, used: Set<string>) {
  const seed = base || 'toc-section'
  let id = seed
  let n = 2
  while (used.has(id)) id = `${seed}-${n++}`
  used.add(id)
  return id
}

export function collectDocToc(root: ParentNode | null): DocTocItem[] {
  if (!root) return []

  const nodes = [
    ...root.querySelectorAll<HTMLElement>(
      '[data-doc-toc], .doc-prose h1, .doc-prose h2, .doc-prose h3',
    ),
  ]

  const hasMarked = nodes.some((el) => el.hasAttribute('data-doc-toc'))
  const hasSectionHeadings = nodes.some((el) => {
    if (el.tagName !== 'H2' && el.tagName !== 'H3') return false
    if (el.hasAttribute('data-doc-toc')) return true
    return !el.closest('[data-doc-toc]')
  })

  const items: DocTocItem[] = []
  const used = new Set<string>()

  for (const el of nodes) {
    const isHeading = el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3'
    const isMarked = el.hasAttribute('data-doc-toc')

    if (isHeading && !isMarked && el.closest('[data-doc-toc]')) continue
    if (isHeading && !isMarked && el.tagName === 'H1' && (hasSectionHeadings || hasMarked)) continue

    let title = el.dataset.tocTitle?.trim()
    let level: 2 | 3 = Number(el.dataset.tocLevel) === 3 ? 3 : 2

    if (!title && isHeading) {
      title = headingText(el)
      level = el.tagName === 'H3' ? 3 : 2
    }

    if (!title) continue

    let id = el.id
    if (!id) {
      id = uniqueId(tocId(title), used)
      el.id = id
    } else {
      used.add(id)
    }

    items.push({ id, title, level })
  }

  return items
}

const HEADER_OFFSET = 76

export function scrollToAnchor(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const top = window.scrollY + el.getBoundingClientRect().top - HEADER_OFFSET
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
}

export function activeTocId(items: DocTocItem[]) {
  if (!items.length) return ''

  let current = items[0].id
  for (const item of items) {
    const el = document.getElementById(item.id)
    if (el && el.getBoundingClientRect().top <= HEADER_OFFSET + 12) current = item.id
  }

  const last = items[items.length - 1]
  const lastEl = document.getElementById(last.id)
  const scrolledToEnd =
    window.scrollY > 0 &&
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8
  if (
    scrolledToEnd &&
    lastEl &&
    lastEl.getBoundingClientRect().top > HEADER_OFFSET + 12 &&
    lastEl.getBoundingClientRect().bottom > HEADER_OFFSET
  ) {
    return last.id
  }

  return current
}
