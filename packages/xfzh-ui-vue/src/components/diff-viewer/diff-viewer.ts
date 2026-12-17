export type XfDiffMode = 'line' | 'word'

export interface XfDiffRow {
  type: 'equal' | 'add' | 'remove'
  oldLine: number | null
  newLine: number | null
  oldText: string
  newText: string
}

export type XfDiffSegment = { type: 'equal' | 'add' | 'remove'; text: string }

export interface XfDiffViewerProps {
  /** 旧内容 */
  oldText?: string
  /** 新内容 */
  newText?: string
  /** 对比模式：按行或按字符片段 */
  mode?: XfDiffMode
  /** 行级对比时，是否在修改行内再高亮词级差异 */
  inlineDiff?: boolean
  /** 语言标识，用于语法着色（按行对比时生效） */
  language?: string
  /** 上下文行数，0 表示全部显示 */
  context?: number
  /** 只显示差异，隐藏未变化的行 */
  onlyChanges?: boolean
  /** 显示行号，默认 true */
  showLineNumbers?: boolean
  /** 标题 */
  title?: string
  /** 最大高度 */
  maxHeight?: number | string
  /** 旧/新文件标签 */
  labels?: [string, string]
  /** 忽略首尾空白差异 */
  ignoreWhitespace?: boolean
  /** 忽略大小写 */
  ignoreCase?: boolean
}

/** 计算两个字符串数组的最长公共子序列，返回逐行差异 */
export function diffLines(
  oldLines: string[],
  newLines: string[],
  equals: (a: string, b: string) => boolean = (a, b) => a === b,
): XfDiffRow[] {
  const n = oldLines.length
  const m = newLines.length
  // 经典 LCS 动态规划；对超大文本（>2000 行）退化为前缀/后缀裁剪
  if (n * m > 4_000_000) return diffLinesFallback(oldLines, newLines, equals)

  const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1))
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = equals(oldLines[i], newLines[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }

  const rows: XfDiffRow[] = []
  let i = 0
  let j = 0
  let oldNo = 1
  let newNo = 1
  while (i < n && j < m) {
    if (equals(oldLines[i], newLines[j])) {
      rows.push({ type: 'equal', oldLine: oldNo++, newLine: newNo++, oldText: oldLines[i], newText: newLines[j] })
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rows.push({ type: 'remove', oldLine: oldNo++, newLine: null, oldText: oldLines[i], newText: '' })
      i++
    } else {
      rows.push({ type: 'add', oldLine: null, newLine: newNo++, oldText: '', newText: newLines[j] })
      j++
    }
  }
  while (i < n) rows.push({ type: 'remove', oldLine: oldNo++, newLine: null, oldText: oldLines[i++], newText: '' })
  while (j < m) rows.push({ type: 'add', oldLine: null, newLine: newNo++, oldText: '', newText: newLines[j++] })
  return rows
}

function diffLinesFallback(
  oldLines: string[],
  newLines: string[],
  equals: (a: string, b: string) => boolean,
): XfDiffRow[] {
  const rows: XfDiffRow[] = []
  let start = 0
  while (start < oldLines.length && start < newLines.length && equals(oldLines[start], newLines[start])) {
    rows.push({ type: 'equal', oldLine: start + 1, newLine: start + 1, oldText: oldLines[start], newText: newLines[start] })
    start++
  }
  let oldEnd = oldLines.length
  let newEnd = newLines.length
  const tail: XfDiffRow[] = []
  while (oldEnd > start && newEnd > start && equals(oldLines[oldEnd - 1], newLines[newEnd - 1])) {
    oldEnd--
    newEnd--
    tail.unshift({ type: 'equal', oldLine: oldEnd + 1, newLine: newEnd + 1, oldText: oldLines[oldEnd], newText: newLines[newEnd] })
  }
  for (let i = start; i < oldEnd; i++) {
    rows.push({ type: 'remove', oldLine: i + 1, newLine: null, oldText: oldLines[i], newText: '' })
  }
  for (let j = start; j < newEnd; j++) {
    rows.push({ type: 'add', oldLine: null, newLine: j + 1, oldText: '', newText: newLines[j] })
  }
  return [...rows, ...tail]
}

/** 对两段文本做词级/字符级差异分段（英文按词、中文按字） */
export function diffWords(oldText: string, newText: string): { oldSegments: XfDiffSegment[]; newSegments: XfDiffSegment[] } {
  const tokenize = (text: string) => text.match(/[\u4e00-\u9fff]|[A-Za-z0-9_]+|\s+|[^\s]/g) ?? []
  const a = tokenize(oldText)
  const b = tokenize(newText)
  const n = a.length
  const m = b.length
  if (n * m > 250_000) {
    return {
      oldSegments: [{ type: 'remove', text: oldText }],
      newSegments: [{ type: 'add', text: newText }],
    }
  }
  const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1))
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const oldSegments: XfDiffSegment[] = []
  const newSegments: XfDiffSegment[] = []
  const push = (list: XfDiffSegment[], type: XfDiffSegment['type'], text: string) => {
    const last = list[list.length - 1]
    if (last && last.type === type) last.text += text
    else list.push({ type, text })
  }
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      push(oldSegments, 'equal', a[i])
      push(newSegments, 'equal', b[j])
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      push(oldSegments, 'remove', a[i])
      i++
    } else {
      push(newSegments, 'add', b[j])
      j++
    }
  }
  while (i < n) push(oldSegments, 'remove', a[i++])
  while (j < m) push(newSegments, 'add', b[j++])
  return { oldSegments, newSegments }
}

/** 统计新增与删除行数 */
export function diffStats(rows: XfDiffRow[]): { additions: number; deletions: number } {
  let additions = 0
  let deletions = 0
  for (const row of rows) {
    if (row.type === 'add') additions++
    else if (row.type === 'remove') deletions++
  }
  return { additions, deletions }
}

/** 折叠未变化的上下文行，返回可见行和折叠占位 */
export type XfDiffChunk =
  | { type: 'row'; row: XfDiffRow; index: number }
  | { type: 'gap'; count: number; from: number; to: number }

export function collapseContext(rows: XfDiffRow[], context: number): XfDiffChunk[] {
  if (context < 0 || rows.length === 0) return rows.map((row, index) => ({ type: 'row', row, index }))
  const keep = new Set<number>()
  rows.forEach((row, index) => {
    if (row.type === 'equal') return
    for (let i = Math.max(0, index - context); i <= Math.min(rows.length - 1, index + context); i++) keep.add(i)
  })
  const out: XfDiffChunk[] = []
  let gapStart = 0
  let inGap = false
  rows.forEach((row, index) => {
    if (keep.has(index)) {
      if (inGap) {
        out.push({ type: 'gap', count: index - gapStart, from: gapStart, to: index - 1 })
        inGap = false
      }
      out.push({ type: 'row', row, index })
    } else if (!inGap) {
      inGap = true
      gapStart = index
    }
  })
  if (inGap) out.push({ type: 'gap', count: rows.length - gapStart, from: gapStart, to: rows.length - 1 })
  return out
}

export function normalizeDiffInput(text: string | undefined): string[] {
  const value = (text ?? '').replace(/\r\n?/g, '\n')
  if (value === '') return []
  const lines = value.split('\n')
  return lines
}
