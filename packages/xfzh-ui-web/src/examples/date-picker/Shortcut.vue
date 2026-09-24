<script setup lang="ts">
import { ref } from 'vue'
import { XfDatePicker, XfSpace } from 'xfzh-ui-vue'

const range = ref<string[]>([])
const shortcuts = [
  { label: '今天', value: () => { const now = new Date(); return [now, now] } },
  {
    label: '最近一周',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setDate(end.getDate() - 6)
      return [start, end]
    },
  },
  {
    label: '本月',
    value: () => {
      const now = new Date()
      return [new Date(now.getFullYear(), now.getMonth(), 1), new Date(now.getFullYear(), now.getMonth() + 1, 0)]
    },
  },
]
</script>

<template>
  <xf-space direction="vertical">
    <xf-date-picker v-model="range" type="daterange" value-format="YYYY-MM-DD" :shortcuts="shortcuts" />
    <span>{{ range.length ? range.join(' 至 ') : '未选择' }}</span>
  </xf-space>
</template>
