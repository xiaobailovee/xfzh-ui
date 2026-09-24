<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { rangeSteps } from './datetime'

defineOptions({ name: 'XfTimePanel' })

const props = withDefaults(
  defineProps<{
    modelValue: Date
    format?: string
    use12Hours?: boolean
    hourStep?: number
    minuteStep?: number
    secondStep?: number
    disabled?: boolean
    hideDisabled?: boolean
    disabledHours?: () => number[]
    disabledMinutes?: (hour: number) => number[]
    disabledSeconds?: (hour: number, minute: number) => number[]
  }>(),
  {
    format: 'HH:mm:ss',
    hourStep: 1,
    minuteStep: 1,
    secondStep: 1,
  },
)

const emit = defineEmits<{ 'update:modelValue': [value: Date] }>()

const ns = useNamespace('time-panel')
const root = ref<HTMLElement | null>(null)

const fields = computed(() => ({
  hour: /H|h/.test(props.format),
  minute: /m/.test(props.format),
  second: /s/.test(props.format),
  meridiem: props.use12Hours || props.format.includes('A'),
}))

const hour24 = computed(() => props.modelValue.getHours())
const isPm = computed(() => hour24.value >= 12)

function hourBlocked(hour: number) {
  const list = props.disabledHours?.() ?? []
  if (!props.use12Hours && !props.format.includes('A') && !props.format.includes('h')) return list.includes(hour)
  const mapped = (hour % 12) + (isPm.value ? 12 : 0)
  return list.includes(mapped === 24 ? 12 : mapped)
}

function minuteBlocked(minute: number) {
  return (props.disabledMinutes?.(hour24.value) ?? []).includes(minute)
}

function secondBlocked(second: number) {
  return (props.disabledSeconds?.(hour24.value, props.modelValue.getMinutes()) ?? []).includes(second)
}

const hours = computed(() => {
  const all = props.use12Hours || props.format.includes('h') ? rangeSteps(1, 12, props.hourStep) : rangeSteps(0, 23, props.hourStep)
  return props.hideDisabled ? all.filter((hour) => !hourBlocked(hour)) : all
})
const minutes = computed(() => {
  const all = rangeSteps(0, 59, props.minuteStep)
  return props.hideDisabled ? all.filter((minute) => !minuteBlocked(minute)) : all
})
const seconds = computed(() => {
  const all = rangeSteps(0, 59, props.secondStep)
  return props.hideDisabled ? all.filter((second) => !secondBlocked(second)) : all
})

function emitTime(next: Date) {
  if (props.disabled) return
  emit('update:modelValue', next)
}

function setHour(hour: number) {
  if (hourBlocked(hour)) return
  const next = new Date(props.modelValue.getTime())
  if (props.use12Hours || props.format.includes('h')) {
    const base = hour % 12
    next.setHours(isPm.value ? base + 12 : base)
  } else next.setHours(hour)
  emitTime(next)
}

function setMinute(minute: number) {
  if (minuteBlocked(minute)) return
  const next = new Date(props.modelValue.getTime())
  next.setMinutes(minute)
  emitTime(next)
}

function setSecond(second: number) {
  if (secondBlocked(second)) return
  const next = new Date(props.modelValue.getTime())
  next.setSeconds(second)
  emitTime(next)
}

function setMeridiem(pm: boolean) {
  if (pm === isPm.value) return
  const next = new Date(props.modelValue.getTime())
  next.setHours(next.getHours() + (pm ? 12 : -12))
  emitTime(next)
}

function selectedHour(hour: number) {
  if (props.use12Hours || props.format.includes('h')) return (hour24.value % 12 || 12) === hour
  return hour24.value === hour
}

function reveal() {
  root.value?.querySelectorAll('.is-selected').forEach((node) => {
    const el = node as HTMLElement
    const scroller = el.closest('.xf-time-panel__list') as HTMLElement | null
    if (!scroller) return
    scroller.scrollTop = el.offsetTop - scroller.clientHeight / 2 + el.clientHeight / 2
  })
}

onMounted(reveal)
watch(() => props.modelValue, async () => {
  await nextTick()
  reveal()
})

function label(value: number) {
  return String(value).padStart(2, '0')
}
</script>

<template>
  <div ref="root" :class="[ns.b(), ns.is('disabled', disabled)]">
    <div v-if="fields.hour" :class="ns.e('col')">
      <span :class="ns.e('label')">时</span>
      <div :class="ns.e('list')" role="listbox" aria-label="时">
        <button
          v-for="hour in hours"
          :key="hour"
          type="button"
          :class="[ns.e('item'), ns.is('selected', selectedHour(hour)), ns.is('disabled', hourBlocked(hour))]"
          :disabled="disabled || hourBlocked(hour)"
          @click="setHour(hour)"
        >
          {{ label(hour) }}
        </button>
      </div>
    </div>
    <div v-if="fields.minute" :class="ns.e('col')">
      <span :class="ns.e('label')">分</span>
      <div :class="ns.e('list')" role="listbox" aria-label="分">
        <button
          v-for="minute in minutes"
          :key="minute"
          type="button"
          :class="[ns.e('item'), ns.is('selected', modelValue.getMinutes() === minute), ns.is('disabled', minuteBlocked(minute))]"
          :disabled="disabled || minuteBlocked(minute)"
          @click="setMinute(minute)"
        >
          {{ label(minute) }}
        </button>
      </div>
    </div>
    <div v-if="fields.second" :class="ns.e('col')">
      <span :class="ns.e('label')">秒</span>
      <div :class="ns.e('list')" role="listbox" aria-label="秒">
        <button
          v-for="second in seconds"
          :key="second"
          type="button"
          :class="[ns.e('item'), ns.is('selected', modelValue.getSeconds() === second), ns.is('disabled', secondBlocked(second))]"
          :disabled="disabled || secondBlocked(second)"
          @click="setSecond(second)"
        >
          {{ label(second) }}
        </button>
      </div>
    </div>
    <div v-if="fields.meridiem" :class="[ns.e('col'), ns.em('col', 'meridiem')]">
      <span :class="ns.e('label')">午</span>
      <div :class="ns.e('list')" role="listbox" aria-label="上午下午">
        <button type="button" :class="[ns.e('item'), ns.is('selected', !isPm)]" :disabled="disabled" @click="setMeridiem(false)">上午</button>
        <button type="button" :class="[ns.e('item'), ns.is('selected', isPm)]" :disabled="disabled" @click="setMeridiem(true)">下午</button>
      </div>
    </div>
  </div>
</template>
