<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  duplicateKeys,
  stripRows,
  toRows,
  type XfKeyValueEditorProps,
  type XfKeyValueItem,
  type XfKeyValueRow,
} from './key-value-editor'

defineOptions({ name: 'XfKeyValueEditor' })

const props = withDefaults(defineProps<XfKeyValueEditorProps>(), {
  modelValue: () => [],
  keyPlaceholder: '键',
  valuePlaceholder: '值',
  disabled: false,
  addable: true,
  removable: true,
  addText: '添加一项',
  max: 0,
  uniqueKeys: true,
  emptyText: '暂无键值对',
})

const emit = defineEmits<{
  'update:modelValue': [value: XfKeyValueItem[]]
  change: [value: XfKeyValueItem[]]
  remove: [index: number]
  add: []
}>()

const ns = useNamespace('key-value-editor')
let seed = 0

const rows = ref<XfKeyValueRow[]>(toRows(props.modelValue, seed))
seed += rows.value.length

watch(
  () => props.modelValue,
  (value) => {
    // 外部传入与内部不一致时才同步，避免输入过程中光标跳动
    const current = stripRows(rows.value)
    if (JSON.stringify(current) === JSON.stringify((value ?? []).map((item) => ({ key: item.key ?? '', value: item.value ?? '', ...(item.disabled ? { disabled: true } : {}) })))) return
    rows.value = toRows(value, seed)
    seed += rows.value.length
  },
  { deep: true },
)

const duplicates = computed(() => (props.uniqueKeys ? duplicateKeys(stripRows(rows.value)) : new Set<string>()))
const canAdd = computed(() => {
  if (!props.addable || props.disabled) return false
  if (props.max > 0 && rows.value.length >= props.max) return false
  return true
})

function commit() {
  const next = stripRows(rows.value)
  emit('update:modelValue', next)
  emit('change', next)
}

function addRow() {
  if (!canAdd.value) return
  rows.value = [...rows.value, { id: ++seed, key: '', value: '' }]
  emit('add')
  commit()
}

function removeRow(index: number) {
  if (props.disabled || rows.value[index]?.disabled) return
  rows.value = rows.value.filter((_, i) => i !== index)
  emit('remove', index)
  commit()
}

function updateKey(index: number, event: Event) {
  const row = rows.value[index]
  if (!row) return
  row.key = (event.target as HTMLInputElement).value
  commit()
}

function updateValue(index: number, event: Event) {
  const row = rows.value[index]
  if (!row) return
  row.value = (event.target as HTMLInputElement).value
  commit()
}

function isDuplicate(index: number): boolean {
  const key = rows.value[index]?.key.trim() ?? ''
  return Boolean(key) && duplicates.value.has(key)
}

defineExpose({ addRow })
</script>

<template>
  <div :class="[ns.b(), ns.is('disabled', disabled)]">
    <div v-if="rows.length === 0" :class="ns.e('empty')">
      <slot name="empty">{{ emptyText }}</slot>
    </div>

    <div v-else :class="ns.e('rows')">
      <div
        v-for="(row, index) in rows"
        :key="row.id"
        :class="[ns.e('row'), ns.is('disabled', row.disabled), ns.is('duplicate', isDuplicate(index))]"
      >
        <input
          type="text"
          :class="[ns.e('input'), ns.e('input--key'), ns.is('error', isDuplicate(index))]"
          :value="row.key"
          :placeholder="keyPlaceholder"
          :aria-label="`${keyPlaceholder} ${index + 1}`"
          :disabled="disabled || row.disabled"
          :title="isDuplicate(index) ? '键重复，请修改' : undefined"
          @input="updateKey(index, $event)"
        />
        <span :class="ns.e('sep')" aria-hidden="true">=</span>
        <input
          type="text"
          :class="[ns.e('input'), ns.e('input--value')]"
          :value="row.value"
          :placeholder="valuePlaceholder"
          :aria-label="`${valuePlaceholder} ${index + 1}`"
          :disabled="disabled || row.disabled"
          @input="updateValue(index, $event)"
        />
        <button
          v-if="removable"
          type="button"
          :class="ns.e('remove')"
          :disabled="disabled || row.disabled"
          :aria-label="`删除第 ${index + 1} 项`"
          title="删除"
          @click="removeRow(index)"
        >
          <xf-icon name="trash" :size="14" />
        </button>
      </div>
    </div>

    <div v-if="canAdd || $slots.actions" :class="ns.e('footer')">
      <button v-if="canAdd" type="button" :class="ns.e('add')" @click="addRow">
        <xf-icon name="plus" :size="14" />
        <span>{{ addText }}</span>
      </button>
      <slot name="actions" :items="stripRows(rows)" />
    </div>
  </div>
</template>
