export interface XfHeatmapCell {
  date: string
  value: number
}

export type XfHeatmapData = XfHeatmapCell[] | Record<string, number>

export interface XfHeatmapDay {
  date: string
  value: number
  level: number
  inRange: boolean
}

export interface XfHeatmapWeek {
  days: Array<XfHeatmapDay | null>
  month: number | null
}

export interface XfCalendarHeatmapProps {
  /** 数据：[{ date: 'YYYY-MM-DD', value }] 或 { 'YYYY-MM-DD': value } */
  data?: XfHeatmapData
  /** 结束日期，默认今天 */
  end?: string | Date
  /** 显示周数，默认 26 */
  weeks?: number
  /** 格子边长，默认 12 */
  cellSize?: number
  /** 格子间距，默认 3 */
  gap?: number
  /** 分级阈值，默认按最大值四等分 */
  levels?: number[]
  /** 色阶，从浅到深 5 档 */
  colors?: string[]
  /** 周起始日：0 周日，1 周一，默认 1 */
  weekStart?: 0 | 1
  /** 显示星期标签，默认 true */
  showWeekdays?: boolean
  /** 显示月份标签，默认 true */
  showMonths?: boolean
  /** 显示图例，默认 true */
  showLegend?: boolean
  /** 图例说明文案 */
  legendLabels?: [string, string]
  /** 空数据的占位文案 */
  tooltipUnit?: string
  /** 单元格圆角，默认 3 */
  radius?: number
}

export function parseHeatmapData(data: XfHeatmapData | undefined): Map<string, number> {
  const map = new Map<string, number>()
  if (!data) return map
  if (Array.isArray(data)) {
    for (const item of data) {
      if (!item || !item.date) continue
      const value = Number(item.value)
      map.set(item.date.slice(0, 10), Number.isFinite(value) ? value : 0)
    }
    return map
  }
  for (const [date, raw] of Object.entries(data)) {
    const value = Number(raw)
    map.set(date.slice(0, 10), Number.isFinite(value) ? value : 0)
  }
  return map
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function addDays(date: Date, amount: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return next
}

/** 将输入解析为本地日期的零点，避免字符串被按 UTC 解析导致偏移 */
export function parseDateInput(value: string | Date | undefined): Date {
  if (value instanceof Date) return startOfDay(value)
  if (typeof value === 'string') {
    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(value)
    if (match) return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    const parsed = new Date(value)
    if (!Number.isNaN(parsed.getTime())) return startOfDay(parsed)
  }
  return startOfDay(new Date())
}

export function computeLevel(value: number, thresholds: number[]): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  let level = 1
  for (let i = 0; i < thresholds.length; i++) {
    if (value >= thresholds[i]) level = i + 1
  }
  return Math.min(4, level)
}

export function defaultThresholds(values: number[]): number[] {
  const max = Math.max(0, ...values)
  if (max <= 0) return [1, 2, 3, 4]
  return [max * 0.25, max * 0.5, max * 0.75, max].map((n) => Math.max(1, Math.round(n * 100) / 100))
}

/** 构建按周排列的网格：每列一周，行是星期 */
export function buildHeatmapGrid(
  data: Map<string, number>,
  options: { end: Date; weeks: number; weekStart: 0 | 1; thresholds: number[] },
): XfHeatmapWeek[] {
  const { end, weekStart, thresholds } = options
  const weeks = Math.max(1, Math.floor(options.weeks))
  const endDay = startOfDay(end)
  const endOffset = (endDay.getDay() - weekStart + 7) % 7
  const lastMonday = addDays(endDay, -endOffset)
  const firstDay = addDays(lastMonday, -(weeks - 1) * 7)

  const out: XfHeatmapWeek[] = []
  let previousMonth: number | null = null
  for (let w = 0; w < weeks; w++) {
    const days: Array<XfHeatmapDay | null> = []
    let month: number | null = null
    for (let d = 0; d < 7; d++) {
      const date = addDays(firstDay, w * 7 + d)
      const key = formatDateKey(date)
      const inRange = date.getTime() <= endDay.getTime()
      if (inRange && month === null && date.getDate() <= 7) month = date.getMonth() + 1
      if (!inRange) {
        days.push(null)
        continue
      }
      const value = data.get(key) ?? 0
      days.push({ date: key, value, level: computeLevel(value, thresholds), inRange })
    }
    if (month === null && w === 0) month = firstDay.getMonth() + 1
    if (month !== null && month === previousMonth) month = null
    if (month !== null) previousMonth = month
    out.push({ days, month })
  }
  return out
}

export function weekdayLabels(weekStart: 0 | 1): string[] {
  const base = weekStart === 1 ? ['一', '二', '三', '四', '五', '六', '日'] : ['日', '一', '二', '三', '四', '五', '六']
  return base
}

export const DEFAULT_HEATMAP_COLORS = [
  'var(--xf-color-bg-muted)',
  'color-mix(in srgb, var(--xf-color-primary) 22%, var(--xf-color-bg-elevated))',
  'color-mix(in srgb, var(--xf-color-primary) 44%, var(--xf-color-bg-elevated))',
  'color-mix(in srgb, var(--xf-color-primary) 68%, var(--xf-color-bg-elevated))',
  'var(--xf-color-primary)',
]
