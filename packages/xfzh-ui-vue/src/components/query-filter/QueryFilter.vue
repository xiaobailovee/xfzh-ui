<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import XfInput from '../input/Input.vue'
import XfInputNumber from '../input-number/InputNumber.vue'
import XfSelect from '../select/Select.vue'
import XfDatePicker from '../date-picker/DatePicker.vue'
import {
  buildQueryDefaults,
  compactQuery,
  toCssSize,
  visibleQueryFields,
  type XfQueryField,
  type XfQueryFilterProps,
} from './query-filter'

defineOptions({ name: 'XfQueryFilter' })

const props = withDefaults(defineProps<XfQueryFilterProps>(), {
  modelValue: undefined,
  fields: () => [],
  columns: 4,
  defaultCollapsedRows: 1,
  collapsible: true,
  defaultCollapsed: false,
  showReset: true,
  loading: false,
  labelWidth: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: Record<string, unknown>]
  search: [value: Record<string, unknown>]
  reset: [value: Record<string, unknown>]
  change: [value: Record<string, unknown>]
}>()

const ns = useNamespace('query-filter')
const inner = ref<Record<string, unknown>>({
  ...buildQueryDefaults(props.fields),
  ...(props.modelValue ?? {}),
})
const collapsed = ref(props.defaultCollapsed)

watch(
  () => props.modelValue,
  (value) => {
    if (value && value !== inner.value) inner.value = { ...value }
  },
  { deep: true },
)

watch(
  () => props.fields,
  (fields) => {
    const defaults = buildQueryDefaults(fields)
    inner.value = { ...defaults, ...inner.value }
  },
)

// 外部 v-model 可能只传一部分字段，这里补全默认值，保证受控与非受控都好用
const model = computed({
  get: () => ({ ...buildQueryDefaults(props.fields), ...inner.value }),
  set: (value: Record<string, unknown>) => {
    inner.value = value
    emit('update:modelValue', value)
  },
})

const columns = computed(() => Math.max(1, props.columns))
const shownFields = computed(() => {
  if (!props.collapsible || !collapsed.value) return props.fields
  return visibleQueryFields(props.fields, columns.value, props.defaultCollapsedRows)
})
const hiddenCount = computed(() => props.fields.length - shownFields.value.length)
const canCollapse = computed(() => props.collapsible && hiddenCount.value > 0)
const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${columns.value}, minmax(0, 1fr))`,
}))
const labelStyle = computed(() => {
  if (props.labelWidth == null) return undefined
  return { width: toCssSize(props.labelWidth, 'auto') }
})

function fieldPlaceholder(field: XfQueryField): string {
  if (field.placeholder) return field.placeholder
  if (field.type === 'select') return '请选择'
  if (field.type === 'number') return '请输入数值'
  if (field.type === 'date') return '选择日期'
  return '请输入'
}

function setValue(field: XfQueryField, value: unknown) {
  model.value = { ...model.value, [field.name]: value }
  emit('change', compactQuery(model.value))
}

function onInput(field: XfQueryField, value: string | number | undefined) {
  setValue(field, value)
}

function onChange(field: XfQueryField, value: unknown) {
  setValue(field, value)
}

function submit() {
  emit('search', compactQuery(model.value))
}

function reset() {
  const defaults = buildQueryDefaults(props.fields)
  model.value = defaults
  emit('reset', compactQuery(defaults))
  emit('search', compactQuery(defaults))
}

function toggleCollapse() {
  collapsed.value = !collapsed.value
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter') submit()
}

defineExpose({ submit, reset, model })
</script>

<template>
  <form :class="ns.b()" @submit.prevent="submit" @keydown="onKeydown">
    <div :class="ns.e('fields')" :style="gridStyle">
      <div
        v-for="field in shownFields"
        :key="field.name"
        :class="ns.e('field')"
        :style="{ gridColumn: `span ${Math.max(1, Math.min(columns, field.span ?? 1))}` }"
      >
        <span v-if="field.label" :class="ns.e('label')" :style="labelStyle">{{ field.label }}</span>
        <div :class="ns.e('control')">
          <slot :name="`field-${field.name}`" :field="field" :value="model[field.name]" :set-value="(value: unknown) => setValue(field, value)">
            <xf-select
              v-if="field.type === 'select'"
              :class="ns.e('widget')"
              :model-value="(model[field.name] as any)"
              :options="field.options ?? []"
              :multiple="field.multiple"
              :filterable="field.filterable"
              clearable
              :placeholder="fieldPlaceholder(field)"
              @update:model-value="(value: any) => onChange(field, value)"
            />
            <xf-date-picker
              v-else-if="field.type === 'date' || field.type === 'daterange'"
              :class="ns.e('widget')"
              :model-value="(model[field.name] as any)"
              :type="field.type"
              :value-format="field.valueFormat ?? (field.type === 'daterange' ? 'YYYY-MM-DD' : 'YYYY-MM-DD')"
              :placeholder="fieldPlaceholder(field)"
              clearable
              @update:model-value="(value: any) => onChange(field, value)"
            />
            <xf-input-number
              v-else-if="field.type === 'number'"
              :class="ns.e('widget')"
              :model-value="(model[field.name] as any)"
              :placeholder="fieldPlaceholder(field)"
              controls
              @update:model-value="(value: any) => onChange(field, value)"
            />
            <xf-input
              v-else-if="field.type !== 'custom'"
              :class="ns.e('widget')"
              :model-value="(model[field.name] as any)"
              :placeholder="fieldPlaceholder(field)"
              clearable
              @update:model-value="(value: string) => onInput(field, value)"
            />
          </slot>
        </div>
      </div>
    </div>

    <div :class="ns.e('actions')">
      <div :class="ns.e('actions-start')">
        <slot name="actions" :model="model" :submit="submit" :reset="reset" />
      </div>
      <div :class="ns.e('actions-end')">
        <button v-if="canCollapse" type="button" :class="ns.e('link')" :aria-expanded="!collapsed" @click="toggleCollapse">
          <span>{{ collapsed ? `展开全部（还有 ${hiddenCount} 项）` : '收起' }}</span>
          <xf-icon :name="collapsed ? 'chevron-down' : 'chevron-up'" :size="14" />
        </button>
        <button v-if="showReset" type="button" :class="ns.e('btn')" :disabled="loading" @click="reset">
          <xf-icon name="rotate-ccw" :size="14" />
          <span>重置</span>
        </button>
        <button type="submit" :class="[ns.e('btn'), ns.e('btn--primary')]" :disabled="loading">
          <xf-icon :name="loading ? 'loading' : 'search'" :size="14" :spin="loading" />
          <span>查询</span>
        </button>
      </div>
    </div>
  </form>
</template>
