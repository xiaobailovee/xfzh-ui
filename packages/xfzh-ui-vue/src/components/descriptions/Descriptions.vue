<script setup lang="ts">
import { computed, defineComponent, provide, reactive, useSlots, type PropType, type VNode } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import {
  descriptionsContextKey,
  toCssSize,
  toRows,
  type XfDescriptionCell,
  type XfDescriptionsItemRecord,
  type XfDescriptionsProps,
} from './descriptions'

defineOptions({ name: 'XfDescriptions' })

const VNodeView = defineComponent({
  name: 'XfDescriptionsVNodeView',
  props: {
    vnode: { type: [Object, Array] as PropType<unknown>, default: null },
  },
  setup(props) {
    return () => props.vnode as VNode | VNode[] | null
  },
})

const props = withDefaults(defineProps<XfDescriptionsProps>(), {
  column: 3,
  bordered: false,
  layout: 'horizontal',
  colon: true,
  items: () => [],
})

const ns = useNamespace('descriptions')
const config = useConfig()
const slots = useSlots()
const collected = reactive<XfDescriptionsItemRecord[]>([])
const stamp = computed(() => collected.length)
let seq = 0

function register(item: XfDescriptionsItemRecord) {
  if (!item.id) {
    seq += 1
    item.id = seq
  }
  collected.push(item)
  return () => {
    const index = collected.indexOf(item)
    if (index >= 0) collected.splice(index, 1)
  }
}

provide(descriptionsContextKey, {
  colon: computed(() => props.colon !== false),
  layout: computed(() => props.layout),
  stamp,
  register,
})

const size = computed(() => props.size ?? config.value.size)

const dataCells = computed<XfDescriptionCell[]>(() =>
  (props.items ?? []).map((item, index) => ({
    key: `data-${index}`,
    label: item.label ?? '',
    value: item.value,
    span: item.span ?? 1,
    labelAlign: item.labelAlign,
    align: item.align,
  })),
)

const slotCells = computed<XfDescriptionCell[]>(() =>
  collected.map((item) => ({
    key: `slot-${item.id}`,
    label: item.label(),
    span: item.span(),
    labelAlign: item.labelAlign?.(),
    align: item.align?.(),
    labelNodes: item.labelNodes(),
    valueNodes: item.valueNodes(),
  })),
)

const cells = computed(() => (dataCells.value.length ? dataCells.value : slotCells.value))
const rows = computed(() => toRows(cells.value, props.column))
const hasHeader = computed(() => Boolean(props.title || props.extra || slots.title || slots.extra))
const labelWidth = computed(() => toCssSize(props.labelWidth))

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.m(props.layout),
  ns.is('bordered', props.bordered),
])

</script>

<template>
  <div :class="classes">
    <div v-if="hasHeader" :class="ns.e('header')">
      <div :class="ns.e('title')">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="extra || $slots.extra" :class="ns.e('extra')">
        <slot name="extra">{{ extra }}</slot>
      </div>
    </div>
    <div :class="ns.e('view')" :style="labelWidth ? { '--xf-descriptions-label-width': labelWidth } : undefined">
      <table :class="ns.e('table')">
        <tbody>
          <template v-if="layout === 'vertical'">
            <template v-for="(row, rowIndex) in rows" :key="`v-${rowIndex}`">
              <tr>
                <th
                  v-for="cell in row"
                  :key="`${cell.key}-label`"
                  :class="[ns.e('label'), ns.is(cell.labelAlign ?? 'left')]"
                  :colspan="cell.span"
                >
                  <VNodeView v-if="cell.labelNodes" :vnode="cell.labelNodes" />
                  <template v-else>{{ cell.label }}</template>
                  <span v-if="colon" :class="ns.e('colon')">:</span>
                </th>
              </tr>
              <tr>
                <td
                  v-for="cell in row"
                  :key="`${cell.key}-value`"
                  :class="[ns.e('content'), ns.is(cell.align ?? 'left')]"
                  :colspan="cell.span"
                >
                  <VNodeView v-if="cell.valueNodes" :vnode="cell.valueNodes" />
                  <template v-else>{{ cell.value }}</template>
                </td>
              </tr>
            </template>
          </template>
          <template v-else>
            <tr v-for="(row, rowIndex) in rows" :key="`h-${rowIndex}`">
              <template v-for="cell in row" :key="cell.key">
                <th :class="[ns.e('label'), ns.is(cell.labelAlign ?? 'left')]" :style="labelWidth ? { width: labelWidth } : undefined">
                  <VNodeView v-if="cell.labelNodes" :vnode="cell.labelNodes" />
                  <template v-else>{{ cell.label }}</template>
                  <span v-if="colon && !bordered" :class="ns.e('colon')">:</span>
                </th>
                <td :class="[ns.e('content'), ns.is(cell.align ?? 'left')]" :colspan="Math.max(1, cell.span * 2 - 1)">
                  <VNodeView v-if="cell.valueNodes" :vnode="cell.valueNodes" />
                  <template v-else>{{ cell.value }}</template>
                </td>
              </template>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    <div v-if="$slots.default && !items.length" :class="ns.e('items')">
      <slot />
    </div>
  </div>
</template>
