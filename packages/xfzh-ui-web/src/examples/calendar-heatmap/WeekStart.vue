<script setup lang="ts">
import { XfCalendarHeatmap } from '@xfzh/ui'

const data = [
  { date: '2026-12-14', value: 3 },
  { date: '2026-12-16', value: 7 },
]
</script>

<template>
  <xf-calendar-heatmap
    :data="data"
    end="2026-12-17"
    :weeks="5"
    :week-start="0"
    :show-months="false"
    :show-legend="false"
    :cell-size="14"
  />
</template>
