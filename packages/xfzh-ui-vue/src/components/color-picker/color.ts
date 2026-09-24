import type { XfSize } from '../../composables/useConfig'
import type { XfFieldStatus } from '../form/form'

export interface XfColorPickerProps {
  modelValue?: string
  disabled?: boolean
  showAlpha?: boolean
  presets?: string[]
  size?: XfSize
  status?: XfFieldStatus
}

export interface XfRgb {
  r: number
  g: number
  b: number
  a: number
}

export interface XfHsv {
  h: number
  s: number
  v: number
  a: number
}

function channel(value: number) {
  return Math.max(0, Math.min(255, Math.round(value)))
}

export function parseColor(input?: string): XfRgb {
  const raw = (input || '').trim().replace('#', '')
  const full = raw.length === 3 || raw.length === 4 ? raw.split('').map((item) => item + item).join('') : raw
  if (!/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(full)) return { r: 46, g: 139, b: 168, a: 1 }
  const value = Number.parseInt(full.slice(0, 6), 16)
  const alpha = full.length === 8 ? Number.parseInt(full.slice(6, 8), 16) / 255 : 1
  return { r: (value >> 16) & 255, g: (value >> 8) & 255, b: value & 255, a: alpha }
}

export function rgbToHsv({ r, g, b, a }: XfRgb): XfHsv {
  const red = r / 255
  const green = g / 255
  const blue = b / 255
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  const delta = max - min
  let h = 0
  if (delta !== 0) {
    if (max === red) h = ((green - blue) / delta) % 6
    else if (max === green) h = (blue - red) / delta + 2
    else h = (red - green) / delta + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: max === 0 ? 0 : delta / max, v: max, a }
}

export function hsvToRgb({ h, s, v, a }: XfHsv): XfRgb {
  const c = v * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v - c
  let red = 0
  let green = 0
  let blue = 0
  if (h < 60) [red, green, blue] = [c, x, 0]
  else if (h < 120) [red, green, blue] = [x, c, 0]
  else if (h < 180) [red, green, blue] = [0, c, x]
  else if (h < 240) [red, green, blue] = [0, x, c]
  else if (h < 300) [red, green, blue] = [x, 0, c]
  else [red, green, blue] = [c, 0, x]
  return { r: channel((red + m) * 255), g: channel((green + m) * 255), b: channel((blue + m) * 255), a }
}

function hexByte(value: number) {
  return channel(value).toString(16).padStart(2, '0')
}

export function formatColor(color: XfRgb, alpha: boolean) {
  const base = `#${hexByte(color.r)}${hexByte(color.g)}${hexByte(color.b)}`
  if (!alpha) return base
  return `${base}${hexByte(color.a * 255)}`
}
