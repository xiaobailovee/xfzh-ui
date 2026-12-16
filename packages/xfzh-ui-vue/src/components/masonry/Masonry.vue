<script lang="ts">
import {
  Comment,
  Fragment,
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
  watch,
  type PropType,
  type VNode,
} from 'vue'
import { useBreakpoint } from '../../composables/useBreakpoint'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  computeMasonryLayout,
  normalizeColumns,
  normalizeMasonryGutter,
  type XfMasonryHeightData,
  type XfMasonryItem,
  type XfMasonryLayout,
  type XfMasonryProps,
} from './masonry'

interface Entry {
  key: string | number
  index: number
  item?: XfMasonryItem
  vnode?: VNode
}

function isVNodeLike(value: unknown): value is VNode {
  return typeof value === 'object' && value !== null && 'type' in value
}

function toVNode(value: unknown): VNode | null {
  if (value == null || typeof value === 'boolean') return null
  if (Array.isArray(value)) {
    return h(
      Fragment,
      value.map((child) => toVNode(child)).filter((child): child is VNode => child != null),
    )
  }
  if (isVNodeLike(value)) return value
  return h('span', String(value))
}

/** 把默认插槽里的子节点摊平成数组，展开 Fragment，跳过注释与空白文本 */
function flattenSlotNodes(nodes: VNode[]): VNode[] {
  const out: VNode[] = []
  for (const vnode of nodes) {
    if (vnode.type === Fragment) {
      if (Array.isArray(vnode.children)) out.push(...flattenSlotNodes(vnode.children as VNode[]))
      continue
    }
    if (vnode.type === Comment) continue
    if (typeof vnode.children === 'string' && !vnode.children.trim() && typeof vnode.type === 'symbol') {
      continue
    }
    out.push(vnode)
  }
  return out
}

export default defineComponent({
  name: 'XfMasonry',
  props: {
    columns: {
      type: [Number, Object] as PropType<XfMasonryProps['columns']>,
      default: 3,
    },
    gutter: {
      type: [Number, Array, Object] as PropType<XfMasonryProps['gutter']>,
      default: 0,
    },
    items: {
      type: Array as PropType<XfMasonryItem[]>,
      default: undefined,
    },
    itemRender: {
      type: Function as PropType<XfMasonryProps['itemRender']>,
      default: undefined,
    },
    fresh: {
      type: Boolean,
      default: false,
    },
  },
  emits: {
    'layout-change': (_info: Array<{ key: string | number; column: number }>) => true,
  },
  setup(props, { emit, slots, expose }) {
    const ns = useNamespace('masonry')
    const breakpoint = useBreakpoint()
    const rootRef = ref<HTMLElement | null>(null)

    const columnCount = computed(() => normalizeColumns(props.columns, breakpoint.value))
    const gutterPair = computed(() => normalizeMasonryGutter(props.gutter, breakpoint.value))

    /** 每次渲染更新，供测量与布局复用 */
    let currentEntries: Entry[] = []
    /** 测得的高度，key → 像素。未测量的条目按 0 参与布局 */
    const measured = ref<Map<string | number, number>>(new Map())
    const itemEls = new Map<string | number, HTMLElement>()
    let observer: ResizeObserver | null = null
    let observed = new Set<Element>()
    let frame = 0
    let lastLayout = ''

    function setItemEl(key: string | number, el: unknown) {
      if (el instanceof HTMLElement) itemEls.set(key, el)
      else itemEls.delete(key)
    }

    function layoutOf(entries: Entry[], heights: Map<string | number, number>): XfMasonryLayout {
      const data: XfMasonryHeightData[] = entries.map((entry) => [
        entry.key,
        entry.item?.height ?? heights.get(entry.key) ?? 0,
        entry.item?.column,
      ])
      return computeMasonryLayout(data, columnCount.value, gutterPair.value[1])
    }

    function reportLayout(entries: Entry[], layout: XfMasonryLayout) {
      const summary = entries.map((entry) => ({
        key: entry.key,
        column: layout.positions.get(entry.key)?.column ?? 0,
      }))
      const signature = JSON.stringify(summary)
      if (signature !== lastLayout) {
        lastLayout = signature
        if (entries.length > 0) emit('layout-change', summary)
      }
    }

    function measure() {
      const entries = currentEntries
      const next = new Map<string | number, number>()
      let changed = false
      for (const entry of entries) {
        if (entry.item?.height != null) continue
        const el = itemEls.get(entry.key)
        const height = el ? el.getBoundingClientRect().height || el.offsetHeight || 0 : 0
        next.set(entry.key, height)
        if (measured.value.get(entry.key) !== height) changed = true
      }
      if (changed || next.size !== measured.value.size) measured.value = next
      reportLayout(entries, layoutOf(entries, measured.value))
    }

    function scheduleMeasure() {
      if (typeof requestAnimationFrame !== 'function') {
        measure()
        return
      }
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        measure()
      })
    }

    function syncObservers() {
      if (typeof ResizeObserver === 'undefined') return
      if (!observer) observer = new ResizeObserver(() => scheduleMeasure())
      const wanted = new Set<Element>()
      if (rootRef.value) wanted.add(rootRef.value)
      if (props.fresh) {
        for (const el of itemEls.values()) wanted.add(el)
      }
      for (const el of observed) {
        if (!wanted.has(el)) observer.unobserve(el)
      }
      for (const el of wanted) {
        if (!observed.has(el)) observer.observe(el)
      }
      observed = wanted
    }

    onMounted(() => {
      measure()
      syncObservers()
    })

    onUpdated(() => {
      scheduleMeasure()
      syncObservers()
    })

    onBeforeUnmount(() => {
      if (frame && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame)
      observer?.disconnect()
      observer = null
      observed.clear()
      itemEls.clear()
    })

    watch(
      () => props.fresh,
      () => syncObservers(),
    )

    function resolveEntries(): Entry[] {
      if (props.items) {
        return props.items.map((item, index) => ({ key: item.key ?? index, index, item }))
      }
      return flattenSlotNodes(slots.default?.() ?? []).map((vnode, index) => ({
        key: index,
        index,
        vnode,
      }))
    }

    function contentOf(entry: Entry, column: number): VNode | null {
      if (entry.vnode) return entry.vnode
      const item = entry.item
      if (!item) return null
      if (item.children != null) return toVNode(item.children)
      if (props.itemRender) return toVNode(props.itemRender({ ...item, index: entry.index, column }))
      const scoped = slots.default?.({ item, index: entry.index, column })
      if (scoped && scoped.length) return h(Fragment, flattenSlotNodes(scoped))
      return h(XfIcon, { name: 'file-text', size: 20 })
    }

    function itemStyle(entry: Entry, layout: XfMasonryLayout) {
      const columns = columnCount.value
      const [hGutter] = gutterPair.value
      const position = layout.positions.get(entry.key)
      const column = position?.column ?? 0
      const available = `(100% - ${(columns - 1) * hGutter}px) / ${columns}`
      return {
        position: 'absolute' as const,
        top: `${position?.top ?? 0}px`,
        left: `calc(${available} * ${column} + ${column * hGutter}px)`,
        width: `calc(${available})`,
      }
    }

    expose({
      measure: scheduleMeasure,
      getElement: () => rootRef.value,
    })

    return () => {
      const entries = resolveEntries()
      currentEntries = entries
      const layout = layoutOf(entries, measured.value)

      return h(
        'div',
        {
          ref: rootRef,
          class: ns.b(),
          style: { height: `${layout.totalHeight}px` },
          onLoadcapture: scheduleMeasure,
          onErrorcapture: scheduleMeasure,
        },
        entries.map((entry) => {
          const column = layout.positions.get(entry.key)?.column ?? 0
          return h(
            'div',
            {
              key: entry.key,
              ref: (el: unknown) => setItemEl(entry.key, el),
              class: ns.e('item'),
              style: itemStyle(entry, layout),
            },
            [contentOf(entry, column)],
          )
        }),
      )
    }
  },
})
</script>
