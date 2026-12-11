<script setup lang="ts">
import { provide, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfTreeNode from './TreeNode.vue'
import {
  TREE_KEY,
  type XfTreeNodeData,
  type XfTreeNodeKey,
  type XfTreeProps,
} from './tree'

defineOptions({ name: 'XfTree' })

const props = withDefaults(defineProps<XfTreeProps>(), {
  data: () => [],
  defaultExpandAll: false,
  defaultExpandedKeys: undefined,
  selectable: true,
  selectedKey: undefined,
})

const emit = defineEmits<{
  'update:selectedKey': [key: XfTreeNodeKey | undefined]
  select: [node: XfTreeNodeData]
  expand: [expandedKeys: XfTreeNodeKey[], node: XfTreeNodeData]
}>()

const ns = useNamespace('tree')

function initialExpanded() {
  const keys = new Set<XfTreeNodeKey>()
  if (props.defaultExpandAll) {
    const walk = (nodes: XfTreeNodeData[]) => {
      for (const node of nodes) {
        if (node.children?.length) {
          keys.add(node.key)
          walk(node.children)
        }
      }
    }
    walk(props.data)
  } else {
    for (const key of props.defaultExpandedKeys ?? []) keys.add(key)
  }
  return keys
}

const expandedKeys = ref<Set<XfTreeNodeKey>>(initialExpanded())
const currentKey = ref<XfTreeNodeKey | undefined>(props.selectedKey)

watch(
  () => props.selectedKey,
  (value) => {
    currentKey.value = value
  },
)

function toggle(node: XfTreeNodeData) {
  if (!node.children?.length) return
  const next = new Set(expandedKeys.value)
  if (next.has(node.key)) next.delete(node.key)
  else next.add(node.key)
  expandedKeys.value = next
  emit('expand', [...next], node)
}

function select(node: XfTreeNodeData) {
  if (!props.selectable || node.disabled) return
  // Clicking the selected node clears the selection, matching the convention in
  // Ant Design and Element Plus. Without this the selection could never be undone.
  if (currentKey.value === node.key) {
    currentKey.value = undefined
    emit('update:selectedKey', undefined)
    return
  }
  currentKey.value = node.key
  emit('update:selectedKey', node.key)
  emit('select', node)
}

provide(TREE_KEY, {
  expanded: () => expandedKeys.value,
  toggle,
  selectedKey: () => currentKey.value,
  select,
  selectable: () => props.selectable,
})
</script>

<template>
  <div :class="ns.b()" role="tree">
    <XfTreeNode v-for="node in data" :key="node.key" :node="node" :depth="0" />
  </div>
</template>
