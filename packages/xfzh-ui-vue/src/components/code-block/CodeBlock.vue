<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  highlightLines,
  languageKey,
  languageLabel,
  type XfCodeBlockProps,
  type XfCodeTokenType,
} from './code-block'

defineOptions({ name: 'XfCodeBlock' })

const props = withDefaults(defineProps<XfCodeBlockProps>(), {
  code: '',
  language: 'text',
  title: undefined,
  showLineNumbers: true,
  startLine: 1,
  wrap: false,
  maxHeight: undefined,
  copyable: true,
  collapsible: false,
  defaultCollapsed: false,
  collapseLines: 8,
  highlight: true,
})

const emit = defineEmits<{
  copy: [code: string]
}>()

const ns = useNamespace('code-block')
const copied = ref(false)
const collapsed = ref(props.defaultCollapsed)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const lines = computed(() => {
  const source = props.code ?? ''
  if (props.highlight) return highlightLines(source, props.language)
  return source.split('\n').map((text) => [{ text, type: 'plain' as XfCodeTokenType }])
})

const shownLines = computed(() =>
  props.collapsible && collapsed.value ? lines.value.slice(0, Math.max(1, props.collapseLines)) : lines.value,
)

const hiddenCount = computed(() => Math.max(0, lines.value.length - props.collapseLines))
const canCollapse = computed(() => props.collapsible && lines.value.length > props.collapseLines)
const langLabel = computed(() => languageLabel(props.language))
const langKey = computed(() => languageKey(props.language))
const langClass = computed(() => [ns.e('lang'), langKey.value ? ns.em('lang', langKey.value) : ''])
const hasHeader = computed(
  () => Boolean(props.title) || Boolean(langLabel.value) || props.copyable,
)

const bodyStyle = computed(() => {
  if (props.maxHeight == null) return undefined
  const value = typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight
  return collapsed.value && canCollapse.value ? undefined : { maxHeight: value }
})

function tokenClass(type: XfCodeTokenType) {
  return type === 'plain' ? undefined : ns.em('tok', type)
}

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to legacy path
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand?.('copy') ?? false
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

async function copy() {
  const ok = await copyText(props.code ?? '')
  if (!ok) return
  copied.value = true
  emit('copy', props.code ?? '')
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 1600)
}

function toggleCollapse() {
  collapsed.value = !collapsed.value
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})

defineExpose({ copy, toggleCollapse })
</script>

<template>
  <div :class="[ns.b(), ns.is('wrap', wrap), ns.is('collapsed', canCollapse && collapsed)]">
    <div v-if="hasHeader || $slots.header || $slots.actions" :class="ns.e('header')">
      <div :class="ns.e('title')">
        <slot name="header">
          <span v-if="title">{{ title }}</span>
          <span v-else :class="langClass">{{ langLabel }}</span>
        </slot>
      </div>
      <div :class="ns.e('actions')">
        <span v-if="title && highlight !== false" :class="langClass">{{ langLabel }}</span>
        <slot name="actions" />
        <button
          v-if="copyable"
          type="button"
          :class="[ns.e('copy'), ns.is('copied', copied)]"
          :aria-label="copied ? '已复制' : '复制代码'"
          :title="copied ? '已复制' : '复制代码'"
          @click="copy"
        >
          <xf-icon :name="copied ? 'check' : 'copy'" :size="14" />
          <span>{{ copied ? '已复制' : '复制' }}</span>
        </button>
      </div>
    </div>

    <div :class="ns.e('body')" :style="bodyStyle">
      <div :class="ns.e('lines')" role="code" :aria-label="title || langLabel">
        <div v-for="(line, lineIndex) in shownLines" :key="lineIndex" :class="ns.e('line')">
          <span v-if="showLineNumbers" :class="ns.e('ln')" aria-hidden="true">{{ lineIndex + startLine }}</span>
          <span :class="ns.e('code')">
            <template v-for="(token, tokenIndex) in line" :key="tokenIndex">
              <span v-if="token.type === 'plain'" :class="ns.e('plain')">{{ token.text }}</span>
              <span v-else :class="[ns.e('tok'), tokenClass(token.type)]">{{ token.text }}</span>
            </template>
            <span v-if="!line.length" :class="ns.e('empty')">&nbsp;</span>
          </span>
        </div>
      </div>

      <div v-if="canCollapse" :class="ns.e('collapse')">
        <button type="button" :class="ns.e('collapse-btn')" :aria-expanded="!collapsed" @click="toggleCollapse">
          <xf-icon :name="collapsed ? 'chevron-down' : 'chevron-up'" :size="14" />
          <span>{{ collapsed ? `展开全部（共 ${lines.length} 行）` : '收起' }}</span>
        </button>
        <span v-if="collapsed" :class="ns.e('collapse-rest')">还有 {{ hiddenCount }} 行</span>
      </div>
    </div>
  </div>
</template>
