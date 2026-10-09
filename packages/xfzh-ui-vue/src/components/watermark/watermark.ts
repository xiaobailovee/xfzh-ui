export type XfWatermarkFont = {
  color?: string
  fontSize?: number | string
  fontWeight?: string | number
  fontFamily?: string
  fontStyle?: string
}

export interface XfWatermarkProps {
  content?: string | string[]
  image?: string
  width?: number
  height?: number
  rotate?: number
  gap?: [number, number]
  offset?: [number, number]
  zIndex?: number
  font?: XfWatermarkFont
  opacity?: number
}

export const DEFAULT_FONT: Required<XfWatermarkFont> = {
  color: 'rgba(42, 46, 48, 0.12)',
  fontSize: 14,
  fontWeight: 'normal',
  fontFamily: 'sans-serif',
  fontStyle: 'normal',
}

export function normalizeContent(content: string | string[] | undefined) {
  if (content == null) return []
  return (Array.isArray(content) ? content : [content]).map((item) => String(item)).filter(Boolean)
}

export function toFontPx(value: number | string | undefined, fallback: number) {
  if (value == null) return fallback
  if (typeof value === 'number') return value
  const numeric = Number.parseFloat(value)
  return Number.isFinite(numeric) ? numeric : fallback
}

export function rotatedBox(width: number, height: number, rotate: number) {
  const rad = (Math.abs(rotate) * Math.PI) / 180
  const sin = Math.abs(Math.sin(rad))
  const cos = Math.abs(Math.cos(rad))
  return {
    width: Math.ceil(width * cos + height * sin),
    height: Math.ceil(width * sin + height * cos),
  }
}

export function tileMetrics(options: {
  width: number
  height: number
  rotate: number
  gap: [number, number]
}) {
  const box = rotatedBox(options.width, options.height, options.rotate)
  return {
    canvasW: Math.max(1, box.width + Math.max(0, options.gap[0])),
    canvasH: Math.max(1, box.height + Math.max(0, options.gap[1])),
  }
}
