const DEFAULT_DEMO = `<script setup>
import { XfButton } from 'xfzh-ui-vue'
</script>

<template>
  <xf-button type="primary">主要按钮</xf-button>
</template>
`

const STYLE_IMPORTS = [
  "import 'xfzh-theme/variables.css'",
  "import 'xfzh-theme/scrollbar.css'",
  "import 'xfzh-ui-vue/style.css'",
]

function stripPlaygroundStyleImports(source: string) {
  return STYLE_IMPORTS.reduce((text, line) => text.replaceAll(`${line}\n`, '').replaceAll(line, ''), source)
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export function withPlaygroundStyles(source: string) {
  const text = stripPlaygroundStyleImports(source)
  return text || DEFAULT_DEMO
}

export function encodePlaygroundSource(source: string) {
  return btoa(unescape(encodeURIComponent(source)))
}

export function decodePlaygroundSource(raw: string) {
  try {
    return decodeURIComponent(escape(atob(raw)))
  } catch {
    return ''
  }
}

export function playgroundHref(source: string, from?: string) {
  const query = new URLSearchParams({
    code: encodePlaygroundSource(withPlaygroundStyles(source.trim() || DEFAULT_DEMO)),
  })
  if (from) query.set('from', from)
  return `/playground?${query.toString()}`
}

export { DEFAULT_DEMO }
