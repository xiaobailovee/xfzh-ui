<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { usePopper } from '../../composables/usePopper'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import type { XfCascaderOption, XfCascaderProps } from './cascader'

defineOptions({ name: 'XfCascader' })

const props = withDefaults(defineProps<XfCascaderProps>(), {
  modelValue: () => [],
  options: () => [],
  placeholder: '请选择',
  showAllLevels: true,
  separator: ' / ',
})

const emit = defineEmits<{
  'update:modelValue': [value: Array<string | number>]
  change: [value: Array<string | number>, options: XfCascaderOption[]]
  clear: []
}>()

const ns = useNamespace('cascader')
const popper = usePopper({ matchWidth: false })
const { disabled, size, status, notify } = useFormControl(props)
const expanded = ref<Array<string | number>>([])
const query = ref('')

function findPath(options: XfCascaderOption[], values: Array<string | number>, trail: XfCascaderOption[] = []): XfCascaderOption[] | null {
  if (!values.length) return trail
  const [head, ...rest] = values
  const found = options.find((option) => option.value === head)
  if (!found) return null
  return findPath(found.children ?? [], rest, [...trail, found])
}

const selectedOptions = computed(() => findPath(props.options, props.modelValue) ?? [])
const label = computed(() => {
  if (!selectedOptions.value.length) return ''
  const names = selectedOptions.value.map((option) => option.label)
  return props.showAllLevels ? names.join(props.separator) : names[names.length - 1]
})

const columns = computed(() => {
  const list: XfCascaderOption[][] = [props.options]
  const path = expanded.value.length ? expanded.value : props.modelValue
  let cursor = props.options
  for (const value of path) {
    const found = cursor.find((option) => option.value === value)
    if (!found?.children?.length) break
    list.push(found.children)
    cursor = found.children
  }
  return list
})

interface FlatPath {
  labels: string
  values: Array<string | number>
  options: XfCascaderOption[]
  disabled: boolean
}

function flatten(options: XfCascaderOption[], trail: XfCascaderOption[] = []): FlatPath[] {
  const rows: FlatPath[] = []
  for (const option of options) {
    const next = [...trail, option]
    if (option.children?.length) rows.push(...flatten(option.children, next))
    else {
      rows.push({
        labels: next.map((item) => item.label).join(props.separator),
        values: next.map((item) => item.value),
        options: next,
        disabled: next.some((item) => item.disabled),
      })
    }
  }
  return rows
}

const suggestions = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  if (!keyword) return []
  return flatten(props.options).filter((row) => row.labels.toLowerCase().includes(keyword))
})

function choose(option: XfCascaderOption, column: number) {
  if (option.disabled || disabled.value) return
  const next = [...expanded.value.slice(0, column), option.value]
  expanded.value = next
  const path = findPath(props.options, next) ?? []
  const leaf = !option.children?.length
  if (leaf || props.changeOnSelect) {
    emit('update:modelValue', next)
    emit('change', next, path)
    notify('change')
  }
  if (leaf) {
    query.value = ''
    popper.close()
  }
}

function pickFlat(row: FlatPath) {
  if (row.disabled) return
  emit('update:modelValue', row.values)
  emit('change', row.values, row.options)
  notify('change')
  query.value = ''
  expanded.value = row.values
  popper.close()
}

function clear(event: Event) {
  event.stopPropagation()
  expanded.value = []
  query.value = ''
  emit('update:modelValue', [])
  emit('change', [], [])
  emit('clear')
  notify('change')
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
        :value="popper.visible.value ? query : label"
        :placeholder="placeholder"
        @input="query = ($event.target as HTMLInputElement).value"
        @click.stop="popper.open()"
      />
      <span v-else :class="label ? ns.e('value') : ns.e('placeholder')">{{ label || placeholder }}</span>
      <xf-icon v-if="clearable && label" name="close" :size="14" :class="ns.e('clear')" @click="clear" />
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
          <div v-if="filterable && query.trim()" :class="ns.e('suggest')">
            <button
              v-for="row in suggestions"
              :key="row.values.join('/')"
              type="button"
              :class="ns.e('option')"
              :disabled="row.disabled"
              @click="pickFlat(row)"
            >
              {{ row.labels }}
            </button>
            <div v-if="!suggestions.length" :class="ns.e('empty')">无匹配结果</div>
          </div>
          <div v-else :class="ns.e('columns')">
            <div v-for="(column, columnIndex) in columns" :key="columnIndex" :class="ns.e('column')">
              <button
                v-for="option in column"
                :key="option.value"
                type="button"
                :class="[ns.e('option'), ns.is('active', expanded[columnIndex] === option.value || modelValue[columnIndex] === option.value)]"
                :disabled="option.disabled"
                @click="choose(option, columnIndex)"
              >
                <span>{{ option.label }}</span>
                <xf-icon v-if="option.children?.length" name="chevron-right" :size="14" />
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
