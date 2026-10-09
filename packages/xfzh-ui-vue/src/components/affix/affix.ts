export type XfAffixOffset = number | string

export interface XfAffixProps {
  offsetTop?: XfAffixOffset
  offsetBottom?: XfAffixOffset
  target?: string | HTMLElement | Window | (() => HTMLElement | Window | null)
  zIndex?: number
  disabled?: boolean
}

export type XfAffixChange = boolean

export function toOffsetPx(value: XfAffixOffset | undefined) {
  if (value == null) return undefined
  if (typeof value === 'number') return value
  const numeric = Number.parseFloat(value)
  return Number.isFinite(numeric) ? numeric : undefined
}

export function resolveAffixTarget(
  target: XfAffixProps['target'],
): HTMLElement | Window {
  if (typeof document === 'undefined') return window
  if (!target) return window
  if (typeof target === 'function') {
    return target() ?? window
  }
  if (typeof target === 'string') {
    return (document.querySelector(target) as HTMLElement | null) ?? window
  }
  return target
}

export function viewportRect(target: HTMLElement | Window) {
  if (target === window) {
    return { top: 0, bottom: window.innerHeight, left: 0, right: window.innerWidth, height: window.innerHeight, width: window.innerWidth }
  }
  const el = target as HTMLElement
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative'
  const rect = el.getBoundingClientRect()
  return {
    top: rect.top,
    bottom: rect.bottom,
    left: rect.left,
    right: rect.right,
    height: rect.height,
    width: rect.width,
  }
}
