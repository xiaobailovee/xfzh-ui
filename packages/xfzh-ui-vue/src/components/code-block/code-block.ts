export type XfCodeTokenType =
  | 'plain'
  | 'keyword'
  | 'string'
  | 'number'
  | 'comment'
  | 'tag'
  | 'attr'
  | 'function'
  | 'property'
  | 'punctuation'
  | 'operator'

export interface XfCodeToken {
  text: string
  type: XfCodeTokenType
}

export type XfCodeLine = XfCodeToken[]

export interface XfCodeBlockProps {
  /** 代码内容 */
  code?: string
  /** 语言标识，用于着色与角标 */
  language?: string
  /** 标题或文件名 */
  title?: string
  /** 显示行号 */
  showLineNumbers?: boolean
  /** 起始行号 */
  startLine?: number
  /** 自动换行 */
  wrap?: boolean
  /** 最大高度，超出滚动 */
  maxHeight?: number | string
  /** 显示复制按钮 */
  copyable?: boolean
  /** 可折叠，超过 collapseLines 行时收起 */
  collapsible?: boolean
  /** 默认折叠 */
  defaultCollapsed?: boolean
  /** 折叠时显示的行数 */
  collapseLines?: number
  /** 是否启用语法着色 */
  highlight?: boolean
}

export type XfCodeLanguage = 'js' | 'html' | 'css' | 'json' | 'bash' | 'python' | 'plain'

export interface XfCodeLanguageOption {
  /** 规范语言标识，同时作为角标文本 */
  label: string
  /** 可传入的语言别名 */
  aliases: string[]
  /** 是否支持语法着色 */
  highlight: boolean
}

/** 支持的语言，按规范标识列出，角标统一小写显示 */
export const CODE_LANGUAGES: XfCodeLanguageOption[] = [
  { label: 'javascript', aliases: ['js', 'mjs', 'cjs'], highlight: true },
  { label: 'typescript', aliases: ['ts'], highlight: true },
  { label: 'jsx', aliases: [], highlight: true },
  { label: 'tsx', aliases: [], highlight: true },
  { label: 'vue', aliases: [], highlight: true },
  { label: 'html', aliases: [], highlight: true },
  { label: 'xml', aliases: ['svg'], highlight: true },
  { label: 'css', aliases: [], highlight: true },
  { label: 'scss', aliases: ['sass'], highlight: true },
  { label: 'less', aliases: [], highlight: true },
  { label: 'json', aliases: [], highlight: true },
  { label: 'bash', aliases: [], highlight: true },
  { label: 'shell', aliases: ['sh', 'zsh', 'console'], highlight: true },
  { label: 'python', aliases: ['py'], highlight: true },
  { label: 'markdown', aliases: ['md'], highlight: false },
  { label: 'text', aliases: ['plain'], highlight: false },
]

const LANGUAGE_ALIASES = new Map<string, XfCodeLanguageOption>()
for (const option of CODE_LANGUAGES) {
  LANGUAGE_ALIASES.set(option.label, option)
  for (const alias of option.aliases) LANGUAGE_ALIASES.set(alias, option)
}

export function normalizeLanguage(language: string | undefined): XfCodeLanguage {
  const raw = (language ?? '').trim().toLowerCase()
  if (['js', 'javascript', 'mjs', 'cjs', 'jsx', 'ts', 'typescript', 'tsx', 'vue'].includes(raw)) return 'js'
  if (['html', 'xml', 'svg', 'vue-html'].includes(raw)) return 'html'
  if (['css', 'scss', 'less', 'sass'].includes(raw)) return 'css'
  if (raw === 'json') return 'json'
  if (['bash', 'sh', 'shell', 'zsh', 'console'].includes(raw)) return 'bash'
  if (['py', 'python'].includes(raw)) return 'python'
  return 'plain'
}

export function languageLabel(language: string | undefined): string {
  const raw = (language ?? '').trim().toLowerCase()
  if (!raw) return 'text'
  return LANGUAGE_ALIASES.get(raw)?.label ?? raw
}

/** 已知语言的规范标识（用于颜色修饰类），未知语言返回空字符串 */
export function languageKey(language: string | undefined): string {
  const raw = (language ?? '').trim().toLowerCase()
  return LANGUAGE_ALIASES.get(raw)?.label ?? ''
}

const JS_KEYWORDS =
  'const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|export|from|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|this|super|true|false|null|undefined|void|delete|yield|static|get|set|type|interface|enum|implements|public|private|protected|readonly|as|declare|namespace|abstract'

const JS_PATTERN = new RegExp(
  [
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)',
    '(`(?:\\\\[\\s\\S]|[^`\\\\])*`|\'(?:\\\\.|[^\'\\\\\\n])*\'|"(?:\\\\.|[^"\\\\\\n])*")',
    '(\\b\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?\\b|\\b0x[\\da-fA-F]+\\b)',
    `(\\b(?:${JS_KEYWORDS})\\b)`,
    '([A-Za-z_$][\\w$]*(?=\\s*\\())',
    '([{}()\\[\\];,.:?])',
    '([+\\-*/%=<>!&|^~]+)',
  ].join('|'),
  'g',
)

const CSS_PATTERN =
  /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|s|ms|vh|vw|deg)?\b)|(@[\w-]+)|([\w-]+(?=\s*:))|([{}();:,])/g

const JSON_PATTERN =
  /("(?:\\.|[^"\\\n])*"(?=\s*:))|("(?:\\.|[^"\\\n])*")|(-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)|\b(true|false|null)\b|([{}\[\],:])/g

const BASH_PATTERN =
  /(#[^\n]*)|('(?:\\[\s\S]|[^'])*'|"(?:\\[\s\S]|[^"])*")|(\$\{[^}]+\}|\$[A-Za-z_]\w*)|(\b(?:if|then|else|elif|fi|for|while|until|do|done|case|esac|in|function|select|return|exit|export|local|readonly|echo|cd|source|alias|sudo)\b)|(\s-[A-Za-z-]+)|(\b\d+\b)|([|&;()<>])/g

const PY_KEYWORDS =
  'def|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|import|from|as|class|try|except|finally|raise|with|lambda|pass|break|continue|global|nonlocal|yield|async|await|assert|del'

const PY_PATTERN = new RegExp(
  [
    '(#[^\\n]*)',
    '("""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\')',
    '(\\b\\d+(?:\\.\\d+)?\\b)',
    `(\\b(?:${PY_KEYWORDS})\\b)`,
    '([A-Za-z_]\\w*(?=\\s*\\())',
    '([{}()\\[\\];,.:])',
  ].join('|'),
  'g',
)

function scanRegex(code: string, pattern: RegExp, map: (match: RegExpExecArray) => XfCodeTokenType | null): XfCodeToken[] {
  const tokens: XfCodeToken[] = []
  let last = 0
  pattern.lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(code))) {
    if (match.index > last) tokens.push({ text: code.slice(last, match.index), type: 'plain' })
    const type = map(match)
    tokens.push({ text: match[0], type: type ?? 'plain' })
    last = match.index + match[0].length
    if (match[0].length === 0) pattern.lastIndex++
  }
  if (last < code.length) tokens.push({ text: code.slice(last), type: 'plain' })
  return tokens
}

function scanHtml(code: string): XfCodeToken[] {
  const tokens: XfCodeToken[] = []
  let i = 0
  let text = ''
  const flushText = () => {
    if (text) {
      tokens.push({ text, type: 'plain' })
      text = ''
    }
  }
  while (i < code.length) {
    if (code.startsWith('<!--', i)) {
      const end = code.indexOf('-->', i + 4)
      const stop = end < 0 ? code.length : end + 3
      flushText()
      tokens.push({ text: code.slice(i, stop), type: 'comment' })
      i = stop
      continue
    }
    if (code[i] === '<') {
      const close = /^<\/?[\w:-]+/.exec(code.slice(i))
      if (close) {
        flushText()
        tokens.push({ text: close[0], type: 'tag' })
        i += close[0].length
        // attributes until '>'
        while (i < code.length && code[i] !== '>') {
          if (code[i] === '/' && code[i + 1] === '>') break
          const ws = /^\s+/.exec(code.slice(i))
          if (ws) {
            tokens.push({ text: ws[0], type: 'plain' })
            i += ws[0].length
            continue
          }
          const attr = /^[^\s=/>]+/.exec(code.slice(i))
          if (attr) {
            tokens.push({ text: attr[0], type: 'attr' })
            i += attr[0].length
            continue
          }
          const eq = /^\s*/.exec(code.slice(i))
          tokens.push({ text: code[i], type: 'punctuation' })
          if (eq) i += 1
          continue
        }
        continue
      }
    }
    if (code[i] === '"' || code[i] === "'") {
      const quote = code[i]
      let j = i + 1
      while (j < code.length && code[j] !== quote) j += code[j] === '\\' ? 2 : 1
      const stop = Math.min(code.length, j + 1)
      tokens.push({ text: code.slice(i, stop), type: 'string' })
      i = stop
      continue
    }
    if (code.startsWith('{{', i)) {
      const end = code.indexOf('}}', i + 2)
      const stop = end < 0 ? code.length : end + 2
      flushText()
      tokens.push({ text: code.slice(i, stop), type: 'keyword' })
      i = stop
      continue
    }
    text += code[i]
    i++
  }
  flushText()
  return tokens
}

export function tokenizeCode(code: string, language?: string): XfCodeToken[] {
  const lang = normalizeLanguage(language)
  if (lang === 'js') {
    return scanRegex(code, JS_PATTERN, (m) => {
      if (m[1]) return 'comment'
      if (m[2]) return 'string'
      if (m[3]) return 'number'
      if (m[4]) return 'keyword'
      if (m[5]) return 'function'
      if (m[6]) return 'punctuation'
      if (m[7]) return 'operator'
      return null
    })
  }
  if (lang === 'css') {
    return scanRegex(code, CSS_PATTERN, (m) => {
      if (m[1]) return 'comment'
      if (m[2]) return 'string'
      if (m[3]) return 'number'
      if (m[4]) return 'keyword'
      if (m[5]) return 'property'
      if (m[6]) return 'punctuation'
      return null
    })
  }
  if (lang === 'json') {
    return scanRegex(code, JSON_PATTERN, (m) => {
      if (m[1]) return 'property'
      if (m[2]) return 'string'
      if (m[3]) return 'number'
      if (m[4]) return 'keyword'
      if (m[5]) return 'punctuation'
      return null
    })
  }
  if (lang === 'bash') {
    return scanRegex(code, BASH_PATTERN, (m) => {
      if (m[1]) return 'comment'
      if (m[2]) return 'string'
      if (m[3]) return 'property'
      if (m[4]) return 'keyword'
      if (m[5]) return 'attr'
      if (m[6]) return 'number'
      if (m[7]) return 'operator'
      return null
    })
  }
  if (lang === 'python') {
    return scanRegex(code, PY_PATTERN, (m) => {
      if (m[1]) return 'comment'
      if (m[2]) return 'string'
      if (m[3]) return 'number'
      if (m[4]) return 'keyword'
      if (m[5]) return 'function'
      if (m[6]) return 'punctuation'
      return null
    })
  }
  if (lang === 'html') return scanHtml(code)
  return [{ text: code, type: 'plain' }]
}

/** 逐行拆分 token，跨行注释与模板字符串会在每行断开，便于独立渲染行号与着色 */
export function highlightLines(code: string, language?: string): XfCodeLine[] {
  const tokens = tokenizeCode(code ?? '', language)
  const lines: XfCodeLine[] = [[]]
  for (const token of tokens) {
    const parts = token.text.split('\n')
    parts.forEach((part, index) => {
      if (index > 0) lines.push([])
      if (part.length > 0) lines[lines.length - 1].push({ text: part, type: token.type })
    })
  }
  return lines
}
