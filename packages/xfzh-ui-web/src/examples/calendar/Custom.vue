<script setup lang="ts">
import { ref } from 'vue'
import { XfCalendar, XfSpace } from '@xfzh/ui'

const day = ref('2026-09-24')
const notes: Record<string, string> = {
  '2026-09-03': '立项',
  '2026-09-15': '评审',
  '2026-09-24': '发布',
}

function stamp(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const dateNum = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${dateNum}`
}
</script>

<template>
  <xf-space direction="vertical" style="width: 100%" class="calendar-demo">
    <xf-calendar v-model="day" value-format="YYYY-MM-DD">
      <template #date-cell="{ date }">
        <span v-if="notes[stamp(date)]">{{ notes[stamp(date)] }}</span>
      </template>
    </xf-calendar>
    <span>{{ day }}</span>
  </xf-space>
</template>

<style scoped>
.calendar-demo {
  width: 100%;
  max-width: 420px;
}
</style>
