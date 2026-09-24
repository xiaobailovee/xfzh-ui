<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { usePopper } from '../../composables/usePopper'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import TimePanel from './TimePanel.vue'
import type { XfDatePickerProps, XfDateShortcut } from './date-picker'
import {
  addDays,
  addMonths,
  addYears,
  applyTime,
  buildMonthGrid,
  coerceDate,
  compareUnit,
  defaultFormat,
  eachDay,
  formatDate,
  initialPanel,
  isMultipleType,
  isRangeType,
  isSameDay,
  isSameMonth,
  parseDate,
  quarterOf,
  startOfDay,
  startOfMonth,
  startOfQuarter,
  startOfWeek,
  withTimeType,
  yearPage,
  type XfDatePanel,
} from './datetime'

defineOptions({ name: 'XfDatePicker' })

const props = withDefaults(defineProps<XfDatePickerProps>(), {
  type: 'date',
  clearable: true,
  editable: true,
  rangeSeparator: '至',
  showToday: true,
  showNow: true,
  firstDayOfWeek: 1,
  hourStep: 1,
  minuteStep: 1,
  secondStep: 1,
})

const emit = defineEmits<{
  'update:modelValue': [value: XfDatePickerProps['modelValue']]
  change: [value: XfDatePickerProps['modelValue']]
  clear: []
}>()

const ns = useNamespace('date-picker')
const popper = usePopper({ matchWidth: false })
const { disabled, size, status, notify } = useFormControl(props)
const hovering = ref(false)
const view = ref(startOfMonth(new Date()))
const rightView = ref(addMonths(view.value, 1))
const yearCursor = ref(view.value.getFullYear())
const panel = ref<XfDatePanel>('day')
const picked = ref<Date[]>([])
const hover = ref<Date | null>(null)
const texts = ref(['', ''])
const committed = ref(false)

const weekNames = ['日', '一', '二', '三', '四', '五', '六']
const monthNames = Array.from({ length: 12 }, (_, index) => `${index + 1}月`)
const quarterNames = ['一季度', '二季度', '三季度', '四季度']

const isRange = computed(() => isRangeType(props.type))
const multiple = computed(() => isMultipleType(props.type))
const withTime = computed(() => withTimeType(props.type, props.showTime))
const pattern = computed(() => props.format || props.valueFormat || defaultFormat(withTime.value && props.type === 'date' ? 'datetime' : withTime.value && props.type === 'daterange' ? 'datetimerange' : props.type))
const unit = computed(() => {
  if (props.type === 'month' || props.type === 'months' || props.type === 'monthrange') return 'month' as const
  if (props.type === 'year' || props.type === 'yearrange') return 'year' as const
  if (props.type === 'quarter' || props.type === 'quarterrange') return 'quarter' as const
  return 'day' as const
})
const needConfirm = computed(() => withTime.value || multiple.value)
const showFooter = computed(
  () => needConfirm.value || (props.showToday && !withTime.value && unit.value === 'day') || (props.showNow && withTime.value),
)
const hasValue = computed(() => picked.value.length > 0 || texts.value.some(Boolean))
const showClear = computed(() => props.clearable && !disabled.value && !props.readonly && hovering.value && hasValue.value)
const startPlaceholder = computed(() => props.startPlaceholder ?? (withTime.value ? '开始时间' : '开始日期'))
const endPlaceholder = computed(() => props.endPlaceholder ?? (withTime.value ? '结束时间' : '结束日期'))
const singlePlaceholder = computed(() => props.placeholder ?? '请选择日期')
const weekdayLabels = computed(() => {
  const start = ((props.firstDayOfWeek % 7) + 7) % 7
  return Array.from({ length: 7 }, (_, index) => weekNames[(start + index) % 7])
})
const years = computed(() => yearPage(yearCursor.value))
const calendars = computed(() => {
  if (!(isRange.value && panel.value === 'day')) return [{ key: 'start', view: view.value, side: 'start' as const }]
  const linked = props.unlinkPanels ? rightView.value : addMonths(view.value, 1)
  return [
    { key: 'start', view: view.value, side: 'start' as const },
    { key: 'end', view: linked, side: 'end' as const },
  ]
})

function readModel() {
  const value = props.modelValue
  if (value == null || value === '') return [] as Date[]
  const list = Array.isArray(value) ? value : [value]
  return list
    .map((item) => coerceDate(item, props.valueFormat || props.format))
    .filter((item): item is Date => !!item)
}

function syncText() {
  if (multiple.value) {
    texts.value = [picked.value.map((date) => formatDate(date, pattern.value)).join('、'), '']
    return
  }
  texts.value = [
    picked.value[0] ? formatDate(picked.value[0], pattern.value) : '',
    picked.value[1] ? formatDate(picked.value[1], pattern.value) : '',
  ]
}

function emitModel(dates: Date[]) {
  const serialized = dates.map((date) => (props.valueFormat ? formatDate(date, props.valueFormat) : date))
  const out = dates.length === 0 ? null : isRange.value || multiple.value ? serialized : serialized[0]
  emit('update:modelValue', out)
  emit('change', out)
  notify('change')
  syncText()
}

function blocked(start: Date, end: Date) {
  if (!props.disabledDate) return false
  if (unit.value === 'day') return eachDay(start, end).some((date) => props.disabledDate!(date))
  if (unit.value === 'month') {
    let cursor = startOfMonth(start)
    const last = startOfMonth(end).getTime()
    while (cursor.getTime() <= last) {
      if (props.disabledDate(cursor)) return true
      cursor = addMonths(cursor, 1)
    }
  }
  return false
}

function choose(dates: Date[], close: boolean) {
  picked.value = dates
  committed.value = close
  emitModel(dates)
  if (close) popper.close()
}

function chooseRange(date: Date) {
  const [start, end] = picked.value
  if (!start || end) {
    picked.value = [date]
    hover.value = null
    return
  }
  let pair: [Date, Date] = compareUnit(date, unit.value) < compareUnit(start, unit.value) ? [date, start] : [start, date]
  if (blocked(pair[0], pair[1])) return
  picked.value = pair
  if (!withTime.value) choose(pair, true)
}

function onDay(date: Date) {
  if (props.disabledDate?.(date)) return
  if (props.type === 'week') {
    choose([startOfWeek(date, props.firstDayOfWeek)], true)
    return
  }
  if (props.type === 'dates') {
    const exists = picked.value.some((item) => isSameDay(item, date))
    picked.value = exists ? picked.value.filter((item) => !isSameDay(item, date)) : [...picked.value, startOfDay(date)]
    return
  }
  if (isRange.value) {
    chooseRange(withTime.value ? applyTime(date, picked.value[0] ?? date) : startOfDay(date))
    return
  }
  if (withTime.value) {
    picked.value = [applyTime(date, picked.value[0] ?? new Date())]
    return
  }
  choose([startOfDay(date)], true)
}

function onMonth(year: number, month: number) {
  const date = new Date(year, month, 1)
  const selecting = props.type === 'month' || props.type === 'months' || props.type === 'monthrange'
  if (selecting && props.disabledDate?.(date)) return
  if (props.type === 'month') {
    choose([date], true)
    return
  }
  if (props.type === 'months') {
    const exists = picked.value.some((item) => isSameMonth(item, date))
    picked.value = exists ? picked.value.filter((item) => !isSameMonth(item, date)) : [...picked.value, date]
    return
  }
  if (props.type === 'monthrange') {
    chooseRange(date)
    return
  }
  view.value = date
  panel.value = 'day'
}

function onQuarter(year: number, quarter: number) {
  const date = startOfQuarter(year, quarter)
  if (props.disabledDate?.(date) && (props.type === 'quarter' || props.type === 'quarterrange')) return
  if (props.type === 'quarter') {
    choose([date], true)
    return
  }
  if (props.type === 'quarterrange') {
    chooseRange(date)
    return
  }
  view.value = date
  panel.value = 'day'
}

function onYear(year: number) {
  const date = new Date(year, 0, 1)
  if ((props.type === 'year' || props.type === 'yearrange') && props.disabledDate?.(date)) return
  if (props.type === 'year') {
    choose([date], true)
    return
  }
  if (props.type === 'yearrange') {
    chooseRange(date)
    return
  }
  view.value = new Date(year, view.value.getMonth(), 1)
  yearCursor.value = year
  if (props.type === 'quarter' || props.type === 'quarterrange') panel.value = 'quarter'
  else panel.value = 'month'
}

function onTime(index: number, value: Date) {
  const next = picked.value.slice()
  const base = next[index]
  if (!base) return
  next[index] = applyTime(base, value)
  picked.value = next
}

function confirm() {
  if (multiple.value) {
    choose(picked.value, true)
    return
  }
  if (isRange.value) {
    if (picked.value.length < 2) return
    choose(picked.value.slice(0, 2), true)
    return
  }
  if (picked.value[0]) choose([picked.value[0]], true)
}

function selectToday() {
  const today = new Date()
  if (props.disabledDate?.(today)) return
  view.value = startOfMonth(today)
  panel.value = 'day'
  onDay(today)
}

function selectNow() {
  const now = new Date()
  if (props.disabledDate?.(now)) return
  view.value = startOfMonth(now)
  if (isRange.value) {
    if (!picked.value[0]) picked.value = [now]
    else if (!picked.value[1]) picked.value = [picked.value[0], now]
    return
  }
  choose([now], true)
}

function applyShortcut(item: XfDateShortcut) {
  const raw = typeof item.value === 'function' ? item.value() : item.value
  const dates = (Array.isArray(raw) ? raw : [raw]).map((entry) => coerceDate(entry)).filter((entry): entry is Date => !!entry)
  if (!dates.length) return
  choose(isRange.value || multiple.value ? dates : [dates[0]], true)
}

function revertText() {
  picked.value = readModel()
  syncText()
}

function sameInstant(dates: Date[]) {
  const current = readModel()
  return current.length === dates.length && current.every((date, index) => date.getTime() === dates[index].getTime())
}

function applyText() {
  if (!props.editable || multiple.value) {
    revertText()
    return
  }
  if (isRange.value) {
    const start = parseDate(texts.value[0], pattern.value)
    const end = parseDate(texts.value[1], pattern.value)
    if (!start || !end || blocked(start, end)) {
      revertText()
      return
    }
    const pair = compareUnit(end, unit.value) < compareUnit(start, unit.value) ? [end, start] : [start, end]
    if (sameInstant(pair)) {
      picked.value = pair
      syncText()
      return
    }
    committed.value = true
    picked.value = pair
    emitModel(pair)
    return
  }
  const parsed = parseDate(texts.value[0], pattern.value)
  if (!parsed || props.disabledDate?.(parsed)) {
    revertText()
    return
  }
  if (sameInstant([parsed])) {
    picked.value = [parsed]
    syncText()
    return
  }
  committed.value = true
  picked.value = [parsed]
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

function moveMonth(side: 'start' | 'end', amount: number) {
  if (isRange.value && props.unlinkPanels && panel.value === 'day') {
    if (side === 'start') view.value = addMonths(view.value, amount)
    else rightView.value = addMonths(rightView.value, amount)
    return
  }
  view.value = addMonths(view.value, amount)
}

function moveYear(side: 'start' | 'end', amount: number) {
  if (panel.value === 'year') {
    yearCursor.value += amount * 12
    return
  }
  if (panel.value === 'day') moveMonth(side, amount * 12)
  else view.value = addYears(view.value, amount)
}

function daysOf(anchor: Date) {
  return buildMonthGrid(anchor, props.firstDayOfWeek)
}

function endBound() {
  const [start, end] = picked.value
  if (!isRange.value || !start) return null
  return end ?? hover.value
}

function inRange(date: Date) {
  const end = endBound()
  const start = picked.value[0]
  if (!start || !end) return false
  const from = Math.min(compareUnit(start, unit.value), compareUnit(end, unit.value))
  const to = Math.max(compareUnit(start, unit.value), compareUnit(end, unit.value))
  const current = compareUnit(date, unit.value)
  return current >= from && current <= to
}

function preview(date: Date) {
  if (!isRange.value) return
  const matches =
    (panel.value === 'day' && unit.value === 'day') ||
    (panel.value === 'month' && unit.value === 'month') ||
    (panel.value === 'year' && unit.value === 'year') ||
    (panel.value === 'quarter' && unit.value === 'quarter')
  if (!matches) return
  hover.value = date
}

function dateStamp(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function isSelected(date: Date) {
  if (props.type === 'week') {
    const start = picked.value[0]
    if (!start) return false
    const from = startOfWeek(start, props.firstDayOfWeek)
    const current = startOfDay(date)
    return current.getTime() >= from.getTime() && current.getTime() <= addDays(from, 6).getTime()
  }
  if (props.type === 'dates') return picked.value.some((item) => isSameDay(item, date))
  if (isRange.value && unit.value === 'day') return picked.value.some((item) => isSameDay(item, date))
  if (withTime.value && picked.value[0]) return isSameDay(picked.value[0], date)
  return picked.value[0] ? isSameDay(picked.value[0], date) : false
}

function monthSelected(year: number, month: number) {
  const date = new Date(year, month, 1)
  if (props.type === 'months' || props.type === 'monthrange') return picked.value.some((item) => isSameMonth(item, date))
  return picked.value[0] ? isSameMonth(picked.value[0], date) : false
}

function yearSelected(year: number) {
  if (props.type === 'yearrange') return picked.value.some((item) => item.getFullYear() === year)
  return picked.value[0]?.getFullYear() === year
}

function quarterSelected(year: number, quarter: number) {
  if (props.type === 'quarterrange') return picked.value.some((item) => quarterOf(item) === quarter && item.getFullYear() === year)
  return !!picked.value[0] && picked.value[0].getFullYear() === year && quarterOf(picked.value[0]) === quarter
}

watch(
  () => props.modelValue,
  () => {
    if (popper.visible.value) return
    picked.value = readModel()
    syncText()
  },
  { immediate: true, deep: true },
)

watch(
  () => popper.visible.value,
  (open) => {
    if (open) {
      picked.value = readModel()
      const fallback = coerceDate(props.defaultValue, props.valueFormat || props.format)
      const anchor = picked.value[0] ?? fallback ?? new Date()
      view.value = startOfMonth(anchor)
      rightView.value = addMonths(view.value, 1)
      yearCursor.value = anchor.getFullYear()
      panel.value = initialPanel(props.type)
      hover.value = null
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
    :class="[ns.b(), ns.m(size), ns.is('disabled', disabled), ns.is('range', isRange), ns.is('error', status === 'error'), ns.is('success', status === 'success')]"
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
        :placeholder="isRange ? startPlaceholder : singlePlaceholder"
        :disabled="disabled"
        :readonly="readonly || !editable"
        @focus="openPanel"
        @keydown.enter.prevent="applyText"
      />
      <span v-if="isRange" :class="ns.e('separator')">{{ rangeSeparator }}</span>
      <input
        v-if="isRange"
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
      <xf-icon v-else name="calendar" :size="16" :class="ns.e('icon')" />
    </div>
    <Teleport to="body">
      <Transition name="xf-picker">
      <div
        v-if="popper.visible.value"
        :ref="(el) => (popper.popperRef.value = el as HTMLElement)"
        :class="ns.e('panel')"
        :style="popper.style.value"
        role="dialog"
      >
        <div v-if="shortcuts?.length" :class="ns.e('shortcuts')">
          <button v-for="item in shortcuts" :key="item.label" type="button" :class="ns.e('shortcut')" @click="applyShortcut(item)">
            {{ item.label }}
          </button>
        </div>
        <div :class="ns.e('main')">
          <div :class="ns.e('grids')">
            <section v-for="calendar in calendars" :key="calendar.key" :class="ns.e('grid')">
              <div :class="ns.e('calendar')">
              <header :class="ns.e('head')">
                <span :class="ns.e('navs')">
                  <button v-if="!(isRange && panel === 'day' && calendar.side === 'end')" type="button" :class="ns.e('nav')" aria-label="上一年" @click="moveYear(calendar.side, -1)">
                    <xf-icon name="chevrons-left" :size="16" />
                  </button>
                  <button v-if="panel === 'day' && !(isRange && calendar.side === 'end')" type="button" :class="ns.e('nav')" aria-label="上一月" @click="moveMonth(calendar.side, -1)">
                    <xf-icon name="chevron-left" :size="16" />
                  </button>
                </span>
                <span :class="ns.e('title')">
                  <template v-if="panel === 'day'">
                    <button type="button" @click="panel = 'year'">{{ calendar.view.getFullYear() }}年</button>
                    <button type="button" @click="panel = 'month'">{{ calendar.view.getMonth() + 1 }}月</button>
                  </template>
                  <button v-else-if="panel === 'month' || panel === 'quarter'" type="button" @click="panel = 'year'">{{ view.getFullYear() }}年</button>
                  <span v-else>{{ years[0] }}年 - {{ years[11] }}年</span>
                </span>
                <span :class="ns.e('navs')">
                  <button v-if="panel === 'day' && !(isRange && calendar.side === 'start')" type="button" :class="ns.e('nav')" aria-label="下一月" @click="moveMonth(calendar.side, 1)">
                    <xf-icon name="chevron-right" :size="16" />
                  </button>
                  <button v-if="!(isRange && panel === 'day' && calendar.side === 'start')" type="button" :class="ns.e('nav')" aria-label="下一年" @click="moveYear(calendar.side, 1)">
                    <xf-icon name="chevrons-right" :size="16" />
                  </button>
                </span>
              </header>
              <template v-if="panel === 'day'">
                <div :class="ns.e('weeks')">
                  <span v-for="label in weekdayLabels" :key="label">{{ label }}</span>
                </div>
                <div :class="ns.e('days')">
                  <button
                    v-for="date in daysOf(calendar.view)"
                    :key="`${calendar.key}-${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`"
                    type="button"
                    :class="[ns.e('cell'), ns.is('outside', !isSameMonth(date, calendar.view)), ns.is('today', isSameDay(date, new Date())), ns.is('selected', isSelected(date)), ns.is('in-range', inRange(date)), ns.is('disabled', !!disabledDate?.(date))]"
                    :data-date="dateStamp(date)"
                    :disabled="!!disabledDate?.(date)"
                    @mouseenter="preview(date)"
                    @click="onDay(date)"
                  >
                    {{ date.getDate() }}
                  </button>
                </div>
              </template>
              <div v-else-if="panel === 'month'" :class="ns.e('months')">
                <button
                  v-for="(label, month) in monthNames"
                  :key="label"
                  type="button"
                  :class="[ns.e('cell'), ns.is('selected', monthSelected(view.getFullYear(), month)), ns.is('in-range', type === 'monthrange' && inRange(new Date(view.getFullYear(), month, 1))), ns.is('disabled', !!disabledDate?.(new Date(view.getFullYear(), month, 1)))]"
                  @mouseenter="preview(new Date(view.getFullYear(), month, 1))"
                  @click="onMonth(view.getFullYear(), month)"
                >
                  {{ label }}
                </button>
              </div>
              <div v-else-if="panel === 'quarter'" :class="ns.e('quarters')">
                <button
                  v-for="(label, index) in quarterNames"
                  :key="label"
                  type="button"
                  :class="[ns.e('cell'), ns.is('selected', quarterSelected(view.getFullYear(), index + 1)), ns.is('in-range', type === 'quarterrange' && inRange(startOfQuarter(view.getFullYear(), index + 1)))]"
                  @mouseenter="preview(startOfQuarter(view.getFullYear(), index + 1))"
                  @click="onQuarter(view.getFullYear(), index + 1)"
                >
                  {{ label }}
                </button>
              </div>
              <div v-else :class="ns.e('years')">
                <button
                  v-for="year in years"
                  :key="year"
                  type="button"
                  :class="[ns.e('cell'), ns.is('selected', yearSelected(year)), ns.is('in-range', type === 'yearrange' && inRange(new Date(year, 0, 1)))]"
                  @mouseenter="preview(new Date(year, 0, 1))"
                  @click="onYear(year)"
                >
                  {{ year }}
                </button>
              </div>
              </div>
              <TimePanel
                v-if="withTime && panel === 'day'"
                :model-value="picked[calendar.side === 'start' ? 0 : 1] || calendar.view"
                :format="use12Hours ? 'hh:mm:ss A' : 'HH:mm:ss'"
                :use12-hours="use12Hours"
                :hour-step="hourStep"
                :minute-step="minuteStep"
                :second-step="secondStep"
                :disabled="calendar.side === 'end' ? !picked[1] : !picked[0]"
                :disabled-hours="disabledHours"
                :disabled-minutes="disabledMinutes"
                :disabled-seconds="disabledSeconds"
                @update:model-value="onTime(calendar.side === 'start' ? 0 : 1, $event)"
              />
            </section>
          </div>
          <footer v-if="showFooter" :class="ns.e('footer')">
            <button v-if="showToday && !withTime && unit === 'day'" type="button" :class="ns.e('link')" @click="selectToday">今天</button>
            <button v-if="showNow && withTime" type="button" :class="ns.e('link')" @click="selectNow">此刻</button>
            <button v-if="needConfirm" type="button" :class="ns.e('ok')" @click="confirm">确定</button>
          </footer>
        </div>
      </div>
      </Transition>
    </Teleport>
  </div>
</template>
