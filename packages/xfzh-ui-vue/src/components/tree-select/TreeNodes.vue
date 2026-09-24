<script setup lang="ts">
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfTreeNode } from './tree-select'

defineOptions({ name: 'XfTreeNodes' })

defineProps<{
  nodes: XfTreeNode[]
  depth?: number
  expanded: Record<string, boolean>
  selected: Array<string | number>
  multiple?: boolean
}>()

const emit = defineEmits<{
  toggle: [value: string | number]
  pick: [node: XfTreeNode]
}>()

const ns = useNamespace('tree-select')

function keyOf(value: string | number) {
  return String(value)
}
</script>

<template>
  <ul :class="ns.e('list')">
    <li v-for="node in nodes" :key="node.value">
      <div :class="ns.e('row')" :style="{ paddingLeft: `${(depth ?? 0) * 16 + 4}px` }">
        <button
          v-if="node.children?.length"
          :class="ns.e('expand')"
          type="button"
          :aria-label="expanded[keyOf(node.value)] ? '收起' : '展开'"
          @click.stop="emit('toggle', node.value)"
        >
          <xf-icon :name="expanded[keyOf(node.value)] ? 'chevron-down' : 'chevron-right'" :size="14" />
        </button>
        <span v-else :class="ns.e('expand')" />
        <button
          type="button"
          :class="[ns.e('node'), ns.is('selected', selected.includes(node.value)), ns.is('disabled', node.disabled)]"
          :disabled="node.disabled"
          @click="emit('pick', node)"
        >
          <span v-if="multiple" :class="[ns.e('check'), ns.is('on', selected.includes(node.value))]">
            <xf-icon v-if="selected.includes(node.value)" name="check" :size="12" />
          </span>
          <span>{{ node.label }}</span>
        </button>
      </div>
      <xf-tree-nodes
        v-if="node.children?.length && expanded[keyOf(node.value)]"
        :nodes="node.children"
        :depth="(depth ?? 0) + 1"
        :expanded="expanded"
        :selected="selected"
        :multiple="multiple"
        @toggle="emit('toggle', $event)"
        @pick="emit('pick', $event)"
      />
    </li>
  </ul>
</template>
