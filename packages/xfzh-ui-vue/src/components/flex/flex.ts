import { parseFlex as parseFlexGrow } from '../grid/grid'

export type XfFlexDirection = 'horizontal' | 'vertical'
export type XfFlexJustify = 'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly'
export type XfFlexAlign = 'start' | 'end' | 'center' | 'baseline' | 'stretch'
export type XfFlexWrap = boolean | 'wrap' | 'nowrap' | 'wrap-reverse'
export type XfFlexGap = number | string | [number | string, number | string]

export interface XfFlexProps {
  vertical?: boolean
  direction?: XfFlexDirection
  justify?: XfFlexJustify
  align?: XfFlexAlign
  wrap?: XfFlexWrap
  gap?: XfFlexGap
  flex?: string | number
  inline?: boolean
  tag?: string
}

export interface XfFlexItemProps {
  flex?: string | number
  order?: number
  align?: XfFlexAlign
  tag?: string
}

export function resolveDirection(props: Pick<XfFlexProps, 'vertical' | 'direction'>): XfFlexDirection {
  if (props.vertical) return 'vertical'
  return props.direction === 'vertical' ? 'vertical' : 'horizontal'
}

export function mapFlexJustify(value: XfFlexJustify | undefined) {
  if (value === 'end') return 'flex-end'
  if (value === 'start' || value == null) return 'flex-start'
  return value
}

export function mapFlexAlign(value: XfFlexAlign | undefined) {
  if (value == null) return undefined
  if (value === 'start') return 'flex-start'
  if (value === 'end') return 'flex-end'
  return value
}

export function mapFlexWrap(value: XfFlexWrap | undefined) {
  if (value === true || value === 'wrap') return 'wrap'
  if (value === 'wrap-reverse') return 'wrap-reverse'
  return 'nowrap'
}

export function toCssSize(value: number | string) {
  return typeof value === 'number' ? `${value}px` : value
}

export function normalizeFlexGap(value: XfFlexGap | undefined): string {
  if (value == null) return '0px'
  if (Array.isArray(value)) return `${toCssSize(value[0] ?? 0)} ${toCssSize(value[1] ?? 0)}`
  return toCssSize(value)
}

export function parseItemFlex(flex: string | number | undefined) {
  if (flex == null) return undefined
  return parseFlexGrow(flex)
}
