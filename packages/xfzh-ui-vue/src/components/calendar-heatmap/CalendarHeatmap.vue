<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import {
  DEFAULT_HEATMAP_COLORS,
  buildHeatmapGrid,
  defaultThresholds,
  formatDateKey,
  parseDateInput,
  parseHeatmapData,
  weekdayLabels,
  type XfCalendarHeatmapProps,
} from './calendar-heatmap'

defineOptions({ name: 'XfCalendarHeatmap' })

const props = withDefaults(defineProps<XfCalendarHeatmapProps>(), {
  data: () => [],
  end: undefined,
  weeks: 26,
  cellSize: 12,
  gap: 3,
  levels: undefined,
  colors: undefined,
  weekStart: 1,
  showWeekdays: true,
  showMonths: true,
  showLegend: true,
  legendLabels: () => ['少', '多'],
  tooltipUnit: '',
  radius: 3,
})

const emit = defineEmits<{
  select: [payload: { date: string; value: number }]
}>()

const ns = useNamespace('calendar-heatmap')
const hover = ref<{ date: string; value: number; x: number; y: number } | null>(null)

const valueMap = computed(() => parseHeatmapData(props.data))
const palette = computed(() => {
  if (props.colors && props.colors.length) {
    if (props.colors.length >= 5) return props.colors.slice(0, 5)
    const out = [...props.colors]
    while (out.length < 5) out.push(out[out.length - 1] ?? DEFAULT_HEATMAP_COLORS[out.length])
    return out
  }
  return DEFAULT_HEATMAP_COLORS
})
const thresholds = computed(() => {
  if (props.levels && props.levels.length) return props.levels
  return defaultThresholds([...valueMap.value.values()])
})
const endDate = computed(() => parseDateInput(props.end))
const grid = computed(() =>
  buildHeatmapGrid(valueMap.value, {
    end: endDate.value,
    weeks: props.weeks,
    weekStart: props.weekStart,
    thresholds: thresholds.value,
  }),
)

const weekdays = computed(() => weekdayLabels(props.weekStart))
const dayCount = computed(() => grid.value.reduce((sum, week) => sum + week.days.filter(Boolean).length, 0))
const activeDays = computed(() => {
  let count = 0
  for (const week of grid.value) for (const day of week.days) if (day && day.value > 0) count++
  return count
})
const totalValue = computed(() => {
  let sum = 0
  const keys = new Set<string>()
  for (const week of grid.value) {
    for (const day of week.days) {
      if (day && !keys.has(day.date)) {
        keys.add(day.date)
        sum += day.value
      }
    }
  }
  return sum
})

const cellStyle = computed(() => ({
  width: `${props.cellSize}px`,
  height: `${props.cellSize}px`,
  borderRadius: `${props.radius}px`,
}))
const gridStyle = computed(() => ({
  gap: `${props.gap}px`,
}))

function onEnter(day: { date: string; value: number; level: number }, event: MouseEvent) {
  const target = event.currentTarget as HTMLElement | null
  if (!target) return
  const board = target.closest<HTMLElement>(`.${ns.b()}`)
  const rect = target.getBoundingClientRect()
  const boardRect = board?.getBoundingClientRect() ?? rect
  hover.value = {
    date: day.date,
    value: day.value,
    x: rect.left - boardRect.left + rect.width / 2,
    y: rect.top - boardRect.top,
  }
}

function onLeave() {
  hover.value = null
}

function onSelect(day: { date: string; value: number }) {
  emit('select', { date: day.date, value: day.value })
}

function cellLabel(day: { date: string; value: number }): string {
  const unit = props.tooltipUnit ? ` ${props.tooltipUnit}` : ''
  return `${day.date} · ${day.value}${unit}`
}

defineExpose({ valueMap, grid, activeDays, totalValue, endDate })
</script>

<template>
  <div :class="ns.b()">
    <div :class="ns.e('body')">
      <div v-if="showWeekdays" :class="ns.e('weekdays')" aria-hidden="true">
        <span
          v-for="(label, index) in weekdays"
          :key="label"
          :class="ns.e('weekday')"
          :style="{ height: `${cellSize}px`, lineHeight: `${cellSize}px`, opacity: index % 2 === 1 ? 1 : 0 }"
        >
          {{ label }}
        </span>
      </div>

      <div :class="ns.e('weeks-wrap')">
        <div v-if="showMonths" :class="ns.e('months')" aria-hidden="true">
          <span
            v-for="(week, wi) in grid"
            :key="wi"
            :class="ns.e('month')"
            :style="{ width: `${cellSize}px`, marginRight: wi === grid.length - 1 ? 0 : `${gap}px` }"
          >
            {{ week.month ? `${week.month}月` : '' }}
          </span>
        </div>

        <div
          :class="ns.e('grid')"
          role="grid"
          :aria-label="`活跃记录，共 ${activeDays} 天有记录`"
          :style="gridStyle"
        >
          <div v-for="(week, wi) in grid" :key="wi" :class="ns.e('week')" :style="{ gap: `${gap}px` }" role="row">
            <template v-for="(day, di) in week.days" :key="di">
              <span v-if="!day" :class="ns.e('cell-empty')" :style="cellStyle" />
              <button
                v-else
                type="button"
                role="gridcell"
                :class="[ns.e('cell'), `is-level-${day.level}`]"
                :style="[cellStyle, { backgroundColor: palette[day.level] }]"
                :aria-label="cellLabel(day)"
                :title="cellLabel(day)"
                @mouseenter="onEnter(day, $event)"
                @mouseleave="onLeave"
                @focus="onLeave"
                @click="onSelect(day)"
              />
            </template>
          </div>
        </div>
      </div>

      <div v-if="hover" :class="ns.e('tooltip')" :style="{ left: `${hover.x}px`, top: `${hover.y}px` }" role="tooltip">
        <strong>{{ hover.value }}</strong>
        <span>{{ hover.value === 0 ? '无记录' : tooltipUnit || '次' }} · {{ hover.date }}</span>
      </div>
    </div>

    <div v-if="showLegend || $slots.legend" :class="ns.e('legend')">
      <slot name="legend" :thresholds="thresholds" :active-days="activeDays" :total-value="totalValue">
        <span :class="ns.e('legend-text')">{{ legendLabels[0] }}</span>
        <span v-for="(color, index) in palette" :key="index" :class="ns.e('legend-cell')" :style="{ backgroundColor: color, width: `${cellSize}px`, height: `${cellSize}px`, borderRadius: `${radius}px` }" />
        <span :class="ns.e('legend-text')">{{ legendLabels[1] }}</span>
      </slot>
    </div>
  </div>
</template>
