<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  easeOutCubic,
  formatStatisticValue,
  toFiniteNumber,
  type XfStatisticProps,
} from './statistic'

defineOptions({ name: 'XfStatistic' })

const props = withDefaults(defineProps<XfStatisticProps>(), {
  groupSeparator: ',',
  decimalSeparator: '.',
  loading: false,
  trend: undefined,
  trendText: undefined,
})

const ns = useNamespace('statistic')
const display = ref(toFiniteNumber(props.value))
let frame = 0
let startAt = 0
let from = 0

function stop() {
  if (frame) cancelAnimationFrame(frame)
  frame = 0
}

function tick(now: number) {
  const duration = 640
  const progress = Math.min(1, (now - startAt) / duration)
  const target = toFiniteNumber(props.value)
  if (!Number.isFinite(target)) {
    display.value = Number.NaN
    return
  }
  display.value = from + (target - from) * easeOutCubic(progress)
  if (progress < 1) frame = requestAnimationFrame(tick)
}

function animate() {
  stop()
  const target = toFiniteNumber(props.value)
  if (!Number.isFinite(target) || !Number.isFinite(display.value)) {
    display.value = target
    return
  }
  from = display.value
  startAt = performance.now()
  frame = requestAnimationFrame(tick)
}

onMounted(animate)
watch(
  () => props.value,
  () => animate(),
)
onBeforeUnmount(stop)

const text = computed(() =>
  formatStatisticValue(Number.isFinite(display.value) ? display.value : props.value, {
    precision: props.precision,
    groupSeparator: props.groupSeparator,
    decimalSeparator: props.decimalSeparator,
  }),
)

const classes = computed(() => [ns.b(), ns.is('loading', props.loading)])
const trendIcon = computed(() => {
  if (props.trend === 'up') return 'trending-up'
  if (props.trend === 'down') return 'trending-down'
  return undefined
})
</script>

<template>
  <div :class="classes">
    <div v-if="title || $slots.title" :class="ns.e('head')">
      <slot name="title">{{ title }}</slot>
    </div>
    <div :class="ns.e('content')">
      <span v-if="prefix || $slots.prefix" :class="ns.e('prefix')">
        <slot name="prefix">{{ prefix }}</slot>
      </span>
      <span :class="ns.e('value')" :style="valueStyle">{{ loading ? '—' : text }}</span>
      <span v-if="suffix || $slots.suffix" :class="ns.e('suffix')">
        <slot name="suffix">{{ suffix }}</slot>
      </span>
      <span v-if="trend || $slots.trend" :class="[ns.e('trend'), trend ? ns.em('trend', trend) : undefined]">
        <slot name="trend">
          <xf-icon v-if="trendIcon" :name="trendIcon" :size="15" />
          <span v-if="trendText">{{ trendText }}</span>
        </slot>
      </span>
    </div>
  </div>
</template>
