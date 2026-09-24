export type XfPickerType =
  | 'date'
  | 'dates'
  | 'week'
  | 'month'
  | 'months'
  | 'quarter'
  | 'year'
  | 'datetime'
  | 'daterange'
  | 'monthrange'
  | 'quarterrange'
  | 'yearrange'
  | 'datetimerange'

export type XfDateInput = Date | string | number | null | undefined

export type XfDatePanel = 'day' | 'month' | 'year' | 'quarter'

const TOKENS = ['YYYY', 'MM', 'DD', 'HH', 'hh', 'mm', 'ss', 'ww', 'A', 'Q'] as const

export function cloneDate(date: Date) {
  return new Date(date.getTime())
}

export function startOfDay(date: Date) {
  const next = cloneDate(date)
  next.setHours(0, 0, 0, 0)
  return next
}

export function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function addDays(date: Date, amount: number) {
  const next = cloneDate(date)
  next.setDate(next.getDate() + amount)
  return next
}

export function addMonths(date: Date, amount: number) {
  const next = cloneDate(date)
  const day = next.getDate()
  next.setDate(1)
  next.setMonth(next.getMonth() + amount)
  const last = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate()
  next.setDate(Math.min(day, last))
  return next
}

export function addYears(date: Date, amount: number) {
  return addMonths(date, amount * 12)
}

export function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

export function isSameMonth(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

export function startOfWeek(date: Date, firstDay: number) {
  const start = startOfDay(date)
  const offset = (start.getDay() - firstDay + 7) % 7
  return addDays(start, -offset)
}

export function isoWeek(date: Date) {
  const thursday = addDays(startOfDay(date), 3 - ((date.getDay() + 6) % 7))
  const week1 = new Date(thursday.getFullYear(), 0, 4)
  const week1Thursday = addDays(startOfDay(week1), 3 - ((week1.getDay() + 6) % 7))
  const week = 1 + Math.round((thursday.getTime() - week1Thursday.getTime()) / 86400000 / 7)
  return { year: thursday.getFullYear(), week }
}

export function dateFromIsoWeek(year: number, week: number) {
  const week1 = new Date(year, 0, 4)
  return addDays(startOfWeek(week1, 1), (week - 1) * 7)
}

export function quarterOf(date: Date) {
  return Math.floor(date.getMonth() / 3) + 1
}

export function startOfQuarter(year: number, quarter: number) {
  return new Date(year, (quarter - 1) * 3, 1)
}

export function buildMonthGrid(view: Date, firstDay: number) {
  const start = startOfMonth(view)
  const offset = (start.getDay() - firstDay + 7) % 7
  const gridStart = addDays(start, -offset)
  return Array.from({ length: 42 }, (_, index) => addDays(gridStart, index))
}

export function yearPage(anchor: number) {
  const start = anchor - (((anchor % 12) + 12) % 12)
  return Array.from({ length: 12 }, (_, index) => start + index)
}

export function isRangeType(type: XfPickerType) {
  return type.endsWith('range')
}

export function isMultipleType(type: XfPickerType) {
  return type === 'dates' || type === 'months'
}

export function initialPanel(type: XfPickerType): XfDatePanel {
  if (type === 'year' || type === 'yearrange') return 'year'
  if (type === 'month' || type === 'months' || type === 'monthrange') return 'month'
  if (type === 'quarter' || type === 'quarterrange') return 'quarter'
  return 'day'
}

export function withTimeType(type: XfPickerType, showTime = false) {
  return type === 'datetime' || type === 'datetimerange' || (showTime && (type === 'date' || type === 'daterange'))
}

export function defaultFormat(type: XfPickerType) {
  switch (type) {
    case 'week':
      return 'YYYY-ww周'
    case 'month':
    case 'months':
    case 'monthrange':
      return 'YYYY-MM'
    case 'quarter':
    case 'quarterrange':
      return 'YYYY-[Q]Q'
    case 'year':
    case 'yearrange':
      return 'YYYY'
    case 'datetime':
    case 'datetimerange':
      return 'YYYY-MM-DD HH:mm:ss'
    default:
      return 'YYYY-MM-DD'
  }
}

export function padNumber(value: number) {
  return String(value).padStart(2, '0')
}

export function rangeSteps(from: number, to: number, step: number) {
  const safe = Math.max(1, step || 1)
  const list: number[] = []
  for (let value = from; value <= to; value += safe) list.push(value)
  return list
}

export function timeFields(format: string) {
  return {
    hour: /H|h/.test(format),
    minute: /m/.test(format),
    second: /s/.test(format),
    meridiem: format.includes('A'),
  }
}

function tokenValue(date: Date, token: string, weekYear: boolean) {
  const hour = date.getHours()
  switch (token) {
    case 'YYYY':
      return String(weekYear ? isoWeek(date).year : date.getFullYear())
    case 'MM':
      return padNumber(date.getMonth() + 1)
    case 'DD':
      return padNumber(date.getDate())
    case 'HH':
      return padNumber(hour)
    case 'hh':
      return padNumber(hour % 12 || 12)
    case 'mm':
      return padNumber(date.getMinutes())
    case 'ss':
      return padNumber(date.getSeconds())
    case 'ww':
      return padNumber(isoWeek(date).week)
    case 'Q':
      return String(quarterOf(date))
    case 'A':
      return hour < 12 ? '上午' : '下午'
    default:
      return token
  }
}

export function formatDate(date: Date, pattern: string) {
  const weekYear = pattern.includes('ww')
  let out = ''
  for (let index = 0; index < pattern.length; index += 1) {
    if (pattern[index] === '[') {
      const end = pattern.indexOf(']', index)
      if (end > index) {
        out += pattern.slice(index + 1, end)
        index = end
        continue
      }
    }
    const token = TOKENS.find((item) => pattern.startsWith(item, index))
    if (token) {
      out += tokenValue(date, token, weekYear)
      index += token.length - 1
      continue
    }
    out += pattern[index]
  }
  return out
}

export function parseDate(input: string, pattern: string): Date | null {
  const text = input.trim()
  if (!text) return null
  let cursor = 0
  let year = 1970
  let month = 0
  let day = 1
  let hour = 0
  let minute = 0
  let second = 0
  let hour12: number | null = null
  let meridiem: 'am' | 'pm' | null = null
  let week: number | null = null
  let quarter: number | null = null

  for (let index = 0; index < pattern.length; ) {
    if (pattern[index] === '[') {
      const end = pattern.indexOf(']', index)
      if (end < 0) return null
      const literal = pattern.slice(index + 1, end)
      if (!text.startsWith(literal, cursor)) return null
      cursor += literal.length
      index = end + 1
      continue
    }
    const token = TOKENS.find((item) => pattern.startsWith(item, index))
    if (token === 'A') {
      if (text.startsWith('上午', cursor) || text.startsWith('AM', cursor) || text.startsWith('am', cursor)) {
        meridiem = 'am'
        cursor += 2
      } else if (text.startsWith('下午', cursor) || text.startsWith('PM', cursor) || text.startsWith('pm', cursor)) {
        meridiem = 'pm'
        cursor += 2
      } else return null
      index += 1
      continue
    }
    if (token === 'YYYY') {
      const slice = text.slice(cursor, cursor + 4)
      if (!/^\d{4}$/.test(slice)) return null
      year = Number(slice)
      cursor += 4
      index += 4
      continue
    }
    if (token === 'Q') {
      const char = text[cursor]
      if (!char || !/[1-4]/.test(char)) return null
      quarter = Number(char)
      cursor += 1
      index += 1
      continue
    }
    if (token) {
      const slice = text.slice(cursor, cursor + 2)
      if (!/^\d{2}$/.test(slice)) return null
      const value = Number(slice)
      if (token === 'MM') month = value - 1
      else if (token === 'DD') day = value
      else if (token === 'HH') hour = value
      else if (token === 'hh') hour12 = value
      else if (token === 'mm') minute = value
      else if (token === 'ss') second = value
      else if (token === 'ww') week = value
      cursor += 2
      index += 2
      continue
    }
    if (text[cursor] !== pattern[index]) return null
    cursor += 1
    index += 1
  }
  if (cursor !== text.length) return null
  if (hour12 != null) {
    if (hour12 < 1 || hour12 > 12) return null
    hour = hour12 % 12
    if (meridiem === 'pm') hour += 12
  }
  if (week != null) {
    if (week < 1 || week > 53) return null
    return dateFromIsoWeek(year, week)
  }
  if (quarter != null) {
    month = (quarter - 1) * 3
    day = 1
  }
  const date = new Date(year, month, day, hour, minute, second)
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null
  return date
}

export function coerceDate(value: XfDateInput, format?: string) {
  if (value == null || value === '') return null
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : cloneDate(value)
  if (typeof value === 'number') {
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
  }
  if (format) {
    const parsed = parseDate(value, format)
    if (parsed) return parsed
  }
  const native = new Date(value)
  return Number.isNaN(native.getTime()) ? null : native
}

export function applyTime(date: Date, time: Date) {
  const next = cloneDate(date)
  next.setHours(time.getHours(), time.getMinutes(), time.getSeconds(), 0)
  return next
}

export function compareUnit(date: Date, unit: 'day' | 'month' | 'year' | 'quarter') {
  if (unit === 'year') return date.getFullYear()
  if (unit === 'month') return date.getFullYear() * 12 + date.getMonth()
  if (unit === 'quarter') return date.getFullYear() * 4 + Math.floor(date.getMonth() / 3)
  return startOfDay(date).getTime()
}

export function eachDay(start: Date, end: Date) {
  const dates: Date[] = []
  const last = startOfDay(end).getTime()
  for (let cursor = startOfDay(start); cursor.getTime() <= last; cursor = addDays(cursor, 1)) {
    dates.push(cursor)
    if (dates.length > 4000) break
  }
  return dates
}
