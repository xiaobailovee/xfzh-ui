<script setup lang="ts">
import { ref } from 'vue'
import { XfCalendar, XfSpace } from '@xfzh/ui'

const weekend = ref('2026-09-24')
const ranged = ref('2026-09-15')

function disableWeekend(date: Date) {
  const day = date.getDay()
  return day === 0 || day === 6
}
</script>

<template>
  <xf-space direction="vertical" :size="24" style="width: 100%" class="calendar-demo">
    <xf-space direction="vertical" style="width: 100%">
      <span>周末不可选</span>
      <xf-calendar v-model="weekend" value-format="YYYY-MM-DD" :disabled-date="disableWeekend" />
      <span>{{ weekend }}</span>
    </xf-space>
    <xf-space direction="vertical" style="width: 100%">
      <span>仅 2026-09-10 至 2026-09-20 可选</span>
      <xf-calendar v-model="ranged" value-format="YYYY-MM-DD" :valid-range="['2026-09-10', '2026-09-20']" />
      <span>{{ ranged }}</span>
    </xf-space>
  </xf-space>
</template>

<style scoped>
.calendar-demo {
  width: 100%;
  max-width: 420px;
}
</style>
