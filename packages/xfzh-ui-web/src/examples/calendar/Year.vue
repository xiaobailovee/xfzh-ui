<script setup lang="ts">
import { ref } from 'vue'
import { XfCalendar, XfSpace } from '@xfzh/ui'

const mode = ref<'month' | 'year'>('year')
const day = ref('2026-09-01')
</script>

<template>
  <xf-space direction="vertical" style="width: 100%" class="calendar-demo">
    <span>点顶部年份可改年，点月份进入该月</span>
    <xf-calendar v-model="day" v-model:mode="mode" value-format="YYYY-MM-DD" />
    <span>{{ mode === 'year' ? '年' : '月' }} · {{ day }}</span>
  </xf-space>
</template>

<style scoped>
.calendar-demo {
  width: 100%;
  max-width: 420px;
}
</style>
