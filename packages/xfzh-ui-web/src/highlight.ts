const KEYWORDS = /^(import|from|export|default|const|let|var|function|return|if|else|await|async|new|typeof|true|false|null|undefined|as|type|interface|extends)$/

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function wrap(kind: string, value: string) {
  return `<span class="tok-${kind}">${escapeHtml(value)}</span>`
}

/** 按片段着色，避免标签/字符串二次替换把 class 写进源码。 */
export function highlightCode(source: string) {
  const parts: string[] = []
  const token =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)|(<\/?[a-zA-Z][\w:-]*)|(\s[@:\\]?[a-zA-Z_:][\w:.-]*=)|(\b(?:import|from|export|default|const|let|var|function|return|if|else|await|async|new|typeof|true|false|null|undefined|as|type|interface|extends)\b)|(\b\d+(?:\.\d+)?\b)/g

  let last = 0
  let match: RegExpExecArray | null
  while ((match = token.exec(source))) {
    if (match.index > last) parts.push(escapeHtml(source.slice(last, match.index)))
    const [raw, comment, string, tag, attr, keyword, number] = match
    if (comment) parts.push(wrap('cmt', comment))
    else if (string) parts.push(wrap('str', string))
    else if (tag) {
      const close = tag.startsWith('</') ? '&lt;/' : '&lt;'
      parts.push(`${close}${wrap('tag', tag.replace(/^<\/?/, ''))}`)
    } else if (attr) {
      parts.push(` ${wrap('attr', attr.trim().slice(0, -1))}=`)
    } else if (keyword && KEYWORDS.test(keyword)) parts.push(wrap('kw', keyword))
    else if (number) parts.push(wrap('num', number))
    else parts.push(escapeHtml(raw))
    last = match.index + raw.length
  }
  if (last < source.length) parts.push(escapeHtml(source.slice(last)))
  return parts.join('')
}

export { escapeHtml }
