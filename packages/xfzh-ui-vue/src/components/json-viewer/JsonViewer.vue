<script setup lang="ts">
import { computed, onBeforeUnmount, provide, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import JsonNode from './JsonNode.vue'
import {
  jsonTreeStateKey,
  parseJsonInput,
  prettyValue,
  type XfJsonTreeState,
  type XfJsonViewerProps,
} from './json-viewer'

defineOptions({ name: 'XfJsonViewer' })

const props = withDefaults(defineProps<XfJsonViewerProps>(), {
  data: undefined,
  rootName: 'root',
  defaultExpandDepth: 2,
  copyable: true,
  showCount: true,
  maxStringLength: undefined,
  defaultCollapsed: false,
  showToolbar: true,
  emptyText: '暂无数据',
})

const emit = defineEmits<{
  copy: [payload: { path: string; value: unknown }]
}>()

const ns = useNamespace('json-viewer')
const copiedAll = ref(false)
const state: XfJsonTreeState = { version: ref(0), action: ref<'expand'>('expand') }
provide(jsonTreeStateKey, state)
const parsed = computed(() => parseJsonInput(props.data))
const isEmpty = computed(() => parsed.value.value === undefined)
let copyTimer: ReturnType<typeof setTimeout> | undefined

// 向子树提供展开/收起状态；默认展开深度或折叠状态变化时重建子树
const nodeKey = computed(
  () => `${props.defaultExpandDepth}:${props.defaultCollapsed}:${props.rootName}`,
)

function expandAll() {
  state.action.value = 'expand'
  state.version.value++
}

function collapseAll() {
  state.action.value = 'collapse'
  state.version.value++
}

async function copyAll() {
  const text = prettyValue(parsed.value.value)
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text)
    else {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand?.('copy')
      document.body.removeChild(area)
    }
  } catch {
    return
  }
  copiedAll.value = true
  emit('copy', { path: '$', value: parsed.value.value })
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copiedAll.value = false
  }, 1500)
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})

defineExpose({ expandAll, collapseAll, copyAll, parsed })
</script>

<template>
  <div :class="[ns.b(), ns.is('empty', isEmpty)]">
    <div v-if="showToolbar" :class="ns.e('toolbar')">
      <span :class="ns.e('title')">{{ rootName }}</span>
      <div :class="ns.e('actions')">
        <button type="button" :class="ns.e('tool')" title="全部展开" aria-label="全部展开" @click="expandAll">
          <xf-icon name="chevrons-down" :size="14" />
        </button>
        <button type="button" :class="ns.e('tool')" title="全部收起" aria-label="全部收起" @click="collapseAll">
          <xf-icon name="chevrons-up" :size="14" />
        </button>
        <button
          v-if="copyable"
          type="button"
          :class="[ns.e('tool'), ns.is('copied', copiedAll)]"
          :title="copiedAll ? '已复制' : '复制全部'"
          aria-label="复制全部"
          @click="copyAll"
        >
          <xf-icon :name="copiedAll ? 'check' : 'copy'" :size="14" />
        </button>
      </div>
    </div>

    <div :class="ns.e('body')" role="tree" :aria-label="rootName">
      <div v-if="isEmpty" :class="ns.e('empty')">{{ emptyText }}</div>
      <JsonNode
        v-else
        :key="nodeKey"
        :node-key="rootName"
        :value="parsed.value"
        :default-expand-depth="defaultExpandDepth"
        :copyable="copyable"
        :show-count="showCount"
        :max-string-length="maxStringLength"
        :default-collapsed="defaultCollapsed"
        :is-root="true"
        :is-last="true"
        path="$"
        @copy="(payload) => emit('copy', payload)"
      />
    </div>
  </div>
</template>
