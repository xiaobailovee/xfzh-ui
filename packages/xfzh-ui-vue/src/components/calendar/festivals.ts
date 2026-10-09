export type XfCalendarFestivalKind = 'public' | 'traditional' | 'solar-term' | 'memorial'

export interface XfCalendarExtraFestival {
  name: string
  /** MM-DD 为每年此日，YYYY-MM-DD 为指定的一天 */
  date: string
}

export interface XfFestivalMark {
  name: string
  kind: XfCalendarFestivalKind | 'extra'
}

export const XF_CALENDAR_FESTIVAL_KINDS: XfCalendarFestivalKind[] = ['public', 'traditional', 'solar-term', 'memorial']

const RANK: Record<XfFestivalMark['kind'], number> = {
  extra: 0,
  public: 1,
  traditional: 2,
  'solar-term': 3,
  memorial: 4,
}

/** 1900–2100 年农历大小月。下标 0 对应 1900 年。 */
const LUNAR_INFO = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2, 0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250,
  0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977, 0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570,
  0x052f2, 0x04970, 0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950, 0x0d4a0, 0x1d8a6,
  0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557, 0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573,
  0x052b0, 0x0a9a8, 0x0e950, 0x06aa0, 0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6, 0x095b0, 0x049b0, 0x0a974, 0x0a4b0,
  0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570, 0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x05ac0, 0x0ab60,
  0x096d5, 0x092e0, 0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5, 0x0a950, 0x0b4a0,
  0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930, 0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6,
  0x0a4e0, 0x0d260, 0x0ea65, 0x0d530, 0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0, 0x14b63, 0x09370, 0x049f8, 0x04970,
  0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0, 0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0,
  0x0a6d0, 0x055d4, 0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0, 0x0b273, 0x06930,
  0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160, 0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0,
  0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252, 0x0d520,
]

const TERM_INFO = [
  0, 21208, 42467, 63836, 85337, 107014, 128867, 150921, 173149, 195551, 218072, 240693, 263343, 285989, 308563, 331033, 353350,
  375494, 397447, 419210, 440795, 462224, 483532, 504758,
]

const TERM_NAMES = [
  '小寒',
  '大寒',
  '立春',
  '雨水',
  '惊蛰',
  '春分',
  '清明',
  '谷雨',
  '立夏',
  '小满',
  '芒种',
  '夏至',
  '小暑',
  '大暑',
  '立秋',
  '处暑',
  '白露',
  '秋分',
  '寒露',
  '霜降',
  '立冬',
  '小雪',
  '大雪',
  '冬至',
]

const SOLAR_FESTIVALS: Array<[string, string, XfCalendarFestivalKind]> = [
  ['01-01', '元旦', 'public'],
  ['02-14', '情人节', 'memorial'],
  ['03-08', '妇女节', 'memorial'],
  ['03-12', '植树节', 'memorial'],
  ['04-01', '愚人节', 'memorial'],
  ['05-01', '劳动节', 'public'],
  ['05-04', '青年节', 'memorial'],
  ['05-12', '护士节', 'memorial'],
  ['06-01', '儿童节', 'memorial'],
  ['07-01', '建党节', 'memorial'],
  ['08-01', '建军节', 'memorial'],
  ['09-10', '教师节', 'memorial'],
  ['09-18', '九一八', 'memorial'],
  ['10-01', '国庆节', 'public'],
  ['10-31', '万圣节', 'memorial'],
  ['12-13', '国家公祭日', 'memorial'],
  ['12-24', '平安夜', 'memorial'],
  ['12-25', '圣诞节', 'memorial'],
]

const LUNAR_FESTIVALS: Array<[number, number, string]> = [
  [1, 1, '春节'],
  [1, 15, '元宵节'],
  [2, 2, '龙抬头'],
  [5, 5, '端午节'],
  [7, 7, '七夕'],
  [7, 15, '中元节'],
  [8, 15, '中秋节'],
  [9, 9, '重阳节'],
  [10, 1, '寒衣节'],
  [10, 15, '下元节'],
  [12, 8, '腊八节'],
  [12, 23, '北方小年'],
  [12, 24, '南方小年'],
]

const yearCache = new Map<number, Map<string, XfFestivalMark[]>>()

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function stamp(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function leapMonth(year: number) {
  return LUNAR_INFO[year - 1900] & 0xf
}

function leapMonthDays(year: number) {
  if (!leapMonth(year)) return 0
  return LUNAR_INFO[year - 1900] & 0x10000 ? 30 : 29
}

function monthDays(year: number, month: number) {
  return LUNAR_INFO[year - 1900] & (0x10000 >> month) ? 30 : 29
}

function yearDays(year: number) {
  let sum = 348
  for (let mask = 0x8000; mask > 0x8; mask >>= 1) {
    if (LUNAR_INFO[year - 1900] & mask) sum += 1
  }
  return sum + leapMonthDays(year)
}

function solarToLunar(date: Date) {
  const yearNum = date.getFullYear()
  if (yearNum < 1901 || yearNum > 2100) return null
  let offset = Math.round((Date.UTC(yearNum, date.getMonth(), date.getDate()) - Date.UTC(1900, 0, 31)) / 86400000)
  let lunarYear = 1900
  let yearLength = 0
  for (; lunarYear < 2101 && offset > 0; lunarYear += 1) {
    yearLength = yearDays(lunarYear)
    offset -= yearLength
  }
  if (offset < 0) {
    offset += yearLength
    lunarYear -= 1
  }
  const leap = leapMonth(lunarYear)
  let leapHit = false
  let month = 1
  let length = 0
  for (; month < 13 && offset > 0; month += 1) {
    if (leap > 0 && month === leap + 1 && !leapHit) {
      month -= 1
      leapHit = true
      length = leapMonthDays(lunarYear)
    } else {
      length = monthDays(lunarYear, month)
    }
    if (leapHit && month === leap + 1) leapHit = false
    offset -= length
  }
  if (offset === 0 && leap > 0 && month === leap + 1) {
    if (leapHit) leapHit = false
    else {
      leapHit = true
      month -= 1
    }
  }
  if (offset < 0) {
    offset += length
    month -= 1
  }
  return { year: lunarYear, month, day: offset + 1, isLeap: leapHit }
}

function solarTermDate(year: number, index: number) {
  const utc = new Date(Date.UTC(1900, 0, 6, 2, 5) + 31556925974.7 * (year - 1900) + TERM_INFO[index] * 60000)
  return new Date(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate())
}

function nthWeekday(year: number, monthIndex: number, weekday: number, nth: number) {
  const first = new Date(year, monthIndex, 1)
  const offset = (weekday - first.getDay() + 7) % 7
  return new Date(year, monthIndex, 1 + offset + (nth - 1) * 7)
}

function marksOfYear(year: number) {
  const cached = yearCache.get(year)
  if (cached) return cached
  const map = new Map<string, XfFestivalMark[]>()
  const push = (date: Date, name: string, kind: XfCalendarFestivalKind) => {
    if (date.getFullYear() !== year) return
    const key = stamp(date)
    const list = map.get(key) ?? []
    list.push({ name, kind })
    map.set(key, list)
  }

  TERM_NAMES.forEach((name, index) => {
    push(solarTermDate(year, index), name, 'solar-term')
  })
  push(solarTermDate(year, 6), '清明', 'public')

  for (const [monthDay, name, kind] of SOLAR_FESTIVALS) {
    const [month, day] = monthDay.split('-').map(Number)
    push(new Date(year, month - 1, day), name, kind)
  }
  push(nthWeekday(year, 4, 0, 2), '母亲节', 'memorial')
  push(nthWeekday(year, 5, 0, 3), '父亲节', 'memorial')

  for (let cursor = new Date(year, 0, 1); cursor.getFullYear() === year; cursor.setDate(cursor.getDate() + 1)) {
    const lunar = solarToLunar(cursor)
    if (!lunar || lunar.isLeap) continue
    for (const [month, day, name] of LUNAR_FESTIVALS) {
      if (lunar.month === month && lunar.day === day) push(new Date(cursor), name, 'traditional')
    }
    if (lunar.month === 12 && lunar.day === monthDays(lunar.year, 12)) push(new Date(cursor), '除夕', 'traditional')
  }

  yearCache.set(year, map)
  return map
}

function extraOn(date: Date, extras?: XfCalendarExtraFestival[]) {
  if (!extras?.length) return null
  const monthDay = `${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
  const full = `${date.getFullYear()}-${monthDay}`
  return extras.find((item) => item.date === full || item.date === monthDay)?.name ?? null
}

export function resolveFestival(date: Date, kinds: XfCalendarFestivalKind[], extras?: XfCalendarExtraFestival[]) {
  const custom = extraOn(date, extras)
  if (custom) return { name: custom, kind: 'extra' as const }
  if (!kinds.length || date.getFullYear() < 1901 || date.getFullYear() > 2100) return null
  const marks = marksOfYear(date.getFullYear()).get(stamp(date)) ?? []
  const matched = marks.filter(
    (item): item is XfFestivalMark & { kind: XfCalendarFestivalKind } =>
      item.kind !== 'extra' && kinds.includes(item.kind),
  )
  matched.sort((a, b) => RANK[a.kind] - RANK[b.kind])
  return matched[0] ?? null
}
