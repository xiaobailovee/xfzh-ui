<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { highlightLines } from '../code-block/code-block'
import {
  collapseContext,
  diffLines,
  diffStats,
  diffWords,
  normalizeDiffInput,
  type XfDiffChunk,
  type XfDiffRow,
  type XfDiffSegment,
  type XfDiffViewerProps,
} from './diff-viewer'

defineOptions({ name: 'XfDiffViewer' })

const props = withDefaults(defineProps<XfDiffViewerProps>(), {
  oldText: '',
  newText: '',
  mode: 'line',
  inlineDiff: true,
  language: undefined,
  context: 3,
  onlyChanges: false,
  showLineNumbers: true,
  title: undefined,
  maxHeight: undefined,
  labels: () => ['变更前', '变更后'],
  ignoreWhitespace: false,
  ignoreCase: false,
})

const emit = defineEmits<{
  'toggle-gap': [from: number, to: number]
}>()

const ns = useNamespace('diff-viewer')
const expandedGaps = ref<Set<number>>(new Set())

function normalize(line: string): string {
  let value = line
  if (props.ignoreWhitespace) value = value.trim().replace(/\s+/g, ' ')
  if (props.ignoreCase) value = value.toLowerCase()
  return value
}

const rawRows = computed<XfDiffRow[]>(() => {
  const oldLines = normalizeDiffInput(props.oldText)
  const newLines = normalizeDiffInput(props.newText)
  return diffLines(oldLines, newLines, (a, b) => normalize(a) === normalize(b))
})

const stats = computed(() => diffStats(rawRows.value))

const chunks = computed<XfDiffChunk[]>(() => {
  if (props.onlyChanges) {
    return rawRows.value
      .map((row, index) => ({ type: 'row' as const, row, index }))
      .filter((chunk) => chunk.row.type !== 'equal')
  }
  return collapseContext(rawRows.value, props.context)
})

/** 为删除行与紧随其后的新增行配对，计算词级差异分段 */
const wordPairs = computed(() => {
  const map = new Map<number, { oldSegments: XfDiffSegment[]; newSegments: XfDiffSegment[] }>()
  if (!props.inlineDiff || props.mode === 'word') return map
  const rows = rawRows.value
  let i = 0
  while (i < rows.length) {
    if (rows[i].type !== 'remove') {
      i++
      continue
    }
    const removes: number[] = []
    while (i < rows.length && rows[i].type === 'remove') removes.push(i++)
    const adds: number[] = []
    while (i < rows.length && rows[i].type === 'add') adds.push(i++)
    const pairs = Math.min(removes.length, adds.length)
    for (let p = 0; p < pairs; p++) {
      const oldText = rows[removes[p]].oldText
      const newText = rows[adds[p]].newText
      const segments = diffWords(oldText, newText)
      const changed = segments.oldSegments
        .filter((segment) => segment.type !== 'equal')
        .reduce((sum, segment) => sum + segment.text.length, 0)
      // 相似度太低时不拆词，避免整行被高亮
      if (changed > Math.max(oldText.length, newText.length) * 0.8) continue
      map.set(removes[p], { oldSegments: segments.oldSegments, newSegments: [] })
      map.set(adds[p], { oldSegments: [], newSegments: segments.newSegments })
    }
  }
  return map
})

function tokensFor(row: XfDiffRow): Array<Array<{ text: string; type: string }>> {
  const line = row.type === 'remove' ? row.oldText : row.newText
  if (props.language) {
    return highlightLines(line, props.language).map((tokens) =>
      tokens.map((token) => ({ text: token.text, type: token.type })),
    )
  }
  return [[{ text: line, type: 'plain' }]]
}

const bodyStyle = computed(() => {
  if (props.maxHeight == null) return undefined
  const value = typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight
  return { maxHeight: value }
})

function isExpanded(from: number) {
  return expandedGaps.value.has(from)
}

function expandGap(from: number, to: number) {
  const next = new Set(expandedGaps.value)
  next.add(from)
  expandedGaps.value = next
  emit('toggle-gap', from, to)
}

function gapRows(from: number, to: number): XfDiffRow[] {
  return rawRows.value.slice(from, to + 1)
}

function marker(row: XfDiffRow) {
  if (row.type === 'add') return '+'
  if (row.type === 'remove') return '-'
  return ' '
}

const hasHeader = computed(() => Boolean(props.title) || stats.value.additions > 0 || stats.value.deletions > 0)

defineExpose({ stats, rawRows })
</script>

<template>
  <div :class="[ns.b(), ns.m(mode)]">
    <div v-if="hasHeader || $slots.header || $slots.actions" :class="ns.e('header')">
      <div :class="ns.e('title')">
        <slot name="header">
          <span v-if="title">{{ title }}</span>
          <span v-else :class="ns.e('labels')">
            <span :class="ns.e('label')">{{ labels[0] }}</span>
            <xf-icon name="arrow-right" :size="12" />
            <span :class="ns.e('label')">{{ labels[1] }}</span>
          </span>
        </slot>
      </div>
      <div :class="ns.e('stats')">
        <span :class="[ns.e('stat'), ns.e('stat--add')]">+{{ stats.additions }}</span>
        <span :class="[ns.e('stat'), ns.e('stat--del')]">-{{ stats.deletions }}</span>
        <slot name="actions" />
      </div>
    </div>

    <div :class="ns.e('body')" :style="bodyStyle">
      <div :class="ns.e('rows')" role="table" :aria-label="title || '文本差异对比'">
        <template v-for="(chunk, ci) in chunks" :key="ci">
          <template v-if="chunk.type === 'row'">
            <div :class="[ns.e('row'), ns.e(`row--${chunk.row.type}`)]" role="row">
              <template v-if="showLineNumbers">
                <span :class="[ns.e('no'), ns.e('no--old')]" role="cell">{{ chunk.row.oldLine ?? '' }}</span>
                <span :class="[ns.e('no'), ns.e('no--new')]" role="cell">{{ chunk.row.newLine ?? '' }}</span>
              </template>
              <span :class="ns.e('mark')" role="cell" aria-hidden="true">{{ marker(chunk.row) }}</span>
              <span :class="ns.e('code')" role="cell">
                <template v-if="wordPairs.get(chunk.index)">
                  <span
                    v-for="(segment, si) in (chunk.row.type === 'remove'
                      ? wordPairs.get(chunk.index)!.oldSegments
                      : wordPairs.get(chunk.index)!.newSegments)"
                    :key="si"
                    :class="[segment.type !== 'equal' ? ns.em('seg', segment.type) : undefined]"
                  >{{ segment.text }}</span>
                </template>
                <template v-else>
                  <template v-for="(line, li) in tokensFor(chunk.row)" :key="li">
                    <span
                      v-for="(token, ti) in line"
                      :key="ti"
                      :class="token.type !== 'plain' ? ns.em('tok', token.type) : undefined"
                    >{{ token.text }}</span>
                  </template>
                </template>
              </span>
            </div>
          </template>

          <template v-else>
            <template v-if="isExpanded(chunk.from)">
              <div
                v-for="(row, ri) in gapRows(chunk.from, chunk.to)"
                :key="`${ci}-${ri}`"
                :class="[ns.e('row'), ns.e('row--equal')]"
                role="row"
              >
                <template v-if="showLineNumbers">
                  <span :class="[ns.e('no'), ns.e('no--old')]" role="cell">{{ row.oldLine ?? '' }}</span>
                  <span :class="[ns.e('no'), ns.e('no--new')]" role="cell">{{ row.newLine ?? '' }}</span>
                </template>
                <span :class="ns.e('mark')" role="cell" aria-hidden="true"> </span>
                <span :class="ns.e('code')" role="cell">
                  <template v-for="(line, li) in tokensFor(row)" :key="li">
                    <span
                      v-for="(token, ti) in line"
                      :key="ti"
                      :class="token.type !== 'plain' ? ns.em('tok', token.type) : undefined"
                    >{{ token.text }}</span>
                  </template>
                </span>
              </div>
            </template>
            <div v-else :class="[ns.e('row'), ns.e('row--gap')]" role="row">
              <span :class="ns.e('gap-cell')" role="cell">
                <button type="button" :class="ns.e('gap-btn')" @click="expandGap(chunk.from, chunk.to)">
                  <xf-icon name="chevrons-down" :size="13" />
                  <span>展开 {{ chunk.count }} 行未变化内容</span>
                </button>
              </span>
            </div>
          </template>
        </template>
      </div>
    </div>
  </div>
</template>
