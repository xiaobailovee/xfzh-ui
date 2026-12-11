<script setup lang="ts">
import { computed, provide, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfTreeNode from './TreeNode.vue'
import {
  TREE_KEY,
  collectChildKeys,
  flattenTree,
  indexTree,
  isSelfOrDescendant,
  type XfTreeDropPosition,
  type XfTreeNodeData,
  type XfTreeNodeKey,
  type XfTreeProps,
} from './tree'

defineOptions({ name: 'XfTree' })

const props = withDefaults(defineProps<XfTreeProps>(), {
  data: () => [],
  defaultExpandAll: false,
  defaultExpandedKeys: undefined,
  expandedKeys: undefined,
  selectable: true,
  multiple: false,
  selectedKey: undefined,
  defaultSelectedKeys: undefined,
  selectedKeys: undefined,
  checkable: false,
  checkedKeys: undefined,
  defaultCheckedKeys: undefined,
  checkStrictly: false,
  showLine: false,
  showIcon: false,
  draggable: false,
  loadData: undefined,
  loadedKeys: undefined,
  filterTreeNode: undefined,
  searchValue: '',
  height: undefined,
  itemHeight: 28,
  blockNode: true,
})

const emit = defineEmits<{
  'update:selectedKey': [key: XfTreeNodeKey | undefined]
  'update:selectedKeys': [keys: XfTreeNodeKey[]]
  'update:checkedKeys': [keys: XfTreeNodeKey[]]
  'update:expandedKeys': [keys: XfTreeNodeKey[]]
  select: [node: XfTreeNodeData, selected: boolean]
  check: [keys: XfTreeNodeKey[], node: XfTreeNodeData, checked: boolean]
  expand: [expandedKeys: XfTreeNodeKey[], node: XfTreeNodeData]
  dragstart: [info: { dragKey: XfTreeNodeKey }]
  drop: [info: { dragKey: XfTreeNodeKey; dropKey: XfTreeNodeKey; position: XfTreeDropPosition }]
}>()

const ns = useNamespace('tree')
const rootRef = ref<HTMLElement | null>(null)

/* ---------------------------------------------------------------- 索引 */

const index = computed(() => indexTree(props.data))
const flat = computed(() => flattenTree(props.data))

function findNode(key: XfTreeNodeKey) {
  return index.value.map.get(key)
}

/* ---------------------------------------------------------------- 展开 */

function initialExpanded(): Set<XfTreeNodeKey> {
  const keys = new Set<XfTreeNodeKey>()
  if (props.defaultExpandAll) {
    for (const node of flat.value) {
      if (node.children?.length) keys.add(node.key)
    }
  }
  for (const key of props.defaultExpandedKeys ?? []) keys.add(key)
  return keys
}

const innerExpanded = ref<Set<XfTreeNodeKey>>(initialExpanded())

/**
 * Nodes the user has opened, plus — while filtering — every ancestor of a match.
 * Folding the filter expansion in here (rather than writing it back on a watcher)
 * keeps it synchronous, so the first render after a query change already shows
 * the matching rows.
 */
const expandedSet = computed(() => {
  const base = new Set(props.expandedKeys ?? innerExpanded.value)
  const visible = visibleKeys.value
  if (visible) {
    for (const key of visible) {
      const node = findNode(key)
      if (node?.children?.length) base.add(key)
    }
  }
  return base
})

function commitExpanded(next: Set<XfTreeNodeKey>, node?: XfTreeNodeData) {
  if (!props.expandedKeys) innerExpanded.value = next
  emit('update:expandedKeys', [...next])
  if (node) emit('expand', [...next], node)
}

/** 展开某个节点，异步节点会先触发 loadData */
async function toggle(node: XfTreeNodeData) {
  const next = new Set(expandedSet.value)
  const opening = !next.has(node.key)

  if (opening) next.add(node.key)
  else next.delete(node.key)
  commitExpanded(next, node)

  if (opening && shouldLoad(node)) await runLoad(node)
}

/* ---------------------------------------------------------------- 异步加载 */

const innerLoading = ref<Set<XfTreeNodeKey>>(new Set())
const innerLoaded = ref<Set<XfTreeNodeKey>>(new Set())

const loadedSet = computed(() => (props.loadedKeys ? new Set(props.loadedKeys) : innerLoaded.value))

function shouldLoad(node: XfTreeNodeData) {
  if (!props.loadData) return false
  if (node.isLeaf) return false
  if (node.children?.length) return false
  return !loadedSet.value.has(node.key)
}

async function runLoad(node: XfTreeNodeData) {
  if (!props.loadData || innerLoading.value.has(node.key)) return
  const loading = new Set(innerLoading.value)
  loading.add(node.key)
  innerLoading.value = loading
  try {
    await props.loadData(node)
    if (!props.loadedKeys) {
      const loaded = new Set(innerLoaded.value)
      loaded.add(node.key)
      innerLoaded.value = loaded
    }
  } finally {
    const next = new Set(innerLoading.value)
    next.delete(node.key)
    innerLoading.value = next
  }
}

const loadingSet = computed(() => innerLoading.value)

/* ---------------------------------------------------------------- 选中 */

const innerSelected = ref<XfTreeNodeKey[]>(
  props.defaultSelectedKeys ?? (props.selectedKey !== undefined ? [props.selectedKey] : []),
)

const selectedList = computed<XfTreeNodeKey[]>(() => {
  if (props.selectedKeys) return props.selectedKeys
  if (props.selectedKey !== undefined) return [props.selectedKey]
  return innerSelected.value
})

watch(
  () => props.selectedKey,
  (value) => {
    if (props.selectedKeys) return
    if (value !== undefined) innerSelected.value = [value]
  },
)

function select(node: XfTreeNodeData, _event?: Event) {
  if (!props.selectable || node.disabled) return

  const isSelected = selectedList.value.includes(node.key)
  let next: XfTreeNodeKey[]

  if (props.multiple) {
    next = isSelected
      ? selectedList.value.filter((key) => key !== node.key)
      : [...selectedList.value, node.key]
  } else {
    // Clicking the selected node clears the selection, as Ant Design does.
    next = isSelected ? [] : [node.key]
  }

  // Always emit so v-model:selectedKey works even when the prop starts undefined;
  // internal state only advances when the caller is not controlling it.
  if (!props.multiple && !props.selectedKeys) {
    emit('update:selectedKey', next[0])
  }
  if (!props.selectedKeys && props.selectedKey === undefined) innerSelected.value = next
  emit('update:selectedKeys', next)
  // `select` reports the act of selecting; clearing is not a selection.
  if (next.includes(node.key)) emit('select', node, true)
}

/* ---------------------------------------------------------------- 勾选 */

/**
 * When the parent/child link is on, checking a node checks its whole subtree and
 * then recomputes the ancestors: a parent is fully checked only when every child
 * is, and half-checked when only some are. checkStrictly turns all of that off.
 */
function computeCheckedFor(node: XfTreeNodeData, checked: boolean): Set<XfTreeNodeKey> {
  const next = new Set(props.checkedKeys ?? innerChecked.value)

  // checkStrictly toggles this node alone — no subtree, no ancestor derivation.
  if (props.checkStrictly) {
    if (checked) next.add(node.key)
    else next.delete(node.key)
    return next
  }

  const applySubtree = (target: XfTreeNodeData, value: boolean) => {
    if (target.disabled || target.disableCheckbox) return
    if (value) next.add(target.key)
    else next.delete(target.key)
    for (const child of target.children ?? []) applySubtree(child, value)
  }
  applySubtree(node, checked)

  // Walk up, deriving each ancestor's state from its children.
  let parentKey = index.value.parents.get(node.key)
  while (parentKey !== undefined) {
    const parent = findNode(parentKey)
    if (!parent) break
    const children = parent.children ?? []
    const allChecked =
      children.length > 0 &&
      children.every((child) => child.disabled || child.disableCheckbox || next.has(child.key))
    if (allChecked) next.add(parent.key)
    else next.delete(parent.key)
    parentKey = index.value.parents.get(parent.key)
  }

  return next
}

const innerChecked = ref<Set<XfTreeNodeKey>>(new Set(props.defaultCheckedKeys ?? []))

const checkedSet = computed<Set<XfTreeNodeKey>>(() => {
  if (props.checkedKeys) return new Set(props.checkedKeys)
  if (!props.checkStrictly) {
    // Derive parent state from leaves so the initial render is already coherent.
    const set = new Set(innerChecked.value)
    const walk = (nodes: XfTreeNodeData[]): boolean => {
      let all = nodes.length > 0
      for (const node of nodes) {
        if (node.children?.length) {
          const childAll = walk(node.children)
          if (childAll && !node.disabled && !node.disableCheckbox) set.add(node.key)
          else if (!childAll) set.delete(node.key)
          all = all && childAll
        } else {
          all = all && (node.disabled || node.disableCheckbox || set.has(node.key))
        }
      }
      return all
    }
    walk(props.data)
    return set
  }
  return innerChecked.value
})

/** A node is half-checked when it is unchecked but some descendant is checked. */
const halfCheckedSet = computed<Set<XfTreeNodeKey>>(() => {
  const out = new Set<XfTreeNodeKey>()
  if (props.checkStrictly || !props.checkable) return out
  const checked = checkedSet.value
  const walk = (nodes: XfTreeNodeData[]) => {
    for (const node of nodes) {
      if (!node.children?.length) continue
      if (checked.has(node.key)) continue
      const anyChecked = node.children.some(
        (child) => checked.has(child.key) || collectChildKeys(child).some((k) => checked.has(k)),
      )
      if (anyChecked) out.add(node.key)
      walk(node.children)
    }
  }
  walk(props.data)
  return out
})

function check(node: XfTreeNodeData, checked: boolean) {
  if (!props.checkable || node.disabled || node.disableCheckbox) return
  const next = computeCheckedFor(node, checked)
  if (!props.checkedKeys) innerChecked.value = next
  emit('update:checkedKeys', [...next])
  emit('check', [...next], node, checked)
}

/* ---------------------------------------------------------------- 过滤 */

const filtering = computed(() => Boolean(props.filterTreeNode && props.searchValue))

const visibleKeys = computed<Set<XfTreeNodeKey> | null>(() => {
  if (!filtering.value || !props.filterTreeNode) return null
  const keep = new Set<XfTreeNodeKey>()
  const markAncestors = (key: XfTreeNodeKey) => {
    let parent = index.value.parents.get(key)
    while (parent !== undefined) {
      keep.add(parent)
      parent = index.value.parents.get(parent)
    }
  }
  const walk = (nodes: XfTreeNodeData[]): boolean => {
    let hit = false
    for (const node of nodes) {
      const selfMatch = Boolean(props.filterTreeNode!(props.searchValue, node))
      const childMatch = node.children?.length ? walk(node.children) : false
      if (selfMatch) {
        keep.add(node.key)
        for (const key of collectChildKeys(node)) keep.add(key)
        markAncestors(node.key)
      }
      if (childMatch) {
        keep.add(node.key)
        markAncestors(node.key)
      }
      hit = hit || selfMatch || childMatch
    }
    return hit
  }
  walk(props.data)
  return keep
})

function matchesFilter(node: XfTreeNodeData) {
  if (!filtering.value || !props.filterTreeNode) return true
  return visibleKeys.value?.has(node.key) ?? true
}

/* ---------------------------------------------------------------- 拖拽 */

const dragStateRaw = ref<{
  dragKey?: XfTreeNodeKey
  overKey?: XfTreeNodeKey
  position?: XfTreeDropPosition
} | null>(null)

function onDragStart(node: XfTreeNodeData, event: DragEvent) {
  if (!props.draggable || node.disabled) return
  dragStateRaw.value = { dragKey: node.key }
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(node.key))
  }
  emit('dragstart', { dragKey: node.key })
}

function onDragOver(node: XfTreeNodeData, event: DragEvent) {
  const state = dragStateRaw.value
  if (!props.draggable || !state?.dragKey) return
  if (node.disabled || isSelfOrDescendant(props.data, state.dragKey, node.key)) {
    state.overKey = undefined
    state.position = undefined
    return
  }
  event.preventDefault()
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'

  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const offset = event.clientY - rect.top
  const ratio = offset / Math.max(rect.height, 1)
  // Top/bottom quarters reorder, the middle third drops inside as a child.
  const position: XfTreeDropPosition = ratio < 0.25 ? 'before' : ratio > 0.75 ? 'after' : 'inside'
  state.overKey = node.key
  state.position = position
  dragStateRaw.value = { ...state }
}

function onDragLeave() {
  const state = dragStateRaw.value
  if (!state) return
  dragStateRaw.value = { dragKey: state.dragKey }
}

function onDrop(node: XfTreeNodeData, event: DragEvent) {
  event.preventDefault()
  const state = dragStateRaw.value
  if (!state?.dragKey || !state.position) return
  if (isSelfOrDescendant(props.data, state.dragKey, node.key)) return
  emit('drop', { dragKey: state.dragKey, dropKey: node.key, position: state.position })
  dragStateRaw.value = null
}

function onDragEnd() {
  dragStateRaw.value = null
}

/* ---------------------------------------------------------------- 虚拟滚动 */

const scrollTop = ref(0)

const virtual = computed(() => typeof props.height === 'number' && props.height > 0)

/**
 * Only top-level rows participate in virtual scrolling; expanded children push
 * later rows down. We flatten the currently visible rows in display order, then
 * slice the window that fits the viewport.
 */
interface VisibleRow {
  node: XfTreeNodeData
  depth: number
}

const visibleRows = computed<VisibleRow[]>(() => {
  const rows: VisibleRow[] = []
  const walk = (nodes: XfTreeNodeData[], depth: number) => {
    for (const node of nodes) {
      if (!matchesFilter(node)) continue
      rows.push({ node, depth })
      if (node.children?.length && expandedSet.value.has(node.key)) walk(node.children, depth + 1)
    }
  }
  walk(props.data, 0)
  return rows
})

const windowRange = computed(() => {
  if (!virtual.value) return { start: 0, end: visibleRows.value.length }
  const total = visibleRows.value.length
  const height = props.height!
  const overscan = 4
  const start = Math.max(0, Math.floor(scrollTop.value / props.itemHeight) - overscan)
  const end = Math.min(total, Math.ceil((scrollTop.value + height) / props.itemHeight) + overscan)
  return { start, end }
})

const virtualRows = computed(() =>
  virtual.value ? visibleRows.value.slice(windowRange.value.start, windowRange.value.end) : [],
)

function onScroll(event: Event) {
  if (!virtual.value) return
  scrollTop.value = (event.target as HTMLElement).scrollTop
}

/* ---------------------------------------------------------------- 提供上下文 */

provide(TREE_KEY, {
  expanded: () => expandedSet.value,
  toggle,
  selectedKeys: () => selectedList.value,
  select,
  selectable: () => props.selectable,
  multiple: () => props.multiple,
  checkable: () => props.checkable,
  checkStrictly: () => props.checkStrictly,
  checkedKeys: () => checkedSet.value,
  halfCheckedKeys: () => halfCheckedSet.value,
  check,
  showLine: () => props.showLine,
  showIcon: () => props.showIcon,
  draggable: () => props.draggable,
  dragState: () => dragStateRaw.value,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  loading: () => loadingSet.value,
  isFiltering: () => filtering.value,
  matchesFilter,
})

defineExpose({
  expandAll() {
    const next = new Set<XfTreeNodeKey>()
    for (const node of flat.value) if (node.children?.length) next.add(node.key)
    commitExpanded(next)
  },
  collapseAll() {
    commitExpanded(new Set())
  },
  getAllKeys: () => flat.value.map((node) => node.key),
  findNode,
})

const classes = computed(() => [
  ns.b(),
  ns.is('show-line', props.showLine),
  ns.is('block-node', props.blockNode),
])
</script>

<template>
  <div
    v-if="!virtual"
    ref="rootRef"
    :class="classes"
    role="tree"
    :aria-multiselectable="multiple || undefined"
  >
    <XfTreeNode v-for="node in data" :key="node.key" :node="node" :depth="0" />
  </div>
  <div
    v-else
    ref="rootRef"
    :class="[classes, ns.e('virtual')]"
    :style="{ height: `${height}px` }"
    role="tree"
    :aria-multiselectable="multiple || undefined"
    @scroll="onScroll"
  >
    <div :class="ns.e('virtual-inner')" :style="{ height: `${visibleRows.length * itemHeight}px` }">
      <div :style="{ transform: `translateY(${windowRange.start * itemHeight}px)` }">
        <XfTreeNode
          v-for="row in virtualRows"
          :key="row.node.key"
          :node="row.node"
          :depth="row.depth"
        />
      </div>
    </div>
  </div>
</template>
