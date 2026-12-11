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
const selected = computed(() => Boolean(tree?.selectedKeys().includes(props.node.key)))
const selectable = computed(() => tree?.selectable() ?? true)
const checkable = computed(() => Boolean(tree?.checkable()))
const checked = computed(() => Boolean(tree?.checkedKeys().has(props.node.key)))
const halfChecked = computed(() => Boolean(tree?.halfCheckedKeys().has(props.node.key)))
const showIcon = computed(() => tree?.showIcon() ?? false)
const draggable = computed(() => tree?.draggable() ?? false)
const loading = computed(() => Boolean(tree?.loading().has(props.node.key)))
/** A leaf is expandable only when loadData can still fetch children for it. */
const expandable = computed(
  () => hasChildren.value || (props.node.isLeaf === false && !props.node.children?.length),
)

const dragState = computed(() => tree?.dragState() ?? null)
const isDragging = computed(() => dragState.value?.dragKey === props.node.key)
const dropMarker = computed(() =>
  dragState.value?.overKey === props.node.key ? dragState.value.position : undefined,
)

const rowStyle = computed(() => ({ paddingLeft: `${props.depth * 20 + 8}px` }))

function onSelect(event: Event) {
  tree?.select(props.node, event)
}

function onCheckbox(event: Event) {
  event.stopPropagation()
  tree?.check(props.node, !checked.value)
}
</script>

<template>
  <div
    v-if="tree?.matchesFilter(node) ?? true"
    :class="[
      ns.e('node'),
      ns.is('open', open),
      ns.is('dragging', isDragging),
      ns.is('leaf', !expandable && !hasChildren),
    ]"
  >
    <div
      :class="[
        ns.e('row'),
        ns.is('selected', selected),
        ns.is('disabled', node.disabled),
        ns.is('checkable', checkable),
      ]"
      :style="rowStyle"
      :draggable="draggable && !node.disabled"
      role="treeitem"
      :aria-expanded="expandable ? open : undefined"
      :aria-selected="selectable && node.disabled !== true ? selected : undefined"
      :aria-checked="checkable ? (halfChecked ? 'mixed' : checked) : undefined"
      :data-drop-position="dropMarker"
      @click="onSelect"
      @dragstart="tree?.onDragStart(node, $event)"
      @dragover="tree?.onDragOver(node, $event)"
      @dragleave="tree?.onDragLeave"
      @drop="tree?.onDrop(node, $event)"
      @dragend="tree?.onDragEnd"
    >
      <span :class="ns.e('indent')" />

      <button
        v-if="expandable || hasChildren"
        type="button"
        :class="[ns.e('arrow'), ns.is('open', open), ns.is('loading', loading)]"
        :aria-label="open ? '收起' : '展开'"
        @click.stop="tree?.toggle(node)"
      >
        <xf-icon v-if="loading" name="loading" :size="14" :class="ns.e('spinner')" />
        <xf-icon v-else name="chevron-right" :size="14" />
      </button>
      <span v-else :class="[ns.e('arrow'), ns.is('leaf', true)]" />

      <span
        v-if="checkable"
        :class="[ns.e('checkbox'), ns.is('checked', checked), ns.is('indeterminate', halfChecked)]"
        role="checkbox"
        :aria-checked="halfChecked ? 'mixed' : checked"
        :aria-disabled="node.disabled || node.disableCheckbox || undefined"
        :tabindex="node.disabled || node.disableCheckbox ? -1 : 0"
        @click="onCheckbox"
        @keydown.space.prevent="onCheckbox"
      >
        <xf-icon v-if="checked" name="check" :size="10" />
        <i v-else-if="halfChecked" :class="ns.e('checkbox-dash')" />
      </span>

      <xf-icon v-if="showIcon && node.icon" :class="ns.e('icon')" :name="node.icon" :size="14" />

      <span :class="ns.e('label')">
        <slot :node="node">{{ node.label }}</slot>
      </span>
    </div>

    <div v-if="hasChildren" :class="[ns.e('group'), ns.is('open', open)]">
      <div :class="ns.e('group-inner')">
        <XfTreeNode
          v-for="child in node.children"
          :key="child.key"
          :node="child"
          :depth="depth + 1"
        />
      </div>
    </div>
  </div>
</template>
