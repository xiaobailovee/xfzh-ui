import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const VERSION = '0.469.0'
const BASE = `https://cdn.jsdelivr.net/npm/lucide-static@${VERSION}/icons`

/** lucide 文件名；值是本库对外的名字，默认等于文件名 */
const aliases = {
  x: 'close',
  'circle-check': 'success',
  'circle-x': 'error',
  'triangle-alert': 'warning',
  'external-link': 'external',
  ellipsis: 'more',
  'loader-circle': 'loading',
  'undo-2': 'undo',
  'redo-2': 'redo',
  'trash-2': 'trash',
  'share-2': 'share',
  'maximize-2': 'expand',
  'minimize-2': 'collapse',
  'volume-2': 'volume',
  'columns-2': 'columns',
  'building-2': 'building',
  'git-commit-horizontal': 'git-commit',
  'sliders-horizontal': 'sliders',
  'ellipsis-vertical': 'more-vertical',
  'clipboard-paste': 'paste',
}

const fallbacks = {
  'triangle-alert': 'alert-triangle',
  'circle-check': 'check-circle',
  'circle-x': 'x-circle',
  'circle-alert': 'alert-circle',
  'circle-help': 'help-circle',
  'loader-circle': 'loader-2',
  home: 'house',
  unlock: 'lock-open',
}

const groups = {
  方向: [
    'arrow-up',
    'arrow-down',
    'arrow-left',
    'arrow-right',
    'arrow-up-left',
    'arrow-up-right',
    'arrow-down-left',
    'arrow-down-right',
    'chevron-up',
    'chevron-down',
    'chevron-left',
    'chevron-right',
    'chevrons-up',
    'chevrons-down',
    'chevrons-left',
    'chevrons-right',
    'corner-up-left',
    'corner-up-right',
    'move-up',
    'move-down',
    'undo-2',
    'redo-2',
  ],
  操作: [
    'plus',
    'minus',
    'x',
    'check',
    'search',
    'pencil',
    'trash-2',
    'copy',
    'clipboard',
    'clipboard-paste',
    'save',
    'share-2',
    'download',
    'upload',
    'refresh-cw',
    'rotate-ccw',
    'rotate-cw',
    'filter',
    'settings',
    'sliders-horizontal',
    'ellipsis',
    'ellipsis-vertical',
    'external-link',
    'link',
    'unlink',
    'lock',
    'unlock',
    'eye',
    'eye-off',
    'zoom-in',
    'zoom-out',
    'maximize',
    'minimize',
    'maximize-2',
    'minimize-2',
    'move',
    'pin',
    'pin-off',
    'scissors',
    'replace',
  ],
  提示: [
    'info',
    'triangle-alert',
    'circle-check',
    'circle-x',
    'circle-alert',
    'circle-help',
    'ban',
    'badge-check',
    'shield',
    'shield-check',
    'shield-alert',
  ],
  用户: ['user', 'users', 'user-plus', 'user-minus', 'user-check', 'log-in', 'log-out', 'key', 'fingerprint'],
  文件: [
    'file',
    'file-text',
    'file-plus',
    'folder',
    'folder-open',
    'folder-plus',
    'image',
    'images',
    'paperclip',
    'inbox',
    'archive',
    'book',
    'book-open',
    'bookmark',
    'clipboard-list',
  ],
  交流: ['mail', 'mail-open', 'message-square', 'message-circle', 'phone', 'phone-call', 'send', 'bell', 'bell-off', 'at-sign'],
  媒体: [
    'play',
    'pause',
    'square',
    'skip-back',
    'skip-forward',
    'rewind',
    'fast-forward',
    'volume-2',
    'volume-x',
    'mic',
    'mic-off',
    'camera',
    'video',
    'film',
    'music',
    'headphones',
  ],
  布局: ['home', 'menu', 'layout-grid', 'layout-list', 'list', 'list-ordered', 'panel-left', 'columns-2', 'app-window'],
  时间: ['calendar', 'calendar-days', 'clock', 'history', 'timer', 'hourglass'],
  商务: [
    'heart',
    'heart-off',
    'star',
    'shopping-cart',
    'shopping-bag',
    'credit-card',
    'tag',
    'gift',
    'wallet',
    'percent',
  ],
  设备: [
    'monitor',
    'smartphone',
    'tablet',
    'laptop',
    'wifi',
    'wifi-off',
    'bluetooth',
    'battery',
    'battery-charging',
    'printer',
    'cpu',
    'database',
    'server',
    'globe',
    'map-pin',
    'map',
    'compass',
  ],
  编辑: [
    'type',
    'bold',
    'italic',
    'underline',
    'strikethrough',
    'align-left',
    'align-center',
    'align-right',
    'align-justify',
    'quote',
  ],
  天气: ['sun', 'moon', 'cloud', 'cloud-rain', 'cloud-sun', 'snowflake', 'zap', 'flame', 'droplet', 'leaf', 'sparkles'],
  开发: ['code', 'code-xml', 'terminal', 'bug', 'git-branch', 'git-commit-horizontal', 'package', 'box', 'layers', 'puzzle', 'component'],
  其他: [
    'palette',
    'brush',
    'pipette',
    'wand-sparkles',
    'wrench',
    'hammer',
    'lightbulb',
    'flag',
    'award',
    'trophy',
    'crown',
    'gem',
    'rocket',
    'plane',
    'car',
    'building-2',
    'store',
    'coffee',
    'utensils',
    'power',
    'activity',
    'chart-column',
    'chart-line',
    'chart-pie',
    'trending-up',
    'trending-down',
    'loader-circle',
    'hash',
    'circle-plus',
    'circle-minus',
  ],
}

function ourName(lucideName) {
  return aliases[lucideName] ?? lucideName
}

function parseAttrs(raw) {
  const attrs = {}
  if (!raw) return attrs
  const re = /([a-zA-Z_:][\w:.-]*)(?:="([^"]*)")?/g
  let m
  while ((m = re.exec(raw))) {
    const key = m[1]
    if (['class', 'xmlns', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin'].includes(key)) continue
    attrs[key] = m[2] ?? true
  }
  return attrs
}

function parseNodes(svg) {
  const nodes = []
  const re = /<(path|circle|rect|line|polyline|polygon)(\s[^>]*)?\s*\/?>/gi
  let m
  while ((m = re.exec(svg))) {
    nodes.push({ tag: m[1].toLowerCase(), attrs: parseAttrs(m[2] || '') })
  }
  return nodes
}

async function fetchSvg(lucideName) {
  const names = [lucideName, fallbacks[lucideName]].filter(Boolean)
  for (const name of names) {
    const res = await fetch(`${BASE}/${name}.svg`)
    if (res.ok) return { file: name, svg: await res.text() }
  }
  return null
}

function serialize(value) {
  return JSON.stringify(value)
}

function emitIndex(defs, groupResult) {
  const lines = [
    '/** 溪浮札痕线性图标 */',
    'export interface XfIconNode {',
    "  tag: 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'polygon'",
    '  attrs: Record<string, string | number | boolean>',
    '}',
    '',
    'export interface XfIconDefinition {',
    '  name: string',
    '  viewBox: string',
    '  nodes: XfIconNode[]',
    '}',
    '',
    'function icon(name: string, nodes: XfIconNode[]): XfIconDefinition {',
    "  return { name, viewBox: '0 0 24 24', nodes }",
    '}',
    '',
    'export const icons = {',
  ]

  for (const d of defs) {
    lines.push(`  '${d.name}': icon('${d.name}', [`)
    for (const n of d.nodes) {
      lines.push(`    { tag: '${n.tag}', attrs: ${serialize(n.attrs)} },`)
    }
    lines.push('  ]),')
  }

  lines.push('} as const satisfies Record<string, XfIconDefinition>', '')
  lines.push('export type XfIconName = keyof typeof icons', '')
  lines.push('export const iconGroups: { group: string; names: XfIconName[] }[] = [')

  for (const g of groupResult) {
    const names = g.names.map((n) => `'${n}'`).join(', ')
    lines.push(`  { group: '${g.group}', names: [${names}] },`)
  }

  lines.push(
    ']',
    '',
    'export function getIcon(name: string): XfIconDefinition | undefined {',
    '  return icons[name as XfIconName]',
    '}',
    '',
    'export const iconNames = Object.keys(icons) as XfIconName[]',
    '',
  )

  return lines.join('\n')
}

const usedLucide = []
const seenOur = new Set()
const groupResult = []
const defs = []

for (const [group, names] of Object.entries(groups)) {
  const groupNames = []
  for (const lucideName of names) {
    const name = ourName(lucideName)
    if (seenOur.has(name)) continue
    process.stdout.write(`fetch ${lucideName} -> ${name}\n`)
    const got = await fetchSvg(lucideName)
    if (!got) {
      process.stdout.write(`  SKIP ${lucideName}\n`)
      continue
    }
    const nodes = parseNodes(got.svg)
    if (!nodes.length) {
      process.stdout.write(`  EMPTY ${lucideName}\n`)
      continue
    }
    seenOur.add(name)
    usedLucide.push(got.file)
    groupNames.push(name)
    defs.push({ name, nodes })
  }
  if (groupNames.length) groupResult.push({ group, names: groupNames })
}

const dest = path.resolve(__dirname, '../src/index.ts')
fs.writeFileSync(dest, emitIndex(defs, groupResult))
process.stdout.write(`wrote ${defs.length} icons to ${dest}\n`)
