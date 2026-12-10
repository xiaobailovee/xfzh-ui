<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { usePopper } from '../../composables/usePopper'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import XfTreeNodes from './TreeNodes.vue'
import type { XfTreeNode, XfTreeSelectProps } from './tree-select'

defineOptions({ name: 'XfTreeSelect' })

const props = withDefaults(defineProps<XfTreeSelectProps>(), {
  data: () => [],
  placeholder: '请选择',
})

const emit = defineEmits<{
  'update:modelValue': [value: XfTreeSelectProps['modelValue']]
  change: [value: XfTreeSelectProps['modelValue']]
  clear: []
}>()

const ns = useNamespace('tree-select')
const popper = usePopper()
const { disabled, size, status, notify } = useFormControl(props)
const expanded = reactive<Record<string, boolean>>({})
const queryText = ref('')

function walk(nodes: XfTreeNode[], visit: (node: XfTreeNode) => void) {
  for (const node of nodes) {
    visit(node)
    if (node.children?.length) walk(node.children, visit)
  }
}

watch(
  () => props.data,
  (nodes) => {
    if (!props.defaultExpandAll) return
    walk(nodes, (node) => {
      if (node.children?.length) expanded[String(node.value)] = true
    })
  },
  { immediate: true },
)

function findNode(nodes: XfTreeNode[], value: string | number): XfTreeNode | undefined {
  for (const node of nodes) {
    if (node.value === value) return node
    const child = node.children ? findNode(node.children, value) : undefined
    if (child) return child
  }
  return undefined
}

const selectedValues = computed<Array<string | number>>(() => {
  if (props.multiple) return Array.isArray(props.modelValue) ? props.modelValue : []
  if (props.modelValue === undefined || props.modelValue === null || props.modelValue === '') return []
  return [props.modelValue as string | number]
})

const label = computed(() =>
  selectedValues.value.map((value) => findNode(props.data, value)?.label ?? String(value)).join('、'),
)

const flat = computed(() => {
  const rows: XfTreeNode[] = []
  const keyword = queryText.value.trim().toLowerCase()
  if (!keyword) return rows
  walk(props.data, (node) => {
    if (node.label.toLowerCase().includes(keyword)) rows.push(node)
  })
  return rows
})

function descendants(node: XfTreeNode): Array<string | number> {
  const values = node.disabled ? [] : [node.value]
  for (const child of node.children ?? []) values.push(...descendants(child))
  return values
}

function commit(value: XfTreeSelectProps['modelValue']) {
  emit('update:modelValue', value)
  emit('change', value)
  notify('change')
}

function pick(node: XfTreeNode) {
  if (node.disabled || disabled.value) return
  if (props.multiple) {
    const bundle = props.checkStrictly ? [node.value] : descendants(node)
    const current = new Set(selectedValues.value)
    const allOn = bundle.every((value) => current.has(value))
    for (const value of bundle) {
      if (allOn) current.delete(value)
      else current.add(value)
    }
    commit([...current])
    return
  }
  commit(node.value)
  queryText.value = ''
  popper.close()
}

function toggle(value: string | number) {
  const key = String(value)
  expanded[key] = !expanded[key]
}

function clear(event: Event) {
  event.stopPropagation()
  commit(props.multiple ? [] : undefined)
  emit('clear')
}

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('disabled', disabled.value),
  ns.is('open', popper.visible.value),
  ns.is('error', status.value === 'error'),
  ns.is('success', status.value === 'success'),
])
</script>

<template>
  <div :class="classes">
    <div
      :ref="(el) => (popper.triggerRef.value = el as HTMLElement)"
      :class="ns.e('trigger')"
      role="combobox"
      tabindex="0"
      :aria-disabled="disabled || undefined"
      @click="disabled ? undefined : popper.toggle()"
      @keydown.esc="popper.close()"
      @blur="notify('blur')"
    >
      <input
        v-if="filterable"
        :class="ns.e('search')"
        :value="popper.visible.value ? queryText : label"
        :placeholder="placeholder"
        @input="queryText = ($event.target as HTMLInputElement).value"
        @click.stop="popper.open()"
      />
      <span v-else :class="label ? ns.e('value') : ns.e('placeholder')">{{ label || placeholder }}</span>
      <xf-icon v-if="clearable && selectedValues.length" name="close" :size="14" :class="ns.e('clear')" @click="clear" />
      <xf-icon name="chevron-down" :size="16" :class="ns.e('arrow')" />
    </div>
    <Teleport to="body">
      <Transition name="xf-popup">
        <div
          v-if="popper.visible.value"
          :ref="(el) => (popper.popperRef.value = el as HTMLElement)"
          :class="ns.e('panel')"
          :style="popper.style.value"
        >
          <template v-if="filterable && queryText.trim()">
            <button
              v-for="node in flat"
              :key="node.value"
              type="button"
              :class="[ns.e('node'), ns.is('selected', selectedValues.includes(node.value))]"
              :disabled="node.disabled"
              @click="pick(node)"
            >
              {{ node.label }}
            </button>
            <div v-if="!flat.length" :class="ns.e('empty')">无匹配结果</div>
          </template>
          <xf-tree-nodes
            v-else
            :nodes="data"
            :expanded="expanded"
            :selected="selectedValues"
            :multiple="multiple"
            @toggle="toggle"
            @pick="pick"
          />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
