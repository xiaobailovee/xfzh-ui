<script setup lang="ts">
import { XfCalendarHeatmap } from '@xfzh/ui'

const data = {
  '2026-12-10': 2,
  '2026-12-11': 6,
  '2026-12-12': 1,
  '2026-12-14': 9,
  '2026-12-15': 4,
  '2026-12-16': 12,
  '2026-12-17': 8,
}
</script>

<template>
  <xf-calendar-heatmap
    :data="data"
    end="2026-12-17"
    :weeks="8"
    :levels="[2, 5, 8, 12]"
    :cell-size="16"
    :gap="4"
    :radius="4"
    :colors="['#f2ece2', '#f3d8c6', '#e7b294', '#d4815f', '#b65234']"
    :legend-labels="['空闲', '繁忙']"
    tooltip-unit="次提交"
  />
</template>
