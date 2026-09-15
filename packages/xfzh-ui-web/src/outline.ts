export interface DocTocItem {
  id: string
  title: string
  level: 2 | 3
}

export function tocId(raw: string) {
  return `toc-${raw
    .trim()
    .replace(/[^\w\u4e00-\u9fff]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')}`
}

export function collectDocToc(root: ParentNode | null): DocTocItem[] {
  if (!root) return []
  return [...root.querySelectorAll<HTMLElement>('[data-doc-toc]')].flatMap((el) => {
    const id = el.id
    const title = el.dataset.tocTitle?.trim()
    const level = Number(el.dataset.tocLevel) === 3 ? 3 : 2
    return id && title ? [{ id, title, level }] : []
  })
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
