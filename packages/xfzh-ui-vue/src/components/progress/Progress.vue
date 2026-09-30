<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import {
  clampPercentage,
  CIRCLE_STROKE_WIDTH,
  CIRCLE_WIDTH,
  LINE_STROKE_WIDTH,
  type XfProgressProps,
} from './progress'

defineOptions({ name: 'XfProgress' })

const props = withDefaults(defineProps<XfProgressProps>(), {
  type: 'line',
  strokeWidth: undefined,
  width: undefined,
  color: undefined,
  status: undefined,
  showText: true,
  format: undefined,
  indeterminate: false,
})

const ns = useNamespace('progress')

const percent = computed(() => clampPercentage(props.percentage ?? 0))
const resolvedStatus = computed(() => props.status ?? (percent.value >= 100 ? 'success' : undefined))
const stroke = computed(() => props.strokeWidth ?? (props.type === 'circle' ? CIRCLE_STROKE_WIDTH : LINE_STROKE_WIDTH))
const circleWidth = computed(() => props.width ?? CIRCLE_WIDTH)

const text = computed(() => (props.format ? props.format(percent.value) : `${percent.value}%`))

const fillStyle = computed(() => {
  const style: Record<string, string> = { width: `${percent.value}%` }
  if (props.color) style.background = props.color
  return style
})

// 环形统一用 viewBox 100 坐标系，描边宽度按直径比例折算
const strokeNormalized = computed(() => (stroke.value / circleWidth.value) * 100)
const circleRadius = computed(() => (100 - strokeNormalized.value) / 2)
const circumference = computed(() => 2 * Math.PI * circleRadius.value)
const dashOffset = computed(() => circumference.value * (1 - percent.value / 100))
const ringStyle = computed(() => ({
  width: `${circleWidth.value}px`,
  height: `${circleWidth.value}px`,
  color: props.color || undefined,
}))
const dashStyle = computed(() => ({
  strokeDasharray: `${circumference.value}`,
  strokeDashoffset: `${dashOffset.value}`,
  strokeWidth: `${strokeNormalized.value}`,
}))
</script>

<template>
  <div
    :class="[
      ns.b(),
      ns.m(type),
      ns.is('indeterminate', indeterminate && type === 'line'),
      resolvedStatus ? ns.m(resolvedStatus) : undefined,
    ]"
    role="progressbar"
    :aria-valuenow="percent"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div v-if="type === 'line'" :class="ns.e('rail')" :style="{ height: `${stroke}px` }">
      <div :class="ns.e('fill')" :style="fillStyle" />
    </div>
    <div v-else :class="ns.e('ring')" :style="ringStyle">
      <svg viewBox="0 0 100 100" :class="ns.e('svg')">
        <circle :class="ns.e('track')" cx="50" cy="50" :r="circleRadius" fill="none" :stroke-width="strokeNormalized" />
        <circle
          :class="ns.e('stroke')"
          cx="50"
          cy="50"
          :r="circleRadius"
          fill="none"
          stroke-linecap="round"
          :style="dashStyle"
          transform="rotate(-90 50 50)"
        />
      </svg>
      <span v-if="showText" :class="ns.e('text')">{{ text }}</span>
    </div>
    <span v-if="type === 'line' && showText && !indeterminate" :class="ns.e('label')">
      {{ text }}
    </span>
  </div>
</template>
