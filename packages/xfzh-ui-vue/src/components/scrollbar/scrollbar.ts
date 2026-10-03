export type XfScrollbarSize = 'sm' | 'md' | 'lg'
export type XfScrollbarTheme = 'default' | 'dark'

export interface XfScrollbarProps {
  height?: number | string
  maxHeight?: number | string
  native?: boolean
  always?: boolean
  wrapClass?: string | string[] | Record<string, boolean>
  wrapStyle?: string | Record<string, string>
  viewClass?: string | string[] | Record<string, boolean>
  viewStyle?: string | Record<string, string>
  tag?: string
  noresize?: boolean
  minSize?: number
  size?: XfScrollbarSize
  theme?: XfScrollbarTheme
}

export function toCssSize(value: number | string | undefined) {
  if (value == null) return undefined
  return typeof value === 'number' ? `${value}px` : value
}

export function thumbSize(track: number, viewport: number, content: number, min: number) {
  if (content <= viewport || track <= 0) return 0
  return Math.max(min, (viewport / content) * track)
}

export function thumbOffset(track: number, thumb: number, viewport: number, content: number, scroll: number) {
  const room = Math.max(0, track - thumb)
  const maxScroll = Math.max(0, content - viewport)
  if (!room || !maxScroll) return 0
  return (scroll / maxScroll) * room
}

export function scrollFromThumb(track: number, thumb: number, viewport: number, content: number, offset: number) {
  const room = Math.max(0, track - thumb)
  const maxScroll = Math.max(0, content - viewport)
  if (!room) return 0
  return (offset / room) * maxScroll
}
