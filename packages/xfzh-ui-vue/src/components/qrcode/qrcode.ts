export type XfQrcodeLevel = 'L' | 'M' | 'Q' | 'H'
export type XfQrcodeStatus = 'active' | 'expired' | 'loading' | 'scanned'
export type XfQrcodeDot = 'square' | 'rounded' | 'dot'
export type XfQrcodeAnchor = 'square' | 'rounded' | 'leaf'

export interface XfQrcodeProps {
  value?: string
  size?: number
  color?: string
  background?: string
  level?: XfQrcodeLevel
  margin?: number
  dot?: XfQrcodeDot
  anchor?: XfQrcodeAnchor
  icon?: string
  iconSize?: number
  bordered?: boolean
  status?: XfQrcodeStatus
  statusText?: string
}

export const STATUS_TEXT: Record<XfQrcodeStatus, string> = {
  active: '',
  expired: '已过期',
  loading: '加载中',
  scanned: '已扫描',
}

export function toCssColor(value: string | undefined, fallback: string) {
  return value && value.trim() ? value : fallback
}

export function downloadBlob(href: string, name: string) {
  if (typeof document === 'undefined') return
  const link = document.createElement('a')
  link.href = href
  link.download = name
  document.body.appendChild(link)
  link.click()
  link.remove()
}

/** 用浏览器原生 BarcodeDetector 不可用；编码走轻量矩阵 API，测试中可注入。 */
export interface XfQrEncoder {
  encode(value: string, level: XfQrcodeLevel): { size: number; get: (row: number, col: number) => boolean }
}
