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
  fontSize: 16,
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

export function tileMetrics(options: {
  width: number
  height: number
  rotate: number
  gap: [number, number]
}) {
  const rad = (Math.abs(options.rotate) * Math.PI) / 180
  const extra = Math.abs(options.width * Math.sin(rad)) + Math.abs(options.height * Math.cos(rad))
  const canvasW = Math.ceil(options.width + extra / 2 + options.gap[0])
  const canvasH = Math.ceil(options.height + extra / 2 + options.gap[1])
  return { canvasW: Math.max(1, canvasW), canvasH: Math.max(1, canvasH) }
}
