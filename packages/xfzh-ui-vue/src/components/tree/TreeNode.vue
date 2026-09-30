<script setup lang="ts">
import { computed, inject } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { TREE_KEY, type XfTreeNodeData } from './tree'

defineOptions({ name: 'XfTreeNode' })

const props = defineProps<{
  node: XfTreeNodeData
  depth: number
}>()

const ns = useNamespace('tree')
const tree = inject(TREE_KEY, null)

const hasChildren = computed(() => Boolean(props.node.children?.length))
const open = computed(() => Boolean(tree?.expanded().has(props.node.key)))
const selected = computed(() => tree?.selectedKey() === props.node.key)
const selectable = computed(() => tree?.selectable() ?? true)
</script>

<template>
  <div :class="[ns.e('node'), ns.is('open', open)]">
    <div
      :class="[ns.e('row'), ns.is('selected', selected), ns.is('disabled', node.disabled)]"
      :style="{ paddingLeft: `${depth * 20 + 8}px` }"
      role="treeitem"
      :aria-expanded="hasChildren ? open : undefined"
      :aria-selected="selectable && !node.disabled ? selected : undefined"
      @click="tree?.select(node)"
    >
      <span :class="ns.e('indent')" />
      <button
        v-if="hasChildren"
        type="button"
        :class="[ns.e('arrow'), ns.is('open', open)]"
        :aria-label="open ? '收起' : '展开'"
        @click.stop="tree?.toggle(node)"
      >
        <xf-icon name="chevron-right" :size="14" />
      </button>
      <span v-else :class="[ns.e('arrow'), ns.is('leaf', true)]" />
      <span :class="ns.e('label')">{{ node.label }}</span>
    </div>
    <div v-if="hasChildren" :class="[ns.e('group'), ns.is('open', open)]">
      <div :class="ns.e('group-inner')">
        <XfTreeNode v-for="child in node.children" :key="child.key" :node="child" :depth="depth + 1" />
      </div>
    </div>
  </div>
</template>
