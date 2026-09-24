<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { usePopper } from '../../composables/usePopper'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import TimePanel from '../date-picker/TimePanel.vue'
import { coerceDate, formatDate, parseDate } from '../date-picker/datetime'
import type { XfTimePickerProps } from './time-picker'

defineOptions({ name: 'XfTimePicker' })

const props = withDefaults(defineProps<XfTimePickerProps>(), {
  clearable: true,
  editable: true,
  rangeSeparator: '至',
  showNow: true,
  hourStep: 1,
  minuteStep: 1,
  secondStep: 1,
})

const emit = defineEmits<{
  'update:modelValue': [value: XfTimePickerProps['modelValue']]
  change: [value: XfTimePickerProps['modelValue']]
  clear: []
}>()

const ns = useNamespace('time-picker')
const popper = usePopper({ matchWidth: false })
const { disabled, size, status, notify } = useFormControl(props)
const hovering = ref(false)
const picked = ref<Date[]>([])
const drafts = ref<Date[]>([new Date(), new Date()])
const texts = ref(['', ''])
const committed = ref(false)

const pattern = computed(() => props.format || (props.use12Hours ? 'hh:mm:ss A' : 'HH:mm:ss'))
const hasValue = computed(() => picked.value.some(Boolean) || texts.value.some(Boolean))
const showClear = computed(() => props.clearable && !disabled.value && !props.readonly && hovering.value && hasValue.value)
const startPlaceholder = computed(() => props.startPlaceholder ?? '开始时间')
const endPlaceholder = computed(() => props.endPlaceholder ?? '结束时间')

function readModel() {
  const value = props.modelValue
  if (value == null || value === '') return [] as Date[]
  const list = Array.isArray(value) ? value : [value]
  return list.map((item) => coerceDate(item, props.valueFormat || props.format)).filter((item): item is Date => !!item)
}

function clockOn(base: Date | undefined, clock: Date) {
  const next = new Date((base ?? new Date()).getTime())
  next.setHours(clock.getHours(), clock.getMinutes(), clock.getSeconds(), 0)
  return next
}

function parseClock(text: string, base?: Date) {
  const parsed = parseDate(text, pattern.value)
  return parsed ? clockOn(base, parsed) : null
}

function syncText() {
  texts.value = [picked.value[0] ? formatDate(picked.value[0], pattern.value) : '', picked.value[1] ? formatDate(picked.value[1], pattern.value) : '']
}

function order(dates: Date[]) {
  if (!props.range || dates.length < 2) return dates
  return dates[1].getTime() < dates[0].getTime() ? [dates[1], dates[0]] : dates
}

function emitModel(dates: Date[]) {
  const next = order(dates)
  picked.value = next
  const serialized = next.map((date) => (props.valueFormat ? formatDate(date, props.valueFormat) : date))
  const out = next.length === 0 ? null : props.range ? serialized : serialized[0]
  emit('update:modelValue', out)
  emit('change', out)
  notify('change')
  syncText()
}

function onTime(index: number, value: Date) {
  const next = picked.value.slice()
  next[index] = value
  drafts.value[index] = value
  picked.value = next
  if (!props.range) emitModel([next[0]])
  else if (next[0] && next[1]) emitModel([next[0], next[1]])
  else syncText()
}

function confirm() {
  committed.value = true
  if (props.range) emitModel([picked.value[0] ?? drafts.value[0], picked.value[1] ?? drafts.value[1]])
  else if (!picked.value[0]) emitModel([drafts.value[0]])
  popper.close()
}

function selectNow() {
  const now = new Date()
  drafts.value[0] = now
  committed.value = true
  emitModel([now])
  popper.close()
}

function revertText() {
  picked.value = readModel()
  syncText()
}

function sameInstant(dates: Date[]) {
  const current = readModel()
  const next = order(dates)
  return current.length === next.length && current.every((date, index) => date.getTime() === next[index].getTime())
}

function applyText() {
  if (!props.editable) {
    revertText()
    return
  }
  const current = readModel()
  if (props.range) {
    const start = parseClock(texts.value[0], current[0] ?? drafts.value[0])
    const end = parseClock(texts.value[1], current[1] ?? drafts.value[1])
    if (!start || !end) {
      revertText()
      return
    }
    const pair = order([start, end])
    if (sameInstant(pair)) {
      picked.value = pair
      syncText()
      return
    }
    committed.value = true
    emitModel(pair)
    return
  }
  const parsed = parseClock(texts.value[0], current[0] ?? drafts.value[0])
  if (!parsed) {
    revertText()
    return
  }
  if (sameInstant([parsed])) {
    picked.value = [parsed]
    syncText()
    return
  }
  committed.value = true
  emitModel([parsed])
}

function openPanel() {
  if (disabled.value || props.readonly) return
  if (!popper.visible.value) void popper.open()
}

function clear(event: Event) {
  event.stopPropagation()
  picked.value = []
  texts.value = ['', '']
  emitModel([])
  emit('clear')
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') popper.close()
  if (event.key === 'Enter') {
    event.preventDefault()
    applyText()
    popper.close()
  }
}

watch(
  () => props.modelValue,
  () => {
    if (popper.visible.value) return
    picked.value = readModel()
    if (picked.value[0]) drafts.value[0] = picked.value[0]
    if (picked.value[1]) drafts.value[1] = picked.value[1]
    syncText()
  },
  { immediate: true, deep: true },
)

watch(
  () => popper.visible.value,
  (open) => {
    if (open) {
      picked.value = readModel()
      drafts.value = [picked.value[0] ?? new Date(), picked.value[1] ?? new Date()]
      syncText()
      return
    }
    if (committed.value) committed.value = false
    else applyText()
    notify('blur')
  },
)
</script>

<template>
  <div
    :class="[ns.b(), ns.m(size), ns.is('disabled', disabled), ns.is('range', range), ns.is('error', status === 'error'), ns.is('success', status === 'success')]"
    @mouseenter="hovering = true"
    @mouseleave="hovering = false"
    @keydown="onKeydown"
  >
    <div
      :ref="(el) => (popper.triggerRef.value = el as HTMLElement)"
      :class="ns.e('control')"
      role="combobox"
      :aria-expanded="popper.visible.value"
      aria-haspopup="dialog"
      :aria-disabled="disabled || undefined"
      @click="openPanel"
    >
      <input
        v-model="texts[0]"
        :class="ns.e('input')"
        :placeholder="range ? startPlaceholder : placeholder || '请选择时间'"
        :disabled="disabled"
        :readonly="readonly || !editable"
        @focus="openPanel"
        @keydown.enter.prevent="applyText"
      />
      <span v-if="range" :class="ns.e('separator')">{{ rangeSeparator }}</span>
      <input
        v-if="range"
        v-model="texts[1]"
        :class="ns.e('input')"
        :placeholder="endPlaceholder"
        :disabled="disabled"
        :readonly="readonly || !editable"
        @focus="openPanel"
        @keydown.enter.prevent="applyText"
      />
      <button v-if="showClear" type="button" :class="ns.e('clear')" aria-label="清空" @click="clear">
        <xf-icon name="close" :size="14" />
      </button>
      <xf-icon v-else name="clock" :size="16" :class="ns.e('icon')" />
    </div>
    <Teleport to="body">
      <Transition name="xf-picker">
      <div v-if="popper.visible.value" :ref="(el) => (popper.popperRef.value = el as HTMLElement)" :class="ns.e('panel')" :style="popper.style.value" role="dialog">
        <div :class="[ns.e('body'), ns.is('range', range)]">
          <section :class="ns.e('side')">
            <span v-if="range" :class="ns.e('caption')">开始</span>
            <TimePanel
              :model-value="picked[0] || drafts[0]"
              :format="pattern"
              :use12-hours="use12Hours"
              :hour-step="hourStep"
              :minute-step="minuteStep"
              :second-step="secondStep"
              :hide-disabled="hideDisabled"
              :disabled-hours="disabledHours"
              :disabled-minutes="disabledMinutes"
              :disabled-seconds="disabledSeconds"
              @update:model-value="onTime(0, $event)"
            />
          </section>
          <span v-if="range" :class="ns.e('split')">{{ rangeSeparator }}</span>
          <section v-if="range" :class="ns.e('side')">
            <span :class="ns.e('caption')">结束</span>
            <TimePanel
              :model-value="picked[1] || drafts[1]"
              :format="pattern"
              :use12-hours="use12Hours"
              :hour-step="hourStep"
              :minute-step="minuteStep"
              :second-step="secondStep"
              :hide-disabled="hideDisabled"
              :disabled-hours="disabledHours"
              :disabled-minutes="disabledMinutes"
              :disabled-seconds="disabledSeconds"
              @update:model-value="onTime(1, $event)"
            />
          </section>
        </div>
        <footer :class="ns.e('footer')">
          <button v-if="showNow && !range" type="button" :class="ns.e('link')" @click="selectNow">此刻</button>
          <button type="button" :class="ns.e('ok')" @click="confirm">确定</button>
        </footer>
      </div>
      </Transition>
    </Teleport>
  </div>
</template>
