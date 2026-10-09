import type { XfSize } from '../../composables/useConfig'
import type { XfTagType } from '../tag/tag'

export interface XfInputTagProps {
  modelValue?: string[]
  placeholder?: string
  size?: XfSize
  disabled?: boolean
  readonly?: boolean
  max?: number
  allowRepeat?: boolean
  delimiter?: string | RegExp
  tagType?: XfTagType
  collapseTags?: boolean
  collapseCount?: number
}

export function splitByDelimiter(text: string, delimiter?: string | RegExp) {
  if (!delimiter) return [text]
  return text.split(delimiter)
}

export function normalizeTag(value: string) {
  return value.trim()
}

export function concatTags(current: string[], incoming: string[], options: { max?: number; allowRepeat?: boolean }) {
  const next = current.slice()
  for (const raw of incoming) {
    const value = normalizeTag(raw)
    if (!value) continue
    if (!options.allowRepeat && next.includes(value)) continue
    if (options.max != null && next.length >= options.max) break
    next.push(value)
  }
  return next
}
