export type XfAnchorDirection = 'vertical' | 'horizontal'

export interface XfAnchorLinkData {
  href: string
  title?: string
  children?: XfAnchorLinkData[]
}

export interface XfAnchorProps {
  offset?: number
  bounds?: number
  target?: string | HTMLElement | Window
  affix?: boolean
  direction?: XfAnchorDirection
  items?: XfAnchorLinkData[]
}

export function resolveAnchorTarget(target?: string | HTMLElement | Window): HTMLElement | Window {
  if (typeof document === 'undefined') return window
  if (!target) return window
  if (typeof target === 'string') return (document.querySelector(target) as HTMLElement | null) ?? window
  return target
}

export function hashOf(href: string) {
  if (href.startsWith('#')) return href.slice(1)
  try {
    return new URL(href, 'http://local.invalid').hash.replace(/^#/, '')
  } catch {
    return href.replace(/^#/, '')
  }
}

export function scrollContainerTop(target: HTMLElement | Window) {
  if (target === window) return window.scrollY || document.documentElement.scrollTop
  return (target as HTMLElement).scrollTop
}

export function scrollToHash(hash: string, target: HTMLElement | Window, offset: number) {
  if (typeof document === 'undefined' || !hash) return
  const el = document.getElementById(hash)
  if (!el) return
  if (target === window) {
    const top = window.scrollY + el.getBoundingClientRect().top - offset
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    return
  }
  const box = target as HTMLElement
  const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - offset
  box.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
}

export function flattenLinks(items: XfAnchorLinkData[] | undefined): XfAnchorLinkData[] {
  const result: XfAnchorLinkData[] = []
  for (const item of items ?? []) {
    result.push(item)
    if (item.children?.length) result.push(...flattenLinks(item.children))
  }
  return result
}
