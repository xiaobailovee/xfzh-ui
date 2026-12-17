export type XfLogLevel = 'error' | 'warn' | 'info' | 'debug' | 'trace' | 'other'

export interface XfLogEntry {
  level?: string
  time?: string
  message: string
}

export interface XfParsedLogLine {
  raw: string
  level: XfLogLevel
  time: string
  message: string
}

export interface XfLogViewerProps {
  /** 日志内容：字符串、字符串数组或结构化条目 */
  logs?: string | string[] | XfLogEntry[]
  /** 标题 */
  title?: string
  /** 可视高度，默认 320px */
  height?: number | string
  /** 显示工具栏 */
  showToolbar?: boolean
  /** 显示行号 */
  showLineNumbers?: boolean
  /** 长行自动换行（换行模式关闭虚拟滚动） */
  wrap?: boolean
  /** 关键字过滤（支持 v-model:keyword） */
  keyword?: string
  /** 级别过滤（支持 v-model:level） */
  level?: XfLogLevel | 'all'
  /** 初始是否自动跟随最新日志 */
  autoScroll?: boolean
  /** 行高，默认 22px */
  rowHeight?: number
  /** 非虚拟模式下最多渲染的行数，默认 2000 */
  maxLines?: number
  /** 显示复制按钮，默认 true */
  copyable?: boolean
}

const ERROR_RE = /\b(?:ERROR|ERR|FATAL|CRITICAL|FAILED|FAIL|PANIC|EXCEPTION)\b/i
const WARN_RE = /\b(?:WARN|WARNING)\b/i
const INFO_RE = /\b(?:INFO|NOTICE)\b/i
const DEBUG_RE = /\b(?:DEBUG|VERBOSE)\b/i
const TRACE_RE = /\b(?:TRACE)\b/i

export const LOG_LEVELS: XfLogLevel[] = ['error', 'warn', 'info', 'debug', 'trace', 'other']

export const LOG_LEVEL_LABELS: Record<XfLogLevel, string> = {
  error: '错误',
  warn: '警告',
  info: '信息',
  debug: '调试',
  trace: '追踪',
  other: '其他',
}

export function detectLogLevel(text: string): XfLogLevel {
  if (ERROR_RE.test(text)) return 'error'
  if (WARN_RE.test(text)) return 'warn'
  if (INFO_RE.test(text)) return 'info'
  if (DEBUG_RE.test(text)) return 'debug'
  if (TRACE_RE.test(text)) return 'trace'
  return 'other'
}

export function normalizeLogLevel(level: string | undefined): XfLogLevel {
  const raw = (level ?? '').trim().toLowerCase()
  if (!raw) return 'other'
  if (raw === 'err' || raw === 'fatal' || raw === 'critical' || raw === 'fail' || raw === 'panic') return 'error'
  if (raw === 'warning') return 'warn'
  if (raw === 'notice') return 'info'
  if (raw === 'verbose') return 'debug'
  if (LOG_LEVELS.includes(raw as XfLogLevel)) return raw as XfLogLevel
  return 'other'
}

const TIME_RE =
  /^\s*\[?(\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:[.,]\d{1,6})?(?:Z|[+-]\d{2}:?\d{2})?|\d{2}:\d{2}:\d{2}(?:[.,]\d{1,6})?)\]?/

export function parseLogLine(raw: string): XfParsedLogLine {
  const line = raw.replace(/\r$/, '')
  const timeMatch = TIME_RE.exec(line)
  const time = timeMatch ? timeMatch[1] : ''
  const level = detectLogLevel(line)
  return {
    raw: line,
    level,
    time,
    message: time ? line.slice(timeMatch![0].length).replace(/^\s+/, '') : line,
  }
}

export function normalizeLogs(logs: string | string[] | XfLogEntry[] | undefined): XfParsedLogLine[] {
  if (logs == null) return []
  const list: Array<string | XfLogEntry> = Array.isArray(logs)
    ? logs
    : String(logs).split('\n')
  return list.map((item) => {
    if (typeof item === 'string') return parseLogLine(item)
    const message = item.message ?? ''
    const time = (item.time ?? '').trim()
    return {
      raw: time ? `${time} ${message}` : message,
      time,
      level: item.level ? normalizeLogLevel(item.level) : detectLogLevel(message),
      message,
    }
  })
}

export function filterLogs(
  lines: XfParsedLogLine[],
  options: { level?: XfLogLevel | 'all'; keyword?: string },
): XfParsedLogLine[] {
  const level = options.level && options.level !== 'all' ? options.level : null
  const keyword = (options.keyword ?? '').trim().toLowerCase()
  return lines.filter((line) => {
    if (level && line.level !== level) return false
    if (keyword && !line.raw.toLowerCase().includes(keyword)) return false
    return true
  })
}

export function toCssHeight(value: number | string | undefined, fallback = 320): string {
  if (value == null || value === '') return `${fallback}px`
  return typeof value === 'number' ? `${value}px` : String(value)
}

export function levelClass(level: XfLogLevel): string {
  return `is-${level}`
}
