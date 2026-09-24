export type XfCalendarHolidayType = 'rest' | 'work'

export interface XfCalendarHoliday {
  date: string
  type: XfCalendarHolidayType
}

const DATE = /^(\d{4})-(\d{2})-(\d{2})$/

export function isCalendarHoliday(item: unknown): item is XfCalendarHoliday {
  if (!item || typeof item !== 'object') return false
  const date = (item as { date?: unknown }).date
  const type = (item as { type?: unknown }).type
  if (typeof date !== 'string' || (type !== 'rest' && type !== 'work')) return false
  const matched = DATE.exec(date)
  if (!matched) return false
  const year = Number(matched[1])
  const month = Number(matched[2])
  const day = Number(matched[3])
  const check = new Date(year, month - 1, day)
  return check.getFullYear() === year && check.getMonth() === month - 1 && check.getDate() === day
}

export function parseHolidays(input: string | unknown): XfCalendarHoliday[] {
  let data: unknown = input
  if (typeof input === 'string') {
    try {
      data = JSON.parse(input)
    } catch {
      throw new Error('文件不是合法的 JSON')
    }
  }
  if (!Array.isArray(data)) throw new Error('放假安排需要是数组')
  const map = new Map<string, XfCalendarHoliday>()
  for (const item of data) {
    if (!isCalendarHoliday(item)) continue
    map.set(item.date, { date: item.date, type: item.type })
  }
  return [...map.values()]
}
