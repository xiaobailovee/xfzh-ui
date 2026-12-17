export type XfStatisticValue = number | string

export interface XfStatisticProps {
  title?: string
  value?: XfStatisticValue
  precision?: number
  prefix?: string
  suffix?: string
  groupSeparator?: string
  decimalSeparator?: string
  valueStyle?: Record<string, string>
  loading?: boolean
  /** 趋势方向，显示箭头与语义色 */
  trend?: 'up' | 'down' | 'flat'
  /** 趋势附加文案，如 “较上周” */
  trendText?: string
}

export interface XfCountdownProps {
  title?: string
  value?: number | Date | string
  format?: string
  prefix?: string
  suffix?: string
  valueStyle?: Record<string, string>
}

export function toFiniteNumber(value: XfStatisticValue | undefined) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : Number.NaN
  if (value == null || value === '') return Number.NaN
  const numeric = Number(String(value).replace(/,/g, ''))
  return Number.isFinite(numeric) ? numeric : Number.NaN
}

export function formatGrouped(intPart: string, separator: string) {
  if (!separator) return intPart
  const sign = intPart.startsWith('-') ? '-' : ''
  const digits = sign ? intPart.slice(1) : intPart
  return sign + digits.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
}

export function formatStatisticValue(
  value: XfStatisticValue | undefined,
  options: { precision?: number; groupSeparator?: string; decimalSeparator?: string } = {},
) {
  const numeric = toFiniteNumber(value)
  if (!Number.isFinite(numeric)) return value == null ? '' : String(value)
  const groupSeparator = options.groupSeparator ?? ','
  const decimalSeparator = options.decimalSeparator ?? '.'
  const precision = options.precision
  const fixed = precision != null ? numeric.toFixed(Math.max(0, precision)) : String(numeric)
  const [intPart, fraction] = fixed.split('.')
  const grouped = formatGrouped(intPart ?? '0', groupSeparator)
  return fraction != null ? `${grouped}${decimalSeparator}${fraction}` : grouped
}

export function toTimestamp(value: number | Date | string | undefined) {
  if (value == null) return Number.NaN
  if (value instanceof Date) return value.getTime()
  if (typeof value === 'number') return value
  const parsed = Date.parse(value)
  return Number.isFinite(parsed) ? parsed : Number.NaN
}

export function padTime(value: number) {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0')
}

export function formatCountdown(remain: number, format = 'HH:mm:ss') {
  const total = Math.max(0, Math.floor(remain / 1000))
  const days = Math.floor(total / 86400)
  const hours = Math.floor((total % 86400) / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  const totalHours = Math.floor(total / 3600)
  const totalMinutes = Math.floor(total / 60)
  return format
    .replace(/DD/g, padTime(days))
    .replace(/HH/g, padTime(format.includes('DD') || format.includes('D') ? hours : totalHours))
    .replace(/mm/g, padTime(format.includes('H') ? minutes : totalMinutes))
    .replace(/ss/g, padTime(seconds))
    .replace(/D/g, String(days))
    .replace(/H/g, String(format.includes('D') ? hours : totalHours))
    .replace(/m/g, String(format.includes('H') ? minutes : totalMinutes))
    .replace(/s/g, String(seconds))
}

export function easeOutCubic(progress: number) {
  return 1 - (1 - progress) ** 3
}
