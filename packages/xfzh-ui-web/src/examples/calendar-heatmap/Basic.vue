<script setup lang="ts">
import { XfCalendarHeatmap } from '@xfzh/ui'

const data = []
const start = new Date(2026, 5, 1)
for (let i = 0; i < 180; i++) {
  const day = new Date(start)
  day.setDate(start.getDate() + i)
  const key = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`
  const base = Math.sin(i / 7) * 12 + 14
  data.push({ date: key, value: Math.max(0, Math.round(base + ((i * 37) % 11) - 5)) })
}
</script>

<template>
  <xf-calendar-heatmap :data="data" end="2026-12-17" :weeks="26" :legend-labels="['少', '多']" tooltip-unit="次" />
</template>
