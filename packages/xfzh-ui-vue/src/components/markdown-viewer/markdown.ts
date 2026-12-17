import { highlightLines, languageKey, languageLabel } from '../code-block/code-block'

export interface XfMarkdownOptions {
  /** 段落内单个换行是否渲染为 <br> */
  breaks?: boolean
  /** 代码块是否着色 */
  highlight?: boolean
  /** 代码块是否显示标题栏与复制按钮 */
  codeHeader?: boolean
  /** 标题 id 前缀 */
  idPrefix?: string
}

export interface XfMarkdownViewerProps {
  /** Markdown 源文本 */
  source?: string
  /** 段落内换行转为换行符，默认 true */
  breaks?: boolean
  /** 代码块语法着色，默认 true */
  highlight?: boolean
  /** 代码块显示语言角标与复制按钮，默认 true */
  codeHeader?: boolean
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeAttr(value: string): string {
  return escapeHtml(value).replace(/`/g, '&#96;')
}

/** 仅允许安全的链接协议，拒绝 javascript: / data: 等危险地址 */
export function sanitizeUrl(raw: string): string {
  const url = raw.trim()
  if (!url) return ''
  if (/^[#/?]/.test(url) || /^\.{1,2}\//.test(url)) return url
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(url)
  if (!scheme) return url
  const name = scheme[1].toLowerCase()
  if (['http', 'https', 'mailto', 'tel'].includes(name)) return url
  return ''
}

export function slugifyHeading(text: string): string {
  const plain = text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .trim()
    .toLowerCase()
  return (
    plain
      .replace(/[^\w\u4e00-\u9fff]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'section'
  )
}

function renderInline(source: string, breaks: boolean): string {
  const stash: string[] = []
  const keep = (html: string) => `\u0000${stash.push(html) - 1}\u0000`

  let text = source

  // 行内代码优先，避免其中的符号被当作强调或链接
  text = text.replace(/(`+)([\s\S]*?)\1/g, (_, _ticks: string, code: string) => {
    const trimmed = code.replace(/^ | $/g, '')
    return keep(`<code>${escapeHtml(trimmed)}</code>`)
  })

  // 图片
  text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, alt: string, url: string, title?: string) => {
    const safe = sanitizeUrl(url)
    if (!safe) return keep(escapeHtml(alt))
    const titleAttr = title ? ` title="${escapeAttr(title)}"` : ''
    return keep(`<img src="${escapeAttr(safe)}" alt="${escapeAttr(alt)}"${titleAttr} loading="lazy" />`)
  })

  // 链接
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (_, label: string, url: string, title?: string) => {
    const safe = sanitizeUrl(url)
    if (!safe) return keep(escapeHtml(label))
    const titleAttr = title ? ` title="${escapeAttr(title)}"` : ''
    const external = /^https?:/i.test(safe) ? ' target="_blank" rel="noopener noreferrer"' : ''
    return keep(`<a href="${escapeAttr(safe)}"${titleAttr}${external}>${escapeHtml(label)}</a>`)
  })

  // 自动链接 <https://example.com>
  text = text.replace(/<((?:https?:|mailto:)[^>\s]+)>/g, (_, url: string) => {
    const safe = sanitizeUrl(url)
    if (!safe) return keep(escapeHtml(`<${url}>`))
    return keep(`<a href="${escapeAttr(safe)}" target="_blank" rel="noopener noreferrer">${escapeHtml(url)}</a>`)
  })

  text = escapeHtml(text)

  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  text = text.replace(/__([^_]+)__/g, '<strong>$1</strong>')
  text = text.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
  text = text.replace(/(^|[^_\w])_([^_\n]+)_/g, '$1<em>$2</em>')
  text = text.replace(/~~([^~]+)~~/g, '<del>$1</del>')

  if (breaks) text = text.replace(/\n/g, '<br>')

  return text.replace(/\u0000(\d+)\u0000/g, (_, index: string) => stash[Number(index)] ?? '')
}

function renderCodeBlock(code: string, lang: string, options: XfMarkdownOptions): string {
  const language = lang || 'text'
  const label = languageLabel(language)
  const key = languageKey(language)
  const langClass = key ? `xf-md-code__lang xf-md-code__lang--${key}` : 'xf-md-code__lang'
  let body: string
  if (options.highlight === false) {
    body = escapeHtml(code)
  } else {
    body = highlightLines(code, language)
      .map((line) =>
        line
          .map((token) =>
            token.type === 'plain'
              ? escapeHtml(token.text)
              : `<span class="xf-md-tok xf-md-tok--${token.type}">${escapeHtml(token.text)}</span>`,
          )
          .join(''),
      )
      .join('\n')
  }
  const header =
    options.codeHeader === false
      ? ''
      : `<div class="xf-md-code__head"><span class="${langClass}">${escapeHtml(label)}</span><button type="button" class="xf-md-code__copy" data-xf-md-copy>复制</button></div>`
  return `<div class="xf-md-code">${header}<pre class="xf-md-code__pre"><code class="xf-md-code__code">${body}</code></pre></div>`
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line)
}

function splitTableRow(line: string): string[] {
  let text = line.trim()
  if (text.startsWith('|')) text = text.slice(1)
  if (text.endsWith('|')) text = text.slice(0, -1)
  return text.split('|').map((cell) => cell.trim())
}

interface ParsedListItem {
  indent: number
  ordered: boolean
  checked: boolean | null
  text: string
}

function parseList(lines: string[], start: number, baseIndent: number, options: XfMarkdownOptions): { html: string; next: number } {
  const ordered = /^\s*\d+[.)]\s+/.test(lines[start])
  let i = start
  let html = `<${ordered ? 'ol' : 'ul'}>`
  while (i < lines.length) {
    const line = lines[i]
    const match = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(line)
    if (!match) {
      if (line.trim() === '' && i + 1 < lines.length) {
        const nextMatch = /^(\s*)([-*+]|\d+[.)])\s+/.exec(lines[i + 1])
        if (nextMatch && nextMatch[1].replace(/\t/g, '  ').length >= baseIndent) {
          i++
          continue
        }
      }
      break
    }
    const indent = match[1].replace(/\t/g, '  ').length
    if (indent < baseIndent) break
    if (indent > baseIndent) break
    if (/^\d/.test(match[2]) !== ordered) break

    let content = match[3]
    let prefix = ''
    let rowClass = ''
    const task = /^\[([ xX])\]\s+(.*)$/.exec(content)
    if (task) {
      const checked = task[1].toLowerCase() === 'x'
      prefix = `<input type="checkbox" disabled${checked ? ' checked' : ''} /> `
      content = task[2]
      rowClass = ' class="is-task"'
    }

    let itemHtml = `${prefix}${renderInline(content, options.breaks !== false)}`
    i++

    // 紧跟的更深缩进行作为子列表
    if (i < lines.length) {
      const nextMatch = /^(\s*)([-*+]|\d+[.)])\s+/.exec(lines[i])
      if (nextMatch && nextMatch[1].replace(/\t/g, '  ').length > baseIndent) {
        const child = parseList(lines, i, nextMatch[1].replace(/\t/g, '  ').length, options)
        itemHtml += child.html
        i = child.next
      }
    }
    html += `<li${rowClass}>${itemHtml}</li>`
  }
  return { html: html + `</${ordered ? 'ol' : 'ul'}>`, next: i }
}

function startsBlock(line: string): boolean {
  return (
    /^\s{0,3}(#{1,6})\s+/.test(line) ||
    /^\s{0,3}(```|~~~)/.test(line) ||
    /^\s{0,3}>\s?/.test(line) ||
    /^\s{0,3}([-*+]|\d+[.)])\s+/.test(line) ||
    /^\s{0,3}([-*_]\s*){3,}$/.test(line) ||
    /^\s*\|/.test(line)
  )
}

export function renderMarkdown(source: string, options: XfMarkdownOptions = {}): string {
  const text = (source ?? '').replace(/\r\n?/g, '\n')
  const lines = text.split('\n')
  const prefix = options.idPrefix ?? 'md'
  const usedIds = new Map<string, number>()
  const out: string[] = []
  let i = 0

  const uniqueId = (raw: string) => {
    const slug = slugifyHeading(raw)
    const count = usedIds.get(slug) ?? 0
    usedIds.set(slug, count + 1)
    return `${prefix}-${count === 0 ? slug : `${slug}-${count + 1}`}`
  }

  while (i < lines.length) {
    const line = lines[i]

    if (!line.trim()) {
      i++
      continue
    }

    // 围栏代码块
    const fence = /^\s{0,3}(```|~~~)\s*([\w#+-]*)\s*$/.exec(line)
    if (fence) {
      const marker = fence[1]
      const lang = fence[2]
      const buffer: string[] = []
      i++
      while (i < lines.length && !new RegExp(`^\\s{0,3}${marker}\\s*$`).test(lines[i])) {
        buffer.push(lines[i])
        i++
      }
      if (i < lines.length) i++
      out.push(renderCodeBlock(buffer.join('\n'), lang, options))
      continue
    }

    // 标题
    const heading = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line)
    if (heading) {
      const level = heading[1].length
      const raw = heading[2]
      const id = uniqueId(raw)
      out.push(`<h${level} id="${escapeAttr(id)}">${renderInline(raw, options.breaks !== false)}</h${level}>`)
      i++
      continue
    }

    // 分割线
    if (/^\s{0,3}([-*_]\s*){3,}$/.test(line)) {
      out.push('<hr />')
      i++
      continue
    }

    // 引用：收集连续的 > 行，递归渲染
    if (/^\s{0,3}>\s?/.test(line)) {
      const buffer: string[] = []
      while (i < lines.length && (/^\s{0,3}>\s?/.test(lines[i]) || (lines[i].trim() !== '' && buffer.length > 0 && !startsBlock(lines[i]) && /^\s{0,3}>\s?/.test(lines[i - 1] ?? '')))) {
        if (/^\s{0,3}>\s?/.test(lines[i])) buffer.push(lines[i].replace(/^\s{0,3}>\s?/, ''))
        else break
        i++
      }
      const inner = renderMarkdown(buffer.join('\n'), { ...options, idPrefix: `${prefix}-q` })
      out.push(`<blockquote>${inner}</blockquote>`)
      continue
    }

    // 列表
    const listMatch = /^(\s*)([-*+]|\d+[.)])\s+/.exec(line)
    if (listMatch) {
      const baseIndent = listMatch[1].replace(/\t/g, '  ').length
      const list = parseList(lines, i, baseIndent, options)
      out.push(list.html)
      i = list.next
      continue
    }

    // 表格
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line)
      const aligns = splitTableRow(lines[i + 1]).map((cell) => {
        const left = cell.startsWith(':')
        const right = cell.endsWith(':')
        if (left && right) return 'center'
        if (right) return 'right'
        if (left) return 'left'
        return ''
      })
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
        rows.push(splitTableRow(lines[i]))
        i++
      }
      const headHtml = headers
        .map((cell, index) => {
          const align = aligns[index] ? ` style="text-align:${aligns[index]}"` : ''
          return `<th${align}>${renderInline(cell, options.breaks !== false)}</th>`
        })
        .join('')
      const bodyHtml = rows
        .map(
          (row) =>
            `<tr>${headers
              .map((_, index) => {
                const align = aligns[index] ? ` style="text-align:${aligns[index]}"` : ''
                return `<td${align}>${renderInline(row[index] ?? '', options.breaks !== false)}</td>`
              })
              .join('')}</tr>`,
        )
        .join('')
      out.push(
        `<div class="xf-md-table-wrap"><table><thead><tr>${headHtml}</tr></thead>${
          bodyHtml ? `<tbody>${bodyHtml}</tbody>` : ''
        }</table></div>`,
      )
      continue
    }

    // 段落
    const paragraph: string[] = [line]
    i++
    while (i < lines.length && lines[i].trim() !== '' && !startsBlock(lines[i]) && !isTableSeparator(lines[i])) {
      // 表格起始行也应结束段落
      if (lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) break
      paragraph.push(lines[i])
      i++
    }
    out.push(`<p>${renderInline(paragraph.join('\n'), options.breaks !== false)}</p>`)
  }

  return out.join('\n')
}
