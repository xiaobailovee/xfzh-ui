<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useSlots, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  addMonths,
  addYears,
  buildMonthGrid,
  coerceDate,
  formatDate,
  isSameDay,
  isSameMonth,
  padNumber,
  startOfDay,
  startOfMonth,
} from '../date-picker/datetime'
import type { XfCalendarMarkStyle, XfCalendarMode, XfCalendarProps, XfCalendarValue } from './calendar'
import { resolveFestival, XF_CALENDAR_FESTIVAL_KINDS, type XfCalendarFestivalKind } from './festivals'
import { isCalendarHoliday } from './holidays'

defineOptions({ name: 'XfCalendar' })

const props = withDefaults(defineProps<XfCalendarProps>(), {
  fullscreen: true,
  firstDayOfWeek: 1,
})

const emit = defineEmits<{
  'update:modelValue': [value: XfCalendarValue]
  change: [value: XfCalendarValue]
  'update:mode': [mode: XfCalendarMode]
  panelChange: [payload: { year: number; month: number; mode: XfCalendarMode }]
}>()

const ns = useNamespace('calendar')
const slots = useSlots()
const headRef = ref<HTMLElement>()
const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']
const today = startOfDay(new Date())
const pickerOpen = ref(false)
const pickerStage = ref<'month' | 'year'>('month')
const yearPage = ref(today.getFullYear() - (today.getFullYear() % 12))
const paneMotion = ref<'forward' | 'back'>('forward')

const selected = computed(() => coerceDate(props.modelValue, props.valueFormat))
const view = ref(startOfMonth(selected.value ?? today))
const localMode = ref<XfCalendarMode>('month')
const innerMode = computed(() => props.mode ?? localMode.value)

watch(selected, (date) => {
  if (date) view.value = startOfMonth(date)
})

const weekStart = computed(() => ((props.firstDayOfWeek % 7) + 7) % 7)
const weekdays = computed(() => Array.from({ length: 7 }, (_, index) => WEEKDAYS[(weekStart.value + index) % 7]))
const days = computed(() => buildMonthGrid(view.value, weekStart.value))
const year = computed(() => view.value.getFullYear())
const month = computed(() => view.value.getMonth() + 1)
const title = computed(() => (innerMode.value === 'year' ? `${year.value}年` : `${year.value}年${month.value}月`))
const showReset = computed(() => !isSameMonth(view.value, today) || Boolean(selected.value && !isSameDay(selected.value, today)))
const yearChoices = computed(() => Array.from({ length: 12 }, (_, index) => yearPage.value + index))
const paneName = computed(() => (paneMotion.value === 'forward' ? 'xf-calendar-forward' : 'xf-calendar-back'))
const festivalKinds = computed<XfCalendarFestivalKind[]>(() => {
  if (props.festivals === true) return XF_CALENDAR_FESTIVAL_KINDS
  if (Array.isArray(props.festivals)) return props.festivals
  return []
})

function dayFestival(date: Date) {
  return resolveFestival(date, festivalKinds.value, props.extraFestivals)
}

const holidayMap = computed(() => {
  const map = new Map<string, 'rest' | 'work'>()
  for (const item of props.holidays ?? []) {
    if (isCalendarHoliday(item)) map.set(item.date, item.type)
  }
  return map
})

function dayHoliday(date: Date) {
  return holidayMap.value.get(stamp(date))
}

function cssVars() {
  const style: Record<string, string> = {}
  const set = (key: string, value?: string) => {
    if (value) style[key] = value
  }
  set('--xf-calendar-bg', props.background)
  set('--xf-calendar-hover', props.hoverBackground)
  set('--xf-calendar-text', props.textColor)
  set('--xf-calendar-sunday', props.sundayColor)
  applyMark(style, 'selected', props.selectedStyle)
  applyMark(style, 'today', props.todayStyle)
  return style
}

function applyMark(style: Record<string, string>, name: 'selected' | 'today', mark?: XfCalendarMarkStyle) {
  if (!mark) return
  const set = (key: string, value?: string) => {
    if (value) style[key] = value
  }
  set(`--xf-calendar-${name}-radius`, mark.radius ?? (mark.shape === 'square' ? '6px' : undefined))
  set(`--xf-calendar-${name}-text`, mark.textColor ?? (name === 'today' ? mark.color : undefined))
  if (name === 'selected') set('--xf-calendar-selected-bg', mark.background ?? mark.color)
  else {
    set('--xf-calendar-today-bg', mark.background)
    set('--xf-calendar-today-ring', mark.color)
  }
}

function closePicker() {
  pickerOpen.value = false
}

function onPointerDown(event: Event) {
  if (!pickerOpen.value) return
  const target = event.target
  if (!(target instanceof Node) || !headRef.value?.contains(target)) closePicker()
}

onMounted(() => document.addEventListener('pointerdown', onPointerDown, true))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown, true))

function stamp(date: Date) {
  return `${date.getFullYear()}-${padNumber(date.getMonth() + 1)}-${padNumber(date.getDate())}`
}

function cellType(date: Date) {
  if (isSameMonth(date, view.value)) return 'current' as const
  return date < view.value ? ('prev' as const) : ('next' as const)
}

function isDisabled(date: Date) {
  if (props.disabledDate?.(date)) return true
  const range = props.validRange
  if (!range) return false
  const start = coerceDate(range[0], props.valueFormat)
  const end = coerceDate(range[1], props.valueFormat)
  const time = startOfDay(date).getTime()
  if (start && time < startOfDay(start).getTime()) return true
  if (end && time > startOfDay(end).getTime()) return true
  return false
}

function monthBlocked(index: number) {
  const last = new Date(year.value, index + 1, 0).getDate()
  for (let day = 1; day <= last; day += 1) {
    if (!isDisabled(new Date(year.value, index, day))) return false
  }
  return true
}

function emitPanel() {
  emit('panelChange', { year: year.value, month: month.value, mode: innerMode.value })
}

function emitValue(date: Date) {
  const value = props.valueFormat ? formatDate(startOfDay(date), props.valueFormat) : startOfDay(date)
  emit('update:modelValue', value)
  emit('change', value)
}

function setMode(next: XfCalendarMode) {
  if (innerMode.value === next) return
  localMode.value = next
  emit('update:mode', next)
  emitPanel()
}

function moveTo(next: Date) {
  const target = startOfMonth(next)
  if (target.getTime() === view.value.getTime()) return false
  paneMotion.value = target.getTime() > view.value.getTime() ? 'forward' : 'back'
  view.value = target
  emitPanel()
  return true
}

function moveYear(step: number) {
  closePicker()
  moveTo(addYears(view.value, step))
}

function moveMonth(step: number) {
  closePicker()
  moveTo(addMonths(view.value, step))
}

function goPrev() {
  closePicker()
  if (innerMode.value === 'year') moveYear(-1)
  else moveMonth(-1)
}

function goNext() {
  closePicker()
  if (innerMode.value === 'year') moveYear(1)
  else moveMonth(1)
}

function goToday() {
  closePicker()
  const modeChanged = innerMode.value !== 'month'
  if (modeChanged) {
    localMode.value = 'month'
    emit('update:mode', 'month')
  }
  const moved = moveTo(today)
  if (modeChanged && !moved) emitPanel()
  if (!isDisabled(today)) emitValue(today)
}

function togglePicker() {
  pickerOpen.value = !pickerOpen.value
  pickerStage.value = 'month'
  const base = year.value - (year.value % 12)
  yearPage.value = base
}

/** Everything the header slot gets; one object so the template needs a single v-bind. */
const headerSlotProps = computed(() => ({
  year: year.value,
  month: month.value,
  mode: innerMode.value,
  onPrev: goPrev,
  onNext: goNext,
  onToday: goToday,
  onMode: setMode,
}))

function pickYear(value: number) {
  moveTo(new Date(value, month.value - 1, 1))
  pickerStage.value = 'month'
}

function pickMonth(index: number) {
  if (innerMode.value !== 'month') {
    localMode.value = 'month'
    emit('update:mode', 'month')
  }
  moveTo(new Date(year.value, index, 1))
  closePicker()
}

function onDay(date: Date) {
  if (isDisabled(date)) return
  if (!isSameMonth(date, view.value)) moveTo(date)
  emitValue(date)
}

function onMonth(index: number) {
  if (monthBlocked(index)) return
  const first = new Date(year.value, index, 1)
  view.value = first
  if (!isDisabled(first)) emitValue(first)
  setMode('month')
}

function monthSelected(index: number) {
  const date = selected.value
  return Boolean(date && date.getFullYear() === year.value && date.getMonth() === index)
}

function monthCurrent(index: number) {
  return today.getFullYear() === year.value && today.getMonth() === index
}
</script>

<template>
  <section :class="[ns.b(), ns.is('card', !fullscreen)]" :style="cssVars()">
    <!-- The header slot receives one object: the callbacks are handlers, not DOM attributes,
         and a single v-bind keeps both the names (onPrev) and the lint rule clean. -->
    <slot v-if="slots.header" name="header" v-bind="headerSlotProps" />
    <template v-else>
      <div v-if="pickerOpen" :class="ns.e('mask')" @pointerdown="closePicker" />
      <header ref="headRef" :class="[ns.e('head'), ns.is('open', pickerOpen)]">
      <div :class="ns.e('side')" />
      <div :class="ns.e('pager')">
        <button type="button" :class="ns.e('nav')" aria-label="上一年" @click="moveYear(-1)">
          <xf-icon name="chevrons-left" :size="16" />
        </button>
        <button v-if="innerMode === 'month'" type="button" :class="ns.e('nav')" aria-label="上一月" @click="moveMonth(-1)">
          <xf-icon name="chevron-left" :size="16" />
        </button>
        <div :class="ns.e('title-wrap')">
          <button
            type="button"
            :class="[ns.e('title'), ns.is('open', pickerOpen)]"
            data-action="title"
            aria-haspopup="dialog"
            :aria-expanded="pickerOpen"
            @click="togglePicker"
          >
            {{ title }}
          </button>
          <div v-if="pickerOpen" :class="ns.e('picker')" role="dialog" aria-label="选择年月">
          <div :class="ns.e('picker-head')">
            <button v-if="pickerStage === 'year'" type="button" :class="ns.e('nav')" aria-label="上一段年份" @click="yearPage -= 12">
              <xf-icon name="chevron-left" :size="16" />
            </button>
            <button type="button" :class="ns.e('picker-label')" @click="pickerStage = pickerStage === 'month' ? 'year' : 'month'">
              {{ pickerStage === 'month' ? `${year}年` : `${yearChoices[0]} – ${yearChoices[11]}` }}
            </button>
            <button v-if="pickerStage === 'year'" type="button" :class="ns.e('nav')" aria-label="下一段年份" @click="yearPage += 12">
              <xf-icon name="chevron-right" :size="16" />
            </button>
          </div>
          <div v-if="pickerStage === 'month'" :class="ns.e('picker-grid')">
            <button
              v-for="index in 12"
              :key="index"
              type="button"
              :class="[ns.e('pick'), ns.is('active', innerMode === 'month' && index === month)]"
              :data-pick-month="index"
              @click="pickMonth(index - 1)"
            >
              {{ index }}月
            </button>
          </div>
          <div v-else :class="ns.e('picker-grid')">
            <button
              v-for="item in yearChoices"
              :key="item"
              type="button"
              :class="[ns.e('pick'), ns.is('active', item === year)]"
              :data-pick-year="item"
              @click="pickYear(item)"
            >
              {{ item }}
            </button>
          </div>
        </div>
        </div>
        <button v-if="innerMode === 'month'" type="button" :class="ns.e('nav')" aria-label="下一月" @click="moveMonth(1)">
          <xf-icon name="chevron-right" :size="16" />
        </button>
        <button type="button" :class="ns.e('nav')" aria-label="下一年" @click="moveYear(1)">
          <xf-icon name="chevrons-right" :size="16" />
        </button>
      </div>
      <div :class="ns.e('tools')">
        <Transition name="xf-calendar-reset">
          <button v-if="showReset" type="button" :class="ns.e('today')" data-action="reset" @click="goToday">回到今天</button>
        </Transition>
      </div>
    </header>
    </template>

    <div v-if="innerMode === 'month'" :class="ns.e('body')">
      <div :class="ns.e('weekdays')">
        <span v-for="label in weekdays" :key="label" :class="[ns.e('weekday'), ns.is('sunday', label === '日')]">{{ label }}</span>
      </div>
      <div :class="ns.e('pane')">
        <Transition :name="paneName">
          <div :key="`${year}-${month}`" :class="ns.e('days')" role="grid">
            <button
              v-for="date in days"
              :key="stamp(date)"
              type="button"
              :class="[
                ns.e('cell'),
                ns.is('selected', Boolean(selected && isSameDay(date, selected))),
                ns.is('today', isSameDay(date, today)),
                ns.is('outside', cellType(date) !== 'current'),
                ns.is('disabled', isDisabled(date)),
                ns.is('sunday', date.getDay() === 0),
                ns.is('festival', Boolean(dayFestival(date))),
                ns.is('holiday', Boolean(dayHoliday(date))),
              ]"
              :data-date="stamp(date)"
              :data-holiday="dayHoliday(date) || undefined"
              :disabled="isDisabled(date)"
              @click="onDay(date)"
            >
          <span :class="ns.e('num')">{{ date.getDate() }}</span>
          <span
            v-if="dayHoliday(date)"
            :class="[ns.e('holiday'), ns.is('work', dayHoliday(date) === 'work')]"
          >
            {{ dayHoliday(date) === 'rest' ? '休' : '班' }}
          </span>
          <span v-if="slots['date-cell'] || dayFestival(date)" :class="ns.e('extra')">
            <span
              v-if="dayFestival(date)"
              :class="[ns.e('festival'), ns.is(dayFestival(date)!.kind === 'solar-term' ? 'term' : 'mark')]"
            >
              {{ dayFestival(date)!.name }}
            </span>
            <slot
              name="date-cell"
              :date="date"
              :is-selected="Boolean(selected && isSameDay(date, selected))"
              :is-today="isSameDay(date, today)"
              :type="cellType(date)"
              :festival="dayFestival(date)?.name"
              :festival-kind="dayFestival(date)?.kind"
              :holiday="dayHoliday(date)"
            />
          </span>
        </button>
          </div>
        </Transition>
      </div>
    </div>
    <div v-else :class="ns.e('months')">
      <button
        v-for="index in 12"
        :key="index"
        type="button"
        :class="[ns.e('month'), ns.is('selected', monthSelected(index - 1)), ns.is('current', monthCurrent(index - 1)), ns.is('disabled', monthBlocked(index - 1))]"
        :data-month="`${year}-${padNumber(index)}`"
        :disabled="monthBlocked(index - 1)"
        @click="onMonth(index - 1)"
      >
        <span>{{ index }}月</span>
        <span v-if="slots['month-cell']" :class="ns.e('extra')">
          <slot name="month-cell" :year="year" :month="index" :is-selected="monthSelected(index - 1)" :is-current="monthCurrent(index - 1)" />
        </span>
      </button>
    </div>
  </section>
</template>
